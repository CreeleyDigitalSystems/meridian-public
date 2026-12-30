import {
  advanceWorld, commissionTransit, createDiscoveryLedger, observeCommittedMinute, createCityLife2State, enableFrontierAccess, migrateCivicProjects, migrateFrontier
} from '@meridian/world-kernel';
import {
  ApprovedPublicFactsSchema, PublicHistorySchema, PublicSnapshotSchema, publicDigest, publicRevisionInput,
  type PublicEvent, type PublicSnapshot, type WorldState
} from '@meridian/world-schema';
import { approveCanonicalWorld, createAdmissionRegistry, publicDelta, type VerifiedPublicObservation } from '../public-facts.js';

// Only a fresh fictional city can enter this session. No saves, accounts, remote inputs or provider.
export async function browserCity() {
  const registry = createAdmissionRegistry();
  const streamId = crypto.randomUUID();
  async function project(state: WorldState, previous?: PublicSnapshot, evidence: VerifiedPublicObservation[] = []) {
    const facts = ApprovedPublicFactsSchema.parse(approveCanonicalWorld(state, registry, previous, evidence));
    return PublicSnapshotSchema.parse({
      schemaVersion: 1, catalogueVersion: 1, streamId, cursor: previous?.cursor ?? 0,
      revision: await publicDigest(publicRevisionInput(facts)), ...facts
    });
  }

  let state = createCityLife2State('meridian-public-demo-v1', 24);
  state.residents['resident-01']!.name = 'Sol';
  state.residents['resident-02']!.name = 'Luna';
  let head = await project(state);
  const recent: PublicEvent[] = [];
  for (const open of [migrateCivicProjects, migrateFrontier, enableFrontierAccess, commissionTransit]) {
    await publish(open(state).state);
  }

  async function publish(next: WorldState, evidence: VerifiedPublicObservation[] = []) {
    const change = publicDelta(head, await project(next, head, evidence));
    state = next;
    head = change.snapshot;
    if (change.event) {
      recent.unshift(change.event);
      if (recent.length > 20) recent.pop();
    }
    return change.event;
  }

  let advancing = false;
  return {
    current: () => head,
    history: () => PublicHistorySchema.parse({
      schemaVersion: 1, scope: 'public-world-history', streamId, asOfCursor: head.cursor,
      nextCursor: null, events: recent
    }),
    async tick() {
      if (advancing) throw new Error('A city minute is still in progress');
      advancing = true;
      try {
        const step = advanceWorld(state, {type: 'advance-clock', targetMinute: state.canonicalMinute + 1});
        // Derive readings from the actual minute, just as the SQLite projection does after replay.
        const result = observeCommittedMinute(createDiscoveryLedger(), state, step.state, step.events);
        if (!result.ok || result.value.rejected.length) throw new Error('Invalid city observations');
        const evidence: VerifiedPublicObservation[] = [];
        for (const {residentId, observation} of result.value.observations) {
          const project = step.state.life?.projects[observation.subjectId];
          if (!project) continue;
          evidence.push({
            residentId, projectId: observation.subjectId, placeId: observation.placeId, minute: observation.minute,
            value: observation.kind === 'measurement' ? observation.value : project.progress,
            evidenceKind: observation.kind === 'measurement' ? 'measured' : 'witnessed-change'
          });
        }
        const event = await publish(step.state, evidence);
        if (!event) throw new Error('City time did not advance');
        return event;
      } finally {
        advancing = false;
      }
    }
  };
}

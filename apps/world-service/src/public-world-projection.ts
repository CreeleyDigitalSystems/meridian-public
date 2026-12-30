import { createHash } from 'node:crypto';
import {
  ApprovedPublicFactsSchema, PublicSnapshotSchema, publicRevisionInput,
  type AdmissionRegistry, type PublicSnapshot, type PublicEvent, type WorldState
} from '@meridian/world-schema';
import {
  approveCanonicalWorld, publicDelta, type ApprovedPublicFacts, type VerifiedPublicObservation,
  type PublicProjectionPolicy, type PublicProjectionCapabilities
} from './public-facts.js';
export * from './public-facts.js';

export function publicRevision(s: Pick<PublicSnapshot, 'minute' | 'facts'>): string {
  return createHash('sha256').update(publicRevisionInput(s)).digest('hex');
}
export function projectPublicSnapshot(input: ApprovedPublicFacts, streamId: string, cursor: number): PublicSnapshot {
  const admitted = ApprovedPublicFactsSchema.parse(input);
  return PublicSnapshotSchema.parse({
    schemaVersion: 1,
    catalogueVersion: 1,
    streamId,
    cursor,
    revision: publicRevision(admitted),
    minute: admitted.minute,
    facts: admitted.facts
  });
}
export function createPublicBaseline(state: WorldState, registry: AdmissionRegistry, streamId: string, policy: PublicProjectionPolicy = 2, capabilities: PublicProjectionCapabilities = {}): PublicSnapshot {
  return projectPublicSnapshot(approveCanonicalWorld(state, registry, undefined, [], policy, capabilities), streamId, 0);
}
export function derivePublicCommit(previous: PublicSnapshot, state: WorldState, registry: AdmissionRegistry, evidence: Iterable<VerifiedPublicObservation> = [], policy: PublicProjectionPolicy = 2, capabilities: PublicProjectionCapabilities = {}): {
  snapshot: PublicSnapshot;
  event?: PublicEvent;
} {
  const approved = approveCanonicalWorld(state, registry, previous, evidence, policy, capabilities),
    next = projectPublicSnapshot(approved, previous.streamId, previous.cursor);
  return publicDelta(previous, next);
}

import { useLayoutEffect, useMemo, useRef } from 'react';
import { Color, Matrix4, Vector3, type InstancedMesh } from 'three';
import { planLayout, type PlanRect } from './city-plan.js';
import { CITY_GROUND_Y } from './city-walkability.js';
import type { CityLight } from './city-layout.js';

type Part = { matrix: Matrix4; colour: string };

/** Doors still face the plan's +Z frontage. Keep the existing footprint and roof height. */
export function districtParts(hiddenPlaceId?: string) {
  const stone: Part[] = [], roofs: Part[] = [], windows: Part[] = [];
  const scale = new Vector3();
  for (const b of planLayout()) {
    if (b.placeId === hiddenPlaceId) continue;
    const home = b.placeId!.startsWith('home-');
    const tint = home ? ['#fff0cf','#ede2cc','#efc8a6','#f8dfba'] : ['#b8cfd1','#d9d4bb','#9fbfbb','#e1cfb4'];
    const roof = (home ? ['#a5583c','#bc714b','#87604a','#416862'] : ['#436976','#896247','#437472','#784936'])[b.variant]!;
    const ivory = '#fff2ce', brass = '#cc9947', trim = '#694735';
    const walls = b.height - (home ? .84 : .7);
    const part = (group: Part[], colour: string, x: number,y: number,z: number,w: number,h: number,d: number, yaw = 0) => {
      const matrix = new Matrix4().makeRotationY(yaw).scale(scale.set(w,h,d));
      group.push({matrix: matrix.setPosition(b.x+x,CITY_GROUND_Y+y,b.z+z), colour});
    };
    part(stone,tint[b.variant]!,0,walls/2,0,4,walls,4);
    part(stone,'#9d8d78',0,.12,0,4.08,.24,4.08);
    part(stone,ivory,0,walls-.12,0,4.15,.22,4.15);
    part(stone,trim,0,walls+.04,0,4.38,.1,4.38);
    // A four-sided truncated hip roof. The cylinder radius is measured to the corners.
    part(roofs,roof,0,walls+(b.height-walls)/2+.09,0,3.09,b.height-walls,3.09,Math.PI/4);
    part(stone,brass,0,b.height+.14,0,1.64,.1,1.64);
    if (!home) {
      part(stone,trim,0,2.28,0,4.1,.11,4.1);
      part(stone,'#584135',1.27,b.height-.26,-.93,.44,1,.5);
      part(stone,ivory,1.27,b.height+.23,-.93,.53,.13,.59);
    }
    for (const side of [-1,1]) {
      for (const x of [-1.16,1.16]) {
        const y = home ? 1.52 : 1.37;
        part(stone,ivory,x,y,side*2.02,.87,1.37,.09);
        part(windows,'#355065',x,y,side*2.08,.68,1.15,.05);
        part(stone,brass,x,y,side*2.12,.046,1.19,.04);
        part(stone,ivory,side*2.025,y,x,.1,1.37,.86);
        part(windows,'#405a67',side*2.09,y,x,.06,1.15,.66);
      }
      if (!home) {
        part(windows,'#284659',0,2.94,side*2.02,3.13,.61,.06);
        part(windows,'#284659',side*2.02,2.94,0,.06,.61,3.13);
      }
    }
    part(stone,trim,0,.95,2.06,.89,1.9,.14);
    part(stone,roof,0,2.05,2.01,1.34,.16,.38);
    part(stone,brass,.28,.87,2.15,.09,.12,.06);
  }
  return {stone,roofs,windows};
}

function Batch({parts, roof, lit}: {parts: Part[]; roof?: boolean; lit?: boolean}) {
  const ref = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const mesh = ref.current!;
    const colour = new Color();
    parts.forEach((part, index) => {
      mesh.setMatrixAt(index, part.matrix);
      mesh.setColorAt(index, colour.set(lit ? '#ffdfa0' : part.colour));
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    mesh.computeBoundingSphere();
  }, [parts, lit]);
  return <instancedMesh ref={ref} args={[undefined,undefined,parts.length]} castShadow receiveShadow>
    {roof ? <cylinderGeometry args={[.36,1,1,4]} /> : <boxGeometry />}
    <meshStandardMaterial roughness={.8} emissive={lit ? '#ffaf45' : '#000000'} emissiveIntensity={.85}/>
  </instancedMesh>;
}

export function CityKit({ hiddenPlaceId, light }: { light?: CityLight; efficient?: boolean; hiddenPlaceId?: string | undefined; hiddenRect?: PlanRect | undefined }) {
  const district = useMemo(()=>districtParts(hiddenPlaceId),[hiddenPlaceId]);
  return <group name="public-procedural-buildings">
    <Batch parts={district.stone} />
    <Batch parts={district.roofs} roof />
    <Batch parts={district.windows} lit={light === 'blue-hour'} />
  </group>;
}

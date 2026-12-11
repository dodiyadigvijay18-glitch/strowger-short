// auto: camera takes read from story.json. One continuous take per shot: key 1 at the shot start, optional key 2 half-way (arc / push).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {PROPS_OFFICE} from '../../engine/kits/office/office';
import {SHOT_REAL as R, END_REAL} from './timeline';
import STORY from './story.json';
export const PROPS: Props = PROPS_OFFICE as Props;
const shots: any[] = (STORY as any).shots;
export const TAKES: Take[] = shots.map((s, i) => {
  const t0 = R[s.name], t1 = i + 1 < shots.length ? R[shots[i + 1].name] : END_REAL;
  const keys = (s.cam as any[]).map((c, j) => {
    const at = j === 0 ? t0 : t0 + (t1 - t0) * (c.at ?? 0.5), o: any = {push: c.push ?? 1.06};
    if (j > 0) Object.assign(o, {move: c.move ?? 'arc', lead: 0.3, dur: Math.min(0.9, (t1 - t0) * 0.4)});
    return K(at, c.sub, c.size, c.az, c.el, c.fov, o);
  });
  return {name: s.name, why: s.why ?? '', keys} as Take;
});
export const KICKS: Kick[] = [];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

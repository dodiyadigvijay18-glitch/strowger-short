// 07_camel lighting: bright sunny desert 'day' throughout.
import type {Tod} from '../../engine/look/look';

export function lookAt(_f: number): {tod: Tod; dim: number} {
  return {tod: 'day', dim: 1.0};
}

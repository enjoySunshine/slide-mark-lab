import { Vector } from '../src/vector.js';
import { blendPoint } from '../src/utils/math.js';

function num(v) {
  const n = Math.round(v * 1e6) / 1e6;
  return Object.is(n, -0) ? '0' : String(n);
}
function pair(p) { return num(p.x) + ',' + num(p.y); }
function row(name, a, b, t) {
  const start = new Vector(a[0], a[1]);
  const end = new Vector(b[0], b[1]);
  const moved = t === undefined ? start.blend(end) : start.blend(end, t);
  const direct = t === undefined ? blendPoint(a[0], a[1], b[0], b[1]) : blendPoint(a[0], a[1], b[0], b[1], t);
  if (direct.x !== moved.x || direct.y !== moved.y) throw new Error('split');
  process.stdout.write([name, pair(start), pair(moved)].join('\t') + '\n');
}
row('mid', [0,0], [10,0], undefined);
row('zero', [0,0], [10,0], 0);
row('end', [0,0], [10,0], 1);
row('quarter', [0,0], [10,0], 0.25);
row('past', [0,0], [10,0], 2);
row('back', [0,0], [10,0], -1);
row('rise', [0,0], [0,8], 0.25);

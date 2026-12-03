import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const PILOT = createRequire(import.meta.url)('../../src/pilot.js');

test('JSON 之后的说明里含花括号：原先 lastIndexOf 会截坏', () => {
  assert.deepEqual(PILOT.parseJSON('{"a":1}\n以上为草稿 {仅供参考}'), { a: 1 });
});
test('JSON 之前有花括号占位', () => {
  assert.deepEqual(PILOT.parseJSON('参见 {附录} 结果：{"fill":{"far":"1.5"}}'), { fill: { far: '1.5' } });
});
test('字符串内的围栏标记与大括号保留', () => {
  assert.deepEqual(PILOT.parseJSON('{"t":"含```json```和}符号"}'), { t: '含```json```和}符号' });
});
test('围栏包裹仍可解析；无 JSON 抛错', () => {
  assert.deepEqual(PILOT.parseJSON('```json\n{"x":[1,2]}\n```'), { x: [1, 2] });
  assert.throws(() => PILOT.parseJSON('没有'), /未返回 JSON/);
  assert.throws(() => PILOT.parseJSON('{"a":'), /未返回 JSON/);
});

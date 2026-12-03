import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const AW = createRequire(import.meta.url)('../../src/agents.js');

test('日照标准：Ⅶ 区与Ⅰ/Ⅱ/Ⅲ 同档（大寒日 2h / 3h）', () => {
  assert.deepEqual(AW.sunlightStandard('Ⅶ 西北严寒干燥地区', '大城市'), { day: '大寒日', hours: 2 });
  assert.deepEqual(AW.sunlightStandard('Ⅶ 西北严寒干燥地区', '中小城市'), { day: '大寒日', hours: 3 });
});
test('日照标准：Ⅴ、Ⅵ 为冬至日 1h；Ⅳ 区规则不变', () => {
  assert.deepEqual(AW.sunlightStandard('Ⅴ 温和地区', '大城市'), { day: '冬至日', hours: 1 });
  assert.deepEqual(AW.sunlightStandard('Ⅵ 青藏高原严寒地区', '中小城市'), { day: '冬至日', hours: 1 });
  assert.deepEqual(AW.sunlightStandard('Ⅳ 夏热冬暖地区', '大城市'), { day: '大寒日', hours: 3 });
  assert.deepEqual(AW.sunlightStandard('Ⅳ 夏热冬暖地区', '中小城市'), { day: '冬至日', hours: 1 });
});
test('气候区下拉包含 Ⅵ、Ⅶ，且每项都有确定的日照标准', () => {
  assert.equal(AW.CLIMATES.length, 7);
  for (const c of AW.CLIMATES) assert.ok(AW.sunlightStandard(c, '大城市').hours >= 1);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const AW = createRequire(import.meta.url)('../../src/agents.js');

test('删除中间记录后，新编号不与已有编号重复（原先按数量+1 会重复）', () => {
  const list = [{ no: 'XCFW-001' }, { no: 'XCFW-003' }];
  assert.equal(AW.recordNo('service', {}, list), 'XCFW-004');
  const rv = [{ no: 'JS-002' }];
  assert.equal(AW.recordNo('review', {}, rv), 'JS-003');
});
test('设计变更单按专业分别编号，跳号后取最大+1', () => {
  const list = [
    { form: '设计变更单', discipline: '建筑', no: 'SJBG-建-001' },
    { form: '设计变更单', discipline: '建筑', no: 'SJBG-建-004' },
    { form: '设计变更单', discipline: '结构', no: 'SJBG-结-001' }];
  assert.equal(AW.recordNo('change', { form: '设计变更单', discipline: '建筑' }, list), 'SJBG-建-005');
  assert.equal(AW.recordNo('change', { form: '设计变更单', discipline: '结构' }, list), 'SJBG-结-002');
});
test('空列表从 001 开始；技术核定单走 JSHD 前缀', () => {
  assert.equal(AW.recordNo('service', {}, []), 'XCFW-001');
  assert.equal(AW.recordNo('change', { form: '技术核定单' }, []), 'JSHD-001');
  assert.equal(AW.recordNo('change', { form: '技术核定单' }, [{ form: '技术核定单', no: 'JSHD-001' }]), 'JSHD-002');
});
test('旧数据无规范编号时仍不低于数量+1', () => {
  assert.equal(AW.recordNo('service', {}, [{ no: '' }, { no: undefined }]), 'XCFW-003');
});

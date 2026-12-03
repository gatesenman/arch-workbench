import test from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
const DOCX = createRequire(import.meta.url)('../../src/docx.js');

test('正文中的 XML 非法控制字符被剔除，合法的换行/制表保留语义', () => {
  const xml = DOCX.mdToBody('正常\u0000文\u0008本\u001f<&>', { title: 't\u000b' });
  // eslint-disable-next-line no-control-regex
  assert.ok(!/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/.test(xml));
  assert.ok(xml.includes('正常文本&lt;&amp;&gt;'));
});
test('build 输出的是以 PK 开头的 zip，document.xml 不含非法字符', () => {
  const bytes = DOCX.build('# 标题\n\n内容\u0001', { project: 'P' });
  assert.equal(bytes[0], 0x50); assert.equal(bytes[1], 0x4b);
  const text = Buffer.from(bytes).toString('utf8');
  assert.ok(text.includes('内容</w:t>'));
  assert.ok(!text.includes('内容\u0001'));
});

const cellsOf = (xml) => [...xml.matchAll(/<w:tc>.*?<w:t xml:space="preserve">(.*?)<\/w:t>/g)].map((m) => m[1]);

test('表格行末尾缺少竖线时最后一列不丢失', () => {
  const xml = DOCX.mdToBody('| 项 | 值 |\n|---|---|\n| 面积 | 120 ㎡');
  assert.deepEqual(cellsOf(xml), ['项', '值', '面积', '120 ㎡']);
});
test('表格单元格中的 \\| 转义还原为竖线而不分列', () => {
  const xml = DOCX.mdToBody('| a | b |\n|---|---|\n| x \\| y | z |');
  assert.deepEqual(cellsOf(xml), ['a', 'b', 'x | y', 'z']);
});
test('四级及以下标题不再带着 #### 原样输出', () => {
  const xml = DOCX.mdToBody('#### 小节');
  assert.ok(xml.includes('>小节<'));
  assert.ok(!xml.includes('####'));
});
test('原有三列表格与二/三级标题行为不变', () => {
  const xml = DOCX.mdToBody('## 二级\n| 指标 | 要求 | 结果 |\n|---|---|---|\n| 容积率 | ≤1.5 | 1.2 |');
  assert.ok(xml.includes('w:pStyle w:val="Heading2"'));
  assert.deepEqual(cellsOf(xml), ['指标', '要求', '结果', '容积率', '≤1.5', '1.2']);
});

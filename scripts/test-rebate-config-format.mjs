import assert from 'node:assert/strict'
import fs from 'node:fs'

const moduleUrl = path =>
  `data:text/javascript;base64,${Buffer.from(fs.readFileSync(path, 'utf8')).toString('base64')}`
const { formatEditorValue, parseEditorValue } = await import(
  moduleUrl('lib/rebate-config-format.js')
)
const { mergeShape } = await import(moduleUrl('lib/rebate-editor.js'))
const sample = {
  名称: '示例：平台',
  邀请码: '000123',
  显示卡片: true,
  隐藏: false,
  链接: 'https://example.com/?a=1&b=2',
  空文字: '',
  方法: [
    {
      标题: '方法1',
      适用条件: ['条件一', '含冒号：https://example.com/'],
      步骤: [{ 内容: '第一行\n第二行', 链接: '/rebate' }]
    }
  ],
  空列表: [],
  配色: { 主色: '#fff' }
}
assert.deepEqual(parseEditorValue(formatEditorValue(sample)), sample)
assert.deepEqual(parseEditorValue(JSON.stringify(sample)), sample)
const multiline = parseEditorValue(
  '# 网站内容编辑（简明版）\n【基本设置】\n卡片介绍：全球最大交易所\n交易量全球第一\n\u200b\n【卡片 1】\n显示卡片：否'
)
assert.equal(multiline.卡片介绍, '全球最大交易所\n交易量全球第一')
assert.equal(multiline.卡片[0].显示卡片, false)
assert.throws(() =>
  parseEditorValue('# 网站内容编辑（简明版）\n【__proto__】\n内容：bad')
)
const schema = {
  标题: '默认标题',
  方法: [{ 标题: '默认方法', 简介: '默认说明', 显示方法: true }],
  列数: 3
}
const edited = parseEditorValue(
  '# 网站内容编辑（简明版）\n【基本设置】\n列数：2\n【方法 1】\n标题：新方法\n显示方法：是'
)
assert.deepEqual(mergeShape(schema, edited, true), {
  标题: '',
  方法: [{ 标题: '新方法', 简介: '', 显示方法: true }],
  列数: 2
})
assert.deepEqual(mergeShape(schema, {}, true).方法, [])
console.log(
  'PASS: nested lists, literal URLs/codes, blank fields, JSON compatibility, deletion, numeric layout and unsafe keys'
)

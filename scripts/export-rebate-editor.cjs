const fs = require('node:fs')
const path = require('node:path')
async function main() {
  const load = file =>
    import(
      'data:text/javascript;base64,' +
        Buffer.from(
          fs.readFileSync(path.join(__dirname, '..', file), 'utf8')
        ).toString('base64')
    )
  const { configGroups, platformConfigKeys, platformDefaults } = await load(
    'lib/rebate-editor.js'
  )
  const { exchanges } = await load('lib/rebate-data.js')
  const existing = process.argv[2]
    ? JSON.parse(fs.readFileSync(process.argv[2], 'utf8'))
    : {}
  const guide =
    '只修改配置值中冒号后面的内容，保留字段名称和标点。文字用双引号；显示开关用 true/false；列表可以增删条目。链接用完整 https:// 地址，站内链接可以用 / 开头。修改后等待约30秒并再次访问刷新。'
  const rows = Object.entries(configGroups).map(([key, value]) => [
    'TRUE',
    key,
    JSON.stringify(value),
    guide
  ])
  for (const item of exchanges)
    rows.push([
      'TRUE',
      platformConfigKeys[item.id],
      JSON.stringify({ ...platformDefaults(item), ...existing[item.id] }),
      '此项控制 ' +
        item.name +
        ' 的卡片、返佣信息、注册入口、详情页文案和教程。修改“返佣比例”“邀请码”“专属注册链接”即可配置返佣。固定页面路径：/rebate/' +
        item.id +
        '。' +
        guide
    ])
  const csv = [['启用', '配置名', '配置值', '备注'], ...rows]
    .map(row =>
      row.map(cell => '"' + cell.replaceAll('"', '""') + '"').join(',')
    )
    .join('\r\n')
  const target = path.join(__dirname, '..', 'rebate-notion-editor.csv')
  fs.writeFileSync(target, '\uFEFF' + csv)
  fs.writeFileSync(
    path.join(__dirname, '..', 'rebate-notion-editor.tsv'),
    rows.map(row => row.slice(1).join('\t')).join('\n')
  )
  console.log('Generated ' + rows.length + ' Notion editing rows: ' + target)
}
main().catch(error => {
  console.error(error)
  process.exitCode = 1
})

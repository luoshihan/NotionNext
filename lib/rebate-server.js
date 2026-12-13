import BLOG from '@/blog.config'
import notionAPI from '@/lib/db/notion/getNotionAPI'
import { adapterNotionBlockMap } from '@/lib/utils/notion.util'
import { parseConfigFromPage } from '@/lib/db/notion/getNotionConfig'
import { normalizePageBlock } from '@/lib/db/notion/normalizeUtil'
import { exchanges } from './rebate-data'
import { editorHeading, parseEditorValue } from './rebate-config-format'
import {
  configGroups,
  platformConfigKeys,
  platformDefaults,
  mergeShape,
  safeHref
} from './rebate-editor'

function objectValue(raw) {
  try {
    const value = parseEditorValue(raw)
    return value && typeof value === 'object' && !Array.isArray(value)
      ? value
      : {}
  } catch (error) {
    if (typeof raw === 'string' && raw.trimStart().startsWith(editorHeading))
      throw error
    return {}
  }
}

export async function loadRebateSite() {
  // Read directly on ISR refresh, without the blog's long-lived catalog cache.
  let page = process.env.NOTION_REBATE_CONFIG_PAGE_ID
    ? { id: process.env.NOTION_REBATE_CONFIG_PAGE_ID }
    : null
  // Discover Config from the fresh source, since the public catalog can omit it.
  if (!page) {
    const rootId = String(BLOG.NOTION_PAGE_ID).split(',')[0]
    const root = adapterNotionBlockMap(await notionAPI.getPage(rootId))
    const candidate = Object.values(root.block || {})
      .map(entry => normalizePageBlock(entry.value))
      .find(
        block =>
          block?.type === 'page' &&
          Object.values(block.properties || {}).some(
            value =>
              Array.isArray(value) &&
              value.some(part => Array.isArray(part) && part[0] === 'Config')
          )
      )
    if (candidate) page = { id: candidate.id }
  }
  if (!page) throw new Error('Notion configuration page was not found')
  const configId = page.id
    .replace(/-/g, '')
    .replace(/(.{8})(.{4})(.{4})(.{4})(.{12})/, '$1-$2-$3-$4-$5')
  const map = adapterNotionBlockMap(await notionAPI.getPage(configId))
  const block = map.block[configId] || map.block[configId.replace(/-/g, '')]
  const content = normalizePageBlock(block?.value)?.content
  if (!content) throw new Error('Notion website configuration is unavailable')
  const config = parseConfigFromPage(map, content)
  if (!config)
    throw new Error('Notion website configuration table is unavailable')
  const site = Object.fromEntries(
    Object.entries(configGroups).map(([key, fallback]) => [
      key,
      mergeShape(fallback, objectValue(config[key]), true)
    ])
  )
  const legacy = objectValue(config.REBATE_DATA)
  const extraPlatforms = Object.entries(config)
    .filter(
      ([key]) =>
        key.startsWith('网站编辑｜') &&
        !configGroups[key] &&
        !Object.values(platformConfigKeys).includes(key)
    )
    .map(([key, value]) => {
      const editable = objectValue(value)
      const id = String(editable.路径 || '')
      if (
        !/^[a-z0-9][a-z0-9-]{0,39}$/.test(id) ||
        exchanges.some(item => item.id === id)
      )
        return null
      return {
        id,
        configKey: key,
        name: editable.名称 || id,
        english: editable.英文名 || id.toUpperCase(),
        mark: editable.图标文字 || id[0].toUpperCase(),
        color: '#4358e8',
        tag: '交易平台',
        description: '',
        official: ''
      }
    })
    .filter(Boolean)
  const uniquePlatforms = [...exchanges, ...extraPlatforms].filter(
    (item, index, items) =>
      items.findIndex(other => other.id === item.id) === index
  )
  const platforms = uniquePlatforms.map(item => {
    const previous = objectValue(legacy[item.id])
    const base = {
      ...platformDefaults(item),
      返佣比例: previous.rate || '',
      邀请码: previous.code || '',
      专属注册链接: previous.referralUrl || ''
    }
    const configured = objectValue(
      config[item.configKey || platformConfigKeys[item.id]]
    )
    if (
      configured.返佣比例 === undefined &&
      configured.永久返佣比例 !== undefined
    )
      configured.返佣比例 = configured.永久返佣比例
    const editable = mergeShape(base, configured, true)
    return {
      ...item,
      ...editable,
      name: editable.名称 || item.name,
      english: editable.英文名,
      mark: editable.图标文字,
      color: editable.图标底色,
      tag: editable.标签,
      description: editable.卡片介绍,
      rate: editable.返佣比例,
      code: editable.邀请码,
      referralUrl: safeHref(editable.专属注册链接),
      official: safeHref(editable.官网链接)
    }
  })
  const order = site['网站编辑｜08 颜色与布局'].卡片显示顺序
  platforms.sort((a, b) => {
    const ai = order.indexOf(a.id),
      bi = order.indexOf(b.id)
    return (ai < 0 ? 100 : ai) - (bi < 0 ? 100 : bi)
  })
  return { site, exchanges: platforms }
}

export async function loadRebateData(locale) {
  return (await loadRebateSite(locale)).exchanges
}

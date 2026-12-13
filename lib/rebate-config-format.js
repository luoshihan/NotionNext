// Plain text deliberately avoids JSON punctuation and indentation requirements.
export const editorHeading = '# 网站内容编辑（简明版）'
const forbidden = new Set(['__proto__', 'constructor', 'prototype'])

export function parseEditorValue(raw) {
  if (typeof raw !== 'string') return raw || {}
  if (!raw.trimStart().startsWith(editorHeading)) return JSON.parse(raw)
  const result = {}
  let target = result
  let previousField = null
  for (const original of raw.split(/\r?\n/)) {
    const line = original.replace(/[\u200B\uFEFF]/g, '').trim()
    if (!line || line.startsWith('#')) continue
    const section = line.match(/^【(.+)】$/)
    if (section) {
      target = result
      previousField = null
      if (section[1] === '基本设置') continue
      const parts = section[1].split(' / ').flatMap(part => {
        const indexed = part.match(/^(.*?) (\d+)$/)
        return indexed ? [indexed[1], Number(indexed[2]) - 1] : [part]
      })
      if (parts.some(part => forbidden.has(String(part))))
        throw new Error('Invalid editor field')
      for (let i = 0; i < parts.length; i++) {
        const key = parts[i]
        if (typeof key === 'number' && (key < 0 || key > 99))
          throw new Error('Editor list index must be between 1 and 100')
        target[key] ??= typeof parts[i + 1] === 'number' ? [] : {}
        target = target[key]
      }
      continue
    }
    const field = line.match(/^([^：]+)：(.*)$/)
    if (!field && previousField && typeof target[previousField] === 'string') {
      target[previousField] += `\n${line}`
      continue
    }
    if (!field || forbidden.has(field[1]))
      throw new Error(`无法识别编辑行：${line.slice(0, 60)}`)
    const key = field[1].trim()
    previousField = key
    const value = field[2].trim()
    if (key === '列表') {
      // Lists use one item per numbered line, so URLs and commas stay literal.
      target.__list = value === '空' ? [] : [value]
    } else if (/^第\d+项$/.test(key)) {
      ;(target.__list ||= []).push(value.replaceAll('↵', '\n'))
    } else {
      target[key] =
        value === '是'
          ? true
          : value === '否'
            ? false
            : value.replaceAll('↵', '\n')
    }
  }
  function unwrap(value) {
    if (Array.isArray(value)) return value.filter(Boolean).map(unwrap)
    if (value && typeof value === 'object') {
      if (Array.isArray(value.__list)) return value.__list
      return Object.fromEntries(
        Object.entries(value).map(([k, v]) => [k, unwrap(v)])
      )
    }
    return value
  }
  return unwrap(result)
}

export function formatEditorValue(value) {
  const blocks = [editorHeading]
  function visit(object, path = []) {
    const lines = [`【${path.join(' / ') || '基本设置'}】`]
    if (
      Array.isArray(object) &&
      !object.some(item => item && typeof item === 'object')
    ) {
      if (!object.length) lines.push('列表：空')
      object.forEach((item, i) =>
        lines.push(`第${i + 1}项：${String(item).replaceAll('\n', '↵')}`)
      )
    } else {
      for (const [key, item] of Object.entries(object)) {
        if (item === null || typeof item === 'object') continue
        lines.push(
          `${key}：${typeof item === 'boolean' ? (item ? '是' : '否') : String(item).replaceAll('\n', '↵')}`
        )
      }
    }
    if (lines.length > 1) blocks.push(lines.join('\n'))
    for (const [key, item] of Object.entries(object)) {
      if (!item || typeof item !== 'object') continue
      if (
        Array.isArray(item) &&
        item.some(entry => entry && typeof entry === 'object')
      ) {
        item.forEach((entry, i) => visit(entry, [...path, `${key} ${i + 1}`]))
      } else visit(item, [...path, key])
    }
  }
  visit(value)
  return blocks.join('\n\n')
}

export function emptyEditorShape(value) {
  if (Array.isArray(value)) return []
  if (value && typeof value === 'object')
    return Object.fromEntries(
      Object.entries(value).map(([k, v]) => [k, emptyEditorShape(v)])
    )
  return typeof value === 'boolean'
    ? false
    : typeof value === 'number'
      ? value
      : ''
}

import { fetchGlobalAllData } from '@/lib/db/SiteDataApi'
import { exchanges } from './rebate-data'

// A checked REBATE_DATA row in Notion's configuration table can override
// rates, invitation codes and referral URLs without another code deployment.
export async function loadRebateData(locale) {
  const data = await fetchGlobalAllData({ from: 'rebate', locale })
  const raw = data?.NOTION_CONFIG?.REBATE_DATA
  let overrides = {}
  try {
    overrides = typeof raw === 'string' ? JSON.parse(raw) : raw || {}
  } catch {
    console.warn('REBATE_DATA must be valid JSON')
  }
  if (!overrides || typeof overrides !== 'object' || Array.isArray(overrides))
    overrides = {}
  return exchanges.map(item => {
    const value = overrides[item.id] || {}
    let referralUrl = ''
    try {
      const url = new URL(value.referralUrl)
      if (url.protocol === 'https:') referralUrl = url.href
    } catch {
      // An absent or invalid referral URL keeps the registration CTA hidden.
    }
    return {
      ...item,
      rate: typeof value.rate === 'string' ? value.rate : '',
      code: typeof value.code === 'string' ? value.code : '',
      referralUrl
    }
  })
}

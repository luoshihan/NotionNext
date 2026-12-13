import RebateSite from '@/components/RebateSite'
import { loadRebateSite } from '@/lib/rebate-server'
import { accountGuideKeys } from '@/lib/rebate-editor'

export function getStaticPaths() {
  return {
    paths: Object.keys(accountGuideKeys).map(exchange => ({
      params: { exchange }
    })),
    fallback: 'blocking'
  }
}

export async function getStaticProps({ params }) {
  const data = await loadRebateSite()
  const exchange = data.exchanges.find(item => item.id === params.exchange)
  if (
    !exchange ||
    !accountGuideKeys[exchange.id] ||
    !data.site[accountGuideKeys[exchange.id]]?.方法.some(item => item.显示方法)
  )
    return { notFound: true, revalidate: 30 }
  return {
    props: { ...data, exchange, accountGuidePage: true },
    revalidate: 30
  }
}

RebateSite.standalone = true
export default RebateSite

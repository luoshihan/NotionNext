import RebateSite from '@/components/RebateSite'
import { loadRebateSite } from '@/lib/rebate-server'
import { downloadConfigKeys } from '@/lib/rebate-editor'

export function getStaticPaths() {
  return {
    paths: Object.keys(downloadConfigKeys).map(exchange => ({
      params: { exchange }
    })),
    fallback: 'blocking'
  }
}

export async function getStaticProps({ params }) {
  const data = await loadRebateSite()
  const exchange = data.exchanges.find(
    item => item.id === params.exchange && item.显示卡片
  )
  if (!exchange || !data.site[downloadConfigKeys[exchange.id]]?.显示此区域)
    return { notFound: true, revalidate: 30 }
  return { props: { ...data, exchange, downloadPage: true }, revalidate: 30 }
}

RebateSite.standalone = true
export default RebateSite

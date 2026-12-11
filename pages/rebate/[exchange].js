import RebateSite from '@/components/RebateSite'
import { exchanges } from '@/lib/rebate-data'
import { loadRebateSite } from '@/lib/rebate-server'
export function getStaticPaths() {
  return {
    paths: exchanges.map(item => ({ params: { exchange: item.id } })),
    fallback: 'blocking'
  }
}
export async function getStaticProps({ params, locale }) {
  const data = await loadRebateSite(locale)
  const exchange = data.exchanges.find(
    item => item.id === params.exchange && item.显示卡片
  )
  if (!exchange) return { notFound: true, revalidate: 30 }
  return {
    props: {
      ...data,
      exchange
    },
    revalidate: 30
  }
}
RebateSite.standalone = true
export default RebateSite

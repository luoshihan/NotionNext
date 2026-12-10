import RebateSite from '@/components/RebateSite'
import { exchanges } from '@/lib/rebate-data'
import { loadRebateData } from '@/lib/rebate-server'
export function getStaticPaths() {
  return {
    paths: exchanges.map(item => ({ params: { exchange: item.id } })),
    fallback: false
  }
}
export async function getStaticProps({ params, locale }) {
  const platforms = await loadRebateData(locale)
  return {
    props: { exchange: platforms.find(item => item.id === params.exchange) },
    revalidate: 60
  }
}
RebateSite.standalone = true
export default RebateSite

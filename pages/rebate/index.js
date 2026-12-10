import RebateSite from '@/components/RebateSite'
import { loadRebateData } from '@/lib/rebate-server'
export async function getStaticProps({ locale }) {
  return { props: { exchanges: await loadRebateData(locale) }, revalidate: 60 }
}
RebateSite.standalone = true
export default RebateSite

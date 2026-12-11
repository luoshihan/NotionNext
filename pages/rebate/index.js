import RebateSite from '@/components/RebateSite'
import { loadRebateSite } from '@/lib/rebate-server'
export async function getStaticProps({ locale }) {
  return { props: await loadRebateSite(locale), revalidate: 30 }
}
RebateSite.standalone = true
export default RebateSite

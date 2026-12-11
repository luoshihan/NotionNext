import RebateSite from '@/components/RebateSite'
import { loadRebateSite } from '@/lib/rebate-server'

export async function getStaticProps() {
  return {
    props: { ...(await loadRebateSite()), communityPage: true },
    revalidate: 30
  }
}
RebateSite.standalone = true
export default RebateSite

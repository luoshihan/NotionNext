// Only publish verified, owner-supplied referral details here.
export const exchanges = [
  {
    id: 'binance',
    name: '币安',
    english: 'Binance',
    mark: 'B',
    color: '#f3ba2f',
    tag: '全球交易平台',
    description: '集中查看注册入口、手续费权益和使用教程。',
    official: 'https://www.binance.com/'
  },
  {
    id: 'okx',
    name: '欧易',
    english: 'OKX',
    mark: 'O',
    color: '#191919',
    tag: '交易与 Web3',
    description: '了解交易账户、Web3 钱包与注册注意事项。',
    official: 'https://www.okx.com/'
  },
  {
    id: 'bybit',
    name: 'Bybit',
    english: 'Bybit',
    mark: 'Y',
    color: '#d89a27',
    tag: '现货与衍生品',
    description: '查看平台介绍、返佣权益及注册核对步骤。',
    official: 'https://www.bybit.com/'
  },
  {
    id: 'bitget',
    name: 'Bitget',
    english: 'Bitget',
    mark: '↗',
    color: '#00aaa7',
    tag: '交易与跟单',
    description: '查看账户注册、手续费优惠与常见问题。',
    official: 'https://www.bitget.com/'
  },
  {
    id: 'gate',
    name: 'Gate',
    english: 'Gate',
    mark: 'G',
    color: '#2454e6',
    tag: '数字资产平台',
    description: '汇总平台入口、活动说明与新手使用指南。',
    official: 'https://www.gate.com/'
  },
  {
    id: 'htx',
    name: 'HTX',
    english: 'HTX',
    mark: 'H',
    color: '#3154d6',
    tag: '数字资产平台',
    description: '了解平台入口、注册流程与返佣适用条件。',
    official: 'https://www.htx.com/'
  }
].map(item => ({ ...item, rate: '', code: '', referralUrl: '' }))

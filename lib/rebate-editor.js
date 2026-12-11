// These groups also generate the editable Notion configuration rows.
export const configGroups = {
  '网站编辑｜01 品牌与导航': {
    站点名称: '泉哥带你飞',
    品牌标记: '泉',
    品牌图片: '',
    英文标记: 'REBATE GUIDE',
    页面标题: '交易所返佣导航',
    页面描述: '交易所返佣导航，集中查看平台详情、注册入口与手续费权益说明。',
    导航链接: [
      { 文字: '返佣导航', 链接: '/rebate' },
      { 文字: '博客', 链接: '/blog' },
      { 文字: '常见问题', 链接: '/rebate#faq' }
    ],
    导航按钮文字: '选择交易所 ↗',
    导航按钮链接: '/rebate#exchanges'
  },
  '网站编辑｜02 首页首屏': {
    顶部提示: '交易所入口 · 返佣指南 · 持续更新',
    标题第一行: '每一笔手续费，',
    标题第二行: '都值得认真对待。',
    介绍: '选平台、查权益、看教程。把注册前需要的信息，放在一起。',
    按钮文字: '查看交易所',
    按钮链接: '#exchanges',
    数据栏: [
      { 数值: '06', 说明: '主流交易平台' },
      { 数值: '一站式', 说明: '注册与权益指南' },
      { 数值: '持续更新', 说明: '平台与权益信息' }
    ],
    显示右侧装饰: true,
    装饰符号: '↗',
    装饰文字: 'MAKE EVERY\nTRADE COUNT.'
  },
  '网站编辑｜03 卡片区域': {
    英文标题: 'CHOOSE YOUR PLATFORM',
    标题: '选交易所，查返佣详情',
    介绍: '点击卡片，查看注册指南与平台入口。',
    右侧标记: '6 PLATFORMS ↙',
    权益标签: '返佣权益',
    卡片按钮文字: '查看详情与注册教程',
    英文名占位: 'EXCHANGE'
  },
  '网站编辑｜04 老账号区域': {
    显示此区域: true,
    英文标题: 'ALREADY HAVE AN ACCOUNT?',
    标题: '账号早就注册了？',
    介绍: '先了解账号换绑与权益核对规则，再决定下一步。',
    快捷链接: [
      { 文字: '币安账号指南', 链接: '/rebate/binance' },
      { 文字: '欧易账号指南', 链接: '/rebate/okx' },
      { 文字: 'Bybit账号指南', 链接: '/rebate/bybit' }
    ]
  },
  '网站编辑｜05 常见问题': {
    显示此区域: true,
    英文标题: 'GOOD TO KNOW',
    标题: '常见问题',
    问答: [
      {
        问题: '如何确认返佣已经生效？',
        回答: '请在注册页面和账户权益页面核对邀请关系、优惠比例及适用交易类型，最终以平台显示为准。'
      },
      {
        问题: '为什么比例显示“待配置”？',
        回答: '本站仅展示站主确认的专属权益，尚未填写的信息显示为待配置。'
      },
      {
        问题: '返佣与手续费折扣有什么区别？',
        回答: '两者可能采用不同的计算方式、适用条件与结算周期，需要分别查看对应活动条款。'
      }
    ]
  },
  '网站编辑｜06 详情页按钮': {
    返回按钮文字: '← 返回交易所导航',
    返回按钮链接: '/rebate',
    平台指南后缀: '平台指南',
    权益标题: '专属权益',
    比例标签: '返佣比例',
    邀请码标签: '邀请码',
    未填写提示: '待配置',
    复制按钮文字: '复制',
    复制成功文字: '已复制',
    注册按钮文字: '前往注册 ↗',
    链接未填写提示: '专属返佣链接待配置',
    官网按钮文字: '访问平台官网 ↗',
    官网说明: '官网普通入口不代表已绑定本站返佣。'
  },
  '网站编辑｜07 页脚': {
    名称: '泉哥带你飞',
    简介: '交易所返佣导航 · 让信息更清晰',
    说明: '内容仅供参考，不构成投资建议。平台服务及活动条件以官方说明为准。',
    版权文字: '泉哥带你飞 · Powered by Notion & Next.js',
    显示年份: true,
    友情链接: [{ 文字: '返佣导航', 链接: '/rebate' }]
  },
  '网站编辑｜08 颜色与布局': {
    主色: '#4358e8',
    背景色: '#f8f9fc',
    正文字色: '#172032',
    次要字色: '#778092',
    桌面卡片列数: 3,
    卡片圆角: 17,
    卡片显示顺序: ['binance', 'okx', 'bybit', 'bitget', 'gate', 'htx']
  }
}

export const platformConfigKeys = {
  binance: '网站编辑｜币安 Binance',
  okx: '网站编辑｜欧易 OKX',
  bybit: '网站编辑｜Bybit',
  bitget: '网站编辑｜Bitget',
  gate: '网站编辑｜Gate',
  htx: '网站编辑｜HTX'
}

export function platformDefaults(item) {
  return {
    显示卡片: true,
    名称: item.name,
    英文名: item.english,
    图标文字: item.mark,
    图标图片: '',
    图标底色: item.color,
    标签: item.tag,
    卡片介绍: item.description,
    返佣比例: '',
    邀请码: '',
    专属注册链接: '',
    官网链接: item.official,
    详情页标题: `${item.name}返佣与注册指南`,
    详情页介绍: item.description,
    教程标题: '注册前，先核对权益',
    教程介绍:
      '返佣比例、邀请码及活动条件以平台确认的信息为准。请在注册前核对页面所列权益与平台活动说明。',
    注册步骤: [
      {
        标题: '查看适用条件',
        内容: '先核对所在地区、账户资格、交易类型和活动有效期。'
      },
      {
        标题: '核对邀请信息',
        内容: '注册前查看邀请码与手续费优惠提示，确认与活动说明一致。'
      },
      { 标题: '完成注册验证', 内容: '按平台指引完成账户注册和必要验证。' },
      { 标题: '检查账户权益', 内容: '在账户内核对实际生效的返佣或手续费优惠。' }
    ],
    说明段落: [
      {
        标题: '已有账号，可以换绑吗？',
        内容: '能否换绑与账号状态、原邀请关系及平台当前规则有关。请先联系平台官方客服确认适用条件。'
      },
      {
        标题: '现货与合约权益一样吗？',
        内容: '不同交易类型可能适用不同活动条款，请分别核对费率、计算方式和返还周期。'
      }
    ],
    相关链接: [{ 文字: '返回交易所导航', 链接: '/rebate' }]
  }
}

export function safeHref(value) {
  if (typeof value !== 'string') return ''
  if (/[\\\u0000-\u0020]/.test(value)) return ''
  if (/^\/(?!\/)/.test(value) || value.startsWith('#')) return value
  try {
    const url = new URL(value)
    return url.protocol === 'https:' ? url.href : ''
  } catch {
    return ''
  }
}

export function mergeShape(base, value) {
  if (Array.isArray(base))
    return Array.isArray(value)
      ? value
          .slice(0, 100)
          .map(item => (base.length ? mergeShape(base[0], item) : item))
      : base
  if (base && typeof base === 'object')
    return Object.fromEntries(
      Object.entries(base).map(([key, fallback]) => [
        key,
        mergeShape(fallback, value?.[key])
      ])
    )
  return typeof value === typeof base ? value : base
}

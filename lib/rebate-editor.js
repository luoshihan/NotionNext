// These groups also generate the editable Notion configuration rows.
export function accountGuideDefaults(name) {
  return {
    页面标题: `${name}换绑教程`,
    标题: '换绑教程',
    介绍: '已注册但没填邀请码？选择一种方式，查看适用条件和操作步骤。',
    适用条件标题: '适合人群',
    步骤标题: '操作步骤',
    空白提示: '暂无已启用的方法，请联系站主补充。',
    方法: [
      [
        '官方补绑入口',
        '补填邀请信息',
        '先确认现有账号是否支持补填推荐码。',
        '#2563eb'
      ],
      [
        '老用户召回',
        '老账号',
        '核对账号是否符合平台当前召回活动条件。',
        '#16a34a'
      ],
      [
        '邀请关系调整',
        '无需重开',
        '向官方客服确认是否支持调整邀请关系。',
        '#2563eb'
      ],
      [
        '重新注册咨询',
        '先核对资格',
        '先了解账号和实名认证规则，再决定是否重新注册。',
        '#d97706'
      ],
      [
        '账号注销咨询',
        '谨慎操作',
        '向官方客服核对注销影响及重新注册条件。',
        '#059669'
      ]
    ].map(([标题, 标签, 简介, 标签颜色]) => ({
      显示方法: true,
      标题,
      标签,
      标签颜色,
      简介,
      适用条件: [
        '已有账号，想核对邀请码或邀请关系',
        '具体资格与限制需由平台确认'
      ],
      步骤: [
        {
          标题: '核对账号状态',
          内容: '在平台官方 App 或官网查看邀请关系；如不清楚，可向官方客服咨询。',
          链接文字: '',
          链接: ''
        },
        {
          标题: '确认适用条件',
          内容: '告知客服账号注册情况，确认该方式是否适用，以及需要哪些材料。',
          链接文字: '',
          链接: ''
        },
        {
          标题: '核对邀请码与结果',
          内容: '本站配置的邀请码为 {邀请码}。如平台确认支持，请按官方指引操作，完成后核对邀请关系与权益。',
          链接文字: '',
          链接: ''
        }
      ],
      提示: '教程内容和专用入口待站主补充。请以平台当前规则及客服答复为准；不要直接注销或重开账号。',
      按钮文字: '查看平台官方入口 →',
      按钮链接: '',
      使用官网入口: true
    }))
  }
}

export const accountGuideKeys = {
  binance: '网站编辑｜14 币安换绑教程',
  okx: '网站编辑｜15 OKX换绑教程',
  bitget: '网站编辑｜16 Bitget换绑教程',
  gate: '网站编辑｜17 Gate换绑教程',
  htx: '网站编辑｜18 HTX换绑教程',
  weex: '网站编辑｜19 WEEX换绑教程',
  bybit: '网站编辑｜20 Bybit注册与U卡教程'
}

export const downloadConfigKeys = {
  binance: '网站编辑｜21 币安APP下载',
  okx: '网站编辑｜22 OKX APP下载',
  bitget: '网站编辑｜23 Bitget APP下载',
  gate: '网站编辑｜24 Gate APP下载',
  htx: '网站编辑｜25 HTX APP下载',
  weex: '网站编辑｜26 WEEX APP下载'
}

export function downloadDefaults(name) {
  return {
    显示此区域: true,
    页面标题: `${name} APP 下载与安装`,
    注册按钮文字: `打开 ${name} 注册页面`,
    标题: `📱 下载 ${name} App`,
    介绍: '注册时请核对邀请码 {邀请码}，再选择下方下载方式安装 App。',
    专属方式标题: '方式一：专属 APK 下载',
    安卓按钮文字: '⬇️ 安卓 / 华为：下载专属 APK',
    专属APK链接: '',
    待配置提示: '专属 APK 链接待配置',
    苹果按钮文字: '',
    苹果链接: '',
    苹果教程内容: '',
    安装说明: '下载安装前核对来源和版本；邀请码及实际权益请在注册页面确认。',
    教程按钮文字: '',
    教程链接: '',
    官网方式标题: '方式二：官网下载',
    官网说明:
      '前往平台官网下载页，根据设备选择 Android 或 iPhone 版本。官网下载与专属 APK 是两种独立方式，注册时请核对邀请码。',
    官网按钮文字: '前往官网下载页面 ↗',
    官网下载链接: '',
    强调色: '#f5a000'
  }
}

export const configGroups = {
  ...Object.fromEntries(
    Object.entries(downloadConfigKeys).map(([id, key]) => [
      key,
      downloadDefaults(id === 'binance' ? '币安 Binance' : id.toUpperCase())
    ])
  ),
  [accountGuideKeys.bybit]: accountGuideDefaults('Bybit'),
  [accountGuideKeys.binance]: accountGuideDefaults('币安'),
  [accountGuideKeys.okx]: accountGuideDefaults('OKX'),
  [accountGuideKeys.bitget]: accountGuideDefaults('Bitget'),
  [accountGuideKeys.gate]: accountGuideDefaults('Gate'),
  [accountGuideKeys.htx]: accountGuideDefaults('HTX'),
  [accountGuideKeys.weex]: accountGuideDefaults('WEEX'),
  '网站编辑｜01 品牌与导航': {
    站点名称: '泉哥带你飞',
    品牌标记: '泉',
    品牌图片: '',
    英文标记: 'REBATE GUIDE',
    页面标题: '交易所返佣导航',
    页面描述: '交易所返佣导航，集中查看平台详情、注册入口与手续费权益说明。',
    导航链接: [
      { 文字: '返佣/交易所注册', 链接: '/rebate#exchanges' },
      { 文字: '交易所下载', 链接: '/rebate#app-downloads' },
      { 文字: '社群', 链接: '/rebate#communities' },
      { 文字: '去中心化交易所 & 链上工具', 链接: '/rebate#onchain-tools' },
      { 文字: '博客', 链接: '/blog' }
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
  '网站编辑｜09 APP下载导航': {
    显示此区域: true,
    标题: 'APP 下载',
    介绍: '选择平台，前往官方下载页面，按设备选择安装方式。',
    卡片: [
      ['binance', '币安 APP', 'https://www.binance.com/en/download'],
      ['okx', 'OKX APP', 'https://www.okx.com/download'],
      ['bitget', 'Bitget APP', 'https://www.bitget.com/download'],
      ['gate', 'Gate APP', 'https://www.gate.com/appdownload'],
      ['htx', 'HTX APP', 'https://www.htx.com/en-us/download#exchange'],
      ['weex', 'WEEX APP', 'https://www.weex.com/download']
    ].map(([平台路径, 标题, 链接]) => ({
      显示卡片: true,
      平台路径,
      标题,
      标签: '官方下载',
      图标图片: '',
      图标文字: '',
      图标底色: '',
      说明列表: ['查看可用设备版本', '按官网提示下载与安装'],
      按钮文字: '前往下载页面',
      链接
    }))
  },
  '网站编辑｜10 已注册账号导航': {
    显示此区域: true,
    标题: '已注册但没填邀请码？',
    介绍: '选择平台，查看已有账号的邀请关系核对与处理说明。',
    卡片: [
      ['binance', '币安账号指南'],
      ['okx', 'OKX账号指南'],
      ['bitget', 'Bitget账号指南']
    ].map(([平台路径, 标题]) => ({
      显示卡片: true,
      平台路径,
      标题,
      标签: '已有账号',
      图标图片: '',
      图标文字: '',
      图标底色: '',
      说明列表: [
        '核对当前邀请关系',
        '了解账号适用条件',
        '联系平台官方客服确认'
      ],
      按钮文字: '查看处理指南',
      链接: `/account-help/${平台路径}`
    }))
  },
  '网站编辑｜11 社群导航': {
    显示此区域: true,
    标题: '社群',
    介绍: '交流、资讯与联系方式，选择卡片查看社群入口。',
    卡片: [
      [
        '公开交流群',
        '交流讨论',
        '与社区成员交流，分享学习与使用经验。',
        '聊',
        '#4358e8'
      ],
      ['资讯频道', '资讯动态', '查看社群频道及内容更新入口。', '讯', '#219ad6'],
      [
        '联系站主',
        '联系方式',
        '查看微信、QQ及其他社交平台联系方式。',
        '联',
        '#20b77a'
      ]
    ].map(([标题, 标签, 说明, 图标文字, 图标底色]) => ({
      显示卡片: true,
      平台路径: '',
      标题,
      标签,
      图标图片: '',
      图标文字,
      图标底色,
      说明列表: [说明],
      按钮文字: '查看社群与联系方式',
      链接: '/community#contacts'
    }))
  },
  '网站编辑｜12 链上工具导航': {
    显示此区域: true,
    标题: '去中心化交易所 & 链上工具',
    介绍: '常用链上平台与数据工具入口。',
    卡片: [
      [
        'Hyperliquid',
        '去中心化交易所',
        '查看平台及市场信息',
        'H',
        '#287e77',
        'https://app.hyperliquid.xyz/'
      ],
      [
        'Uniswap',
        '去中心化交易所',
        '查看代币兑换与流动性入口',
        'U',
        '#e4479c',
        'https://app.uniswap.org/'
      ],
      [
        'DefiLlama',
        '链上数据工具',
        '查看公开的 DeFi 数据与协议信息',
        'D',
        '#3265cc',
        'https://defillama.com/'
      ]
    ].map(([标题, 标签, 说明, 图标文字, 图标底色, 链接]) => ({
      显示卡片: true,
      平台路径: '',
      标题,
      标签,
      图标图片: '',
      图标文字,
      图标底色,
      说明列表: [说明],
      按钮文字: '打开平台',
      链接
    }))
  },
  '网站编辑｜13 社群联系方式页面': {
    页面标题: '社群与联系方式',
    标题: '泉哥带你飞的社群',
    介绍: '公开社群、内容更新与联系方式。',
    联系方式标题: '联系方式 & 公开社群',
    待配置提示: '联系方式待配置',
    复制按钮文字: '点击复制 ID',
    复制成功文字: '已复制',
    二维码按钮文字: '显示二维码',
    卡片: [
      ['推特/X', '关注内容与动态', 'X', '#161616'],
      ['Telegram', '社群交流入口', 'T', '#219ad6'],
      ['资讯频道', '查看社群资讯与更新', 'T', '#219ad6'],
      ['微信', '复制微信号或扫描二维码', '微', '#07bc60'],
      ['QQ群', '复制群号，搜索加入', 'Q', '#16afe4'],
      ['微博', '查看内容更新', '博', '#ef334d'],
      ['小红书', '查看分享内容', '红', '#ff2442'],
      ['商务合作', '联系站主沟通合作事宜', '合', '#4358e8']
    ].map(([标题, 说明, 图标文字, 图标底色]) => ({
      显示卡片: true,
      标题,
      说明,
      账号: '',
      链接: '',
      复制内容: '',
      图标文字,
      图标底色,
      图标图片: '',
      二维码图片: '',
      按钮文字: '点击卡片打开'
    }))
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

export function mergeShape(base, value, clearMissing = false) {
  if (Array.isArray(base))
    return Array.isArray(value)
      ? value
          .slice(0, 100)
          .map(item =>
            base.length ? mergeShape(base[0], item, clearMissing) : item
          )
      : clearMissing
        ? []
        : base
  if (base && typeof base === 'object')
    return Object.fromEntries(
      Object.entries(base).map(([key, fallback]) => [
        key,
        mergeShape(fallback, value?.[key], clearMissing)
      ])
    )
  if (
    typeof base === 'number' &&
    typeof value === 'string' &&
    value.trim() &&
    Number.isFinite(Number(value))
  )
    return Number(value)
  return typeof value === typeof base
    ? value
    : clearMissing
      ? typeof base === 'boolean'
        ? false
        : typeof base === 'number'
          ? base
          : ''
      : base
}

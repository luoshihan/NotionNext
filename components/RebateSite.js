import Head from 'next/head'
import Link from 'next/link'
import { useState } from 'react'
import { exchanges as defaultExchanges } from '@/lib/rebate-data'
import styles from './RebateSite.module.css'

export default function RebateSite({ exchange, exchanges = defaultExchanges }) {
  const [copied, setCopied] = useState(false)
  async function copyCode() {
    try {
      await navigator.clipboard.writeText(exchange.code)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }
  return (
    <div className={styles.site}>
      <Head>
        <title>
          {`${exchange ? `${exchange.name}返佣与注册指南` : '交易所返佣导航'} · 泉哥带你飞`}
        </title>
        <meta
          name='description'
          content='交易所返佣导航，集中查看平台详情、注册入口与手续费权益说明。'
        />
      </Head>
      <header className={styles.header}>
        <Link href='/' className={styles.brand}>
          <span className={styles.brandIcon}>泉</span>泉哥带你飞
          <span className={styles.brandTag}>REBATE GUIDE</span>
        </Link>
        <nav>
          <Link href='/rebate'>返佣导航</Link>
          <Link href='/blog'>博客</Link>
          <Link href='/rebate#faq'>常见问题</Link>
        </nav>
        <Link className={styles.navButton} href='/rebate#exchanges'>
          选择交易所 ↗
        </Link>
      </header>
      <main className={styles.main}>
        {exchange ? (
          <>
            <Link className={styles.back} href='/rebate'>
              ← 返回交易所导航
            </Link>
            <section className={styles.detailHero}>
              <span
                className={styles.logo}
                style={{ background: exchange.color }}
              >
                {exchange.mark}
              </span>
              <div>
                <span className={styles.eyebrow}>
                  {exchange.english} · 平台指南
                </span>
                <h1>{exchange.name}返佣与注册指南</h1>
                <p>{exchange.description}</p>
              </div>
            </section>
            <div className={styles.detailGrid}>
              <article className={styles.article}>
                <h2>注册前，先核对权益</h2>
                <p>
                  返佣比例、邀请码及活动条件以平台确认的信息为准。请在注册前核对页面所列权益与平台活动说明。
                </p>
                <div className={styles.steps}>
                  {[
                    '查看适用条件',
                    '核对邀请信息',
                    '完成注册验证',
                    '检查账户权益'
                  ].map((title, i) => (
                    <div key={title}>
                      <span>0{i + 1}</span>
                      <div>
                        <h3>{title}</h3>
                        <p>
                          {
                            [
                              '先核对所在地区、账户资格、交易类型和活动有效期。',
                              '注册前查看邀请码与手续费优惠提示，确认与活动说明一致。',
                              '按平台指引完成账户注册和必要验证。',
                              '在账户内核对实际生效的返佣或手续费优惠。'
                            ][i]
                          }
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
                <h2>已有账号，可以换绑吗？</h2>
                <p>
                  能否换绑与账号状态、原邀请关系及平台当前规则有关。请先联系平台官方客服确认适用条件。
                </p>
                <h2>现货与合约权益一样吗？</h2>
                <p>
                  不同交易类型可能适用不同活动条款，请分别核对费率、计算方式和返还周期。
                </p>
              </article>
              <aside className={styles.aside}>
                <span className={styles.eyebrow}>专属权益</span>
                <h2>{exchange.name}</h2>
                <div className={styles.rate}>
                  {exchange.rate || '待配置'}
                  <small>返佣比例</small>
                </div>
                <div className={styles.code}>
                  邀请码 <strong>{exchange.code || '待配置'}</strong>
                  {exchange.code && (
                    <button
                      onClick={() => {
                        void copyCode()
                      }}
                    >
                      {copied ? '已复制' : '复制'}
                    </button>
                  )}
                </div>
                {exchange.referralUrl ? (
                  <a
                    className={styles.primary}
                    href={exchange.referralUrl}
                    target='_blank'
                    rel='noopener noreferrer sponsored'
                  >
                    前往注册 ↗
                  </a>
                ) : (
                  <p className={styles.pending}>专属返佣链接待配置</p>
                )}
                <a
                  className={styles.secondary}
                  href={exchange.official}
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  访问平台官网 ↗
                </a>
                <small>官网普通入口不代表已绑定本站返佣。</small>
              </aside>
            </div>
          </>
        ) : (
          <>
            <section className={styles.hero}>
              <div className={styles.pill}>
                <span /> 交易所入口 · 返佣指南 · 持续更新
              </div>
              <h1>
                每一笔手续费，
                <br />
                <em>都值得认真对待。</em>
              </h1>
              <p>
                选平台、查权益、看教程。
                <br className={styles.mobileBreak} />
                把注册前需要的信息，放在一起。
              </p>
              <a className={styles.primary} href='#exchanges'>
                查看交易所 <span>↓</span>
              </a>
              <div className={styles.stats}>
                <div>
                  <strong>06</strong>
                  <span>主流交易平台</span>
                </div>
                <div>
                  <strong>一站式</strong>
                  <span>注册与权益指南</span>
                </div>
                <div>
                  <strong>持续更新</strong>
                  <span>平台与权益信息</span>
                </div>
              </div>
              <div className={styles.orb} aria-hidden='true'>
                <span>↗</span>
                <small>
                  MAKE EVERY
                  <br />
                  TRADE COUNT.
                </small>
              </div>
            </section>
            <section id='exchanges' className={styles.section}>
              <div className={styles.sectionHead}>
                <div>
                  <span className={styles.eyebrow}>CHOOSE YOUR PLATFORM</span>
                  <h2>选交易所，查返佣详情</h2>
                  <p>点击卡片，查看注册指南与平台入口。</p>
                </div>
                <span className={styles.count}>6 PLATFORMS ↙</span>
              </div>
              <div className={styles.cards}>
                {exchanges.map(item => (
                  <Link
                    className={styles.card}
                    key={item.id}
                    href={`/rebate/${item.id}`}
                  >
                    <div className={styles.cardTop}>
                      <span
                        className={styles.logo}
                        style={{ background: item.color }}
                      >
                        {item.mark}
                      </span>
                      <span className={styles.tag}>{item.tag}</span>
                    </div>
                    <h3>
                      {item.name}
                      <small>
                        {item.english !== item.name ? item.english : 'EXCHANGE'}
                      </small>
                    </h3>
                    <p>{item.description}</p>
                    <div className={styles.cardRate}>
                      <span>返佣权益</span>
                      <strong>{item.rate || '待配置'}</strong>
                    </div>
                    <div className={styles.cardLink}>
                      查看详情与注册教程 <span>↗</span>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
            <section className={styles.help}>
              <div>
                <span className={styles.eyebrow}>ALREADY HAVE AN ACCOUNT?</span>
                <h2>账号早就注册了？</h2>
                <p>先了解账号换绑与权益核对规则，再决定下一步。</p>
              </div>
              <div className={styles.helpLinks}>
                {exchanges.slice(0, 3).map(item => (
                  <Link href={`/rebate/${item.id}`} key={item.id}>
                    {item.name}账号指南 <span>→</span>
                  </Link>
                ))}
              </div>
            </section>
            <section id='faq' className={styles.section}>
              <span className={styles.eyebrow}>GOOD TO KNOW</span>
              <h2>常见问题</h2>
              {[
                [
                  '如何确认返佣已经生效？',
                  '请在注册页面和账户权益页面核对邀请关系、优惠比例及适用交易类型，最终以平台显示为准。'
                ],
                [
                  '为什么比例显示“待配置”？',
                  '本站仅展示站主确认的专属权益。尚未提供的返佣比例、邀请码和推广链接，不会使用参考网站的数据代替。'
                ],
                [
                  '返佣与手续费折扣有什么区别？',
                  '两者可能采用不同的计算方式、适用条件与结算周期，需要分别查看对应活动条款。'
                ]
              ].map(([q, a]) => (
                <details key={q}>
                  <summary>
                    {q}
                    <span>＋</span>
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </section>
          </>
        )}
      </main>
      <footer className={styles.footer}>
        <div>
          <strong>泉哥带你飞</strong>
          <span>交易所返佣导航 · 让信息更清晰</span>
        </div>
        <p>内容仅供参考，不构成投资建议。平台服务及活动条件以官方说明为准。</p>
        <small>
          © {new Date().getFullYear()} 泉哥带你飞 · Powered by Notion & Next.js
        </small>
      </footer>
    </div>
  )
}

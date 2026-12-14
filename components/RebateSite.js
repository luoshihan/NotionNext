import Head from 'next/head'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { exchanges as defaultExchanges } from '@/lib/rebate-data'
import {
  accountGuideKeys,
  downloadConfigKeys,
  configGroups,
  platformDefaults,
  safeHref
} from '@/lib/rebate-editor'
import styles from './RebateSite.module.css'

function SiteLink({ href, children, ...props }) {
  const url = safeHref(href)
  if (!url) return <span {...props}>{children}</span>
  return url.startsWith('/') || url.startsWith('#') ? (
    <Link href={url} {...props}>
      {children}
    </Link>
  ) : (
    <a href={url} target='_blank' rel='noopener noreferrer' {...props}>
      {children}
    </a>
  )
}

function Logo({ item }) {
  const image = safeHref(item.图标图片)
  return (
    <span className={styles.logo} style={{ background: item.color }}>
      {image ? (
        <img src={image} alt={item.name} width='72' height='72' />
      ) : (
        item.mark
      )}
    </span>
  )
}

function NavigationCards({ id, section, exchanges }) {
  if (!section.显示此区域) return null
  const cards = section.卡片.filter(card => card.显示卡片)
  return (
    <section id={id} className={styles.section}>
      <div className={styles.sectionHead}>
        <div>
          <h2>{section.标题}</h2>
          <p>{section.介绍}</p>
        </div>
      </div>
      <div className={styles.cards}>
        {cards.map((card, index) => {
          const platform = exchanges.find(item => item.id === card.平台路径)
          const icon = {
            name: card.标题,
            mark: card.图标文字 || platform?.mark || card.标题.slice(0, 1),
            color: card.图标底色 || platform?.color || '#4358e8',
            图标图片: card.图标图片 || platform?.图标图片 || ''
          }
          return (
            <SiteLink
              href={card.链接}
              key={index}
              className={`${styles.card} ${styles.navigationCard}`}
            >
              <div className={styles.navigationHead}>
                <Logo item={icon} />
                <h3>{card.标题}</h3>
                {card.标签 && <span className={styles.tag}>{card.标签}</span>}
              </div>
              <ul className={styles.navigationList}>
                {card.说明列表.map((text, i) => (
                  <li key={i}>{text}</li>
                ))}
              </ul>
              <div className={styles.navigationAction}>
                {card.按钮文字} <span aria-hidden='true'>→</span>
              </div>
            </SiteLink>
          )
        })}
      </div>
    </section>
  )
}

function DownloadGuide({ config, exchange }) {
  const apk = safeHref(config.专属APK链接)
  const official = safeHref(config.官网下载链接)
  return (
    <>
      <SiteLink className={styles.back} href='/rebate#app-downloads'>
        ← 返回 APP 下载导航
      </SiteLink>
      <h1 className={styles.guideTitle}>{config.页面标题}</h1>
      <section
        className={styles.appDownload}
        style={{ '--download-accent': config.强调色 || '#f5a000' }}
      >
        {config.注册按钮文字 && safeHref(exchange.referralUrl) && (
          <SiteLink
            href={exchange.referralUrl}
            className={styles.downloadPrimary}
          >
            {config.注册按钮文字}
          </SiteLink>
        )}
        <div className={styles.downloadPanel}>
          <h2>{config.专属方式标题}</h2>
          {config.标题 && <h3>{config.标题}</h3>}
          <p className={styles.downloadIntro}>
            {config.介绍.split('{邀请码}').map((part, i) => (
              <span key={i}>
                {i > 0 && <strong>{exchange.code || '待配置'}</strong>}
                {part}
              </span>
            ))}
          </p>
          <div className={styles.downloadActions}>
            {apk ? (
              <SiteLink href={apk} className={styles.downloadPrimary}>
                {config.安卓按钮文字}
              </SiteLink>
            ) : (
              <button type='button' className={styles.downloadPrimary} disabled>
                {config.待配置提示 || '专属 APK 链接待配置'}
              </button>
            )}
            {config.苹果按钮文字 && safeHref(config.苹果链接) && (
              <SiteLink
                href={config.苹果链接}
                className={styles.downloadSecondary}
              >
                {config.苹果按钮文字}
              </SiteLink>
            )}
          </div>
          <p className={styles.downloadNote}>
            {config.安装说明}{' '}
            {config.教程按钮文字 && safeHref(config.教程链接) && (
              <SiteLink href={config.教程链接}>{config.教程按钮文字}</SiteLink>
            )}
          </p>
        </div>
        <div className={styles.downloadPanel}>
          <h2>{config.官网方式标题}</h2>
          <p className={styles.downloadIntro}>{config.官网说明}</p>
          {official && (
            <SiteLink href={official} className={styles.downloadSecondary}>
              {config.官网按钮文字}
            </SiteLink>
          )}
        </div>
        {config.苹果教程内容 && (
          <div id='iphone-guide' className={styles.downloadPanel}>
            <h2>🍎 苹果 iPhone 下载教程</h2>
            <p className={styles.downloadIntro}>{config.苹果教程内容}</p>
            {official && (
              <SiteLink href={official} className={styles.downloadSecondary}>
                打开 {exchange.name} 官方下载页 ↗
              </SiteLink>
            )}
          </div>
        )}
      </section>
    </>
  )
}

function ContactCard({ card, labels }) {
  const [copied, setCopied] = useState(false)
  const url = safeHref(card.链接)
  const qr = safeHref(card.二维码图片)
  async function copyContact() {
    try {
      await navigator.clipboard.writeText(card.复制内容)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }
  return (
    <article className={`${styles.card} ${styles.contactCard}`}>
      <Logo
        item={{
          name: card.标题,
          mark: card.图标文字,
          color: card.图标底色,
          图标图片: card.图标图片
        }}
      />
      <div className={styles.contactBody}>
        <h3>{card.标题}</h3>
        <p>{card.说明}</p>
        <strong>{card.账号 || labels.待配置提示}</strong>
        {url && (
          <SiteLink href={url} className={styles.contactAction}>
            {card.按钮文字} →
          </SiteLink>
        )}
        {card.复制内容 && (
          <button
            type='button'
            className={styles.contactAction}
            onClick={() => {
              void copyContact()
            }}
          >
            {copied ? labels.复制成功文字 : labels.复制按钮文字}
          </button>
        )}
        {qr && (
          <details className={styles.qr}>
            <summary>{labels.二维码按钮文字}</summary>
            <img src={qr} alt={`${card.标题}二维码`} width='200' height='200' />
          </details>
        )}
      </div>
    </article>
  )
}

function AccountGuide({ guide, exchange, embedded = false }) {
  const Heading = embedded ? 'h2' : 'h1'
  const [selected, setSelected] = useState(0)
  const methods = guide.方法.filter(item => item.显示方法)
  const method = methods[selected] || methods[0]
  const text = value => value.replaceAll('{邀请码}', exchange.code || '待配置')
  const destination = method?.使用官网入口
    ? exchange.official
    : method?.按钮链接
  return (
    <section
      id={embedded ? 'account-help' : undefined}
      className={styles.accountGuide}
    >
      <span className={styles.eyebrow}>{exchange.name} · 已有账号指南</span>
      <Heading className={styles.guideTitle}>{guide.标题}</Heading>
      <p className={styles.guideIntro}>{guide.介绍}</p>
      <div className={styles.methodGrid} aria-label='选择换绑方式'>
        {methods.map((item, index) => (
          <button
            type='button'
            key={index}
            aria-pressed={method === item}
            aria-controls='method-details'
            onClick={() => setSelected(index)}
            className={`${styles.methodCard} ${method === item ? styles.selectedMethod : ''}`}
          >
            {item.标签 && (
              <span
                className={styles.methodBadge}
                style={{ background: item.标签颜色 }}
              >
                {item.标签}
              </span>
            )}
            <strong>
              方法{index + 1} {item.标题}
            </strong>
            <span className={styles.methodSummary}>{item.简介}</span>
          </button>
        ))}
      </div>
      {method ? (
        <article
          id='method-details'
          className={styles.methodPanel}
          aria-live='polite'
        >
          <h2>{method.标题}</h2>
          <h3>{guide.适用条件标题}</h3>
          <ul className={styles.eligibility}>
            {method.适用条件.map((condition, i) => (
              <li key={i}>{text(condition)}</li>
            ))}
          </ul>
          <h3>{guide.步骤标题}</h3>
          <ol className={styles.guideSteps}>
            {method.步骤.map((step, i) => (
              <li key={i}>
                <span className={styles.stepNumber}>{i + 1}</span>
                <div>
                  <h4>{text(step.标题)}</h4>
                  <p>
                    {text(step.内容)}{' '}
                    {safeHref(step.链接) && (
                      <SiteLink className={styles.stepLink} href={step.链接}>
                        {step.链接文字 || '查看入口'} ↗
                      </SiteLink>
                    )}
                  </p>
                </div>
              </li>
            ))}
          </ol>
          {method.提示 && (
            <p className={styles.guideNotice}>{text(method.提示)}</p>
          )}
          {method.按钮文字 && safeHref(destination) && (
            <SiteLink className={styles.primary} href={destination}>
              {text(method.按钮文字)}
            </SiteLink>
          )}
        </article>
      ) : (
        <p className={styles.methodPanel}>{guide.空白提示}</p>
      )}
    </section>
  )
}

export default function RebateSite({
  exchange,
  communityPage = false,
  accountGuidePage = false,
  downloadPage = false,
  exchanges = defaultExchanges,
  site = configGroups
}) {
  const [copied, setCopied] = useState(false)
  useEffect(() => {
    setCopied(false)
  }, [exchange?.id])
  const brand = site['网站编辑｜01 品牌与导航']
  const hero = site['网站编辑｜02 首页首屏']
  const cards = site['网站编辑｜03 卡片区域']
  const help = site['网站编辑｜04 老账号区域']
  const faq = site['网站编辑｜05 常见问题']
  const labels = site['网站编辑｜06 详情页按钮']
  const footer = site['网站编辑｜07 页脚']
  const appearance = site['网站编辑｜08 颜色与布局']
  const appNavigation = site['网站编辑｜09 APP下载导航']
  const download = downloadPage ? site[downloadConfigKeys[exchange?.id]] : null
  const accountNavigation = site['网站编辑｜10 已注册账号导航']
  const communities = site['网站编辑｜11 社群导航']
  const onchain = site['网站编辑｜12 链上工具导航']
  const contacts = site['网站编辑｜13 社群联系方式页面']
  const accountGuide = accountGuidePage
    ? site[accountGuideKeys[exchange?.id]]
    : null
  const platformGuide = exchange ? site[accountGuideKeys[exchange.id]] : null
  const detail = exchange
    ? { ...platformDefaults(exchange), ...exchange }
    : null
  const visible = exchanges.filter(item => item.显示卡片 !== false)
  const brandImage = safeHref(brand.品牌图片)
  async function copyCode() {
    try {
      await navigator.clipboard.writeText(exchange.code)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }
  return (
    <div
      className={styles.site}
      style={{
        '--blue': appearance.主色,
        '--ink': appearance.正文字色,
        '--muted': appearance.次要字色,
        '--columns': Math.min(4, Math.max(1, appearance.桌面卡片列数)),
        '--card-radius': `${Math.max(0, Math.min(50, appearance.卡片圆角))}px`,
        background: appearance.背景色
      }}
    >
      <Head>
        <title>{`${download ? download.页面标题 : accountGuide ? accountGuide.页面标题 : communityPage ? contacts.页面标题 : detail ? detail.详情页标题 : brand.页面标题} · ${brand.站点名称}`}</title>
        <meta
          name='description'
          content={
            download
              ? download.介绍
              : accountGuide
                ? accountGuide.介绍
                : communityPage
                  ? contacts.介绍
                  : detail
                    ? detail.详情页介绍
                    : brand.页面描述
          }
        />
      </Head>
      <header className={styles.header}>
        <SiteLink href='/' className={styles.brand}>
          <span className={styles.brandIcon}>
            {brandImage ? (
              <img
                src={brandImage}
                alt={brand.站点名称}
                width='34'
                height='34'
              />
            ) : (
              brand.品牌标记
            )}
          </span>
          {brand.站点名称}
          <span className={styles.brandTag}>{brand.英文标记}</span>
        </SiteLink>
        <nav>
          {brand.导航链接.map((item, i) => (
            <SiteLink
              href={item.链接}
              key={i}
              className={i === 0 ? styles.navButton : styles.navItem}
            >
              {item.文字}
            </SiteLink>
          ))}
        </nav>
      </header>
      <main className={styles.main}>
        {download ? (
          <DownloadGuide config={download} exchange={exchange} />
        ) : accountGuide ? (
          <>
            <SiteLink className={styles.back} href='/rebate#registered-help'>
              ← 返回已有账号导航
            </SiteLink>
            <AccountGuide
              key={exchange.id}
              guide={accountGuide}
              exchange={exchange}
            />
          </>
        ) : communityPage ? (
          <>
            <section className={styles.communityHero}>
              <h1>{contacts.标题}</h1>
              <p>{contacts.介绍}</p>
            </section>
            <section id='contacts' className={styles.section}>
              <h2>{contacts.联系方式标题}</h2>
              <div className={styles.contactGrid}>
                {contacts.卡片
                  .filter(card => card.显示卡片)
                  .map((card, i) => (
                    <ContactCard key={i} card={card} labels={contacts} />
                  ))}
              </div>
            </section>
          </>
        ) : detail ? (
          <>
            <SiteLink className={styles.back} href={labels.返回按钮链接}>
              {labels.返回按钮文字}
            </SiteLink>
            <section className={styles.detailHero}>
              <Logo item={exchange} />
              <div>
                <span className={styles.eyebrow}>
                  {exchange.english} · {labels.平台指南后缀}
                </span>
                <h1>{detail.详情页标题}</h1>
                <p>{detail.详情页介绍}</p>
              </div>
            </section>
            <div className={styles.detailGrid}>
              <article className={styles.article}>
                <section
                  className={styles.benefits}
                  aria-label={labels.权益标题}
                >
                  <span className={styles.eyebrow}>{labels.权益标题}</span>
                  <h2>{exchange.name}</h2>
                  <div className={styles.rate}>
                    {exchange.rate || labels.未填写提示}
                    <small>{labels.比例标签}</small>
                  </div>
                  <div className={styles.code}>
                    {labels.邀请码标签}
                    <strong>{exchange.code || labels.未填写提示}</strong>
                    {exchange.code && (
                      <button
                        onClick={() => {
                          void copyCode()
                        }}
                      >
                        {copied ? labels.复制成功文字 : labels.复制按钮文字}
                      </button>
                    )}
                  </div>
                  {exchange.referralUrl ? (
                    <SiteLink
                      className={styles.primary}
                      href={exchange.referralUrl}
                      rel='noopener noreferrer sponsored'
                    >
                      {labels.注册按钮文字}
                    </SiteLink>
                  ) : (
                    <p className={styles.pending}>{labels.链接未填写提示}</p>
                  )}
                  {exchange.official && (
                    <SiteLink
                      className={styles.secondary}
                      href={exchange.official}
                    >
                      {labels.官网按钮文字}
                    </SiteLink>
                  )}
                  <small>{labels.官网说明}</small>
                </section>
                {detail.教程标题 && <h2>{detail.教程标题}</h2>}
                {detail.教程介绍 && <p>{detail.教程介绍}</p>}
                {detail.注册步骤.length > 0 && (
                  <div className={styles.steps}>
                    {detail.注册步骤.map((step, i) => (
                      <div key={i}>
                        <span>{String(i + 1).padStart(2, '0')}</span>
                        <div>
                          <h3>{step.标题}</h3>
                          <p>{step.内容}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                {detail.说明段落.map((part, i) => (
                  <section key={i} id={i === 0 ? 'platform-notes' : undefined}>
                    <h2>{part.标题}</h2>
                    <p className={styles.paragraph}>{part.内容}</p>
                  </section>
                ))}
                {detail.相关链接.length > 0 && (
                  <div className={styles.helpLinks}>
                    {detail.相关链接.map((item, i) => (
                      <SiteLink key={i} href={item.链接}>
                        {item.文字} ↗
                      </SiteLink>
                    ))}
                  </div>
                )}
              </article>
            </div>
            {platformGuide?.方法.some(item => item.显示方法) && (
              <AccountGuide
                key={exchange.id}
                guide={platformGuide}
                exchange={exchange}
                embedded
              />
            )}
          </>
        ) : (
          <>
            <section className={styles.hero}>
              {hero.顶部提示.trim() && (
                <div className={styles.pill}>
                  <span />
                  {hero.顶部提示}
                </div>
              )}
              <h1>
                {hero.标题第一行}
                <br />
                <em>{hero.标题第二行}</em>
              </h1>
              <p>{hero.介绍}</p>
              {hero.按钮文字.trim() && (
                <SiteLink className={styles.primary} href={hero.按钮链接}>
                  {hero.按钮文字}
                  <span>↓</span>
                </SiteLink>
              )}
              {hero.数据栏.length > 0 && (
                <div className={styles.stats}>
                  {hero.数据栏.map((item, i) => (
                    <div key={i}>
                      <strong>{item.数值}</strong>
                      <span>{item.说明}</span>
                    </div>
                  ))}
                </div>
              )}
              {hero.显示右侧装饰 && (
                <div className={styles.orb} aria-hidden='true'>
                  <span>{hero.装饰符号}</span>
                  <small style={{ whiteSpace: 'pre-line' }}>
                    {hero.装饰文字}
                  </small>
                </div>
              )}
            </section>
            <section id='exchanges' className={styles.section}>
              <div className={styles.sectionHead}>
                <div>
                  {cards.英文标题.trim() && (
                    <span className={styles.eyebrow}>{cards.英文标题}</span>
                  )}
                  <h2>{cards.标题}</h2>
                  <p>{cards.介绍}</p>
                </div>
                <span className={styles.count}>{cards.右侧标记}</span>
              </div>
              <div className={styles.cards}>
                {visible.map(item => (
                  <SiteLink
                    className={styles.card}
                    key={item.id}
                    href={`/rebate/${item.id}`}
                  >
                    <div className={styles.cardTop}>
                      <Logo item={item} />
                      <span className={styles.tag}>{item.tag}</span>
                    </div>
                    <h3>
                      {item.name}
                      <small>
                        {item.english !== item.name
                          ? item.english
                          : cards.英文名占位}
                      </small>
                    </h3>
                    <p>{item.description}</p>
                    <div className={styles.cardRate}>
                      <span>{cards.权益标签}</span>
                      <strong>{item.rate || labels.未填写提示}</strong>
                    </div>
                    <div className={styles.cardLink}>
                      {cards.卡片按钮文字}
                      <span>↗</span>
                    </div>
                  </SiteLink>
                ))}
              </div>
            </section>
            <NavigationCards
              id='app-downloads'
              section={appNavigation}
              exchanges={exchanges}
            />
            <NavigationCards
              id='registered-help'
              section={accountNavigation}
              exchanges={exchanges}
            />
            <NavigationCards
              id='communities'
              section={communities}
              exchanges={exchanges}
            />
            <NavigationCards
              id='onchain-tools'
              section={onchain}
              exchanges={exchanges}
            />
            {help.显示此区域 && (
              <section className={styles.help}>
                <div>
                  <span className={styles.eyebrow}>{help.英文标题}</span>
                  <h2>{help.标题}</h2>
                  <p>{help.介绍}</p>
                </div>
                <div className={styles.helpLinks}>
                  {help.快捷链接.map((item, i) => (
                    <SiteLink href={item.链接} key={i}>
                      {item.文字}
                      <span>→</span>
                    </SiteLink>
                  ))}
                </div>
              </section>
            )}
            {faq.显示此区域 && (
              <section id='faq' className={styles.section}>
                <span className={styles.eyebrow}>{faq.英文标题}</span>
                <h2>{faq.标题}</h2>
                {faq.问答.map((item, i) => (
                  <details key={i}>
                    <summary>
                      {item.问题}
                      <span>＋</span>
                    </summary>
                    <p>{item.回答}</p>
                  </details>
                ))}
              </section>
            )}
          </>
        )}
      </main>
      <footer className={styles.footer}>
        <div>
          <strong>{footer.名称}</strong>
          <span>{footer.简介}</span>
        </div>
        <div className={styles.footerLinks}>
          {footer.友情链接.map((item, i) => (
            <SiteLink href={item.链接} key={i}>
              {item.文字}
            </SiteLink>
          ))}
        </div>
        <p>{footer.说明}</p>
        <small>
          © {footer.显示年份 ? new Date().getFullYear() : ''} {footer.版权文字}
        </small>
      </footer>
    </div>
  )
}

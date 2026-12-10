# 返佣导航维护

## 页面

- `/` 与 `/rebate`：卡片导航首页。
- `/rebate/binance`、`/rebate/okx`、`/rebate/bybit`、`/rebate/bitget`、`/rebate/gate`、`/rebate/htx`：独立平台指南。
- `/blog`：原有 Notion 博客列表，文章继续在原数据库管理。

## 在 Notion 维护返佣信息

打开现有数据库的“配置中心”，在配置表添加一行：

- 启用：勾选。
- 配置名：`REBATE_DATA`。
- 配置值：如下 JSON，只填写站主确认的数据。

```json
{
  "binance": { "rate": "", "code": "", "referralUrl": "" },
  "okx": { "rate": "", "code": "", "referralUrl": "" },
  "bybit": { "rate": "", "code": "", "referralUrl": "" },
  "bitget": { "rate": "", "code": "", "referralUrl": "" },
  "gate": { "rate": "", "code": "", "referralUrl": "" },
  "htx": { "rate": "", "code": "", "referralUrl": "" }
}
```

`rate` 填经过确认的展示文字，`code` 填邀请码，`referralUrl` 填 HTTPS 专属注册链接。空值显示“待配置”；普通官网入口独立展示，不会伪装成返佣入口。更新通过站点的增量缓存刷新机制生效，可能需等待后续访问完成刷新。

## 代码

布局与交互位于 `components/RebateSite.js`，样式位于同名 CSS module；平台基础信息位于 `lib/rebate-data.js`；Notion 配置读取位于 `lib/rebate-server.js`。

自定义页面通过 `standalone` 标记使用独立布局，原博客仍使用 NotionNext 主题和插件。

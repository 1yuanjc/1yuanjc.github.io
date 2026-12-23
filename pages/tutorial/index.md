---
layout: page
title: 使用教程
page_title: 一元机场使用教程 · Clash · 小火箭 · Sing-box · 软路由
page_desc: 一元机场使用教程合集, 覆盖 Clash、Shadowrocket(小火箭)、Sing-box、OpenClash(软路由)与订阅导入, 手把手图文步骤帮你快速上手。
permalink: /tutorial/
page_keywords:
  - 一元机场教程
  - 一元机场怎么用
  - Clash教程
  - 小火箭教程
  - 订阅导入教程
---

<div class="listing-page container">
  <header class="page-header">
    <p class="eyebrow">使用教程</p>
    <h1 class="page-title">一元机场使用教程合集</h1>
    <p class="page-lede">从客户端下载到订阅导入, 按平台整理的图文步骤教程, 新手也能快速上手。</p>
  </header>

  <section class="block" aria-labelledby="tutorial-list-title">
    <h2 id="tutorial-list-title" class="section-title">全部教程 ({{ site.data.tutorials.tutorials | size }})</h2>
    <ul class="tutorial-grid">
      {%- for t in site.data.tutorials.tutorials %}
      <li class="tutorial-card">
        <a href="{{ '/tutorial/' | append: t.slug | append: '/' | relative_url }}">
          <span class="tutorial-icon" aria-hidden="true">
            <img src="{{ '/assets/images/icons/' | append: t.icon | append: '.svg' | relative_url }}" alt="" width="48" height="48" loading="lazy">
          </span>
          <h3 class="tutorial-name">{{ t.name }}</h3>
          <span class="tutorial-platform">{{ t.platform }}</span>
          <p class="tutorial-summary">{{ t.summary }}</p>
          <span class="tutorial-more">查看教程 →</span>
        </a>
      </li>
      {%- endfor %}
    </ul>
  </section>

  <section class="block prose" aria-labelledby="general-title">
    <h2 id="general-title" class="section-title">通用配置三步走</h2>
    <ol>
      <li><strong>下载客户端</strong>: 按平台从官方或可信来源获取安装包</li>
      <li><strong>导入订阅</strong>: 在订阅栏粘贴一元机场订阅链接并更新</li>
      <li><strong>选择节点</strong>: 按延迟排序选择节点, 必要时开启分流规则</li>
    </ol>
    <p>更详细的客户端选择见 <a href="{{ '/sections/xiazai/' | relative_url }}">客户端下载栏目</a>, 订阅机制说明见 <a href="{{ '/sections/xieyi/' | relative_url }}">协议技术栏目</a>。</p>
  </section>
</div>

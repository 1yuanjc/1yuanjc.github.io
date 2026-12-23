---
layout: section
title: 一元机场客户端下载
description: 一元机场全平台客户端下载与配置指引, 覆盖 Windows、macOS、iOS、Android、Linux 与路由器。
dimension_key: device
crumb: 客户端下载
crumb_slug: xiazai
page_keywords:
  - 一元机场客户端
  - 一元机场下载
  - 一元机场Windows
  - 一元机场macOS
  - 一元机场iOS
  - 一元机场安卓
  - 一元机场小火箭
  - 一元机场Clash客户端
faq_items:
  - q: 一元机场怎么在电脑上使用?
    a: Windows 可用 v2rayN 或 Clash for Windows, macOS 可用 ClashX 等客户端; 导入订阅链接后更新节点即可使用。
  - q: 一元机场 iOS 用什么客户端?
    a: iOS 常用 Shadowrocket(小火箭)等支持订阅的客户端, 导入订阅链接后选择节点连接。
  - q: 一元机场可以在路由器上使用吗?
    a: 支持在 OpenWrt 等软路由上通过对应插件配置订阅, 实现全屋设备统一加速, 配置门槛相对较高。
---

## 按平台选客户端

不同平台适合的客户端不同, 核心判断标准是**是否支持订阅链接导入**:

| 平台 | 推荐客户端 | 特点 |
|------|-----------|------|
| Windows | v2rayN / Clash for Windows | 功能完整、订阅管理方便 |
| macOS | ClashX / Clash Verge | 菜单栏常驻、切换节点便捷 |
| iOS | Shadowrocket(小火箭) | 系统级代理、支持订阅 |
| Android | v2rayNG / Clash for Android | 兼容性好、耗电较低 |
| Linux | Clash CLI / v2ray-core | 适合服务器与桌面环境 |
| 路由器 | OpenWrt 插件 | 全屋设备统一加速 |

## 通用配置三步走

1. **下载客户端**: 从官方或可信来源获取对应安装包
2. **导入订阅**: 在订阅栏粘贴一元机场订阅链接并更新
3. **选择节点**: 按延迟排序选择节点, 必要时开启分流规则

## 使用提示

- 首次使用建议先测试 2–3 个节点, 记录晚高峰表现
- 客户端及时更新, 以获得最新的协议与传输支持
- 路由器方案适合多设备家庭, 但需要一定的网络基础

# MineLite 0.6.4 · RQT

[Windows x64 ZIP](https://github.com/GeZC1992/MineLite/releases/download/minelite-v0.6.4/MineLite-v0.6.4-windows-x64.zip) · [Guide / 使用说明](https://github.com/GeZC1992/MineLite#readme)

SHA-256: 75d221e89a07e2e67657a1b85ef38f349ac9cb5df91261f80b92e99e94b2b603

## Historical engine notes / 旧版记录

# MineLite-RQT · Requant 公开测试网

Windows x64 · v0.1.4 · TNet v1 · 145 W

A770 16 GB 通过真机测试。A770 8 GB、A750、A580、A380 可使用 Intel OpenCL 路径。B570、B580 实验支持，已针对 BMG-G21 离线编译，尚无 B 系列真卡实测。

测试币没有实际价值。免费离线测速。测试网运行时按已完成的等量批次至多收取 1% 开发者费，错过不补。原版 CPPminer TNet 没有这项收费。默认通过明文 HTTP 连接 pool.requant.network:19340。仅使用钱包注明的公开 Key Hash。80°C 提醒，88°C 停机。

[GitHub](https://github.com/GeZC1992/MineLite/releases/tag/minelite-v0.6.4) · [Windows ZIP](https://github.com/GeZC1992/MineLite/releases/download/minelite-v0.6.4/MineLite-v0.6.4-windows-x64.zip) · [English](https://gezc1992.github.io/MineLite/rqt/) · [中文](https://gezc1992.github.io/MineLite/zh/rqt/)

SHA-256 `75d221e89a07e2e67657a1b85ef38f349ac9cb5df91261f80b92e99e94b2b603`

本机 A770 16 GB 在 145 W 功耗上限下离线实测 2.76 M tickets/s。测试网验证仅证明批次分配，不能作为已到账证明。

本版仅支持 RQT 测试网。开挖时及运行中每 24 小时，从 CloudBase 获取开发者收款地址和矿池。配置需通过 Ed25519 签名、网络、版本及有效期检查。离线测速和状态检查不请求配置。 网络异常时只使用重新验签且未过期的本地缓存。没有有效配置时停止计算。配置不能改变你的收款地址、用户矿池、1% 费率或显卡设置。查询时服务端可见 IP 和客户端版本。运行 `.\MineLite.exe --fee-info` 查看当前配置。

## Windows 图形版实机记录 · v0.1.4

[选卡、测速与收款图解](https://gezc1992.github.io/MineLite/zh/rqt/#setup)。完整解压 ZIP，保留 engines，启动 MineLite.exe。以下为分开进行的离线测速，预热后计算均值。

- A770 16 GB · 135 W (Intel slider) · 2.639 M tickets/s · 核心峰值 66 °C · 显存峰值 72 °C
- RTX 4080 · 230 W (external) · 6.836 M tickets/s · 核心峰值 64 °C · 显存峰值 66 °C

NVIDIA 启动时应用所选上限，停止后尝试恢复原值，实测另设外部热点保护，软件不包含该脚本。

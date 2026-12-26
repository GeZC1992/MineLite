# MineLite 0.6.4 · POWM

[Windows x64 ZIP](https://github.com/GeZC1992/MineLite/releases/download/minelite-v0.6.4/MineLite-v0.6.4-windows-x64.zip) · [Guide / 使用说明](https://github.com/GeZC1992/MineLite#readme)

SHA-256: 75d221e89a07e2e67657a1b85ef38f349ac9cb5df91261f80b92e99e94b2b603

## Historical engine notes / 旧版记录

# MineLite-POWM · Intel Arc A770 挖 PowMachina（POWM）

A770 16 GB 通过真机测试。A770 8 GB、A750、A580、A380 可使用 Intel OpenCL 路径。B570、B580 实验支持，已针对 BMG-G21 离线编译，尚无 B 系列真卡实测。

MineLite 独立开发的 Windows x64 矿工，版本 v0.1.5，算法 MachinaHash-G，使用 OpenCL。Intel 路径实测卡为桌面 A770 16 GB。

- [中文使用说明](https://gezc1992.github.io/MineLite/zh/powm/) · [英文版](https://gezc1992.github.io/MineLite/powm/)
- [GitHub 发布页](https://github.com/GeZC1992/MineLite/releases/tag/minelite-v0.6.4) · [Windows x64 ZIP](https://github.com/GeZC1992/MineLite/releases/download/minelite-v0.6.4/MineLite-v0.6.4-windows-x64.zip)
- SHA-256 `75d221e89a07e2e67657a1b85ef38f349ac9cb5df91261f80b92e99e94b2b603`
- 程序未签名。保持系统防护开启，只使用公开收款地址。
- 实池按完成的计算批次收 1% 开发者费，离线测速免费。
- Intel 默认功耗上限 142 W，保留更低上限。程序不接管风扇。核心或显存达到 88°C 时实池停止计算，冷却 10 分钟，双温低于 82°C 且确认降 10 W 后重启一次。再次过热需手动处理。
- 86°C 不主动降载。默认节点使用明文 TCP。

## 2026 年 12 月 23 日实池记录

2026 年 12 月 23 日实池测试，功耗上限 142 W，外部控制风扇 100%，同机 RTX 4080 同时挖 Pearl。运行均值为 **315.63 kH/s**，不计含启动的首个 30 秒，后续 29 段最低 314.57 kH/s。首段平均 294.91 kH/s，整轮 15 分钟平均 314.94 kH/s。核心最高 65°C，显存最高 84°C。用户份额接受 31，拒绝 0。插件通过官方 500 组 GPU 测试。未验证全天稳定性或实际到账。

同机 RTX 4080 同时挖 Pearl。总算力含开发者批次，份额难度会变化。短测不代表全天稳定性和实际收益。


以上矿池结果来自 142 W 的 v0.1.0 版。

本版仅支持 POWM 主网。开挖时及运行中每 24 小时，从 CloudBase 获取开发者收款地址和矿池。配置需通过 Ed25519 签名、网络、版本及有效期检查。离线测速和状态检查不请求配置。 网络异常时只使用重新验签且未过期的本地缓存。没有有效配置时停止计算。配置不能改变你的收款地址、用户矿池、1% 费率或显卡设置。查询时服务端可见 IP 和客户端版本。运行 `.\MineLite.exe --fee-info` 查看当前配置。

## Windows 图形版实机记录 · v0.1.5

[选卡、测速与收款图解](https://gezc1992.github.io/MineLite/zh/powm/#setup)。完整解压 ZIP，保留 engines，启动 MineLite.exe。以下为分开进行的离线测速，预热后计算均值。

- A770 16 GB · 132 W (Intel slider) · 305.63 kH/s · 核心峰值 65 °C · 显存峰值 84 °C
- RTX 4080 · 230 W (external) · 651.94 kH/s · 核心峰值 57 °C · 显存峰值 78 °C

NVIDIA 启动时应用所选上限，停止后尝试恢复原值，实测另设外部热点保护，软件不包含该脚本。

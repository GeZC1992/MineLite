# MineLite 0.6.4 · TRAI

[Windows x64 ZIP](https://github.com/GeZC1992/MineLite/releases/download/minelite-v0.6.4/MineLite-v0.6.4-windows-x64.zip) · [Guide / 使用说明](https://github.com/GeZC1992/MineLite#readme)

SHA-256: 75d221e89a07e2e67657a1b85ef38f349ac9cb5df91261f80b92e99e94b2b603

## Historical engine notes / 旧版记录

# MineLite-TRAI · Intel Arc A770 挖 Tenrai（TRAI）

A770 16 GB 通过真机测试。A770 8 GB、A750、A580、A380 可使用 Intel OpenCL 路径。B570、B580 实验支持，已针对 BMG-G21 离线编译，尚无 B 系列真卡实测。

MineLite 独立开发的 Windows x64 矿工，版本 v0.1.0.13，算法 TenQ，使用 OpenCL。A770 16 GB 有专属优化，A770 8 GB、A750、A580 和 A380 已适配锐炫通用 SIMD8 内核，支持免费离线测速。Intel 路径实测卡为桌面 A770 16 GB。

- [中文使用说明](https://gezc1992.github.io/MineLite/zh/trai/) · [英文版](https://gezc1992.github.io/MineLite/trai/)
- [GitHub 发布页](https://github.com/GeZC1992/MineLite/releases/tag/minelite-v0.6.4) · [Windows x64 ZIP](https://github.com/GeZC1992/MineLite/releases/download/minelite-v0.6.4/MineLite-v0.6.4-windows-x64.zip)
- SHA-256 `75d221e89a07e2e67657a1b85ef38f349ac9cb5df91261f80b92e99e94b2b603`
- 程序未签名。保持系统防护开启，只使用公开收款地址。
- 实池按完成的计算批次收 1% 开发者费，离线测速免费。
- Intel 默认功耗上限 155 W，保留更低上限。程序不接管风扇。核心或显存达到 88°C 时实池停止计算，冷却 10 分钟，双温低于 82°C 且确认降 10 W 后重启一次。再次过热需手动处理。
- 86°C 限制至 95% 负载，双温低于 82°C 满 60 秒后恢复。

## 2026 年 12 月 23 日实池记录

155 W 运行均值为 **2.347 MH/s**，取 v0.1.0.8 候选版最后 90 秒，期间平均功耗 154.8 W。计入启动阶段的整轮 210 秒均值为 2.156 MH/s。保持原风扇曲线。核心峰值 71°C，显存峰值 82°C。用户份额 39 个获接受，拒绝和过期均为 0。

同机 RTX 4080 同时挖 Pearl。总算力含开发者批次，份额难度会变化。短测不代表全天稳定性和实际收益。

## Windows 图形版实机记录 · v0.1.0.13

[选卡、测速与收款图解](https://gezc1992.github.io/MineLite/zh/trai/#setup)。完整解压 ZIP，保留 engines，启动 MineLite.exe。以下为分开进行的离线测速，预热后计算均值。

- A770 16 GB · 145 W (Intel slider) · 2.266 MH/s · 核心峰值 64 °C · 显存峰值 78 °C
- RTX 4080 · 230 W (external) · 4.414 MH/s · 核心峰值 60 °C · 显存峰值 74 °C

NVIDIA 启动时应用所选上限，停止后尝试恢复原值，实测另设外部热点保护，软件不包含该脚本。

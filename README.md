# MineLite Platform · 0.6.10

Windows x64 · [Lite](https://github.com/GeZC1992/MineLite/releases/download/minelite-v0.6.10/MineLite-Lite-v0.6.10-windows-x64.zip) · [Website](https://minelite.cc/) · [Full download](https://github.com/GeZC1992/MineLite/releases/download/minelite-v0.6.10/MineLite-v0.6.10-windows-x64.zip) · [简体中文](#中文说明)

Extract the entire ZIP and run **MineLite.exe** from the top-level folder. Keep the supplied **engines** folder. Opening the app only detects your GPUs. Benchmarking and mining both require confirmation.

### Install only the engines you need

- **Lite** includes GPU detection and the Intel power monitor. Open **Engines** beside **Create wallet** and click **Install** next to an engine. The full build already includes the four coin engines. Installing from this panel never starts a job.
- Select **PRL · WildRig** for NVIDIA offline benchmarks and single-NVIDIA mining on Pearlhash.xyz. Use **PRL · CPPminer** for Intel or Kryptex. The WildRig route works without the CPPminer pack. MineLite fetches the original WildRig archive from GitHub and installs only the verified executable and license.
- **Install** checks the **packages** folder beside MineLite.exe first. If the matching ZIP is missing, MineLite downloads it automatically. The installer checks SHA-256 before extraction and reuses verified files in %LOCALAPPDATA%\MineLite\engines. Downloads require a connection. Offline benchmarking uses no pool and needs its engine installed first.
- The four optional coin packages use matching release assets. Keep **engines/shared** with the Lite launcher.

**Language** defaults to English on first launch. Select **中文** in the upper-right corner to switch to Simplified Chinese, or **EN** to switch back. MineLite saves your choice immediately in %LOCALAPPDATA%\MineLite\platform-language.txt for your Windows account and restores it on the next launch. The standalone miners keep their own preferences.

### Updating from 0.6.9 or earlier

If **Update** reports a connection failure, download [the current release](https://github.com/GeZC1992/MineLite/releases/download/minelite-v0.6.10/MineLite-v0.6.10-windows-x64.zip) manually. Stop your mining tasks, extract to a short new path such as D:\MineLite and keep the previous installation until you have verified the new one. The app checks for updates even when GPU detection finds no usable cards. If the destination exists, you can confirm a separate folder without overwriting it.

### Upgrading from MineLite-POWM

The old POWM update channel now delivers the unified app. The compatibility ZIP retains **MineLite-POWM.exe** and **runtime** for the existing updater and opens on POWM. Future updates use [GeZC1992/MineLite](https://github.com/GeZC1992/MineLite/releases). No mining begins on launch. Previous installations stay in place.

**Optional updates** can be skipped. **Required updates** apply only when the installed version is below the [published minimum](https://minelite.cc/updates.json). Before a new live or testnet job, MineLite checks the minimum on GitHub even if daily reminders are off. A failed check keeps the last verified minimum. Without a previous minimum, a network error alone does not block a start. Existing jobs, Stop and offline benchmarking remain available. Nothing installs automatically.

**Update** checks GitHub for a newer stable version. The optional daily check prompts only when idle. Installation requires confirmation, verifies the release SHA-256 and extracts to a new sibling folder. These Windows binaries are unsigned. Verify the ZIP before running it.

## GPU compatibility

| GPU family | Selectable coins with a compatible driver |
|---|---|
| Intel Arc desktop A380, A580, A750, A770, B570, B580 | TRAI, POWM, RQT testnet and PRL |
| GeForce GTX 16 and RTX 20, 30, 40, 50 (including recognized laptop names) | TRAI, POWM, RQT testnet and PRL |
| GeForce GTX 1050–1080 Ti | Built-in TRAI only |

The table describes software eligibility. Physical trials were limited to desktop Arc A770 16 GB and RTX 4080 16 GB. Other cards, including RTX 4080 SUPER, laptop variants and Xe2, require local verification. Start with the free offline benchmark. Available VRAM, compute capabilities, PCI identity, temperature sensors and driver support can limit a particular engine. Intel integrated graphics, Arc mobile / Pro, A310 and AMD are outside this release.

- Use Windows x64 with .NET Framework 4.8 and the vendor's full graphics driver with OpenCL. Use NVIDIA 580 or newer for the CUDA routes. On an older detected NVIDIA branch, only TRAI is offered. If a runtime is missing after full extraction, see [Microsoft's x64 Visual C++ runtime](https://learn.microsoft.com/en-us/cpp/windows/latest-supported-vc-redist?view=msvc-170).
- NVIDIA desktop GPUs with a driver maximum of 150 W or less use an 85% ceiling. Other NVIDIA GPUs, including laptops, use 80%. Limits round down to whole watts. The default starts at 70% of board default power (60% on laptops or with limited sensors), within the supported range and the existing limit. Raising the limit requires manual selection and confirmation. Missing core temperature or an unusable power range blocks startup.
- Intel uses 85% of Intel’s published total board power, rounded down. A380 has a separate 65 W ceiling. A750 and A770 are capped at 189 W. Limits before any lower existing PL1 are A380 65 W, A580 157 W, A750 and A770 189 W, B570 127 W, B580 161 W. The native controller only lowers active limits. The setting does not guarantee instantaneous power draw. The previous setting is restored after shutdown.
- PRL verifies the GPU by PCI and UUID on NVIDIA. On systems with multiple NVIDIA GPUs, TRAI uses the bundled engine. Identical Intel models cannot run PRL or RQT where the engine cannot identify them uniquely. Stop other jobs on the selected hardware first.
- NVIDIA PRL benchmarks and single-NVIDIA mining on Pearlhash.xyz require [WildRig NG 1.0.16 for Windows](https://github.com/andru-kun/wildrig-ng/releases/tag/1.0.16). Click **Install** to download and verify the official package. Kryptex and Intel PRL benchmarks use CPPminer. One retry is allowed only if the RQT pool explicitly fails to provide the first job, after the previous process and power settings have been restored.

## Getting started

1. Stop any external miner and automatic restart task using the GPU you intend to select. MineLite can read an existing PRL job's status but cannot stop it. Avoid running two power controllers on the same GPU.
2. Select one or both GPUs. Click the ticker in the header to choose TRAI, POWM, RQT or PRL. MineLite checks PCI device identity, package integrity and GPU availability before starting. Adjust the power limit if needed. Double-click its label to reset it.
3. **Benchmark** runs real GPU work offline, one GPU at a time. Allow about 50 seconds per card (47 for PRL). The NVIDIA POWM benchmark allows up to 120 seconds including warm-up. Live pool startup can take longer. A connected timer means the pool has responded and the first rate is pending. No wallet, pool connection, coins or developer fees are involved. For PRL, NVIDIA uses WildRig’s offline benchmark and Intel uses CPPminer. Offline rates may differ from pool results.
4. **Start mining** connects to a pool, consumes electricity and applies the fees below. Check the coin, network, GPUs, limits, payout ID and fees before confirming. Use only a public payout ID you control. **RQT is testnet only.** Select **Start testnet** and enter the public 64-character hexadecimal Key Hash from the wallet's Receive page. Never enter a private key or recovery phrase.
5. Changing the selected coin leaves running jobs alone. You can start a different coin on an idle GPU. **Stop** ends only jobs for the displayed coin started in this window. Open **Guide** to stop a single GPU. When closing, allow time for workers to exit and power limits to be restored. If recovery fails, inspect the driver settings before restarting. Keep the recovery record until you have resolved the issue.

### PRL payouts

- **Pearl Wallet** takes a public PRL address starting with prl1p. A single NVIDIA GPU defaults to WildRig + [Pearlhash.xyz](https://pearlhash.xyz/). Choose Kryptex HK for bundled CUDA. Intel uses CPPminer with Kryptex HK by default. Select [Pearlhash.io](https://pearlhash.io/coins/pearl) for direct PRL payouts and choose PPS or PPLNS at the pool. Mixed cards and multiple NVIDIA GPUs use CPPminer.
- **Kryptex** takes the krx Mining Username from [your profile](https://www.kryptex.com/site/profile) without a worker suffix.
- **USDT · ERC20** requires one NVIDIA GPU and WildRig. Enter your Ethereum mainnet address starting with 0x. MineLite adds AE- automatically. Only basic address format is checked. Verify your address and network. The [pool](https://pearlhash.xyz/auto-exchange) converts in batches starting at 5 PRL, less trading and network fees. Balances are separate. Estimates are gross, before conversion. Never enter private keys or seed phrases.

Use only where permitted. You are responsible for local rules, upstream terms and electricity costs.

## Pools, fees and privacy

| Route | Connection | Fees |
|---|---|---|
| TRAI | pool.tenrai-technologies.org:28741 over TLS | MineLite 1% |
| POWM | stratum-1.powmachina.com:7699 over unencrypted TCP | MineLite 1% |
| RQT | pool.requant.network:19340 over unencrypted HTTP, testnet only | MineLite 1% on testnet |
| PRL Intel | CPPminer oneDNN · Kryptex HK or Pearlhash.io HK · plain TCP | MineLite 1%. Pearlhash.io PPS 3% or PPLNS 1% |
| PRL NVIDIA | WildRig 1.0.16 · hk.pearlhash.net:9000 and pool.pearlhash.xyz:9000 · plain TCP | MineLite 1%, WildRig 0% on this pool, pool 1% |
| PRL NVIDIA | CPPminer CUDA · Kryptex HK · plain TCP | MineLite 1%, Kryptex PPS+ 3% |

**Every live route, including RQT testnet, has one MineLite developer fee of 1%.** Benchmarking is free. The amount is based on work or time, so it will not equal exactly 1% of any short payout. Pool fees are separate. The bundled engines keep their existing 1% allocation. Bundled TRAI, POWM and RQT retain their signed online policy checks. An unavailable service, invalid signature or expired configuration can prevent mining. PRL supports compatible TCP pools, but estimates may not apply to other pools.

**Optional TRAI engine for NVIDIA** · Extract the complete original [suprminer 1.9.120 Windows NVIDIA archive](https://github.com/ocminer/suprminer/releases/tag/v1.9.120) into a **suprminer** subfolder beside the launcher. Keep its DLLs alongside **suprminer-neptune.exe**. Restart MineLite. Check the engine name before starting. This option is limited to one verified NVIDIA device and the pinned EXE. To use the bundled OpenCL engine again, close the app and move this folder away. Benchmarks always use the bundled engine. Neither external engine is included in the ZIP.

For external engines, MineLite saves active time by GPU and coin on this PC. After 99 minutes of connected user mining with a current rate, it stops the user job, runs one developer window of up to 60 seconds (including startup), then reconnects to your pool with your original payout ID. You can stop either phase. No fee job runs when the app is idle, and interrupted windows are not replayed. WildRig uses the same Pearlhash.xyz pool for the developer window with a separate PRL payout. Reconnection can take extra time. Developer rates and shares are excluded from your counters.

Payout entries stay in memory by coin for the current session. The app sends them to its host over standard input. Some engines, including WildRig, can expose public payout IDs in process arguments. Pools can see your IP address, public payout ID and worker name. Keep raw logs, user folders, keys and sensitive screenshots private. Engines may create configuration files, caches and logs. Protect the POWM finality key separately.

## Wallets

- **PRL** opens a choice. **Kryptex** opens the [official login page](https://www.kryptex.com/login), where you can also create an account. **Pearl Wallet** looks for version 3.0.0 on this PC, then falls back to the [Pearl Research Labs wallet release](https://github.com/pearl-research-labs/pearl/releases/tag/pearl-wallet-v3.0.0).
- POWM first looks for PowMachina Wallet 1.0.5, then falls back to the [official wallet download page](https://powmachina.com/download/).
- TRAI opens the [Tenrai web wallet](https://wallet.tenrai-technologies.org/). See the [creation and backup guide](https://docs.tenrai-technologies.org/use/wallet/create-or-restore/).
- RQT opens the [Requant testnet wallet](https://requant.network/wallet/). Use the public Key Hash as described in the [quick start](https://requant.network/docs/quick-start).

Wallets open only when you click **Create wallet**. Desktop wallet checks use recognized installation locations and SHA-256 fingerprints of key files. These checks do not establish a publisher signature. Missing or changed installations open the project page instead. Nothing is installed automatically. Verify the source and domain before proceeding.

## Earnings

Missing values appear as **—** during warm-up, without GPU selection or rate data, with unavailable or expired quotes, or when the selected GPUs cannot be combined. POWM may show coin output alone. RQT has no cash estimate.

Daily estimates use observed engine rates to project 24 hours of gross revenue before electricity and fees. Existing local PRL guards provide read-only, time-checked rates. Those jobs remain outside the platform's control. Neither benchmarks nor live estimates confirm pool credit or wallet payouts. Click the coin information icon for details. Benchmark results and earnings history are not saved on exit.

Quotes convert measured work to estimates. GPU model averages never fill missing rates. MineLite prefers a valid local or bundled snapshot and can fetch the [daily feed](https://minelite.cc/news/earnings.json) when you open the coin selector. If the site is unreachable or its snapshot has expired, MineLite tries the same file on GitHub. Valid online prices are cached locally. With a measured rate, live mainnet sessions refresh quotes on demand. If the 26-hour window expires, use **Refresh online** after the benchmark. The app does not initiate a refresh during a benchmark or send GPU or wallet details to the feed.

## Compatibility notes

The launcher rechecks power before startup. If a limit changed, review it again. Unsupported drivers, ambiguous devices or missing files are reported on the affected route. Where Windows GPU counters cannot reliably identify another miner, the app keeps the busy interlock. A failed repeat benchmark clears the previous rate. Address checks catch malformed input but cannot establish who owns a receiving address. Verify your own public payout details.

## Verification

The build checks four base archives and their manifests, then pins the MineLite build of PowMachina 1.0.7 and the matching upstream CUDA plugin. Before starting, MineLite checks the selected package and device again. Engines have separate runtime folders. NVIDIA monitoring uses NVML and NVAPI. The Intel controller applies limits and MineLite independently checks PL1. On stop, MineLite asks the host to exit, checks the session's Windows Job Object and restores power limits after the process tree drains. Power loss, forced termination, driver faults or external changes can interrupt recovery.


---

## 中文说明

**MineLite Platform · 0.6.10**

Windows x64。请完整解压，打开最外层 MineLite.exe。保留压缩包中的 engines 目录。打开窗口只会识别显卡，测速和挖矿均须明确确认。

### 按需安装引擎

- **轻量版**自带显卡识别和 Intel 功耗监控。打开「创建钱包」旁的「引擎」，点击所需引擎右侧的「安装」，完整版已内置四币引擎。在引擎面板安装不会开挖。
- NVIDIA 离线测速和单张 NVIDIA 连接 Pearlhash.xyz 使用 **PRL · WildRig**。Intel 和 Kryptex 使用 **PRL · CPPminer**。WildRig 从官方 GitHub 下载，仅安装校验过的程序和许可证。
- 点击「安装」后，程序优先使用 MineLite.exe 旁 packages 目录下对应的安装包。找不到时会自动下载。安装前校验 SHA-256，安装后复用 %LOCALAPPDATA%\MineLite\engines 中的文件。首次下载需要联网，装好对应引擎后可离线测速。
- 四个币种的可选包与启动器版本对应。轻量版请保留 **engines/shared** 目录。

首次启动默认显示英文。点击右上角 **中文** 切换到简体中文，点击 **EN** 切回英文。程序会立即保存选择，下次打开时沿用。语言设置保存在当前 Windows 用户的 %LOCALAPPDATA%\MineLite\platform-language.txt，独立矿工的语言不受影响。

### 从 0.6.9 或更早版本升级

旧版如果提示检查更新失败，请到[正式发布页](https://github.com/GeZC1992/MineLite/releases/download/minelite-v0.6.10/MineLite-v0.6.10-windows-x64.zip)手动下载。先停下自己的挖矿任务，完整解压到较短的新路径（例如 D:\MineLite），验证成功前请保留原目录。新版即使没有可用显卡也可检查更新。目标目录已存在时可以确认新目录，不覆盖已有文件。

### 从 MineLite-POWM 升级

旧 POWM 更新通道现提供统一版。兼容包为旧更新器保留 **MineLite-POWM.exe** 和 **runtime** 目录，默认选中 POWM，后续更新来自 [GeZC1992/MineLite](https://github.com/GeZC1992/MineLite/releases)。打开程序不会开始挖矿，原目录会保留。

**普通更新**可以跳过。低于[最低支持版本](https://minelite.cc/updates.json)时，需先升级才能新开主网或测试网任务。关闭每日提醒后，开挖前仍会从 GitHub 检查最低版本。检查失败时沿用上次有效的要求，没有历史记录时允许继续。运行中的任务、停止按钮和离线测速不受影响，软件不会自动安装。

点击 **更新** 可检查 GitHub 正式版。可关闭每日检查，运行中不弹升级通知。经你确认后，程序会核对发行包 SHA-256，解压到相邻新目录。Windows 程序未签名，运行前请核对文件。

## 显卡兼容范围

| 显卡系列 | 驱动与设备满足条件时可选 |
|---|---|
| Intel Arc 桌面 A380、A580、A750、A770、B570、B580 | TRAI、POWM、RQT 测试网、PRL |
| GeForce GTX 16 与 RTX 20、30、40、50 系列，含可识别的笔记本型号 | TRAI、POWM、RQT 测试网、PRL |
| GeForce GTX 1050 至 1080 Ti | 仅内置 TRAI |

表格说明软件开放的入口。真机短测覆盖桌面 A770 16 GB 和 RTX 4080 16 GB。其余型号含 4080 SUPER、笔记本版与 Xe2 尚待真机验证，请先离线测速。可用显存、计算能力、PCI 标识、温度传感器和驱动会影响运行。本版未开放 Intel 核显、Arc 移动版、Arc Pro、A310 和 AMD。

- 使用 Windows x64、.NET Framework 4.8 和含 OpenCL 的显卡厂商完整驱动。NVIDIA 的 CUDA 路线需要 580 或更新的驱动，检测到旧版时仅显示 TRAI。若完整解压后仍提示缺少运行库，可查看[微软 x64 Visual C++ 运行库](https://learn.microsoft.com/zh-cn/cpp/windows/latest-supported-vc-redist?view=msvc-170)。
- NVIDIA 桌面卡按驱动最大功耗分档，150 W 及以下取 85%，超过 150 W 取 80%。笔记本仍取 80%。上限向下取整至整瓦。默认按出厂默认功耗的 70% 起算，笔记本和传感器不全时按 60% 起算，同时遵守驱动可调范围和当前限额。手动选高并确认后才能临时上调。核心温度不可读或无有效功耗范围时禁止启动。
- Intel 按官网整卡功耗的 85% 向下取整，A380 另设 65 W 上限，A750、A770 封顶 189 W。各卡上限为 A380 65 W、A580 157 W、A750 和 A770 189 W、B570 127 W、B580 161 W。若任务前的 PL1 更低则遵守更低值。功耗设定不保证瞬时读数，停止后恢复原设置。
- NVIDIA 挖 PRL 会核对 PCI 与 UUID。多张 NVIDIA 卡时，TRAI 使用内置引擎。同型号 Intel 卡若不能唯一映射，PRL 和 RQT 会禁用并提示原因。使用前请停下对应显卡上的其他任务。
- NVIDIA 测速或单张 NVIDIA 显卡使用 Pearlhash.xyz 时，点击「安装」即可自动下载并校验 [WildRig 1.0.16 官方 Windows 版](https://github.com/andru-kun/wildrig-ng/releases/tag/1.0.16)。Kryptex 和 Intel 离线测速使用 CPPminer。RQT 仅在矿池未返回首个任务时，等进程退出并恢复功耗后重试一次。

## 使用

1. 先停用同卡外部任务和自动守护程序。正在运行的日常 PRL 任务只读观察，平台不会替你停止其他程序。若旧任务自动恢复，请先处理相应计划任务。不要让两套控制软件同时调节同一张卡。
2. 勾选显卡，点击标题中的币名切换 TRAI、POWM、RQT 或 PRL。按 PCI 选择设备，映射不唯一、原包校验失败或存在占用时拒绝启动。勾选后可调功耗，双击标签恢复本次默认值。
3. **离线测速** 使用真实显卡计算。每张卡通常约 50 秒，PRL 约 47 秒。NVIDIA 跑 POWM 测速含预热最多约 120 秒。联网启动可能更久。「已连接」旁的秒数表示已连上矿池，仍在等待首次算力。多卡按顺序执行。无需钱包，不连接矿池、不产币、不收开发者费。PRL 离线测速时，NVIDIA 使用 WildRig，Intel 使用 CPPminer。离线测速结果可能与矿池算力不同。
4. **开始挖矿** 会真实连接矿池、消耗电力并按原版规则计费。确认币种、网络、显卡、功耗、收款信息和费率后再启动。仅填写本人控制的公开收款信息。**RQT 仅接测试网**，填写收款页上 64 个十六进制字符的公开 Key Hash，不能填私钥。
5. 切币不会结束已有任务。可选另一张空闲卡启动不同币种。**停止任务** 只停止当前币种在本窗口创建的任务。也可以在 **说明** 中单独停止某张卡。退出时等待所属进程结束与功耗恢复。遇到恢复警告请先检查驱动设置，不要手动删除恢复记录后强行重启。

### PRL 收款

- **Pearl Wallet** 填写 prl1p 开头的 PRL 公开收款地址。单张 NVIDIA 默认使用 WildRig + [Pearlhash.xyz](https://pearlhash.xyz/)，可切换至 Kryptex HK。Intel 默认使用 CPPminer + Kryptex HK，可选 [Pearlhash.io](https://pearlhash.io/coins/pearl) 直收，PPS 或 PPLNS 需在矿池设置。混选显卡或多张 NVIDIA 时走 CPPminer 路线。
- **Kryptex** 填写[个人资料](https://www.kryptex.com/site/profile)中的 Mining Username，复制 krx 开头的用户名，不带矿机名。
- **USDT · ERC20** 仅适用于单张 NVIDIA 的 WildRig 路线。填写自己的 Ethereum 主网 0x 地址，软件自动添加 AE-。仅检查基本格式，请自行核对完整地址及网络，切勿输入私钥或助记词。[矿池](https://pearlhash.xyz/auto-exchange)满 5 PRL 后分批兑换，交易费和网络费另扣。不同账号余额分开累计。日估仍是兑换前的毛收益。

请仅在当地允许的地区使用，遵守适用法律和上游软件条款。电费由使用者承担。

## 矿池、收费与隐私

| 路线 | 连接 | 费用 |
|---|---|---|
| TRAI | pool.tenrai-technologies.org:28741，TLS | MineLite 1% |
| POWM | stratum-1.powmachina.com:7699，明文 TCP | MineLite 1% |
| RQT | pool.requant.network:19340，明文 HTTP，仅测试网 | MineLite 1%，测试网 |
| PRL Intel | CPPminer oneDNN · Kryptex HK 或 Pearlhash.io 香港 · 明文 TCP | MineLite 1%，Pearlhash.io 池费 PPS 3% 或 PPLNS 1% |
| PRL NVIDIA | WildRig 1.0.16 · hk.pearlhash.net:9000、pool.pearlhash.xyz:9000 · 明文 TCP | MineLite 1%，该池 WildRig 0%，矿池 1% |
| PRL NVIDIA | CPPminer CUDA · Kryptex 香港 · 明文 TCP | MineLite 1%，Kryptex PPS+ 3% |

**所有联网挖矿路线均收取一次 MineLite 1% 开发者费，含 RQT 测试网。** 离线测速免费。按工作量或运行时间分配，短期实际到账比例会有波动。矿池费另计。内置引擎保留原有 1% 分配，内置 TRAI、POWM 和 RQT 保留签名策略验证，服务不可用、签名校验失败或配置过期可能导致无法开挖。PRL 可指定原版支持的 TCP 矿池，使用其他矿池时估值不一定适用。

**TRAI 可选 NVIDIA 引擎** · 将 [suprminer 1.9.120 官方 Windows NVIDIA 版](https://github.com/ocminer/suprminer/releases/tag/v1.9.120) 完整解压到启动器同级的 **suprminer** 子目录，保留 **suprminer-neptune.exe** 和原有 DLL。重启 MineLite，启动前检查引擎名称。仅支持单张 NVIDIA 显卡和指定指纹的 EXE。关闭程序后移走该文件夹即可恢复内置 OpenCL 引擎。离线测速始终使用内置引擎。两个外部引擎都不随包分发。

外部引擎按显卡和币种在本机累计有效时长。连接矿池且有近期算力读数的用户挖矿时间累计满 99 分钟后，程序先停下用户任务，再启动最长 60 秒的开发者任务（含启动时间），随后恢复原矿池与用户收款标识。任何阶段都可停止。空闲时不会运行，提前停止不追扣。WildRig 开发者时段使用同一 Pearlhash.xyz 矿池和独立的 PRL 收款地址。重新连接会产生额外等待，开发者算力和份额不计入用户统计。

收款输入按币保留在当前程序内存中。程序与宿主间使用标准输入传递，个别原版引擎如 WildRig 最终会使用公开地址作为进程参数。矿池可见 IP、公开收款标识与矿机名。不要公开原始日志、用户目录、密钥或敏感截图。原引擎可能写入自己的配置、缓存和日志，POWM 的 finality 密钥需单独保管。

## 钱包入口

- **PRL** 点击「创建钱包」后可二选一。**Kryptex** 直接打开[官方登录页](https://www.kryptex.com/login)，新用户可点 Create Account 注册。**Pearl Wallet** 优先打开本机 3.0.0 版，未匹配时前往 [Pearl Research Labs 钱包发布页](https://github.com/pearl-research-labs/pearl/releases/tag/pearl-wallet-v3.0.0)。
- POWM 优先尝试本机 PowMachina Wallet 1.0.5。回退到 [PowMachina 官网的 Wallet 下载区](https://powmachina.com/download/)。
- TRAI 打开 [Tenrai 官方网页钱包](https://wallet.tenrai-technologies.org/)。[创建和备份说明](https://docs.tenrai-technologies.org/use/wallet/create-or-restore/)
- RQT 打开 [Requant 测试网网页钱包](https://requant.network/wallet/)。矿工识别的是公开 Key Hash。参见[官方快速入门](https://requant.network/docs/quick-start)。

仅用户点击时才尝试打开钱包。两款桌面钱包按已知安装位置及关键文件 SHA-256 匹配，文件指纹不代表发布者数字签名。文件缺失或版本更换时改为项目页面，不自动安装任何软件。操作前请核对钱包来源和域名。

## 收益口径

- 未选卡、没有算力、正在预热、报价缺失或过期，以及双卡数据不全时，缺失的数值显示「—」。POWM 若只有产量数据，只显示币量。RQT 不显示现金估值。
- 当前币种按真实引擎输出计算 24 小时毛收益，未扣电费或手续费。原有双卡 PRL 守护程序的状态只读接入，读取最近的本机速率并检查新鲜度，不会转换成平台任务。测速与联网的估值均不代表矿池已入账或钱包已到账。详情页可查看来源。关闭程序不会保存本次测速和收益历史。
- 行情仅用来换算，不用机型参考算力补缺。优先采用当前有效的本机或内置报价，选币时按需读取 [MineLite 日收益快照](https://minelite.cc/news/earnings.json)，官网无法访问或报价过期时会尝试 GitHub 上的同一文件。有效行情会缓存到本机。主网挖矿获得算力后按需刷新。超过 26 小时不再计价，测速期间不主动联网，结束后可点「联网刷新」。程序不会把显卡或钱包信息发到行情站。

## 兼容说明

启动前会再次核对功耗。如上限变化，请检查新值并重新确认。驱动过旧或版本未知、设备映射不清、文件缺失会影响相应路线。Windows 无法可靠确认其他矿工所用显卡时，保留占用保护。重测失败后旧算力会清除。地址校验能发现输入错误，不能确认收款地址的归属，请仔细核对本人公开收款信息。

## 验证

构建时核对四个基础包，并单独核验基于 PowMachina 1.0.7 构建的主程序与同版本官方 CUDA 插件。运行前复核对应文件和设备。引擎目录互相隔离。NVIDIA 使用 NVML、NVAPI 核对功耗与关键温度，Intel 由原版控制器写功耗、平台独立核实 PL1。停止采用宿主正常退出和本次任务的 Windows Job Object，确认进程树排空后恢复。意外断电、系统强制终止、驱动故障或外部并发修改时不保证自动恢复。

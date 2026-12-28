# MineLite Platform · 0.6.8

Windows x64 · [Website](https://minelite.cc/) · [Download](https://github.com/GeZC1992/MineLite/releases/download/minelite-v0.6.8/MineLite-v0.6.8-windows-x64.zip) · [简体中文](#中文说明)

Extract the entire ZIP and run **MineLite.exe** from the top-level folder. Keep the four miner folders under **engines**. Opening the app only detects your GPUs. Benchmarking and mining both require confirmation.

**Language** defaults to English on first launch. Select **中文** in the upper-right corner to switch to Simplified Chinese, or **EN** to switch back. MineLite saves your choice immediately in %LOCALAPPDATA%\MineLite\platform-language.txt for your Windows account and restores it on the next launch. The standalone miners keep their own preferences.

### Updating from 0.6.7 or earlier

If **Update** reports a connection failure, download [the current release](https://github.com/GeZC1992/MineLite/releases/download/minelite-v0.6.8/MineLite-v0.6.8-windows-x64.zip) manually. Stop your mining tasks, extract to a short new path such as D:\MineLite and keep the previous installation until you have verified the new one. The app checks for updates even when GPU detection finds no usable cards. If the destination exists, you can confirm a separate folder without overwriting it.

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
- NVIDIA power defaults respect the driver range and current limit. A fixed limit stays driver-managed. On new models with limited secondary sensors the confirmation shows a reduced 75 °C core stop. Missing core readings block the job. Do not continue if cooling or telemetry is unreliable.
- PRL verifies the GPU by PCI and UUID on NVIDIA. On systems with multiple NVIDIA GPUs, TRAI uses the bundled engine. Identical Intel models cannot run PRL or RQT where the engine cannot identify them uniquely. Stop other jobs on the selected hardware first.
- For NVIDIA PRL mining, install [original SRBMiner 4.0.0](https://github.com/doktor83/SRBMiner-Multi/releases/tag/4.0.0) separately. MineLite checks for it before asking for your payout ID. The built-in PRL benchmark needs no SRBMiner. One retry is allowed only if the RQT pool explicitly fails to provide the first job, after the previous process and power settings have been restored.

## Getting started

1. Stop any external miner and automatic restart task using the GPU you intend to select. MineLite can read an existing PRL job's status but cannot stop it. Avoid running two power controllers on the same GPU.
2. Select one or both GPUs. Click the ticker in the header to choose TRAI, POWM, RQT or PRL. MineLite checks PCI device identity, package integrity and GPU availability before starting. Adjust the power limit if needed. Double-click its label to reset it.
3. **Benchmark** runs real GPU work offline, one GPU at a time. Allow about 50 seconds per card (47 for PRL). The NVIDIA POWM benchmark allows up to 120 seconds including warm-up. Live pool startup can take longer. A connected timer means the pool has responded and the first rate is pending. No wallet, pool connection, coins or developer fees are involved. PRL uses a fixed offline test job. On NVIDIA, the benchmark uses CPPminer CUDA while mining uses SRBMiner, so their reported rates are not directly comparable.
4. **Start mining** connects to a pool, consumes electricity and applies the fees below. Check the coin, network, GPUs, limits, payout ID and fees before confirming. Use only a public payout ID you control. **RQT is testnet only.** Select **Start testnet** and enter the public 64-character hexadecimal Key Hash from the wallet's Receive page. Never enter a private key or recovery phrase.
5. Changing the selected coin leaves running jobs alone. You can start a different coin on an idle GPU. **Stop** ends only jobs for the displayed coin started in this window. Open **Guide** to stop a single GPU. When closing, allow time for workers to exit and power limits to be restored. If recovery fails, inspect the driver settings before restarting. Keep the recovery record until you have resolved the issue.

### PRL payouts

Click **Start mining**, then choose **Pearl Wallet** for a public `prl1p` receiving address or **Kryptex** for account payouts. For Kryptex, click **Open Kryptex profile**, sign in and copy **Mining Username** from your [profile](https://www.kryptex.com/site/profile). Paste the username starting with `krx` without a worker suffix. Do not enter an email or password in MineLite. Review the pool and fees before confirming.

Use only where permitted. You are responsible for local rules, upstream terms and electricity costs.

## Pools, fees and privacy

| Route | Connection | Fees |
|---|---|---|
| TRAI | pool.tenrai-technologies.org:28741 over TLS | MineLite 1% |
| POWM | stratum-1.powmachina.com:7699 over unencrypted TCP | MineLite 1% |
| RQT | pool.requant.network:19340 over unencrypted HTTP, testnet only | MineLite 1% on testnet |
| PRL Intel | CPPminer oneDNN, prl-hk.kryptex.network:7048 over unencrypted TCP by default | MineLite 1% |
| PRL NVIDIA | Your own original SRBMiner 4.0.0, same default pool | MineLite 1%, upstream PearlHash 2% |

**Every live route, including RQT testnet, has one MineLite developer fee of 1%.** Benchmarking is free. The amount is based on work or time, so it will not equal exactly 1% of any short payout. Pool fees are separate. The bundled engines keep their existing 1% allocation. Bundled TRAI, POWM and RQT retain their signed online policy checks. An unavailable service, invalid signature or expired configuration can prevent mining. PRL supports compatible TCP pools, but estimates may not apply to other pools. For NVIDIA PRL, install the original [SRBMiner 4.0.0](https://github.com/doktor83/SRBMiner-Multi/releases/tag/4.0.0) separately and select its verified **SRBMiner-MULTI.exe** when prompted. The separate 2% upstream fee for PearlHash still applies. Both payout methods have the same fees.

**Optional TRAI engine for NVIDIA** · Extract the complete original [suprminer 1.9.120 Windows NVIDIA archive](https://github.com/ocminer/suprminer/releases/tag/v1.9.120) into a **suprminer** subfolder beside the launcher. Keep its DLLs alongside **suprminer-neptune.exe**. Restart MineLite. Check the engine name before starting. This option is limited to one verified NVIDIA device and the pinned EXE. To use the bundled OpenCL engine again, close the app and move this folder away. Benchmarks always use the bundled engine. Neither external engine is included in the ZIP.

For external engines, MineLite saves active time by GPU and coin on this PC. After 99 minutes of connected user mining with a current rate, it stops the user job, runs one developer window of up to 60 seconds (including startup), then reconnects to your pool with your original payout ID. You can stop either phase. No fee job runs when the app is idle, and interrupted windows are not replayed. The PRL developer window uses the default Kryptex pool. Reconnection can take extra time. Developer rates and shares are excluded from your counters.

Payout entries stay in memory by coin for the current session. The app sends them to its host over standard input. Some engines, including SRBMiner, can expose public payout IDs in process arguments. Pools can see your IP address, public payout ID and worker name. Keep raw logs, user folders, keys and sensitive screenshots private. Engines may create configuration files, caches and logs. Protect the POWM finality key separately.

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

**MineLite Platform · 0.6.8**

Windows x64。请完整解压，打开最外层 MineLite.exe。四个引擎运行目录必须与主程序一同保留。打开窗口只会识别显卡，测速和挖矿均须明确确认。

首次启动默认显示英文。点击右上角 **中文** 切换到简体中文，点击 **EN** 切回英文。程序会立即保存选择，下次打开时沿用。语言设置保存在当前 Windows 用户的 %LOCALAPPDATA%\MineLite\platform-language.txt，独立矿工的语言不受影响。

### 从 0.6.7 或更早版本升级

旧版如果提示检查更新失败，请到[正式发布页](https://github.com/GeZC1992/MineLite/releases/download/minelite-v0.6.8/MineLite-v0.6.8-windows-x64.zip)手动下载。先停下自己的挖矿任务，完整解压到较短的新路径（例如 D:\MineLite），验证成功前请保留原目录。新版即使没有可用显卡也可检查更新。目标目录已存在时可以确认新目录，不覆盖已有文件。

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
- NVIDIA 默认功耗按驱动范围及当前上限设置。固定功耗由驱动管理。新型号若只能读取部分传感器，确认时会提示核心温度达到 75°C 即停止。无法读取核心温度时禁止启动。散热或监控异常时请停用。
- NVIDIA 挖 PRL 会核对 PCI 与 UUID。多张 NVIDIA 卡时，TRAI 使用内置引擎。同型号 Intel 卡若不能唯一映射，PRL 和 RQT 会禁用并提示原因。使用前请停下对应显卡上的其他任务。
- NVIDIA 挖 PRL 需另装[原版 SRBMiner 4.0.0](https://github.com/doktor83/SRBMiner-Multi/releases/tag/4.0.0)。程序在填写收款信息前检查，离线测速不需要。RQT 仅在矿池明确未返回首个任务时，等进程退出并恢复功耗后重试一次。

## 使用

1. 先停用同卡外部任务和自动守护程序。正在运行的日常 PRL 任务只读观察，平台不会替你停止其他程序。若旧任务自动恢复，请先处理相应计划任务。不要让两套控制软件同时调节同一张卡。
2. 勾选显卡，点击标题中的币名切换 TRAI、POWM、RQT 或 PRL。按 PCI 选择设备，映射不唯一、原包校验失败或存在占用时拒绝启动。勾选后可调功耗，双击标签恢复本次默认值。
3. **离线测速** 使用真实显卡计算。每张卡通常约 50 秒，PRL 约 47 秒。NVIDIA 跑 POWM 测速含预热最多约 120 秒。联网启动可能更久。「已连接」旁的秒数表示已连上矿池，仍在等待首次算力。多卡按顺序执行。无需钱包，不连接矿池、不产币、不收开发者费。PRL 使用原版离线固定测试任务，报告来自实际执行和计时。NVIDIA 测速用 CPPminer CUDA，联网仅用 SRBMiner，二者不可直接视作同一引擎。
4. **开始挖矿** 会真实连接矿池、消耗电力并按原版规则计费。确认币种、网络、显卡、功耗、收款信息和费率后再启动。仅填写本人控制的公开收款信息。**RQT 仅接测试网**，填写收款页上 64 个十六进制字符的公开 Key Hash，不能填私钥。
5. 切币不会结束已有任务。可选另一张空闲卡启动不同币种。**停止任务** 只停止当前币种在本窗口创建的任务。也可以在 **说明** 中单独停止某张卡。退出时等待所属进程结束与功耗恢复。遇到恢复警告请先检查驱动设置，不要手动删除恢复记录后强行重启。

### PRL 收款

点击 **开始挖矿**，选择 **Pearl Wallet** 或 **Kryptex**。前者填写 `prl1p` 开头的公开收款地址。后者点击 **打开 Kryptex 个人资料**，登录后在[个人资料](https://www.kryptex.com/site/profile)找到 **Mining Username（挖矿用户名）**，复制 `krx` 开头的用户名，不加矿机名后缀。不要在 MineLite 中输入邮箱或登录密码。核对矿池和费用后再确认启动。

请仅在当地允许的地区使用，遵守适用法律和上游软件条款。电费由使用者承担。

## 矿池、收费与隐私

| 路线 | 连接 | 费用 |
|---|---|---|
| TRAI | pool.tenrai-technologies.org:28741，TLS | MineLite 1% |
| POWM | stratum-1.powmachina.com:7699，明文 TCP | MineLite 1% |
| RQT | pool.requant.network:19340，明文 HTTP，仅测试网 | MineLite 1%，测试网 |
| PRL Intel | CPPminer oneDNN，默认 prl-hk.kryptex.network:7048，明文 TCP | MineLite 1% |
| PRL NVIDIA | 用户本机原版 SRBMiner 4.0.0，默认同上 | MineLite 1%，上游 PearlHash 2% |

**所有联网挖矿路线均收取一次 MineLite 1% 开发者费，含 RQT 测试网。** 离线测速免费。按工作量或运行时间分配，短期实际到账比例会有波动。矿池费另计。内置引擎保留原有 1% 分配，内置 TRAI、POWM 和 RQT 保留签名策略验证，服务不可用、签名校验失败或配置过期可能导致无法开挖。PRL 可指定原版支持的 TCP 矿池，使用其他矿池时估值不一定适用。NVIDIA 挖 PRL 需单独安装原版 [SRBMiner 4.0.0](https://github.com/doktor83/SRBMiner-Multi/releases/tag/4.0.0)，按提示选择 **SRBMiner-MULTI.exe** 进行文件校验。上游 PearlHash 另收 2%，两种收款方式费率相同。

**TRAI 可选 NVIDIA 引擎** · 将 [suprminer 1.9.120 官方 Windows NVIDIA 版](https://github.com/ocminer/suprminer/releases/tag/v1.9.120) 完整解压到启动器同级的 **suprminer** 子目录，保留 **suprminer-neptune.exe** 和原有 DLL。重启 MineLite，启动前检查引擎名称。仅支持单张 NVIDIA 显卡和指定指纹的 EXE。关闭程序后移走该文件夹即可恢复内置 OpenCL 引擎。离线测速始终使用内置引擎。两个外部引擎都不随包分发。

外部引擎按显卡和币种在本机累计有效时长。连接矿池且有近期算力读数的用户挖矿时间累计满 99 分钟后，程序先停下用户任务，再启动最长 60 秒的开发者任务（含启动时间），随后恢复原矿池与用户收款标识。任何阶段都可停止。空闲时不会运行，提前停止不追扣。PRL 开发者任务使用默认 Kryptex 矿池。重新连接会产生额外等待，开发者算力和份额不计入用户统计。

收款输入按币保留在当前程序内存中。程序与宿主间使用标准输入传递，个别原版引擎如 SRBMiner 最终会使用公开地址作为进程参数。矿池可见 IP、公开收款标识与矿机名。不要公开原始日志、用户目录、密钥或敏感截图。原引擎可能写入自己的配置、缓存和日志，POWM 的 finality 密钥需单独保管。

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

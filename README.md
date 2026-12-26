# MineLite Platform · 0.6.4

Windows x64 · [Website](https://gezc1992.github.io/MineLite/) · [Download](https://github.com/GeZC1992/MineLite/releases/download/minelite-v0.6.4/MineLite-v0.6.4-windows-x64.zip) · [简体中文](#中文说明)

Extract the entire ZIP and run **MineLite.exe** from the top-level folder. Keep the four original miner folders under **engines**. Opening the app only detects your GPUs. Benchmarking and mining both require confirmation.

**Language** defaults to English on first launch. Select **中文** in the upper-right corner to switch to Simplified Chinese, or **EN** to switch back. MineLite saves your choice immediately in %LOCALAPPDATA%\MineLite\platform-language.txt for your Windows account and restores it on the next launch. The standalone miners keep their own preferences.

### Upgrading from MineLite-POWM

The old POWM update channel now delivers the unified app. The compatibility ZIP retains **MineLite-POWM.exe** and **runtime** for the existing updater and opens on POWM. Future updates use [GeZC1992/MineLite](https://github.com/GeZC1992/MineLite/releases). No mining begins on launch. Previous installations stay in place.

**Update** checks GitHub for a newer stable version. The optional daily check prompts only when idle. Installation requires confirmation, verifies the release SHA-256 and extracts to a new sibling folder. These Windows binaries are unsigned. Verify the ZIP before running it.

## Getting started

1. Stop any external miner and automatic restart task using the GPU you intend to select. MineLite can read an existing PRL job's status but cannot stop it. Avoid running two power controllers on the same GPU.
2. Select one or both GPUs. Click the ticker in the header to choose TRAI, POWM, RQT or PRL. This build supports the tested Arc A770 and RTX 4080 configurations. MineLite checks PCI device identity, package integrity and GPU availability before starting. Adjust the power limit if needed. Double-click its label to reset it.
3. **Benchmark** runs real GPU work offline, one GPU at a time. Allow about 50 seconds per GPU for TRAI, POWM or RQT and 47 seconds for PRL. No wallet, pool connection, coins or developer fees are involved. PRL uses a fixed offline test job. On NVIDIA, the benchmark uses CPPminer CUDA while mining uses SRBMiner, so their reported rates are not directly comparable.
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
| PRL NVIDIA | Your own original SRBMiner 3.9.5, same default pool | MineLite 0%, upstream PearlHash 2% |

Pool fees are separate. Each engine applies its own fee policy once. TRAI, POWM and RQT retain their original online policy checks. An unavailable service, invalid signature or expired configuration can prevent mining. PRL supports compatible TCP pools, but estimates may not apply to other pools. SRBMiner is not bundled. If prompted, select the installed original executable. Only the pinned 3.9.5 file fingerprint is supported.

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

Quotes convert measured work to estimates. GPU model averages never fill missing rates. MineLite prefers a valid local or bundled snapshot and can fetch the [daily feed](https://gezc1992.github.io/MineLite/news/earnings.json) when you open the coin selector. Quotes expire after 26 hours. The app does not initiate a refresh during a benchmark or send GPU or wallet details to the feed.

## Verification

The build checks the four original ZIP hashes and their manifests. Before starting, MineLite checks the selected package and device again. Engines have separate runtime folders. NVIDIA monitoring uses NVML and NVAPI. The Intel controller applies limits and MineLite independently checks PL1. On stop, MineLite asks the host to exit, checks the session's Windows Job Object and restores power limits after the process tree drains. Power loss, forced termination, driver faults or external changes can interrupt recovery.


---

## 中文说明

**MineLite Platform · 0.6.4**

Windows x64。请完整解压，打开最外层 MineLite.exe。四个原版运行目录必须与主程序一同保留。打开窗口只会识别显卡，测速和挖矿均须明确确认。

首次启动默认显示英文。点击右上角 **中文** 切换到简体中文，点击 **EN** 切回英文。程序会立即保存选择，下次打开时沿用。语言设置保存在当前 Windows 用户的 %LOCALAPPDATA%\MineLite\platform-language.txt，独立矿工的语言不受影响。

### 从 MineLite-POWM 升级

旧 POWM 更新通道现提供统一版。兼容包为旧更新器保留 **MineLite-POWM.exe** 和 **runtime** 目录，默认选中 POWM，后续更新来自 [GeZC1992/MineLite](https://github.com/GeZC1992/MineLite/releases)。打开程序不会开始挖矿，原目录会保留。

点击 **更新** 可检查 GitHub 正式版。可关闭每日检查，运行中不弹升级通知。经你确认后，程序会核对发行包 SHA-256，解压到相邻新目录。Windows 程序未签名，运行前请核对文件。

## 使用

1. 先停用同卡外部任务和自动守护程序。正在运行的日常 PRL 任务只读观察，平台不会替你停止其他程序。若旧任务自动恢复，请先处理相应计划任务。不要让两套控制软件同时调节同一张卡。
2. 勾选显卡，点击标题中的币名切换 TRAI、POWM、RQT 或 PRL。仅支持当前已核对的 A770、RTX 4080 路线。按 PCI 选择设备，映射不唯一、原包校验失败或存在占用时拒绝启动。勾选后可调功耗，双击标签恢复本次默认值。
3. **离线测速** 使用真实显卡计算。前三币每张卡约 50 秒，PRL 约 47 秒。多卡按顺序执行。无需钱包，不连接矿池、不产币、不收开发者费。PRL 使用原版离线固定测试任务，报告来自实际执行和计时。NVIDIA 测速用 CPPminer CUDA，联网仅用 SRBMiner，二者不可直接视作同一引擎。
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
| PRL NVIDIA | 用户本机原版 SRBMiner 3.9.5，默认同上 | MineLite 0%，上游 PearlHash 2% |

矿池费另计，费用由原引擎执行，平台不二次分配。前三项保留原版联网策略验证，服务不可用、签名校验失败或配置过期可能导致无法开挖。PRL 可指定原版支持的 TCP 矿池，使用其他矿池时估值不一定适用。SRBMiner 不随包提供，第一次启动可能要求选择已安装的原版 EXE。只验证 3.9.5 指定文件指纹。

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
- 行情仅用来换算，不用机型参考算力补缺。优先采用当前有效的本机或内置报价，选币时按需读取 [MineLite 日收益快照](https://gezc1992.github.io/MineLite/news/earnings.json)，超过 26 小时不再计价，测速期间不主动刷新。程序不会把显卡或钱包信息发到行情站。

## 验证

构建时检查四个原始 ZIP 的 SHA-256 及包内清单，运行前复核对应文件和设备。引擎目录互相隔离。NVIDIA 使用 NVML、NVAPI 核对功耗与关键温度，Intel 由原版控制器写功耗、平台独立核实 PL1。停止采用宿主正常退出和本次任务的 Windows Job Object，确认进程树排空后恢复。意外断电、系统强制终止、驱动故障或外部并发修改时不保证自动恢复。

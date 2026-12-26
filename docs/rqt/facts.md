# MineLite 0.6.4 · RQT

[Windows x64 ZIP](https://github.com/GeZC1992/MineLite/releases/download/minelite-v0.6.4/MineLite-v0.6.4-windows-x64.zip) · [Guide / 使用说明](https://github.com/GeZC1992/MineLite#readme)

SHA-256: 75d221e89a07e2e67657a1b85ef38f349ac9cb5df91261f80b92e99e94b2b603

## Historical engine notes / 旧版记录

# MineLite-RQT · Requant public testnet

Windows x64 · v0.1.4 · TNet v1 · 145 W

A770 16 GB hardware tested. OpenCL paths for A770 8 GB, A750, A580 and A380. Experimental B570 and B580 support compiled for BMG-G21 offline. No B-series hardware measurements.

Test coins have no monetary value. Free offline benchmark. MineLite allocates up to 1% of completed equal testnet batches to the developer, with no catch-up. Upstream CPPminer TNet has no miner fee. Unencrypted HTTP to pool.requant.network:19340. Use only a public payout Key Hash. Warns at 80°C and stops at 88°C.

[GitHub](https://github.com/GeZC1992/MineLite/releases/tag/minelite-v0.6.4) · [Windows ZIP](https://github.com/GeZC1992/MineLite/releases/download/minelite-v0.6.4/MineLite-v0.6.4-windows-x64.zip) · [English](https://gezc1992.github.io/MineLite/rqt/) · [中文](https://gezc1992.github.io/MineLite/zh/rqt/)

SHA-256 `75d221e89a07e2e67657a1b85ef38f349ac9cb5df91261f80b92e99e94b2b603`

A770 16 GB offline benchmark at a 145 W cap measured 2.76 M tickets/s. Batch allocation was checked on testnet. Developer payout was not verified.

This build only supports RQT testnet. At mining startup and every 24 hours, it fetches the developer address and pool from CloudBase. It verifies the Ed25519 signature, network, revision and expiry. Offline benchmarks and status checks skip this request. If offline, only a verified, unexpired cache can be used. Mining stops without a valid policy. The file cannot change your payout, pool, 1% fee or GPU settings. The server sees IP and client identifier. Run `.\MineLite.exe --fee-info` to inspect the current policy.

## Windows GUI hardware runs · v0.1.4

[Step-by-step screenshots](https://gezc1992.github.io/MineLite/rqt/#setup). Extract all files, keep engines and start MineLite.exe. The following are independent offline averages after warm-up.

- A770 16 GB · 135 W (Intel slider) · 2.639 M tickets/s · peak core 66 °C · peak VRAM 72 °C
- RTX 4080 · 230 W (external) · 6.836 M tickets/s · peak core 64 °C · peak VRAM 66 °C

NVIDIA limits apply at start and are restored on normal stop. The external hotspot guard used in testing is not bundled.

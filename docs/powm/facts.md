# MineLite 0.6.4 · POWM

[Windows x64 ZIP](https://github.com/GeZC1992/MineLite/releases/download/minelite-v0.6.4/MineLite-v0.6.4-windows-x64.zip) · [Guide / 使用说明](https://github.com/GeZC1992/MineLite#readme)

SHA-256: 75d221e89a07e2e67657a1b85ef38f349ac9cb5df91261f80b92e99e94b2b603

## Historical engine notes / 旧版记录

# MineLite-POWM · PowMachina (POWM) for Intel Arc A770 16 GB

A770 16 GB hardware tested. OpenCL paths for A770 8 GB, A750, A580 and A380. Experimental B570 and B580 support compiled for BMG-G21 offline. No B-series hardware measurements.

Independent MineLite Windows x64 miner v0.1.5 · MachinaHash-G · OpenCL. Tested on one desktop A770 16 GB. No verified claim for other Arc cards. Unaffiliated with Intel.

- [English instructions](https://gezc1992.github.io/MineLite/powm/) · [中文说明](https://gezc1992.github.io/MineLite/zh/powm/)
- [Official project release](https://github.com/GeZC1992/MineLite/releases/tag/minelite-v0.6.4) · [Windows x64 ZIP](https://github.com/GeZC1992/MineLite/releases/download/minelite-v0.6.4/MineLite-v0.6.4-windows-x64.zip)
- SHA-256 `75d221e89a07e2e67657a1b85ef38f349ac9cb5df91261f80b92e99e94b2b603`
- Unsigned binary. Keep security protections enabled. Use public receiving addresses only.
- Pool fee for the miner developer: 1% of completed compute batches. Offline benchmark: free.
- Intel power cap 142 W, preserving lower settings. No automatic fan changes. At 88°C core or VRAM, pool mining stops for 10 minutes. One retry requires both readings below 82°C and a verified reduction of 10 W. A second trip ends the session.
- Full duty through 86°C. Default pool uses unencrypted TCP.

## Pool measurements on 2026-12-23

Windows x64 · A770 16 GB · 142 W cap · 100% fan set externally · RTX 4080 mining Pearl in the same PC. On December 23, 2026, the 29 intervals after the initial 30 seconds averaged **315.63 kH/s** including developer work, with a minimum of 314.57 kH/s. The first interval averaged 294.91 kH/s and the full 15-minute run averaged 314.94 kH/s. Peak core / VRAM 65°C / 84°C. User accepted / rejected 31 / 0. The plugin passed all 500 upstream GPU vectors. This 15-minute test does not establish 24/7 stability or payouts.

The same PC ran an RTX 4080 mining Pearl. Total rates include developer work. Share counts depend on difficulty. No long-term earnings or payout guarantee.


These pool results are from the 142 W v0.1.0 build.

This build only supports POWM mainnet. At mining startup and every 24 hours, it fetches the developer address and pool from CloudBase. It verifies the Ed25519 signature, network, revision and expiry. Offline benchmarks and status checks skip this request. If offline, only a verified, unexpired cache can be used. Mining stops without a valid policy. The file cannot change your payout, pool, 1% fee or GPU settings. The server sees IP and client identifier. Run `.\MineLite.exe --fee-info` to inspect the current policy.

## Windows GUI hardware runs · v0.1.5

[Step-by-step screenshots](https://gezc1992.github.io/MineLite/powm/#setup). Extract all files, keep engines and start MineLite.exe. The following are independent offline averages after warm-up.

- A770 16 GB · 132 W (Intel slider) · 305.63 kH/s · peak core 65 °C · peak VRAM 84 °C
- RTX 4080 · 230 W (external) · 651.94 kH/s · peak core 57 °C · peak VRAM 78 °C

NVIDIA limits apply at start and are restored on normal stop. The external hotspot guard used in testing is not bundled.

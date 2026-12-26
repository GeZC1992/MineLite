# MineLite 0.6.4 · TRAI

[Windows x64 ZIP](https://github.com/GeZC1992/MineLite/releases/download/minelite-v0.6.4/MineLite-v0.6.4-windows-x64.zip) · [Guide / 使用说明](https://github.com/GeZC1992/MineLite#readme)

SHA-256: 75d221e89a07e2e67657a1b85ef38f349ac9cb5df91261f80b92e99e94b2b603

## Historical engine notes / 旧版记录

# MineLite-TRAI · Tenrai (TRAI) for Intel Arc A770 16 GB

A770 16 GB hardware tested. OpenCL paths for A770 8 GB, A750, A580 and A380. Experimental B570 and B580 support compiled for BMG-G21 offline. No B-series hardware measurements.

Independent MineLite Windows x64 miner v0.1.0.13 · TenQ · OpenCL. Tested on one desktop A770 16 GB. The shared Arc SIMD8 kernel also targets A770 8 GB, A750, A580 and A380. Choose Benchmark for a free offline test without a wallet. Unaffiliated with Intel.

- [English instructions](https://gezc1992.github.io/MineLite/trai/) · [中文说明](https://gezc1992.github.io/MineLite/zh/trai/)
- [Official project release](https://github.com/GeZC1992/MineLite/releases/tag/minelite-v0.6.4) · [Windows x64 ZIP](https://github.com/GeZC1992/MineLite/releases/download/minelite-v0.6.4/MineLite-v0.6.4-windows-x64.zip)
- SHA-256 `75d221e89a07e2e67657a1b85ef38f349ac9cb5df91261f80b92e99e94b2b603`
- Unsigned binary. Keep security protections enabled. Use public receiving addresses only.
- Pool fee for the miner developer: 1% of completed compute batches. Offline benchmark: free.
- Intel power cap 155 W, preserving lower settings. No automatic fan changes. At 88°C core or VRAM, pool mining stops for 10 minutes. One retry requires both readings below 82°C and a verified reduction of 10 W. A second trip ends the session.
- At 86°C duty drops to 95% until both readings stay below 82°C for 60 seconds.

## Pool measurements on 2026-12-23

The v0.1.0.8 candidate at 155 W averaged **2.347 MH/s** over the final 90 seconds at 154.8 W with the original fan curve. The full 210-second average including startup was 2.156 MH/s. Peak core / VRAM 71°C / 82°C. User shares 39 accepted, 0 rejected.

The same PC ran an RTX 4080 mining Pearl. Total rates include developer work. Share counts depend on difficulty. No long-term earnings or payout guarantee.

## Windows GUI hardware runs · v0.1.0.13

[Step-by-step screenshots](https://gezc1992.github.io/MineLite/trai/#setup). Extract all files, keep engines and start MineLite.exe. The following are independent offline averages after warm-up.

- A770 16 GB · 145 W (Intel slider) · 2.266 MH/s · peak core 64 °C · peak VRAM 78 °C
- RTX 4080 · 230 W (external) · 4.414 MH/s · peak core 60 °C · peak VRAM 74 °C

NVIDIA limits apply at start and are restored on normal stop. The external hotspot guard used in testing is not bundled.

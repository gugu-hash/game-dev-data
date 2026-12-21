# UE5 Game Data · 游戏开发任务集

[**Open the interactive demo**](https://gugu-hash.github.io/ue5-game-data/en/) · [**中文展示**](https://gugu-hash.github.io/ue5-game-data/) · [60 秒实机合辑](https://gugu-hash.github.io/ue5-game-data/assets/reel.mp4)

[![Sunspire and Ridgewind Drift gameplay](assets/showcase.jpg)](https://gugu-hash.github.io/ue5-game-data/)

Two game development tasks for coding agents. Each pairs a design brief and a UE5 starter project with observable gameplay requirements. The demo connects example requirements to footage, runtime measurements and contrasting outcomes.

这两道题要求编程智能体从起步工程出发，交付可玩的 Linux 游戏。点击案例可以对照设计图、操作过程、游戏状态和实机结果。

| Task | What to look for | Data |
|---|---|---|
| [峡谷钩索](https://gugu-hash.github.io/ue5-game-data/canyon/) · [Sunspire](https://gugu-hash.github.io/ue5-game-data/en/canyon/) | Release one anchor, connect to another in flight and land safely. Both recorded attempts make the transfer. Only one reaches the platform. | [17 requirements · 5 events](data/canyon.json) |
| [雾岭对决](https://gugu-hash.github.io/ue5-game-data/ridgewind/) · [Ridgewind Drift](https://gugu-hash.github.io/ue5-game-data/en/ridgewind/) | Beat a fixed-pace ghost and meet drift targets. The fastest of three recorded runs took silver with zero qualifying sectors. | [20 requirements · 5 events](data/ridgewind.json) |

## Reading a sample

In [Sunspire’s transfer sequence](https://gugu-hash.github.io/ue5-game-data/en/canyon/#trace), the player releases at 203.164 seconds of game time and hooks the next anchor at 203.490 seconds. The 0.326-second interval describes one recorded attempt. It is not a grading threshold.

| Field | Meaning |
|---|---|
| `brief`, `workspace` | Bilingual task summary, starting template, target and original public file count |
| `requirement_index` | Public requirement IDs and short topic labels |
| `reference.chapters` | Time ranges in the individual edited video, linked to related requirements |
| `reference.sampled_events` | Selected game-clock observations, values with units and nearby video stills |
| `reference.outcomes` | Results from distinct attempts in each reference build |

Paths in data files are relative to the repository root. `game_clock_s` is elapsed in-game time. `illustrative_frame_s` is a nearby frame in the edited case video. Timing, routes and thresholds from a particular prototype do not prescribe a solution.

## Scope and credits

The public excerpts follow design revision 03. Gameplay comes from earlier V2 reference prototypes developed with Astra 6.3 under separate production direction. Sunspire extends a previous traversal game. Ridgewind Drift begins with a vehicle template. The recordings use automated keyboard and mouse input on Linux Shipping builds with Vulkan and an RTX 3090. Results shown in the games are in-game outcomes, not agent scores.

- Unreal Engine 5.5.4, Third Person / Quinn, Vehicle Advanced and Chaos Vehicles by Epic Games.
- Sunspire’s vegetation and rocks use [Kenney Nature Kit](https://kenney.nl/assets/nature-kit) 2.1 (CC0).
- Gameplay videos use in-game sound and play at original speed. Comparison clips show different attempts and inputs.

This repository contains the public presentation and curated samples. Game source, starter assets, private evaluation procedures and full agent traces are excluded. The demos are recorded gameplay. The website does not run the UE5 binaries.

## Preview locally

Open `index.html` in a browser. The static site also works with `python3 -m http.server 8080` from the repository root. No dependencies or API keys are required.

# Game Development Data Demo · 游戏开发数据 Demo

[**Open the interactive demo**](https://gugu-hash.github.io/game-dev-data/en/) · [**中文展示**](https://gugu-hash.github.io/game-dev-data/) · [60 秒实机合辑](https://gugu-hash.github.io/game-dev-data/assets/reel.mp4)

[![Sunspire and Ridgewind Drift gameplay](assets/showcase.jpg)](https://gugu-hash.github.io/game-dev-data/)

A public selection from a game development task library spanning action adventures, racing, puzzles and simulation. Explore how a design brief connects to a starter project, gameplay footage and records of player input and game state.

这里选取游戏开发任务库中的部分案例。可以从设计图和起步工程看起，也可以直接点开一段操作，对照实机画面和 JSON 记录，查看游戏状态如何变化。

## Selected samples · 精选案例

| Project | Gameplay data | JSON |
|---|---|---|
| [峡谷钩索](https://gugu-hash.github.io/game-dev-data/canyon/) · [Sunspire](https://gugu-hash.github.io/game-dev-data/en/canyon/) | Release one anchor, connect to another in flight and land safely. Both recorded attempts make the transfer. Only one reaches the platform. | [17 requirements · 5 events](data/canyon.json) |
| [雾岭对决](https://gugu-hash.github.io/game-dev-data/ridgewind/) · [Ridgewind Drift](https://gugu-hash.github.io/game-dev-data/en/ridgewind/) | Beat a fixed-pace ghost and meet drift targets. The fastest of three recorded runs took silver with zero qualifying sectors. | [20 requirements · 5 events](data/ridgewind.json) |

## Reading a sample

In [Sunspire’s transfer sequence](https://gugu-hash.github.io/game-dev-data/en/canyon/#trace), the player releases at 203.164 seconds of game time and hooks the next anchor at 203.490 seconds. The 0.326-second interval belongs to this particular run.

In [Ridgewind Drift’s hairpin](https://gugu-hash.github.io/game-dev-data/en/ridgewind/#trace), compare steering input with the front wheel angle as the car slides. The event log captures the moment the driver reverses the steering input before the wheels turn the other way.

| Field | Meaning |
|---|---|
| `brief`, `workspace` | Bilingual task summary, starting template, target and original public file count |
| `requirement_index` | Public requirement IDs and short topic labels |
| `reference.chapters` | Time ranges in the individual edited video, linked to related requirements |
| `reference.sampled_events` | Selected game-clock observations, values with units and nearby video stills |
| `reference.outcomes` | Results from distinct attempts in each reference build |

Paths in data files are relative to the repository root. `game_clock_s` is elapsed in-game time. `illustrative_frame_s` is a nearby frame in the edited case video. Timing, routes and thresholds from a particular prototype do not prescribe a solution.

## Scope and credits

The public excerpts follow design revision 03. Gameplay comes from earlier V2 reference prototypes developed with Astra 6.3 under separate production direction. Sunspire extends a previous traversal game. Ridgewind Drift begins with a vehicle template. The recordings use automated keyboard and mouse input on Linux Shipping builds with Vulkan and an RTX 3090. The finish times and medals belong to the recorded runs.

- Unreal Engine 5.5.4, Third Person / Quinn, Vehicle Advanced and Chaos Vehicles by Epic Games.
- Sunspire’s vegetation and rocks use [Kenney Nature Kit](https://kenney.nl/assets/nature-kit) 2.1 (CC0).
- Gameplay videos use in-game sound and play at original speed. Comparison clips show different attempts and inputs.

The public files include the interactive demo, gameplay recordings and selected JSON data. Full project files, game binaries and private development logs remain outside this repository.

## Preview locally

Open `index.html` in a browser. The static site also works with `python3 -m http.server 8080` from the repository root. No dependencies or API keys are required.

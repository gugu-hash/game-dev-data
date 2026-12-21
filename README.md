# Game Development Data Demo · 游戏开发数据 Demo

[**Open the interactive demo**](https://gugu-hash.github.io/game-dev-data/en/) · [**中文展示**](https://gugu-hash.github.io/game-dev-data/) · [60 秒实机合辑](https://gugu-hash.github.io/game-dev-data/assets/reel.mp4)

[![Game Development Data Demo · AI concept art and level design](assets/showcase.jpg)](https://gugu-hash.github.io/game-dev-data/)

A public selection from a game development task library spanning action adventures, racing, puzzles and simulation. Explore each level through the game design document (GDD), annotated concept art, a prototype recording and structured event data.

案例选自游戏开发任务库。点开关卡，查看设计图里的空间关系，切换到原型实机，沿着一次操作对照角色或车辆的状态变化。

## Selected samples · 精选案例

| Project | Gameplay data | JSON |
|---|---|---|
| [峡谷钩索](https://gugu-hash.github.io/game-dev-data/canyon/) · [Sunspire](https://gugu-hash.github.io/game-dev-data/en/canyon/) | Release one anchor, connect to another in flight and land safely. Both recorded attempts make the transfer. Only one reaches the platform. | [17 requirements · 5 events](data/canyon.json) |
| [雾岭对决](https://gugu-hash.github.io/game-dev-data/ridgewind/) · [Ridgewind Drift](https://gugu-hash.github.io/game-dev-data/en/ridgewind/) | Beat a fixed-pace ghost and meet drift targets. The fastest of three recorded runs took silver with zero qualifying sectors. | [20 requirements · 5 events](data/ridgewind.json) |

## Level design · 关卡设计

| Design question | Interactive scene | Illustrated GDD |
|---|---|---|
| 废弃矿场 · 玩家如何预判吊架的行程？ | [移动吊环、矿壁与落台](https://gugu-hash.github.io/game-dev-data/#canyon-quarry) · [Open scene](https://gugu-hash.github.io/game-dev-data/en/#canyon-quarry) | [峡谷钩索 §4.3](https://gugu-hash.github.io/game-dev-data/canyon/gdd/#quarry) · [Sunspire](https://gugu-hash.github.io/game-dev-data/en/canyon/gdd/#quarry) |
| 临崖发卡 · 走内侧省时，还是在外线控漂？ | [山廊、护栏与弯道出口](https://gugu-hash.github.io/game-dev-data/#ridgewind-hairpin) · [Open scene](https://gugu-hash.github.io/game-dev-data/en/#ridgewind-hairpin) | [雾岭对决 §4.3](https://gugu-hash.github.io/game-dev-data/ridgewind/gdd/#hairpin) · [Ridgewind Drift](https://gugu-hash.github.io/game-dev-data/en/ridgewind/gdd/#hairpin) |

The gallery opens on AI concept art created for this presentation. Switch to **Diagram** for original GDD figures or **Game frame** for screenshots from the earlier reference builds. The videos show those builds in motion.

概念图是本次展示根据文档补绘的 AI 插画。设计图来自 GDD 03，实机帧与录像来自更早的 V2 参考原型。图文页中的时长是设计初排，视频时码用于定位剪辑片段。

## Reading a sample

In [Sunspire’s transfer sequence](https://gugu-hash.github.io/game-dev-data/en/canyon/#trace), the player releases at 203.164 seconds of game time and hooks the next anchor at 203.490 seconds. The 0.326-second interval belongs to this particular run.

In [Ridgewind Drift’s hairpin](https://gugu-hash.github.io/game-dev-data/en/ridgewind/#trace), compare steering input with the front wheel angle as the car slides. The event log captures the moment the driver reverses the steering input before the wheels turn the other way.

| Field | Meaning |
|---|---|
| `brief`, `workspace` | Bilingual task summary, starting template, target and original public file count |
| `requirement_index` | Public requirement IDs and short topic labels |
| `level_design.stages` | GDD sections, level goals, player actions, visual cues, recovery and related requirements |
| `level_design.stages[].details` | Bilingual callouts with positions in percentages from the top left of each concept illustration |
| `reference.chapters` | Time ranges in the individual edited video, linked to related requirements |
| `reference.sampled_events` | Selected game-clock observations, values with units and nearby video stills |
| `reference.outcomes` | Results from distinct attempts in each reference build |

In schema `game-dev-data/1.1`, paths are relative to the repository root. Each stage links to a related clip with `prototype_at_s`. The footage shows a related action and can differ from the planned layout. `game_clock_s` is elapsed in-game time. `illustrative_frame_s` is a nearby frame in the edited case video. Timing, routes and thresholds from a particular prototype do not prescribe a solution.

## Scope and credits

The public excerpts follow design revision 03. Gameplay comes from earlier V2 reference prototypes developed with Astra 6.3 under separate production direction. Sunspire extends a previous traversal game. Ridgewind Drift begins with a vehicle template. The recordings use automated keyboard and mouse input on Linux Shipping builds with Vulkan and an RTX 3090. The finish times and medals belong to the recorded runs.

- Unreal Engine 5.5.4, Third Person / Quinn, Vehicle Advanced and Chaos Vehicles by Epic Games.
- Sunspire’s vegetation and rocks use [Kenney Nature Kit](https://kenney.nl/assets/nature-kit) 2.1 (CC0).
- Gameplay videos use in-game sound and play at original speed. Comparison clips show different attempts and inputs.

The public files include the interactive demo, gameplay recordings and selected JSON data. Full project files, game binaries and private development logs remain outside this repository.

## Preview locally

Open `index.html` in a browser after extracting the archive. To host a copy, serve the static files over HTTPS with byte-range support for video seeking. No build step or API keys are required.

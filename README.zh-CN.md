# Cosmic Atlas

[English](README.md) | 中文

Cosmic Atlas 是由 Prabhmannat Singh 维护的交互式三维天文可视化项目。通过行星、太阳系、银河系和宇宙四个视角，探索天体、轨道和天文实验。项目基于 [Stellar Odyssey](https://github.com/HowardZlh/stellar-odyssey) 开发，保留原项目的许可和署名。

![Cosmic Atlas 演示](docs/media/cosmic-atlas-tour.webp)

[观看演示视频](docs/media/cosmic-atlas-tour.mp4) · [地球](docs/media/cosmic-earth.png) · [太阳系](docs/media/cosmic-solar-system.png) · [银河系](docs/media/cosmic-galaxy.png) · [实验室](docs/media/cosmic-lab.png) · [天体观察站](docs/media/cosmic-observatory.png)

## 宇宙远景与星系影像

以下截图展示模拟中的本星系群和周围的大尺度结构：

![Cosmic Atlas 宇宙远景](docs/media/cosmic-universe-wide.png)

下列星系为观测影像；互动场景为可视化模拟。

| 仙女座星系（M31） | 三角座星系（M33） |
| --- | --- |
| ![仙女座星系红外影像](public/images/gallery/target/m31.jpg) | ![三角座星系红外影像](public/images/gallery/target/m33.jpg) |
| [NASA/JPL-Caltech](https://images.nasa.gov/details/PIA26276) | [NASA/JPL-Caltech](https://images.nasa.gov/details/PIA11970) |

| 大麦哲伦星云 | 小麦哲伦星云 |
| --- | --- |
| ![大麦哲伦星云红外影像](public/images/gallery/target/lmc.jpg) | ![小麦哲伦星云复合影像](public/images/gallery/target/smc.jpg) |
| [NASA/JPL-Caltech/STScI](https://images.nasa.gov/details/PIA07136) | [ESA/NASA/JPL-Caltech/CSIRO/NANTEN2/C. Clark (STScI)](https://images.nasa.gov/details/PIA25164) |

## 主要功能

- 四层级三维视角、天体轨道、缩放与跟随。
- 天体简介、目录数据、Wikipedia 链接和可选影像。
- 自动巡游、模拟速度、音效、显示设置，以及太阳耀斑和日冕物质抛射演示。
- Astronomy Lab 包含流星雨、23 个天体观察站目标、日全食和月食模拟。
- 手机触控和桌面鼠标、键盘操作；观察影像与插画分别标注。

## 本地运行

需要 Node.js 22 或更新版本、npm 和支持 WebGL 的浏览器。

```bash
git clone https://github.com/PRABHMANNAT/Computational-Astronomy-Simulations.git
cd Computational-Astronomy-Simulations
npm ci
npm run dev:3100
```

打开 http://localhost:3100/。备用端口可使用 `npm run dev:3200`。运行 `npm run build` 后，使用静态服务器（例如 `npx serve out`）提供 `out/` 目录。

## 操作与入口

拖动旋转、滚轮缩放、右键拖动平移；点击天体查看详情。键盘 `1`–`4` 切换视角，`Space` 暂停，`M` 静音，`O` 切换轨道，`L` 切换标签，`F` 飞向选中天体，`[` / `]` 切换巡游目标，`H` 隐藏或显示界面。移动端可拖动和双指缩放。

- `/lab`：天文实验室。
- `/lab/observatory`：天体观察站。
- `/lab/observatory/betelgeuse`：指定天体观察页面。
- `/?body=earth`：聚焦地球。
- `/?mode=kiosk&tour=all`：自动巡游。

## 开发与科学数据

技术栈包括 Next.js、React、TypeScript、Three.js、React Three Fiber、Zustand 和 Tailwind CSS。`npm run type-check`、`npm run lint`、`npm test`、`npm run build` 分别执行类型检查、代码检查、测试和构建。

项目使用 NASA/JPL、Gaia DR3、SIMBAD、2MRS 和 DSS2 等参考资料；部分尺寸、速度、事件频率和视觉效果为可视化作调整。请参考 [科学说明](docs/en/science-notes.md)、[技术原理](docs/en/how-it-works.md)、[素材署名](docs/attribution.md) 和 [更新记录](CHANGELOG.md)。部分旧文档与测试仍描述上游界面和支持者流程。

## 许可与署名

本版本由 **Prabhmannat Singh** 维护，版本贡献的署名见 [NOTICE](NOTICE.md)。原项目由 HowardZlh 及其贡献者开发；各作者保留其作品的版权，原项目的署名和许可继续有效。源代码遵循 [GNU AGPL-3.0](LICENSE)，第三方素材可能适用不同条款。上游 Stellar Odyssey 的名称和项目标识不在其开源许可范围内。

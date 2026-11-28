# 第三方素材、字体与模型声明（Third-Party Notices）

本项目（`dangan-motion-studio`）为个人学习、动画合成技术实验及非商业同人创作工具，仓库内部分参考素材、角色立绘、图标与字体源自第三方，均保留其原有版权与许可条款，不随本仓库授予新的商业使用权。

## 1.《弹丸论破 2》原片参考、立绘与音乐

- **权利人**：Spike Chunsoft 及相关原权利人。
- **涉及文件**：
  - `reference/source-60fps.mp4`、`reference/audio.m4a`、`reference/audio-master-v28.m4a`
  - `assets/sprites/`、`assets/hinata.webp`、`assets/komaeda.webp`、`assets/nanami.webp`、`assets/monokuma.webp`、`assets/monomi.webp`、`assets/usami.webp`、`assets/beach.jpg`
- **来源参考**：
  - 原片参考对应 [Bilibili BV1za411z79R](https://www.bilibili.com/video/BV1za411z79R/)
  - 立绘参考 [Danganronpa Wiki Sprite Gallery](https://danganronpa.fandom.com/wiki/Hajime_Hinata/Sprite_Gallery)、[Usami Sprite Gallery](https://danganronpa.fandom.com/tr/wiki/Monomi/Sprite_Gallery/Usami) 与 [Danganronpa 2×2 官方页](https://www.danganronpa.com/pages/2x2/en/)（完整静态链接清单见 `assets/sprites/manifest.json`）
- **使用范围**：仅作个人学习与逐帧对照研究留存，请勿用于商业用途。

## 2. AI 学园角色人设（CC BY-NC 4.0）

- **来源**：[lshhhhhhh/ai-school-op](https://github.com/lshhhhhhh/ai-school-op/tree/main/cast/designs)
- **许可**：[CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/)（署名-非商业性使用 4.0 国际）
- **涉及文件**：`assets/ai-*.png`、`assets/gpt-school-cutout.png`、`assets/perplexity-side.png` 等（详见 `assets/AI-CAST-LICENSE.txt` 与 `assets/gpt-school-cutout.LICENSE.txt`）
- **改动说明**：基于原人设图进行去白底、透明通道处理与部分镜头姿态适配。

## 3. 品牌与机构 Logo

- `assets/logo-*.svg` 收录 16 家 AI 模型/机构及 Hugging Face 标志，仅用于非商业同人片头展示，商标与视觉标识权利归各品牌方所有（来源记录见 `qa/logo-sources-v17.json` 与 `qa/logo-sources-v18.json`）。
- 片头显卡矢量插画（`opening-design.js`）系基于 NVIDIA RTX PRO 6000 Blackwell 外观的风格化简笔绘制，非官方工程图。

## 4. 字体（SIL OFL 1.1）

- **涉及文件**：`assets/fonts/StudioCJK-Regular.otf`
- **许可**：SIL Open Font License, Version 1.1（详见 `assets/fonts/LICENSE.txt` 与 `assets/fonts/OFL.txt`）。

## 5. V29 本地人物处理依赖的开源项目与模型

运行 `character_service.py`（通过 `requirements-character.txt` 按需本地安装，未打包入仓库）时使用以下开源组件：

- [rembg](https://github.com/danielgatis/rembg)
- [SkyTNT/anime-segmentation](https://github.com/SkyTNT/anime-segmentation)（`isnet-anime`）
- [hysts/anime-face-detector](https://github.com/hysts/anime-face-detector)（YOLOv3 + HRNetV2 28 点）

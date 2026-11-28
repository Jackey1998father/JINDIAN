# 首页视觉与动效

## 运营框架重构（2026-11-29 最新）

运营管理页现采用八类职能、十阶段流程、四道品控关口与六步意见闭环，包含职能/流程/品控联动及可播放的反馈示例。详细内容、研究来源与验证边界见 [management-framework.md](management-framework.md)。

## 主体滚动联动（2026-11-28 最新）

首页已接入 GSAP ScrollTrigger，为首屏餐盘、关于锦点图文、文化节点、服务卡片、宣言和吉祥物提供滚动驱动的联动。桌面空间足够时介绍区有短暂停驻；手机采用轻量幅度。减少动态效果时直接显示完整内容。具体行为、源码位置与验证范围见 [scroll-effects.md](scroll-effects.md)。

## 移动端适配（2026-11-28）

- `src/styles/mobile.css` 集中维护手机与平板优化，断点为 900px、600px、360px；320px 小屏使用 16px 基础边距，常规手机 20px、平板 24px，并兼容刘海屏横竖向安全区域。viewport 不禁用缩放。
- 全屏导航使用有限的 100dvh 高度与独立滚动，适应浏览器地址栏和短屏横屏。打开时固定背景页面，关闭后恢复原位置与原样式。支持焦点循环、Escape 关闭、路由切换关闭及跨断点关闭，背景内容使用 inert。
- 手机端使用单列内容，文化节点重排为图标与两行文案，图片标签和场景切换采用可点击按钮。运营页导航与招聘分类为双列，趋势图与计划环纵向排列，主要行动按钮加宽。
- 招聘搜索输入框为 16px 字号，避免 iOS 因小字号自动缩放；长邮箱和地址允许换行。锚点跳转按实际导航底部位置计算偏移。
- 手机端关闭较重的玻璃背景模糊与鼠标悬停位移，保留入场、看板计数和点击反馈。900px 以下新增轻量滚动联动，不使用桌面停驻、旋转与横向错位。
- `.asset-work/verify-mobile-menu.mjs` 用 Vue 自定义渲染器验证菜单状态、焦点、滚动恢复、路由切换和卸载清理；看板与图片互动检查继续通过。这些属于代码和组件层验证，不代表浏览器排版或手机实机验收。

## 宣传语气与运营演示看板（2026-11-28 更新）

- 文案调整为年轻、简洁的品牌宣传语气，首页主张为“让每一餐，焕发好状态”，保留团餐业务、职责与招聘信息的具体说明，清理过度口语化表达。
- `src/components/OperationsDashboard.vue` 为运营页新增数字看板，采用森林绿底色、浅绿指标和暖橙进度环。提供三类场景切换、进入视口后的数字递增、七日趋势交互、计划完成环和六项执行进度（含品控复核与意见回访）。
- `src/data/operationsDemo.js` 中的数值全部为虚构展示场景，页面头部标注“量化视角”，底部说明其不代表实际经营数据或业绩承诺。没有接入业务后台，也不将其描述为实时运营系统。
- `src/composables/useDashboardMotion.js` 合并动画帧；离开视口、切换后台或启用减少动态效果时停止动画并显示最终数值，卸载时清理监听。重入视口不重复播放，场景切换可重新播放。
- 趋势点可通过鼠标、键盘聚焦或点击查看，指标数值动画对读屏隐藏，提供完整数值说明。移动端调整为双列指标、单列图表。
- 验证脚本 `.asset-work/verify-dashboard.mjs` 覆盖场景切换、数值动画、趋势点聚焦、减少动态效果、离屏/后台停止与卸载清理。字体子集需随文案更新重新生成。

## 图片

`public/images/catering-table-illustration.webp` 为本次使用内置 imagegen 工具生成、经格式压缩后的 ，用于品牌氛围展示，不作为公司实际菜品或设施照片。原始 PNG 同时保留在 public/images 与 Codex 的 generated_images 目录。

生成提示词：

> Use case: stylized-concept. Asset type: a wide editorial illustration used in a Chinese corporate group catering website, not a restaurant advertisement. Primary request: refined tactile 3D still life about thoughtful everyday communal meals. A beautifully arranged shallow forest-green ceramic catering tray, white ceramic rice bowl, colorful balanced cooked vegetables and tofu, small carrot and bok choy on a soft warm ivory tabletop, linen napkin and simple wooden chopsticks. Soft modeled natural sunlight, subtle shadows, matte ceramic and paper-like tactile materials. Calm premium art direction, restrained sage green, warm terracotta orange, cream palette. Composition: landscape 3:2 with the entire tray and bowls clearly contained in frame with generous breathing room, a few ingredients on the table, no cut off subjects. No people, no text, no lettering, no numbers, no logo, no watermark, no marketing badges, no gradient graphic backgrounds. This is a brand atmosphere illustration, not a photograph of actual company facilities. Render a polished beautiful finished illustration.

若后续换成实拍图，建议使用横版 3:2 的餐盘、备餐或就餐环境照片，主体四周留有空间。替换 Home.vue 的图片路径及 alt 即可；该区域使用完整比例展示。学校与医院照片沿用项目现有素材，文化价值观沿用原企业文化海报。

## 动效维护

- `src/motion.js`：全站 `v-reveal` 指令。进入视口后仅播放一次，数值参数控制错峰延时，最高 400ms。
- `src/composables/useHomeMotion.js`：少量原有背景层与运营页宣言显现；首页前景与宣言现由 `useForegroundScroll.js` 管理。原生滚动事件使用 requestAnimationFrame 合并，切换页面时清理监听。
- `src/components/CultureSection.vue`：五个可点击的价值观节点，按钮支持键盘操作，详情区域通过 aria-live 宣告变化。
- 900px 以下采用轻量前景联动；系统启用减少动态效果时，直接呈现最终状态。
- 首页整张图片卡片与文案反向错速移动，具体幅度见 `scroll-effects.md`。图片内容保留完整比例，背景光晕和品牌字样仍独立移动。
- 图标为项目内 SVG 线性图标，沿用 Phosphor 风格。导航开关为 CSS 线条。

## 全站交互与招聘页

- `SiteAtmosphere.vue` 与 `useSiteMotion.js`：半透明几何背景、植物线条与错速背景视差。保留浏览器原有鼠标形态；停止交互后不持续运行帧循环。
- 全站背景采用连续、有界的滚动轨迹，三层纵向位移上限分别为 300px、220px、240px，并联动横向位移与玻璃层角度；背景网格按 80px 图案周期无缝错速移动，长页面不会因线性限幅而一直停留在同一位置。
- `v-interactive`：鼠标位置控制柔光与内部轻微倾斜，离开元素、取消聚焦或卸载组件时复位。触屏及减少动态效果模式禁用。
- `src/data/careers.js`：六个职业方向、岗位职责、任职要求，以及岗位搜索与应聘邮件链接。职业方向沿用原项目；未添加未经确认的薪资、人数、时效或福利承诺。
- 招聘页结构参考 Compass Group 的职业方向与团队文化分区，以及 Sodexo 的岗位探索、应聘流程分区。页面文案与视觉为锦点单独设计。
- 参考页面：https://www.compass-group.com/en/careers 与 https://us.sodexo.com/careers。

## 运营管理宣传页

- 按用户确认采用职能协作宣传版，页面标注为“职能协作架构示意”，不将其描述为实际人事汇报层级。
- `src/data/managementFramework.js` 维护八类职能、十阶段服务流程、四道品控关口、意见渠道与四类反馈示例；`src/data/management.js` 保留兼容导出。
- `src/views/Management.vue` 协调职能架构、服务流程、食品安全与品控、用户意见闭环、运营示例看板及合作入口的联动。
- `src/styles/management-framework.css` 维护新框架及响应式样式；`management.css` 保留首屏与问答等共用样式。图表为原生 HTML、CSS 和 SVG，不依赖大图截取。
- 页面没有加入未经确认的认证、人员规模、服务时效或管理系统等事实性背书。后续可根据实际部门资料调整职能名称与分工。


## 2026-11-28 文案、字体与互动插画

全站营销文案改成贴近日常交流的语气；运营职责、服务边界与招聘条件仍保留必要的具体信息。

字体采用本地 WOFF2：标题使用得意黑 Smiley Sans；正文使用 Noto Sans SC 可变字体。原始字体来自官方项目，许可证保留在 `public/fonts/SmileySans-LICENSE.txt` 与 `public/fonts/NotoSansSC-LICENSE.txt`。网页字体按当前 src 文本及 ASCII 子集化；后续添加新汉字时应重新生成子集，未包含的字符会使用系统字体回退。原始输入与生成脚本保留在 `.asset-work/prepare_assets.py`，执行 `python .asset-work/prepare_assets.py` 可更新。

来源：https://github.com/atelier-anchor/smiley-sans 与 https://github.com/google/fonts/tree/main/ofl/notosanssc 。

新增图片均由内置 imagegen 生成，未使用网络图库：

- `public/images/lunch-break.webp`：同事午餐与厨师递餐场景，用于首页。招聘页现使用独立招聘海报，见 `docs/recruitment-poster.md`。
- `public/images/kitchen-team.webp`：厨房备餐协作场景，用于服务与运营页。

它们是品牌主题插画，不表示公司真实人员、设施或菜品。页面中有“  ”说明。全部按完整 3:2 比例显示，使用 WebP 和懒加载。

`src/components/StoryPicture.vue` 提供点击标签切换文案、aria-pressed 状态与 aria-live 反馈；图像轻微倾斜和贴纸响应仅在精确鼠标且允许动态效果时启用。首页和运营页插画外层有最大 36px 的滚动视差；900px 以下与减少动态效果模式关闭。

午餐图生成提示词：

> Use case: illustration-story. Asset type: editorial illustration for a Chinese group catering company's website, landscape 3:2. Primary request: a lively lunch break shared around a long sage-green communal canteen table, three stylized young adult colleagues casually enjoying rice, vegetables and soup from compartment trays, with a catering chef passing a fresh tray from the right. Friendly editorial gouache illustration, tactile paper grain, playful simplified shapes and believable human proportions, warm ivory background, forest green, tangerine, pale yellow palette, dappled midday sun and a few indoor plants. Wide view with all heads, hands and trays comfortably inside frame, clear silhouettes, rich but uncluttered composition. No restaurant decor, no branding, no words, no watermark. This is a conceptual brand illustration, not a photograph of real employees or facilities.

备餐图生成提示词：

> Use case: illustration-story. Asset type: landscape 3:2 editorial website illustration for group catering operations. A cheerful miniature world of meal preparation: two friendly stylized adult chefs in clean ivory aprons and sage caps working together across a long preparation counter, one washing bright vegetables in a colander, another arranging complete compartment lunch trays on a counter, a neat crate of carrots and leafy greens, a simple clock with no numbers, a potted herb. Tactile gouache and cut paper editorial style, visible subtle grain, soft organic forms and clear silhouettes, warm ivory, forest green, muted sage and tangerine palette. Generous margin, all people and trays fully inside the frame. Lively light-filled composition, not a restaurant kitchen photo. No words, letters, badges, logos, watermark. Conceptual illustration, not real company facilities.


# 首页主体滚动联动

参考页面：[思格新能源中文官网](https://www.sigenergy.com/cn)。检索其公开 HTML 和脚本确认加载了 GSAP、ScrollTrigger 与 Lenis，公开脚本包含 `scrub` 与 `pin` 配置。本项目参考滚动驱动的呈现方式，不复制其页面布局、业务素材或文案，也未做该站的浏览器录屏对比。

本次新增 `gsap` 依赖，使用 [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) 和 [gsap.matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/)。继续使用原生页面滚动，没有安装 Lenis 或拦截 wheel/touch 事件。

## 实际效果

1. 首屏餐盘卡片随滚动放大至 1.14 倍，横向移动 -48px、纵向错速 110px，并轻微转动；左侧文案反向移动与淡出。手机端缩放上限为 1.025，位移 16px，不转动。
2. “关于锦点”保留插画左、介绍右的布局。桌面精确鼠标且窗口高度至少 820px、内容能够完整容纳时，画面停驻约 0.9 个视口滚动距离。滚动控制图片大小、角度、标题显亮、进度线，以及三个场景说明的选中状态。较矮窗口与手机不固定画面。
3. 文化与服务标题逐字显亮；五个文化节点有错峰上移与轻微角度变化，连接线按滚动进度展开，原有价值观点击仍可用。
4. 三张服务卡片从错位、缩小、倾斜状态随滚动展开并归位；手机仅保留小幅纵向移动与显亮。
5. 品牌宣言逐段显亮，吉祥物卡片错速移动，合作咨询文案随滚动进入。

以上主要效果均为 scrub 动画，向上滚动可以回退，而非一次入场后停止的定时动画。服务对象跑马灯、运营数字看板与鼠标悬停使用各自原有控制器。

## 代码位置

- `src/composables/useForegroundScroll.js`：首页滚动时间线、响应式条件与销毁清理。
- `src/components/ScrollTitle.vue`：Vue 原生标题拆字，保留标题层级与完整辅助阅读名称；未使用运行时改写 innerHTML 的拆字方式。
- `src/components/StoryPicture.vue`：可选 `sceneIndex` 由滚动控制；用户可在两次场景变化之间手动切换标签。
- `src/styles/foreground-scroll.css`：字色继承、进度线和图层样式。
- `src/composables/useHomeMotion.js`：继续处理少量原有背景层；首页原卡片/介绍图的 data-parallax 已移除，避免与 GSAP 同时控制同一个 transform。

GSAP 动画绑定独立外层，入场 reveal 和鼠标 tilt 使用内部元素。组件卸载或动态偏好变化时由 matchMedia 回收动画与固定占位，图片和字体加载仅合并触发一次布局刷新；卸载后到达的字体 Promise 不会重建动画。

## 验证与限制

- 构建通过。
- `.asset-work/verify-foreground-scroll.mjs` 验证桌面/短屏/手机/减少动态效果四类配置、可逆场景切换、独立 transform 控制、刷新合并和卸载清理；此脚本验证配置与生命周期，不执行真实浏览器动画。
- `.asset-work/verify-refresh.mjs` 验证图片标签手动选择及滚动场景变化的配合；菜单、看板、跑马灯原有组件检查通过。
- 尚未进行浏览器实屏和真实手机滚动验收，不将组件测试视为动画视觉验收。

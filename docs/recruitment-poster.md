# 招聘页主题插画 · 2026-11-29

当前使用温暖、卡通化的无字手绘插画。根据用户提供的午餐插画参考风格，重新创作新伙伴与厨务、运营同事围桌交流的场景，避免真人感及站队摆拍。插画为概念创作，不代表实际员工或设施。

- 生成方式：内置 imagegen；用户附件仅作为风格参考。
- 网页资源：`public/images/recruitment-team-cartoon.webp`，1536 × 1024，约 259 KiB。
- 原始文件：`.asset-work/recruitment-team-cartoon.png`。
- 展示组件：`src/components/RecruitmentPoster.vue`，由 `src/views/JoinUs.vue` 引用。
- 图片不含标题、标语、品牌字样或其他文字；岗位入口保留为图片下方的网页内容。
- 以完整 3:2 比例显示，移动端按宽度缩放，不裁切主体。首屏图片优先加载，预留宽高比例。沿用全站鼠标轻倾斜指令，触屏及减少动态效果模式禁用倾斜。
- 原来的写实群像海报 `recruitment-team-poster.webp` 已不再引用，文件暂时保留。
- 首页及其他页面的 StoryPicture 插画不变。

## 最终生成提示词

```text
Use case: illustration-story.
Asset type: text-free landscape 3:2 recruitment illustration for a Chinese group catering company's careers page.
Reference image: use the attached lunch illustration ONLY as a visual-style reference: gently cartoonish hand-painted characters, simplified expressive faces, soft gouache brushwork and textured paper, warm sunlit cream, leafy sage green and orange. Create a NEW scene about joining and collaborating with a catering team. Match its informal warmth and charming illustrated world, NOT a realistic corporate advertisement.
Scene: a relaxed first-day team introduction in a bright group-catering workplace meeting nook. Four Chinese adult colleagues around a small shared work table: a friendly chef in clean ivory uniform and cap seated at the left, a female project coordinator in a soft orange cardigan, a young new colleague in ivory and sage listening and smiling, and an operations colleague in a dark green overshirt showing a simple blank tablet. They naturally look toward each other, sharing a welcome and discussing work, NOT posing shoulder to shoulder for camera. On the table a closed unlabelled folder, a small sample catering tray and a potted herb; hands simply resting or pointing naturally. Behind them a soft-focus window, green plants and distant tidy service counter. No diners eating. Convey belonging and an approachable professional team without advertising gestures.
Style: clearly CARTOON illustration, rounded simplified silhouettes, expressive tiny drawn eyes and small line noses, hand-painted hair shapes, visibly drawn faces, gently animated-story character proportions, natural relaxed body language. Not photorealistic, not semi-realistic portrait painting. Warm dappled sunlight, subtle paper grain, organic strokes. No glossy 3D, no stiff recruitment group portrait, no floating geometric career ladders, no exaggerated head sizes.
Composition: horizontal 3:2, all heads and key hands comfortably in frame, balanced airy framing with plants at edges. The artwork fills the image; no poster border and no reserved headline space.
Text: NONE. Absolutely no Chinese characters, English letters, numbers, writing, logo, badges, labels, signage, QR code, watermark or caption anywhere, including on folders, tablets, clothing and walls. Keep all surfaces blank or use simple non-text shapes. This is a conceptual illustration, not actual employees.
```

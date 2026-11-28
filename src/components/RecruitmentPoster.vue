<template>
  <figure v-interactive class="recruitment-poster">
    <div class="recruitment-poster-art">
      <img
        data-tilt-content
        src="/images/recruitment-team-cartoon.webp"
        alt="温暖手绘插画：新伙伴与厨务、运营同事围桌交流，在阳光与绿植间开启团队协作。"
        width="1536"
        height="1024"
        fetchpriority="high"
        decoding="async"
      >
    </div>
    <figcaption>
      <div><span class="recruitment-poster-label">探索职业方向</span><p>厨务出品 · 项目运营 · 职能支持</p></div>
      <a href="#opportunities" aria-label="查看锦点职业机会"><span aria-hidden="true">↗</span></a>
    </figcaption>
  </figure>
</template>

<style scoped>
.recruitment-poster{margin:0;position:relative;isolation:isolate;min-width:0;border:1px solid #fffdf4;border-radius:22px;background:#fffdf4;box-shadow:0 20px 60px #294b3912;overflow:hidden}
.recruitment-poster-art{padding:10px 10px 0;background:#f5f0df}
.recruitment-poster-art img{display:block;width:100%;height:auto;aspect-ratio:3/2;object-fit:contain;border-radius:14px;transform-origin:center}
figcaption{position:relative;z-index:2;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:20px 24px;background:#fffdf4;color:#294b39}
.recruitment-poster-label{display:block;font-size:11px;letter-spacing:.12em;color:#98704c;margin-bottom:6px}
figcaption p{margin:0;font-size:14px;line-height:1.7}
figcaption a{flex:none;display:grid;place-items:center;width:44px;height:44px;border-radius:50%;border:1px solid #ced7c5;color:#294b39;font-size:24px;text-decoration:none;transition:background-color 220ms,color 220ms}
figcaption a:hover,figcaption a:focus-visible{background:#294b39;color:#fff}
figcaption a:focus-visible{outline:2px solid #ad683f;outline-offset:4px}
@media(max-width:600px){.recruitment-poster{border-radius:16px}.recruitment-poster-art{padding:6px 6px 0}.recruitment-poster-art img{border-radius:10px}figcaption{padding:14px;gap:8px}figcaption p{font-size:12px}.recruitment-poster-label{font-size:10px}}
</style>

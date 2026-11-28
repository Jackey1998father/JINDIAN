# 服务对象标识与展示来源

服务对象名单由用户提供。网页展示名称不额外推断具体签约主体、服务年限、合同范围、客户评价或官方背书。

## 展示设计

参考 [Stripe 客户展示](https://stripe.com/customers) 的品牌标识组合与行业信息层级，采用适合本项目的双行错向滚动卡片。具体动画和视觉为本项目实现，不将参考网站描述为锦点客户。

- 首页末段、合作联系区之前展示 19 项名称，并替换原学校/医院照片板块：18 个企业/学校/医院/酒店名称，以及独立标注的社区助餐场景。
- 目前两行分别 10 项和 9 项，按名单长度自动均分；每行两份内容无缝衔接，第二份对辅助技术隐藏且 inert，不重复进入阅读顺序。
- 原品牌标识置于白底卡片，思格与宁波华翔的白色字标采用深绿底，不统一染色或拉伸。
- 暂停按钮、精确鼠标悬停和键盘焦点可暂停；离开视口、页面后台暂停；系统减少动态效果时改为完整静态网格。
- 图片保存在 `public/images/clients/`，页面不热链第三方服务器。加载失败时显示单位名称。

## 标识清单

以下为品牌官网公开呈现的素材；商标权利归各权利人所有，不将公开可下载误写为开放许可。

| 展示名称 | 本地文件 | 官方来源页 | 原始素材 |
| --- | --- | --- | --- |
| 拼多多 | `pinduoduo.webp` | https://www.yangkeduo.com/ | https://cdn.pinduoduo.com/upload/home/img/common/pdd_logo_v2.png |
| 施耐德电气 | `schneider.svg` | https://www.se.com/es/es/work/solutions/for-business/food-and-beverage/ | https://d2osz8slymlqdp.cloudfront.net/@quartzds/se-assets/@1.0.0-beta.1/lib/logos/logo-impact-dark.svg |
| 美团 | `meituan.svg` | https://www.meituan.com/ | 官网内联 SVG 的 `symbol#wk-meituan`，保留原始路径及 viewBox |
| 上汽集团 | `saic.webp` | https://www.saicmotor.com/chinese/ | https://www.saicmotor.com/chinese/images/logo.png |
| 长海医院 | `changhai.webp` | https://www.chhospital.com.cn/ | https://www.chhospital.com.cn/images/logo.png |
| 迪赛诺 | `desano.webp` | https://www.desano.com/ | https://www.desano.com/templates/default/images/logo.jpg |
| 国药集团 | `sinopharm.webp` | https://www.sinopharm.com/index.html | https://www.sinopharm.com/att/34.files/images/LOGO.png |
| 七猫网络 | `qimao.webp` | https://manhua.wtzw.com/ | https://manhua.wtzw.com/img/top-logo.png |
| 日月光集团 | `ase.webp` | https://www.aseglobal.com/ | https://cdn.prod.website-files.com/6a4c7cf038139cd8999ff317/6a4c7cf038139cd8999ff38d_ASE-logo-grey.png |
| 思格新能源 | `sigenergy.webp` | https://www.sigenergy.com/cn | https://wwwstatic.sigenergy.com/upload/2026-05-21/1779350588975_97c48169-cfe7-4727-93bf-97029e94f41f.webp |
| 宁波华翔 | `nbhx.svg` | https://www.nbhx.com.cn/ | https://www.nbhx.com.cn/static/img/logo.d18cd3b1.svg |
| 阿里巴巴 | `alibaba.webp` | https://www.alibabagroup.com/en-US/resource-logos | https://ali-home-data.oss-cn-hangzhou.aliyuncs.com/ecms-files/886024452/760bfffd-4f36-4c64-9c2e-0ee2382c313f.png |
| 上海交通大学 | `sjtu.svg` | https://www.sjtu.edu.cn/ | https://www.sjtu.edu.cn/resource/assets/img/svg/Min-logo-pic.svg |

检索日期：2026-11-28。PNG/JPG/WebP 仅作等比例尺寸优化和无损 WebP 存储，不重绘标识。上汽源文件透明留白较多，通过图片容器内偏移使实际图形居中。

2026-11-29 新增阿里巴巴中文横版橙色标识。Source: www.alibabagroup.com。媒体资源库素材的公开访问不等同于开放授权，未改写其权利说明。

2026-11-29 新增上海交通大学官方主页使用的校徽矢量文件，保留原红白配色与形状。仅用于“上海交通大学”卡片，不替换附属小学的独立名称卡片。

## 名称卡片

- 沪东学校：使用用户提供的名称，暂未取得可核实的独立标识。
- 合肥岸香国际酒店：使用名称卡片，未用其他岸香机构或酒店的标识替代。
- 上海百联集团：使用名称卡片；集团与股份公司官网在本次检索中均返回 418，暂不使用未经核实的标识。
- 置地广场：保留用户提供的名称，使用通用建筑图标作为场景提示；未确认具体项目，不使用香港置地或其他同名商场的标识。
- 上海交通大学附属浦东临港实验小学：保留完整名称，未用上海交通大学校徽冒充该校独立标识。名称参考 https://jcjy.sjtu.edu.cn/schools 。
- 社区老年餐：标注为“社区助餐场景”，使用本项目通用爱心图标，不虚构为公司品牌。

学校/酒店卡片上的通用线性图标是场景提示，不作为该单位 Logo。后续拿到正式标识后，更新 `src/data/clients.js` 的 `logo` 字段即可。

## 实现与检查

- `src/components/ClientMarquee.vue`：双行列表、暂停按钮、失败回退。
- `src/composables/useMarqueeVisibility.js`：视口、页面可见性和动态偏好监听及清理。
- `src/styles/client-marquee.css`：移动端卡片尺寸、无缝轨道、静态网格。
- 保持此前移除鼠标跟随圆圈的设置。

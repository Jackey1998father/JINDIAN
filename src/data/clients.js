// Service relationships supplied by the user; logo sources are recorded in docs/client-logos.md.
export const serviceClients = [
  { id: 'pinduoduo', name: '拼多多', category: '互联网企业', logo: '/images/clients/pinduoduo.webp' },
  { id: 'schneider', name: '施耐德电气', category: '工业制造', logo: '/images/clients/schneider.svg' },
  { id: 'meituan', name: '美团', category: '互联网企业', logo: '/images/clients/meituan.svg' },
  { id: 'alibaba', name: '阿里巴巴', category: '互联网企业', logo: '/images/clients/alibaba.webp' },
  { id: 'bailian', name: '上海百联集团', category: '商业零售', icon: 'building', lines: ['上海百联集团'] },
  { id: 'landmark', name: '置地广场', category: '商业场景', icon: 'building', lines: ['置地广场'] },
  { id: 'sjtu', name: '上海交通大学', category: '高等院校', logo: '/images/clients/sjtu.svg' },
  { id: 'hudong', name: '沪东学校', category: '校园餐饮', icon: 'school', lines: ['沪东学校'] },
  { id: 'saic', name: '上汽集团', category: '汽车制造', logo: '/images/clients/saic.webp' },
  { id: 'changhai', name: '长海医院', category: '医疗机构', logo: '/images/clients/changhai.webp' },
  { id: 'anxiang', name: '合肥岸香国际酒店', category: '酒店服务', icon: 'building', lines: ['合肥岸香', '国际酒店'] },
  { id: 'desano', name: '迪赛诺', category: '医药企业', logo: '/images/clients/desano.webp' },
  { id: 'sinopharm', name: '国药集团', category: '医药健康', logo: '/images/clients/sinopharm.webp' },
  { id: 'lingang-school', name: '上海交通大学附属浦东临港实验小学', category: '校园餐饮', icon: 'school', lines: ['上海交通大学附属', '浦东临港实验小学'] },
  { id: 'qimao', name: '七猫网络', category: '互联网企业', logo: '/images/clients/qimao.webp' },
  { id: 'ase', name: '日月光集团', category: '半导体制造', logo: '/images/clients/ase.webp' },
  { id: 'sigenergy', name: '思格新能源', category: '新能源企业', logo: '/images/clients/sigenergy.webp', dark: true },
  { id: 'nbhx', name: '宁波华翔', category: '汽车零部件', logo: '/images/clients/nbhx.svg', dark: true },
  { id: 'community', name: '社区老年餐', category: '社区助餐场景', icon: 'heart', lines: ['社区老年餐'], scene: true }
]

const rowSplit = Math.ceil(serviceClients.length / 2)
export const clientRows = [serviceClients.slice(0, rowSplit), serviceClients.slice(rowSplit)]

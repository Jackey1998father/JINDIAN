// Deliberately fictional presentation scenarios. Never substitute these for company performance data.
export const operationsScenarios = [
  {
    id: 'corporate', label: '企业园区', caption: '多点协同 · 工作日供餐',
    served: 12860, planned: 13200, sites: 18, punctuality: 99.2, feedback: 98.6,
    trend: [10520, 11280, 10960, 12400, 11860, 12520, 12860],
    stages: [100, 100, 99, 98, 97, 96]
  },
  {
    id: 'campus', label: '校园场景', caption: '分批就餐 · 校园服务',
    served: 8640, planned: 9000, sites: 12, punctuality: 99.5, feedback: 97.8,
    trend: [7580, 7920, 8100, 7840, 8360, 8520, 8640],
    stages: [100, 99, 98, 97, 96, 95]
  },
  {
    id: 'hospital', label: '医院场景', caption: '多时段衔接 · 日常配餐',
    served: 4260, planned: 4500, sites: 8, punctuality: 99.7, feedback: 98.2,
    trend: [3820, 3980, 3870, 4050, 4180, 4120, 4260],
    stages: [100, 99, 98, 96, 95, 94]
  }
]

export const operationMetricDefinitions = [
  { key: 'served', label: '当日供餐量', unit: '份', decimals: 0, note: '餐食出品与供餐规模' },
  { key: 'sites', label: '协作服务点位', unit: '个', decimals: 0, note: '多点服务协作范围' },
  { key: 'punctuality', label: '准时交接率', unit: '%', decimals: 1, note: '配送与现场衔接表现' },
  { key: 'feedback', label: '反馈跟进率', unit: '%', decimals: 1, note: '服务意见的跟进进度' }
]

export const operationProgressLabels = ['需求确认', '食材准备', '厨务出品', '品控复核', '现场交接', '意见回访']

export function trendPoints(values) {
  const minimum = Math.min(...values) * .88
  const maximum = Math.max(...values) * 1.06
  return values.map((value, index) => ({
    x: 36 + index * (608 / (values.length - 1)),
    y: 188 - (value - minimum) / (maximum - minimum) * 160,
    value, label: `第 ${index + 1} 日`
  }))
}

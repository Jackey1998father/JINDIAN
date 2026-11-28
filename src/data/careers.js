export const careerCategories = ['全部方向', '运营管理', '专业厨房', '市场与客户', '供应链', '职能支持', '实习机会']

// 职业方向沿用原项目，职责与要求为网站文案；具体在招安排通过招聘沟通确认。
export const careers = [
  {
    id: 'operations', title: '团餐项目经理', category: '运营管理', code: 'OPERATIONS', type: '全职', location: '上海',
    brief: '连接厨房、现场与客户，以项目统筹和团队协作，推动团餐服务有序开展。',
    responsibilities: ['统筹项目日常运营，协调厨房出品、现场服务及配送衔接。', '沟通客户用餐需求，跟进服务反馈，推动现场问题解决。', '关注人员排班、物料使用与项目成本，做好日常记录与团队协作。'],
    requirements: ['熟悉团餐或餐饮现场管理，有项目统筹经验者优先。', '具备沟通协调与问题处理能力，能够关注服务过程中的细节。', '认同食品安全与服务规范，做事踏实、有责任心。'],
    keywords: ['项目统筹', '客户沟通', '团队协作']
  },
  {
    id: 'culinary', title: '团餐厨师 / 菜品研发', category: '专业厨房', code: 'CULINARY', type: '全职', location: '上海',
    brief: '将烹饪经验与餐品创意融入批量出品，让日常餐桌拥有稳定滋味与新鲜灵感。',
    responsibilities: ['结合用餐人群、季节及项目需求，参与菜品研发与搭配。', '关注批量出品的口味、份量与稳定性，协助完善制作流程。', '做好食材使用、厨房卫生与成本控制，配合服务团队改进出品。'],
    requirements: ['具备中餐烹饪经验，有团餐或批量制作经验者优先。', '关注食材与出品细节，愿意根据就餐反馈持续调整。', '重视操作规范，能够与厨房及现场团队良好配合。'],
    keywords: ['中餐烹饪', '菜品研发', '出品管理']
  },
  {
    id: 'business', title: '团餐业务拓展', category: '市场与客户', code: 'BUSINESS', type: '全职', location: '上海',
    brief: '深入理解客户需求，协同运营完善服务方案，以清晰沟通拓展合作机会。',
    responsibilities: ['接触企业、校园及其他团餐服务场景，了解潜在客户需求。', '协同运营团队整理服务方案，跟进沟通与合作推进。', '维护客户关系，及时记录反馈与项目进展，做好内部交接。'],
    requirements: ['有企业客户销售、商务拓展或餐饮行业相关经验者优先。', '表达清晰，善于倾听，能够有条理地跟进客户与项目。', '具备合作意识与行动力，愿意深入了解团餐业务。'],
    keywords: ['企业客户', '商务沟通', '方案协同']
  },
  {
    id: 'logistics', title: '餐饮配送调度', category: '供应链', code: 'LOGISTICS', type: '全职', location: '上海',
    brief: '统筹路线、时段与服务点位，及时协调变化，让厨房出品与现场服务顺畅衔接。',
    responsibilities: ['根据用餐时段与服务点位，协调配送路线与人员安排。', '对接厨房和现场团队，核对配送信息并跟进交接。', '关注配送过程中的变化，协调处理异常并做好记录。'],
    requirements: ['有物流调度、餐饮配送或相关现场协调经验者优先。', '时间观念强，能够清晰核对信息、及时沟通变化。', '做事细致，面对突发情况能够保持耐心与条理。'],
    keywords: ['路线协调', '信息核对', '现场衔接']
  },
  {
    id: 'people', title: '人力资源专员', category: '职能支持', code: 'PEOPLE', type: '全职', location: '上海',
    brief: '从人才招聘到入职与日常人事支持，以细致执行连接团队需求与伙伴成长。',
    responsibilities: ['协助岗位招聘、候选人沟通和入职资料整理。', '参与员工培训、人员信息维护与日常人事支持。', '协同业务团队了解人员需求，配合开展团队文化活动。'],
    requirements: ['有招聘、人事或相关工作经验者优先。', '具备清晰的沟通能力与服务意识，能够细致处理资料。', '尊重个人信息，做事可靠，愿意理解一线团队的工作需求。'],
    keywords: ['人才招聘', '人事支持', '团队沟通']
  },
  {
    id: 'internship', title: '运营支持实习生', category: '实习机会', code: 'EARLY CAREERS', type: '实习', location: '上海',
    brief: '从资料整理、反馈跟进与项目支持开始，在真实业务中了解团餐运营，积累实践经验。',
    responsibilities: ['协助整理项目资料、服务反馈及日常运营记录。', '参与团队协作，配合完成活动、沟通和基础支持工作。', '在具体任务中了解团餐服务流程，及时记录问题与想法。'],
    requirements: ['对餐饮服务、运营或企业客户业务感兴趣。', '具备基本的文档与表格处理能力，愿意主动沟通和学习。', '申请时说明可到岗时间、每周可实习天数及预计实习周期。'],
    keywords: ['业务学习', '资料整理', '运营支持']
  }
]

export function filterCareers(category, query = '') {
  const text = query.trim().toLocaleLowerCase()
  return careers.filter(job => (category === '全部方向' || job.category === category) && (!text || [job.title, job.category, job.brief, ...job.keywords].join(' ').toLocaleLowerCase().includes(text)))
}

export function applicationLink(title = '人才自荐') {
  const subject = `锦点应聘咨询｜${title}｜姓名`
  const body = `您好，我希望咨询${title}相关机会。\n\n姓名：\n联系电话：\n相关工作经历：\n可到岗时间：\n\n我会在邮件中附上个人简历。`
  return `mailto:sunkai@jindianfood.cn?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

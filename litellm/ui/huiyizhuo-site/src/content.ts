export type ContentPage = {
  readonly path: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly description: string;
  readonly sections: readonly {
    readonly id: string;
    readonly title: string;
    readonly paragraphs: readonly string[];
    readonly links?: readonly { readonly label: string; readonly href: string }[];
  }[];
};

export const contentPages: readonly ContentPage[] = [
  {
    path: '/pricing', eyebrow: '采购与定价', title: '集中采购的优惠，直接给企业。',
    description: '采购价格原样提供给企业。各供应商供货折扣不同，各模型以实际报价为准。',
    sections: [
      { id: 'purchase', title: '从实际报价开始比较', paragraphs: ['汇一桌向多家模型供应商集中采购，让企业通过统一入口使用模型。不同模型、供应商和线路的报价可能不同，不以一个固定折扣代表所有价格。', '查看模型广场中已公开的模型与部署报价，确认模型标识、计价单位和适用线路，再决定如何接入。'], links: [{ label: '查看模型报价', href: '/ui/model_hub' }] },
      { id: 'metering', title: '看清输入、输出与缓存计量', paragraphs: ['输入 token、输出 token 和缓存读取可能适用不同价格。比较报价时，使用相同币种、相同计量单位和相同请求条件。', '缓存是否命中取决于模型与供应商的实际能力。未公布的缓存价格或检测结果，不等同于免费或已经验证。'] },
      { id: 'budget', title: '用自己的业务用量核算', paragraphs: ['实际支出由调用量、输入输出长度、所选模型和线路共同决定。客户历史支出的节省比例，需要结合实际用量和旧价格计算。', '接入后在控制台查看使用记录，为团队配置预算和密钥权限。批量调用前先用小规模真实业务请求核对计费。'], links: [{ label: '打开控制台', href: '/ui/' }, { label: '阅读接入指南', href: '/guide' }] },
    ],
  },
  {
    path: '/enterprise', eyebrow: '企业方案', title: '让多个团队，共用一套模型入口。',
    description: '从密钥分配到预算管理，把模型接入和日常使用放在同一个地方。',
    sections: [
      { id: 'access', title: '接入一次，按需选择模型', paragraphs: ['通过兼容接口使用公开模型目录中的模型。现有应用可以逐步迁移，先验证一个场景，再扩展到更多团队。', '不同模型支持的参数、上下文和工具能力可能不同。上线前用实际请求确认兼容性，保留适合业务的回退策略。'], links: [{ label: '开始接入', href: '/guide' }] },
      { id: 'teams', title: '给团队分配独立的使用边界', paragraphs: ['在已有控制台管理团队、密钥、模型访问权限和预算。让不同业务使用各自的凭据，便于追踪用量和调整权限。', '单点登录、外部密钥管理等集成需要单独配置。可用范围以实际环境、账号权限和配置为准。'] },
      { id: 'usage', title: '从用量记录找到优化空间', paragraphs: ['结合模型、团队和请求用量检查支出。把简单任务和复杂任务分开评估，在满足质量要求的前提下选择合适的模型。'], links: [{ label: '进入控制台', href: '/ui/' }, { label: '查看支持入口', href: '/support' }] },
    ],
  },
  {
    path: '/suppliers', eyebrow: '模型供应商', title: '每一条供货线路，都以实际上架为准。',
    description: '在模型广场核对当前可用模型、供货渠道和实际报价。供应商合作沿用已有申请入口。',
    sections: [
      { id: 'catalog', title: '查看当前模型供给', paragraphs: ['官网不维护独立的静态供应商名单。模型广场中的供应商、模型标识、计价单位和渠道信息，才是判断当前可用供给的依据。没有上架的服务不能据此认定为可调用。'], links: [{ label: '打开模型广场', href: '/ui/model_hub' }] },
      { id: 'compare', title: '按线路比较价格与能力', paragraphs: ['同一模型的不同供货渠道，价格、参数支持和服务表现可能不同。请对照所选模型的实际报价和能力说明，不把单一价格或统一折扣套用到所有线路。'], links: [{ label: '了解采购与定价', href: '/pricing' }, { label: '查看质量与路由说明', href: '/routing' }] },
      { id: 'apply', title: '申请成为供应商', paragraphs: ['希望提供模型服务的供应商，可以通过已有申请入口提交资料。接入范围和上架信息以实际审核与配置结果为准。'], links: [{ label: '提交供应商申请', href: '/ui/providers/apply' }, { label: '联系支持', href: '/support' }] },
    ],
  },
  {
    path: '/leaderboard', eyebrow: '模型排行榜', title: '只展示有样本、有口径的测量结果。',
    description: '排行榜需要说明检测时间、样本范围和统计口径。本站目前没有公开可复核的模型运行测量数据，因此暂不展示排名。',
    sections: [
      { id: 'availability', title: '当前暂无公开排名', paragraphs: ['没有公开、可复核的运行样本时，不发布名次或性能分数。模型价格、供应商自述和合成请求都不能替代实际运行测量。'], links: [{ label: '查看当前模型报价', href: '/ui/model_hub' }] },
      { id: 'method', title: '排名需要哪些测量口径', paragraphs: ['可用率应说明成功标准、观测窗口和样本数量。时延应说明请求条件及统计分位数。质量比较应公开任务、评估数据和判定方法，并区分具体模型与供货线路。'] },
      { id: 'scope', title: '排名不等同于业务适配', paragraphs: ['测量结果只能描述其样本与时间范围，不能保证某个团队的真实业务效果或合同 SLA。接入前仍需在自己的请求形状与预算下验证。'], links: [{ label: '阅读质量与路由说明', href: '/routing' }, { label: '查看定价说明', href: '/pricing' }] },
    ],
  },
  {
    path: '/routing', eyebrow: '质量与路由', title: '选模型，也看清背后的线路。',
    description: '把模型选择、供应商选择和观测质量分开理解，让每次接入有依据。',
    sections: [
      { id: 'providers', title: '指定模型时，比较可用的供应商', paragraphs: ['同一个模型可能由不同供应商提供。价格、支持参数、首字时延和服务表现需要按具体线路比较。', '模型与回退策略以控制台当前配置为准。供应商名称、报价和质量数据只有在取得可公开的实际记录后才展示，不以示意图代替检测结果。'] },
      { id: 'models', title: '允许换模型时，先定义任务要求', paragraphs: ['简单分类、内容总结和复杂分析对模型能力的要求不同。评估自动选模型时，先定义质量标准、预算和可接受的回退范围。', '自动选择模型与同一模型的供应商切换是两种能力。实际是否启用以及如何选择，以接入的路由配置为准。'] },
      { id: 'quality', title: '质量指标需要时间和样本', paragraphs: ['首字时延是请求发出到首个输出片段的等待时间。可用率需要明确成功标准、统计窗口和样本范围。缓存命中率需要同时说明请求条件与计量口径。', '观测可用率不等同于合同 SLA。没有足够样本时不排名，没有模型身份与能力检测结果时不作已验证的承诺。'], links: [{ label: '查看模型广场', href: '/ui/model_hub' }, { label: '阅读数据处理说明', href: '/data' }] },
    ],
  },
  {
    path: '/about', eyebrow: '关于汇一桌', title: '把好模型，汇到一张桌上。',
    description: '面向需要使用多个 AI 模型的企业，连接模型供给与实际业务。',
    sections: [
      { id: 'purpose', title: '少一些重复接入，多一些选择', paragraphs: ['汇一桌通过统一的模型入口和已有业务控制台，连接模型调用、密钥管理、团队预算与用量追踪。官网帮助你了解产品，实际操作在控制台完成。'] },
      { id: 'approach', title: '价格有依据，信息有边界', paragraphs: ['集中采购优惠，采购价格原样提供给企业。各供应商的具体供货条件不同，价格以公开的实际报价为准。', '我们按实际可公开的内容展示模型、供应商和质量信息，不用未经核实的规模数字或客户标识代替证据。'], links: [{ label: '了解采购与定价', href: '/pricing' }] },
      { id: 'join', title: '企业接入与供应商合作', paragraphs: ['企业可以从模型广场和接入指南开始。希望提供模型服务的供应商，可通过已有入驻申请页提交资料。'], links: [{ label: '查看接入指南', href: '/guide' }, { label: '供应商申请入驻', href: '/ui/providers/apply' }] },
    ],
  },
  {
    path: '/support', eyebrow: '支持与联系', title: '找到你现在需要的帮助。',
    description: '从首次接入、计费核对到供应商合作，先到对应的实际入口。',
    sections: [
      { id: 'technical', title: '接入与请求问题', paragraphs: ['检查服务地址、密钥权限和模型标识。保留请求时间、请求 ID、状态码和脱敏后的错误信息，便于定位问题。', '不要在公开反馈中提供 API 密钥、完整对话或个人信息。官网暂未公布独立技术支持邮箱。'], links: [{ label: '打开接入指南', href: '/guide' }, { label: '打开控制台', href: '/ui/' }] },
      { id: 'billing', title: '报价与用量核对', paragraphs: ['先核对模型报价、输入输出计量和缓存用量，再对照控制台记录。不同供应商报价不同，具体价格以实际模型报价为准。'], links: [{ label: '查看定价说明', href: '/pricing' }] },
      { id: 'cooperation', title: '供应商合作', paragraphs: ['希望加入平台供给的供应商，可使用现有申请入口提交合作资料。申请与后续管理沿用已有业务流程。'], links: [{ label: '申请成为供应商', href: '/ui/providers/apply' }] },
    ],
  },
  {
    path: '/data', eyebrow: '数据处理说明', title: '先了解请求路径，再决定接入。',
    description: '一次模型调用会经过应用、汇一桌和所选上游供应商。数据处理范围需要逐项核对。',
    sections: [
      { id: 'path', title: '请求经过哪些主体', paragraphs: ['应用向汇一桌提交模型请求，平台根据配置转交所选供应商，结果沿原路径返回。完成调用所需的请求内容会发送给实际处理请求的上游。'] },
      { id: 'records', title: '日志与留存需要核实配置', paragraphs: ['请求日志、用量记录和对话内容的记录范围不是同一件事。留存期限、日志内容及第三方处理政策，需要依据平台实际配置和供应商政策确认。', '本页不作零留存、不用于训练或固定保存期限的承诺。敏感业务接入前，请取得并核对对应数据处理材料。'] },
      { id: 'minimize', title: '只发送业务必需的数据', paragraphs: ['避免在提示词中放入无关个人信息和密钥。对敏感数据先做最小化处理，并为不同应用使用独立凭据与适当权限。'], links: [{ label: '查看信任中心', href: '/trust' }, { label: '查看支持入口', href: '/support' }] },
    ],
  },
  {
    path: '/trust', eyebrow: '信任中心', title: '重要的接入信息，集中在这里。',
    description: '从访问控制到上游处理范围，按实际材料评估是否适合你的业务。',
    sections: [
      { id: 'controls', title: '账户、密钥与团队权限', paragraphs: ['模型调用沿用已有业务系统的认证、角色、组织隔离、预算和请求限制。企业集成的实际能力以当前环境配置为准。'], links: [{ label: '查看企业方案', href: '/enterprise' }] },
      { id: 'suppliers', title: '逐条线路核对数据政策', paragraphs: ['不同供应商可能采用不同的数据处理规则。接入前确认实际请求会被发送到哪一家、哪些字段会被处理，以及日志与留存安排。'], links: [{ label: '阅读数据处理说明', href: '/data' }] },
      { id: 'materials', title: '未公开的材料不作背书', paragraphs: ['安全认证、审计报告、合同 SLA 和运营主体材料尚未在此公开。本页不代表取得某项认证或作出特定可用率承诺。'], links: [{ label: '服务条款发布状态', href: '/terms' }, { label: '隐私政策发布状态', href: '/privacy' }] },
    ],
  },
  {
    path: '/status', eyebrow: '服务状态', title: '分清平台就绪与模型可用。',
    description: '平台健康检查反映请求入口和基础依赖，不表示每个上游模型或供应商都可用。',
    sections: [
      { id: 'platform', title: '平台入口就绪状态', paragraphs: ['健康检查接口返回平台就绪信息。它不发起真实模型调用，也不验证某个供应商或模型当前能否响应。'], links: [{ label: '查看平台就绪检查', href: '/health/readiness' }] },
      { id: 'models', title: '按模型核实上游状态', paragraphs: ['不同模型和供货渠道可能有不同的可用性。要确认某条线路能否满足业务要求，请检查模型广场中的当前信息，并用真实业务请求验证。'], links: [{ label: '查看模型广场', href: '/ui/model_hub' }, { label: '了解质量与路由', href: '/routing' }] },
      { id: 'help', title: '遇到调用问题', paragraphs: ['保留请求时间、请求 ID、状态码和脱敏后的错误信息。不要在公开反馈中提供密钥、完整对话或个人信息。'], links: [{ label: '查看支持入口', href: '/support' }] },
    ],
  },
  {
    path: '/terms', eyebrow: '法律与信任', title: '服务条款',
    description: '正式服务条款尚未在官网发布。此页为发布状态说明，不作为服务合同。',
    sections: [
      { id: 'publication', title: '正式条款需明确的事项', paragraphs: ['服务主体、适用范围、账户与密钥责任、计价与价格变更、付款退款、使用要求、第三方服务、终止及争议处理，应在正式版本中完整说明，并列明生效日期。'] },
      { id: 'before-use', title: '在确认合同条件后使用', paragraphs: ['涉及企业采购或业务上线时，请先取得适用的正式服务条款和合同材料，不以本页的待发布说明替代合同确认。'], links: [{ label: '查看支持入口', href: '/support' }] },
    ],
  },
  {
    path: '/privacy', eyebrow: '法律与信任', title: '隐私政策',
    description: '正式隐私政策尚未在官网发布。此页不作尚未核实的数据处理承诺。',
    sections: [
      { id: 'publication', title: '正式政策需说明的事项', paragraphs: ['账户与联系信息、网站访问和调用数据的处理用途、共享对象、保存期限、用户权利及申请渠道，应根据真实运营情况在正式版本中说明。'] },
      { id: 'before-data', title: '提交数据前先确认处理范围', paragraphs: ['在正式隐私政策和供应商处理规则确认前，请勿提交敏感个人信息。可以先阅读请求路径说明，了解接入时需要核对的内容。'], links: [{ label: '查看数据处理说明', href: '/data' }] },
    ],
  },
];

/* ===== 观测空间 · B 端 AI 办公 · 收录数据 =====
   口径：2026-07-01 起收录，截至 2026-12-25。全部是公开信息，每条附来源链接；2026-11-15 检索并读过原文或报道正文。
   2026-12-17 补收 12-14 至 12-16 的 12 条，均读过原文或报道正文。12 月 15、16 日的每日更新没有执行，这次一并补上。
   2026-12-12 补收 12-11 的 3 条，均读过官方原文。
   2026-12-11 补收 12-10 的 2 条，均读过官方原文。
   2026-12-09 补收 12-01 至 12-08 的 8 条，均读过原文或报道正文。
   2026-12-10 补收 12-09 的 2 条，均读过官方原文。
   「官方」= 厂商自己的博客、新闻稿或更新日志；「媒体」= 新闻报道、转载，或发布说明的第三方索引（官方页面无法直接读取时使用）。
   和「CCM 云文档」空间重叠的条目（Notion、Google、微软等）沿用那边已核实的文字和来源。
   没检索到可核实发布的月份如实留空：钉钉 9 月以外、Slack 9 月以外、企业微信 8 月（报道页无法打开，未收）。
   2026-12-18 新增 4 条，均读过原文或报道正文。
   2026-12-19 新增 5 条，均读过原文或报道正文。
   2026-12-20 没有检索到可核验的新条目。
   2026-12-21 没有检索到可核验的新条目。
   2026-12-22 新增 4 条（均为 12-21 发布），均读过官方原文。
   2026-12-23 新增 4 条（均为 12-22 发布），均读过官方原文或报道正文。
   2026-12-24 新增 3 条（12-23 发布 1 条、12-22 发布 2 条），均读过报道正文。
   2026-12-24 再新增 2 条（均为 12-24 发布），均读过报道正文。
   2026-12-26 新增 1 条（12-25 发布），读过报道正文。
   2026-12-28 新增 4 条（均为 12-27 发布），均读过报道正文。
   2026-12-29 新增 2 条（均为 12-28 发布），均读过报道正文。
   2026-12-30 新增 1 条（12-29 发布），读过官方原文。
   2026-12-31 新增 1 条（12-30 发布），读过报道正文。
   2027-01-01 新增 3 条（均为 12-31 发布），均读过报道正文。
*/
(window.CW_SPACES = window.CW_SPACES || {}).b2b = (function () {
const gw = (slug) => ['Google Workspace Updates', 'https://workspaceupdates.googleblog.com/' + slug];
const MSA = ['Microsoft Copilot 博客 · 8 月更新', 'https://techcommunity.microsoft.com/blog/microsoft365copilotblog/what%E2%80%99s-new-in-microsoft-copilot--august-2026/4551960'];
const MSS = ['Microsoft Copilot 博客 · 9 月更新', 'https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/what-s-new-in-microsoft-copilot-september-2026/4559107'];
const MSO = ['Microsoft Copilot 博客 · 10 月更新', 'https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/what%27s-new-in-microsoft-copilot--october-2026/4568528'];
const NTN = (d, v) => [v ? `Notion ${v} 发布说明` : 'Notion 发布说明', `https://www.notion.com/releases/2026-${d}`];
const CLG = ['Claude 更新日志', 'https://claude.com/docs/cowork/changelog'];
const RLS = ['ChatGPT Business 发布说明（releases.sh 索引）', 'https://releases.sh/openai/chatgpt-business'];
const SLK = ['Slack 博客', 'https://slack.com/intl/en-ie/blog/news/ai-powered-interface-for-work'];
const XAI = ['xAI 新闻', 'https://x.ai/news/grok-bot-for-enterprise'];
const MSB = ['Meta 新闻室', 'https://about.fb.com/news/2026/09/introducing-muse-small-business/'];
const FS8 = ['科技日报', 'https://www.stdaily.com/web/gdxw/2026-09/16/content_581901.html'];
const WWB = ['科技日报', 'https://www.stdaily.com/web/gdxw/2026-10/14/content_595889.html'];

/* [日期, 产品, 主题, 来源类型, 标题, 摘要, [来源名, 链接]]，按日期倒序 */
const U = [

  /* ---------- 2027 年 1 月（截至 01-02） ---------- */
  ['01-01', 'wecom', 'connect', 'media',
 '中国联通“元景算力”接入腾讯 WorkBuddy：可在桌面端或手机端直接调用元景模型，词元包 10 元/月起',
 'IT之家页面时间为 2027/1/1 21:26:39。报道写，中国联通宣布联通元景算力自 2027 年 1 月 1 日起正式接入腾讯 WorkBuddy。中国联通用户可在 WorkBuddy 桌面端或手机端直接调用元景 MaaS 平台的模型，完成资料整理、内容创作和报告生成，无需再单独配置第三方 API。联通为此设计了以“元铢”为单位的独立计费体系。元景 MaaS 词元包为 10 元/月，含 10,000 元铢基础额度，当月不结转；加油包为 30 元/次，含 30,000 元铢。2027 年 1 月 1 日至 2 月 28 日试商用期间，订购任一 MaaS 套餐到账额度为三倍。面向数字员工场景的“元景数字员工-标准版”定价 59 元/月。用户用订购元景套餐的手机号登录后，若默认模型显示为“中国联通-DeepSeek-V4-Flash”，任务消耗走元景元铢额度，不占用 WorkBuddy 账户积分。',
 ['IT之家', 'https://www.ithome.com/1/050/822.htm']],
  ['01-01', 'claude', 'govern', 'media',
 'Anthropic 工程负责人就 Claude 隐私事件公开道歉，承诺公布隐私准则并审计供应商',
 'IT之家页面时间为 2027/1/1 11:03:57。报道写，Anthropic 工程负责人拉胡尔·帕蒂尔就 Claude 相关隐私事件公开道歉，承诺加强隐私保护、开展审计，并加大隐私保护投入。Anthropic 当天上午通过官方 X 账号发布声明。帕蒂尔承认，公司向用户通报事情原委的动作太慢。报道回顾，风波源于 2026 年 12 月 15 日至 27 日的内部反欺诈测试，测试收集了部分 Claude 桌面端用户的设备标识符，涉及账户不到 Free、Pro、Max 和 Ultra 套餐账户总数的 10%，未收集聊天记录或文档。Anthropic 随后叫停测试并删除此前收集的数据。帕蒂尔承诺公布一套隐私保护工作准则，全面审查与供应商的合作以及自身收集数据的做法，不需要的数据一律停止收集。',
 ['IT之家', 'https://www.ithome.com/1/050/716.htm']],

  /* ---------- 12 月（截至 12-31） ---------- */


  ['12-31', 'wecom', 'price', 'media',
 '腾讯 WorkBuddy 推出 DeepSeek-V4.1-Flash、GLM-5.3-Flash 限时免费，至 2027 年 1 月 14 日',
 'IT之家页面时间为 2026/12/31 11:40:39。报道写，腾讯 WorkBuddy 于 12 月 31 日宣布，除 Hy4.1 flash 限时免费至 2027 年 1 月 31 日外，DeepSeek-V4.1-Flash 和 GLM-5.3-Flash 也同步开启两周限时免费，至 2027 年 1 月 14 日。WorkBuddy 个人版和企业旗舰版已全量开放限免，企业专享版稍后上线。12 月 31 日至 1 月 14 日每日赠送免费额度，订阅用户享更高配额。客户端模型列表中，上述三款均标注“限时免费”。',
 ['IT之家', 'https://www.ithome.com/1/050/193.htm']],
  ['12-31', 'wecom', 'agent', 'media',
 '腾讯总办新年全员信称混元进入国内第一梯队，WorkBuddy 成为 AI ToB 办公行业第一',
 'IT之家页面时间为 2026/12/31 13:29:58。报道写，腾讯总办当天发布全员邮件，由马化腾、刘炽平及全体总办署名，提出让所有核心业务站在 AI 革命的最前线。邮件称，Hy 模型正式进入国内第一梯队，Token 调用量跃升至每天 100T 以上；WorkBuddy 打造 AI ToB 办公新范式、成为行业第一；小微朝着全民 AI 私人助理的目标迈进；元宝的产品体验和用户留存持续提升。邮件也写到，过去成功的经验有时会限制对新事物的想象力。',
 ['IT之家', 'https://www.ithome.com/1/050/232.htm']],
  ['12-31', 'claude', 'govern', 'media',
 '两名 Claude 订阅用户起诉 Anthropic，指控 Claude 桌面端暗中运行设备检测程序',
 'IT之家页面时间为 2026/12/31 16:00:10，援引 MLQ.ai 报道。报道写，两名 Claude 订阅用户于当地时间 2026 年 12 月 30 日向美国加州北区联邦地区法院提起拟议集体诉讼，案号 3:26-cv-17205。争议指向 Anthropic 于 12 月在 Claude 桌面端运行的隐藏设备检测程序“Umber Finch”。诉状称，程序可检查机器标识符、硬件序列号和安全芯片公钥等信息，并认为这些信息组合起来构成设备指纹。报道注明，起诉书内容仅属原告指控，法院尚未作出事实认定。',
 ['IT之家', 'https://www.ithome.com/1/050/394.htm']],
  ['12-30', 'feishu', 'entry', 'media',
 '豆包工作上线「创作」入口：点选技能和参考即可批量生成商品套图，也可配置生成带货视频',
 'AIBase 页面发布时间为 2026-12-30 11:38:39。报道写，豆包工作 12 月 30 日上线「创作」入口，面向电商带货、社媒营销和品牌视觉等场景，用户点击客户端左上角侧边栏即可使用。该入口用技能和效果参考替代复杂提示词。商品套图支持上传商品图后多选主图、白底图、卖点图、场景图等类型，并可指定淘宝、Amazon、TikTok Shop 等平台及图内文字语言。达人带货视频可设置投放平台、口播语言、时长和拍摄场景。生成结果进入「我的作品库」，可按历史、画布和素材回看并继续编辑。',
 ['AIBase', 'https://news.aibase.cn/news/43185']],
  ['12-29', 'claude', 'govern', 'off',
 'Anthropic 发文说明 Claude Desktop 反欺诈测试：12 月 15 日至 27 日覆盖不到 10% 个人账号，Team 和 Enterprise 未纳入，正在删除所收集数据',
 'Claude 帮助中心页面修改时间为 2026-12-29T00:52:55Z，页面写 Updated today，并出现 December 29, 2026。Anthropic 称已关闭这项反欺诈测试，并开始删除测试期间收集的信息。测试于 12 月 15 日至 27 日在 Claude Desktop 运行，覆盖使用该应用的不到 10% 的 Free、Pro、Max 和 Ultra 账号；Team、Enterprise、API、终端版 Claude Code、第三方安装和 Claude for Government 均未纳入。收集内容包括设备标识、硬件信息、系统与安全设置、网络类型、时区和语言，以及电脑是否被远程访问或由单位管理；官方称没有读取聊天、文档或输入内容。稳定版需更新到 20.3155.2 以移除相关代码。iOS 和 Android 应用也曾包含类似测试代码，现已关闭并在删除数据。',
 ['Claude 帮助中心', 'https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude']],
  ['12-28', 'wecom', 'entry', 'media',
 '腾讯 WorkBuddy Code 小程序上线：打开微信即可连上自己的电脑，在手机上派活、审批和看 Diff',
 'IT之家页面时间为 2026/12/28 15:32:41。腾讯 WorkBuddy Code（原 CodeBuddy）官方当天宣布小程序上线，扫码绑定一次后，打开微信就能连上自己的电脑。手机端负责发起任务、补充上下文与追加指令，桌面 IDE 负责执行；卡在权限确认、Plan 评审或 Agent 追问时，可在手机上当场决策。支持查看多台电脑状态与历史任务、审批放行、查看源码与 Diff，以及语音、图片和文件输入。',
 ['IT之家', 'https://www.ithome.com/1/048/475.htm']],
  ['12-28', 'claude', 'govern', 'media',
 'Anthropic 工程师确认 Claude Desktop 隐藏设备检测模块为反滥用测试，目前已关闭',
 'IT之家页面时间为 2026/12/28 14:39:58。针对社区曝光的 Claude Desktop 隐藏设备检测模块「Umber Finch」，Anthropic 旗下 Claude Code 团队工程师 Addy Osmani 在 X 回应称，这是对部分账号进行的反滥用测试，用于识别账号农场和违规转售访问权限，没有读取聊天记录，测试已经关闭。报道写，研究人员在 Windows 客户端中发现加密文件 umber-finch.bin，离线测试中模块会查询硬件标识、TPM、代理和调试工具等信息；Anthropic 尚未公开具体上报了哪些数据。',
 ['IT之家', 'https://www.ithome.com/1/048/431.htm']],
  ['12-27', 'm365', 'govern', 'media',
 'Windows 负责人称 AI 智能体成为新用户，微软用执行容器限制其可访问的文件和网络',
 'IT之家页面时间为 2026/12/27 18:21:40，援引 Windows Latest 当日报道。微软 Windows 负责人帕万·达武卢里表示，现有安全措施面向用户打开应用的模式，而 AI 智能体可持续运行数小时并自行写代码，原有架构并非为其设计。微软已于 10 月 7 日在 Windows 11 推出开源的微软执行容器（MXC），由开发者或 IT 管理员预先设定智能体可访问的文件和网络地址，系统强制执行，防止智能体自行扩大权限。报道称 OpenAI 已在 Codex 中默认启用 MXC，Meta 已在数万台 Windows 设备上运行，Anthropic 也在基于 MXC 开发。',
 ['IT之家', 'https://www.ithome.com/1/048/214.htm']],
  ['12-27', 'dingtalk', 'connect', 'media',
 '易方达基金入驻千问办公桌面端，成为基金行业首批官方应用之一',
 '中国证券报·中证网页面时间为 2026-12-27 19:18。易方达基金正式入驻千问办公桌面端，成为基金行业首批上线的官方应用之一。用户在千问办公应用市场搜索「易方达基金」即可进入。应用集中呈现市场走势、公开投研观点和实时资讯，可按日、周、月梳理动态；阅读内容旁可直接提问，背景信息带入对话框。应用还提供指数画像，以及可比较多只指数的「指数投资陪伴官」，并支持把关注方向、基金指数和收藏文章沉淀为个人清单。',
 ['中国证券报·中证网', 'https://www.cs.com.cn/tzjj/01/2026/12/27/detail_2026122710062293.html']],
  ['12-27', 'wecom', 'connect', 'media',
 '基金公司密集入驻 WorkBuddy、豆包工作和千问办公，把投研能力封装成可调用的技能或智能体',
 '中国基金报页面时间为 2026-12-27 17:15。报道写，多家基金公司近期入驻腾讯 WorkBuddy、豆包工作、千问和 Wind Alice 等平台，把投研能力封装为可调用的 Skill 或智能体。WorkBuddy 是此轮入驻最密集的平台，不完全统计已有易方达、南方、华泰柏瑞、长信、兴证全球等十余家机构上线相关服务。华夏基金成为豆包工作首家上线指数服务类 MCP Apps 的公募，广发基金上线基金问答、观点策略和投研解读技能；易方达、南方基金等也已上线千问办公。',
 ['中国基金报', 'https://www.chnfund.com/article/AR3cf38a5f-ec17-0e95-3108-3a25c88d4931']],
  ['12-27', 'wecom', 'connect', 'media',
 '腾讯网盘开始发放内测名额：免费用户 5GB，定位为 WorkBuddy 套件的 Agent 存储基座',
 'IT之家页面时间为 2026/12/27 16:13:58。据网友反馈，腾讯网盘内测名额当日开始发放，免费用户提供 5GB 空间，升级 Buddy One 会员后容量提升至 1024GB。官方介绍称，腾讯网盘面向 Agent 使用，作为 WorkBuddy 套件统一的存储基座，把散落在不同设备和应用里的上下文归集、整理后供 WorkBuddy 使用。产品页提供 WorkBuddy 资料库、腾讯文档等官方连接，也支持 WorkBuddy 桌面版、DeepSeek Harness、OpenClaw 等 Agent，并可通过 MCP 添加自定义连接器。腾讯网盘于 10 月 29 日开启内测申请。',
 ['IT之家', 'https://www.ithome.com/1/048/181.htm']],
  ['12-25', 'wecom', 'agent', 'media',
 'IDC 评估中国智能办公 AI Agent：腾讯 WorkBuddy、豆包与 WPS 居前三，竞争焦点转向直接交付能力',
 '21财经报道 IDC《中国智能办公软件 AI Agent 能力评估，2026》：报告从文档、表格、幻灯片、跨格式协同、任务执行与企业级特性六大维度 43 项指标实测国内主流产品，腾讯 WorkBuddy、字节跳动豆包与 WPS 居前三位。调研显示超 75% 组织已将 AI Agent 推向试点之外，95% 企业至少有一个企业出资的 Agent 工作流投入生产，竞争重点正从「能不能做」转向成果可直接交付与持续维护。',
 ['21财经', 'https://m.21jingji.com/article/20261225/herald/0678e8155facc08cb05f0ad032bb29e7.html']],
  ['12-24', 'feishu', 'entry', 'media',
 '豆包工作升级「工作台」：新增可视化操作面板，上线即梦短剧工作台，营销、金融、游戏工作台扩充能力',
 'IT之家页面时间为 2026/12/24 16:14。豆包工作当天宣布升级「工作台」功能，新增可视化操作面板。即梦短剧工作台点击「新建画布」即可开工，可在一个窗口里完成剧本、分镜和成片；营销增长工作台接入抖音热榜、蝉妈妈，新增「分析视频」，贴入抖音链接可拆解镜头和内容思路；金融投研工作台可免费查看 Wind 市场、个股数据；游戏制作工作台新增灵感库试玩区。',
 ['IT之家', 'https://www.ithome.com/1/046/971.htm']],
  ['12-24', 'wecom', 'entry', 'media',
 '腾讯 WorkBuddy 接入混元 Hy4.1 flash，限时免费至 2027 年 1 月 31 日，自动电脑操作能力正式上线',
 'IT之家页面时间为 2026/12/24 14:44，信息来自腾讯 WorkBuddy 公众号。腾讯混元当天发布 Hy4.1 flash，WorkBuddy 首发接入，限时免费至 2027 年 1 月 31 日。报道写，该模型在 PPT 编辑、Word 文档处理等方面比上代显著提升；自动电脑操作能力已在 WorkBuddy 正式上线，在 OSWorld 2.1 上任务成功率 74.9%，比 Hy4 flash 高 6.8 个百分点。',
 ['IT之家', 'https://www.ithome.com/1/046/823.htm']],
  ['12-23', 'm365', 'connect', 'media',
 'Microsoft Copilot 接入 Claude Opus 5.6 与 Sonnet 5.6，覆盖 Copilot Cowork、Copilot Studio 与 Office 应用',
 '微软宣布在 Copilot Cowork、Copilot Studio、Copilot Chat 及 Word、Excel、PowerPoint 中开放 Anthropic 的 Claude Opus 5.6 与 Sonnet 5.6；IT 管理员可在后台控制是否在模型列表中展示，数据按微软 DPA 协议处理且 Anthropic 不留存。',
 ['Neowin', 'https://www.neowin.net/news/claude-opus-56-and-sonnet-56-are-now-available-in-microsoft-copilot/']],
  ['12-22', 'chatgpt', 'know', 'media',
 'ChatGPT Dots 在 macOS 桌面端上线实时会议纪要与会中私密问答，面向 Business 与 Enterprise 开放',
 'OpenAI 于 12 月 22 日开始通过 ChatGPT macOS 桌面端为 Business 与 Enterprise 用户推送 Dots 会议能力，直接采集 Mac 系统音频完成实时转写、生成纪要与待办，并支持会中私密提问，不以机器人身份出现在参会人列表中。',
 ['Crypto Briefing', 'https://cryptobriefing.com/openai-dots-meeting-notes-mac/']],
  ['12-22', 'm365', 'entry', 'media',
 '微软 Office 产品组高管回应 AI 办公竞争：不淘汰传统套件，双轨推进 Office 内嵌 AI 与 Copilot 平台整合',
 '微软 Office 产品组执行副总裁 Sumit Chauhan 在回应 Claude Sheets、ChatGPT Pages 等挑战时表示，传统 Office 应用不会被取代，微软将坚持让用户不必在传统应用与 AI 智能体之间二选一的双轨路线。',
 ['GeekWire', 'https://www.geekwire.com/2026/in-an-ai-centric-work-world-whats-next-for-microsoft-office/']],
  ["12-22", "claude", "agent", "off", "Claude Projects 支持跨项目互发消息（Beta）：需经用户单次或长期授权", "Claude 更新日志显示（2026-12-22），用户在运行多个 Projects 时，现可允许一个项目向另一个项目发送消息。首次跨项目通信时会弹出授权确认，支持「仅允许本次」和「始终允许」，也可在项目设置中关闭。该功能目前面向 Pro、Max 和 Ultra 套餐的 Claude 应用开启测试。", ["Claude 更新日志", "https://claude.com/changelog/projects-can-message-each-other"]],
  ["12-22", "chatgpt", "connect", "off", "ChatGPT 金融服务版升级至 GPT-6.3 Astra，新增公司筛选器、LSEG/Grata 数据并打通 Office 插件记忆", "OpenAI 于 2026-12-22 更新 ChatGPT for Financial Services，接入 GPT-6.3 Astra 强化金融推理与检索能力，上线公司筛选器（Company Screeners）、财报电话会原文跳转录音功能，并新增 LSEG 一致预期与 Grata Intelligence 私营企业数据；同时 Excel、Word、PowerPoint 插件支持与 ChatGPT 共享对话历史、技能、插件与账号记忆。", ["OpenAI", "https://openai.com/index/chatgpt-financial-services-updates"]],
  ["12-22", "feishu", "price", "media", "豆包工作宣布接入 Kimi K3.2 Flash，统一扣减豆包订阅额度并享限时 0.08x 优惠倍率", "澎湃新闻 2026-12-22 报道，豆包工作宣布接入月之暗面同日发布的 Kimi K3.2 Flash 模型，支持 100 万 tokens 上下文及图片、视频原生输入，可用于文档处理、信息提取、实时助手与浏览器自动化。用户在豆包工作中调用时统一从豆包订阅扣减额度，限时优惠期间消耗倍率为 0.08x。", ["澎湃新闻", "https://www.thepaper.cn/newsDetail_forward_34762213"]],
  ["12-22", "wecom", "entry", "media", "易观分析报告：2026 年 11 月腾讯 WorkBuddy 多端访问量达 1.94 亿次，与千问办公、豆包工作居 AI 原生办公智能体前三", "新浪财经 2026-12-22 报道，易观分析发布的《中国智能体产业应用发展年度报告 2026》显示，2026 年 11 月 20 款主流 AI 原生办公智能体多端访问量合计达 7.73 亿次。腾讯 WorkBuddy（1.94 亿次）、千问办公、豆包工作位列前三，后两者分别借助钉钉与飞书端内插件嵌入获得较大比例月访问量。", ["新浪财经", "https://finance.sina.com.cn/jjxw/2026-12-22/doc-inkezefm7180655.shtml"]],
  ["12-21", "claude", "govern", "off", "Claude Opus 5.6 和 Sonnet 5.6 上线，Enterprise 默认关闭，由所有者在组织设置里开启", "更新日志日期为 Dec 21, 2026。Claude Opus 5.6 和 Claude Sonnet 5.6 上线，在编程和专业工作上比 Opus 5.5、Sonnet 5.5 有提升。Opus 5.6 可以在较少引导下连续工作数小时，例如审查大型代码库或追查故障根因，也更擅长理解图表、示意图和 3D 设计；Sonnet 5.6 面向日常编程和专业工作，适合修 bug、起草报告、填表等高频任务。付费套餐可在 Claude 应用和 Claude Code 里使用两者，Free 套餐可在 Claude 应用里使用 Sonnet 5.6。Enterprise 默认关闭，所有者可以在「Organization settings > Models」里开启；1 月 5 日 Enterprise 的访问范围和默认设置会按当前设置更新，除非所有者事先选择退出。两者也可在 AWS、Google Cloud 和 Microsoft Foundry 上使用。Anthropic 官方文章写，12 月 21 日至 1 月 3 日，符合条件的付费套餐用量上限最高提高到 2 倍。", ["Claude 更新日志", "https://claude.com/changelog/claude-opus-5-6-and-sonnet-5-6"]],
  ["12-21", "claude", "agent", "off", "Claude Duet 可以选模型和投入程度，Team 套餐在组织允许时也能选", "更新日志日期为 Dec 21, 2026。Pro、Max 和 Ultra 套餐的 Claude Duet 可以选模型和投入程度，Team 套餐在组织允许时也可以选。可以在设置里为 Claude Duet 选择模型和投入程度，选择会用于之后开始的对话和任务。能看到哪些模型取决于套餐和组织设置。", ["Claude 更新日志", "https://claude.com/changelog/choose-claude-duet-model-on-more-plans"]],
  ["12-21", "claude", "govern", "off", "Claude Enterprise 的 Admin API 可以读取成员的 Claude Academy 报名记录", "更新日志日期为 Dec 21, 2026。符合条件的 Claude Enterprise 组织可以通过 Admin API 读取当前成员在计入组织的 Claude Academy 课程中的报名、状态和完成日期。新增只读接口 GET /v1/organizations/academy/enrollments，组织自己的软件可以读取与有分析权限的人在 Claude Academy 组织报告页看到并下载的几乎相同的报名记录。组织的 primary owner 先创建一个带新权限 read:academy 的 Admin API 密钥。Enterprise 套餐正式可用。密钥不会过期，也不绑定某个人，系统无需有人登录就能读取这些记录。每条记录还显示最后变更时间，可以看出某人何时开始或退出课程。", ["Claude 更新日志", "https://claude.com/changelog/academy-enrollments-in-the-admin-api"]],
  ["12-21", "muse", "entry", "off", "Muse Network 上线：你的 Muse 可以和亲友、同事的 Muse 协作安排计划、推进项目和跟进", "Meta 新闻室页面日期为 December 21, 2026。Muse Network 让用户把自己的 Muse 与信任的人的 Muse 连接起来，由它们在后台协作比较日程、传递信息、获取答案，并让大家保持同步；每个人保留自己的 Muse、偏好和上下文。官方举例：伴侣和父母可以协调接送孩子或航班延误后的行程，朋友可以一起安排生日聚餐或旅行，同事可以协调内容日历或准备待审批的客户跟进。在 Muse 应用侧边菜单的 Network 标签页发起，也可以让 Muse 帮忙发送邀请，对方接受后建立连接；之后也会在 WhatsApp 里提供。同时，Muse 里创建的 spaces 可以分享给别人一起编辑，例如家庭共享购物清单、和同事做情绪板。两个 Muse 之间通过加密通道直接沟通，用户可以在连接页面实时查看完整对话；用户决定和谁连接、Muse 能分享什么，默认情况下 Muse 在分享超出该连接允许范围的信息前会先询问用户。Muse Network 和共享 spaces 会在所有已提供 Muse 的地区开放。", ["Meta 新闻室", "https://about.fb.com/news/2026/12/muse-network-connect-your-muses-and-get-more-done-together/"]],
  ['12-18','google','entry','off','Google Chat 新增 Agents 分区，集中放置与 AI Agent 的对话','Google Workspace Updates 页面日期为 December 18, 2026。Google Chat 在桌面端、Android 和 iOS 的对话列表里新增专门的 Agents 分区，把与 Agent 的对话放在一处；有一个或以上可用 Agent 时自动出现，桌面端位于快捷方式下方，手机端位于分区标签页顶部。可以置顶常用 Agent，也可以像其他分区一样调整顺序、排序、大小和筛选。分区包含：Gemini agent（原在快捷方式里，随新版 Gemini agent 推出，名称从「Ask Gemini」改为「Gemini」）、团队 minis，以及你或组织创建的自定义 Agent 和第三方 Agent。默认开启，没有管理员开关；组织原有的 Gemini 和 Agent 安装设置仍决定用户能用哪些 Agent。快速发布和计划发布域当天可用。', ['Google Workspace Updates','https://workspaceupdates.googleblog.com/2026/12/find-and-organize-your-ai-agents-in-new-Agents-section-in-Google-Chat.html']],
  ['12-18','google','connect','off','Workspace MCP 和 CLI 新增 Tasks、Chat 工具，Workspace Studio 可查看和撤销第三方 Agent 的已保存授权','Google Workspace Updates 页面日期为 December 18, 2026。Google 扩展 Workspace MCP 工具和 Workspace CLI 命令，覆盖 Google Tasks 和 Chat，并让用户在 Workspace Studio 里查看和控制使用 MCP、CLI 的第三方 AI Agent。Tasks 新增 3 个工具：新建任务列表、重命名任务列表、移动或重排任务；原有工具还支持给任务加星标、创建时设定顺序、附上 Gmail 邮件和查看只读来源链接。Chat 新增 5 个工具：给消息加表情回应、新建空间、私信或群聊、添加成员、移除成员或退出、修改成员角色。Workspace CLI 里同样提供这些操作，gwscli tasks create_task_list、gwscli chat add_reaction 等；gwscli commands 会列出每条命令是读还是写，便于让读取直接执行、写入先审核，用户审核仍然适用；CLI 通过 npm 安装，需要 Node.js 22 或更新版本。用户可以在 Workspace Studio 的审批记录里查看第三方 MCP 工具的历史授权，在设置的 Permissions 里随时撤销已保存的「Always allow」授权；已保存的授权仍会在 90 天后自动过期。', ['Google Workspace Updates','https://workspaceupdates.googleblog.com/2026/12/new-workspace-mcp-and-cli-updates-and-workspace-studio-approval-controls.html']],
  ['12-18','google','know','off','Gemini Notebook 的沉浸式音频概览扩展格式，并新增用 Nano Banana 3 生成漫画','Google Workspace Updates 页面日期为 December 18, 2026。Gemini Notebook 扩展 Studio 产物：音频概览新增测试版的沉浸式格式，并新增由 Nano Banana 3 驱动的漫画生成。沉浸式音频概览可以自定义音乐、音效，以及多个讲述者、语言和口音；Notebook 会根据资料推荐格式，也可以自己定制，例如把密集的笔记或研究变成通勤时听的音频回顾。漫画把笔记和想法变成基于所选资料的视觉故事或概念讲解，可在网页和手机上创建和修改，选择视觉风格、语言、格式和长度；手机上竖版漫画可以逐页顺畅滚动。两项功能面向 18 岁及以上用户，默认开启，没有管理员开关，快速发布和计划发布域当天可用。', ['Google Workspace Updates','https://workspaceupdates.googleblog.com/2026/12/more-ways-to-learn-with-immersive-audio-Overviews-and-comics-in-Gemini-Notebook.html']],
  ['12-18','claude','govern','off','Claude Enterprise 的项目标签正式可用，可按组织已有的编码统计大部分支出','更新日志日期为 Dec 18, 2026。项目标签在符合条件的 Claude Enterprise 组织正式可用：可以给项目、对话和会话打上组织已有的编码，例如费用代码或客户事项编号，并在组织设置或通过 API 按标签查看它们的大部分支出。符合条件的组织会自动获得该功能，但要等所有者在组织设置 > Organization > Tags 里点「Create tag」才会有变化；所有者也可以允许成员给项目之外的对话和会话加标签。组织里所有人都能看到标签名称和值。', ['Claude 更新日志','https://claude.com/changelog/project-tags-is-now-generally-available']],
  ['12-18','claude','agent','off','Claude 浏览器任务可以保存登录，也能在安全表单里输入 PIN 和 API 密钥','更新日志日期为 Dec 18, 2026。Claude 可以保存一次登录，之后访问同一网站时由云端浏览器代为登录；浏览器负责填入密码，密码字段对 Claude 不可见。浏览器任务中登录网站时选择「Save for next time」即可保存。默认情况下，保存的密码用你的通行密钥锁定，每次登录都要你批准；也可以把某个登录设为「Always allow」，多数情况下 Claude 可以不再询问直接登录，这类登录由 Anthropic 持有加密密钥，可以解开密码。部分登录无法保存，包括许多银行和单点登录服务商。保存登录处于测试阶段，正在美国的 Pro、Max 和 Ultra 套餐逐步推出，可用于网页、Mac 和 iOS 上 Claude 和 Claude Duet 的云端浏览器（测试版）。同一天的更新还写，在 Claude Cowork 的内置浏览器、Claude in Chrome 或云端浏览器里执行浏览器任务时，可以把 PIN 和 API 密钥输入安全表单，而不用贴进对话，之后由浏览器填到页面上；这项能力正在 Pro、Max、Ultra 套餐和符合条件的 Team、Enterprise 套餐推出，Team 和 Enterprise 不包含云端浏览器。', ['Claude 更新日志','https://claude.com/changelog/saved-logins-for-browser-tasks']],
  ['12-17','m365','price','off','Microsoft Copilot 开始可用 GPT-6.3 Astra，管理员控制开放范围和支出','微软 Copilot 博客日期为 Dec 17, 2026。OpenAI 的 GPT-6.3 Astra 加入 Microsoft Copilot 的模型列表，符合条件的用户可以从当天起在 Copilot Cowork、Word、Excel、PowerPoint 和 Copilot Studio 里选用，Copilot Chat 通过 Frontier 计划推出。Work IQ 用文件、会议、聊天和业务数据为 Astra 提供依据。每个进入 Copilot 的模型都经过测试和安全验证，并按微软负责任 AI 要求审查，Astra 的审查包括针对网络安全风险的评估。Astra 按用量计费，可用范围因地区和组织而异；IT 管理员决定开放哪些模型、给谁用，并在 Microsoft 365 管理中心控制访问和支出。',['Microsoft Copilot 博客','https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/available-today-openais-gpt-6-3-astra-in-microsoft-copilot/4583376']],
  ['12-17','m365','know','off','Work IQ 更深入理解文件内容的能力，在 Copilot Studio 和 Work IQ MCP 服务器开放预览','微软 Copilot 博客日期为 Dec 17, 2026。Work IQ 在 Copilot（Chat、Cowork、Autopilot）里已有更深入的内容理解能力，现在向 Microsoft Copilot Studio 和 Work IQ MCP 服务器开放公开预览。它按原格式解析文件里的文字、表格、图片和扫描页，建立标题、段落、表格、页面、图片和评论之间的结构，再转成保留结构的易读文本；Agent 还能拿到文件里的图片和缩略图、长文档目录和文件内语义搜索。微软内部早期测试显示延迟约降低 10%，工具调用少 13%，文件下载少约 79%。它沿用现有权限，和公开预览中的 Work IQ SharePoint 工具配合使用。面向使用 Work IQ 的自定义 Agent，有 Microsoft 365 Copilot 许可的客户按用量用 Copilot Credits 计费。',['Microsoft Copilot 博客','https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/now-available-work-iq-context-enhancements-for-agents/4583052']],
  ['12-17','claude','know','off','Claude Data 的认证查询和实时共享正式可用','更新日志日期为 Dec 17, 2026。Claude Data 的认证查询和实时共享结束测试，正式可用。数据团队可以把批准过的官方查询标为认证查询，新仪表盘可以复用，基于认证查询做的图表会带上标记。实时共享让组织里打开你所分享仪表盘的人，即使没有背后数据源的访问权限，也能看到来自你的连接的结果，范围只包括仪表盘需要的查询。Team 套餐默认开启这两项；多数 Enterprise 组织的认证查询在 2027 年 1 月 6 日默认开启，实时共享在 Enterprise 默认关闭。两者面向 Team 和 Enterprise，覆盖网页、桌面和手机，需要数据仓库或 CRM 这类数据连接器；管理员可以在组织设置的 Artifacts 里分别开关。',['Claude 更新日志','https://claude.com/changelog/claude-data-certified-queries-live-sharing-ga']],
  ['12-17','claude','govern','off','Smart Reports MCP 进入测试：Claude Enterprise 管理员可以在对话里询问组织的 Claude 用量','更新日志日期为 Dec 17, 2026。Claude Enterprise 管理员可以在普通对话里问 Claude 组织如何使用它，并把回答和 CRM 等自有连接器的数据对照。开始前，所有者要在组织设置的能力 > 分析里打开 Smart Reports MCP，想用的人再在自己的设置 > 能力里打开；打开后可能要几天才会显示组织的用量数据。该功能面向符合条件的 Claude Enterprise 组织测试，默认关闭，所有者、管理员和有分析权限的自定义角色可以使用。',['Claude 更新日志','https://claude.com/changelog/smart-reports-mcp']],
  ['12-16','google','govern','off','Gemini for business 进入 Workspace Business 套餐，管理员启用后可用','12 月 16 日的更新写，符合条件的 Workspace Business 套餐开始包含 Gemini for business。已有的自助 Business 账号默认关闭，超级管理员在 admin.google.com 的 AI and agents、Settings、Gemini for business 做一次性启用后，全组织可用，再按组织单位或群组调整；新开通的自助账号在推到该网域时默认打开。第三方模型和预付按量额度默认关闭，须管理员另行打开。启用后，Standard 和 Plus 可在 Gmail、Docs、Drive、日历、Chat 一对一和 Workspace Studio 里用同一个 Gemini agent。',gw('2026/12/bringing-gemini-agent-and-new-admin-controls-to-Google-Workspace-Business-plans.html')],
  ['12-16','google','entry','off','Google Chat 里的 AI Agent 支持消息流式输出和会话','同一天的更新写，Google Chat API 可以让开发者用实时消息流和会话来做 AI Agent，网页、安卓和 iOS 都能用。在 Google Cloud 控制台打开 Agentic 功能后，应用会标成 Agent，一对一私信会按会话分开，可以新开话题，也能从最近列表回到旧线程。流式输出会显示正在进行的状态和中间步骤，文字边生成边出现，用户可以随时停止。没有管理员开关，开发者启用后用户就能看到；快速发布和计划发布域已经可用，面向所有 Workspace 客户、Workspace Individual 和个人账号。',gw('2026/12/ai-agents-in-google-chat-now-support-message-streaming-and-sessions-for-an-improved-experience.html')],
  ['12-16','claude','connect','off','Claude Enterprise 的 MCP tunnels 正式可用','更新日志日期为 Dec 16, 2026。MCP tunnels 在 Claude Enterprise 正式可用，可以把 Claude 连到私有网络里的 MCP 服务器，不必对外开放入站端口。要开通须联系 Anthropic 客户团队。基础设施团队在网络内运行隧道软件，成员再把这些服务器当作自定义连接器使用。HIPAA-ready 组织不可用。研究预览期的隧道会继续工作，但不会自动迁过来。',['Claude 更新日志','https://claude.com/changelog/mcp-tunnels-is-generally-available']],
  ['12-16','claude','govern','off','Claude Enterprise 安全中心覆盖 Microsoft 365 里的 Claude','同一天的更新日志写，Claude Enterprise 的安全中心现在展示 Excel、Word、PowerPoint 和 Outlook 里 Claude 的安全控制，可以和本组织其他 Claude 设置放在一起看，并对照 Anthropic 的推荐配置。入口在组织设置的 Security posture。覆盖谁能使用 Microsoft 365 里的 Claude、Claude 能否跨 Office 应用工作、代码执行，以及 Microsoft Purview 敏感度标签。',['Claude 更新日志','https://claude.com/changelog/security-center-covers-microsoft-365']],
  ['12-16','m365','know','off','Copilot 连接器接入 Slack、Zoom 和 Workday 的对话、会议和人员信息','微软 Copilot 博客日期为 Dec 16, 2026。Slack、Zoom 和 Workday 等应用的 Copilot 连接器，把这些应用里的信息连同 Outlook 和 Teams 的内容一起交给 Microsoft 365 Copilot。Slack 连接器处于私人预览。可以检索聊天和消息线程里说过什么、会议应用里的转写、笔记和摘要，以及人力资源系统里的岗位、汇报线和技能。回答会附上来源，链回原来的消息、会议或人员资料。',['Microsoft Copilot 博客','https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/find-the-right-people-expertise-context-and-decisions-with-copilot/4582460']],
  ['12-16','feishu','agent','media','豆包工作开放 AI 同事实时参会技术预览','爱范儿 12 月 16 日 14:16 报道火山引擎 FORCE 原动力大会：豆包工作开放了 AI 同事实时参与会议的技术预览。报道写，它借助豆包大模型的全双工实时 Agent 技术，能在多人会议里判断谁在说话、什么时候该回应，也能一边参与讨论，一边调用工具改文档；人可以随时打断、追问，或让它共享屏幕，在会里把一些工作做完。',['爱范儿','https://www.ifanr.com/1701883']],
  ['12-15','m365','price','off','Copilot Cowork 开始推出 Mistral Large 4，Grok 模型扩大可用范围','微软 Copilot 博客日期为 Dec 15, 2026。Mistral Large 4 开始通过 Copilot Cowork 向 Frontier 计划客户推出，Copilot Studio 里已有的 Mistral 模型继续可用；位于欧盟和欧洲自由贸易联盟的客户，其数据和处理结果由 Mistral 在该区域内处理。Grok 模型开始向 Frontier 以外的更多组织推出，覆盖 Copilot Chat、Cowork、Word、Excel、PowerPoint 里的 Copilot，以及 Copilot Studio。两者按用量计费，用 Copilot Credits 支付，管理员在 Microsoft 365 管理中心配置谁可以用、怎么计费。',['Microsoft Copilot 博客','https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/available-today-mistral-large-4-and-more-grok-availability-in-microsoft-copilot/4582112']],
  ['12-15','claude','connect','off','Salesforce in Claude 在 Team 和 Enterprise 正式可用','更新日志日期为 Dec 15, 2026。Salesforce in Claude 正式可用，在 Salesforce 已做的销售技能之外，新增 Marketing、Revenue Cloud 和 B2B Commerce 的技能。可以在 Claude 里调研客户、准备通话、查看销售管道，并更新 Salesforce。面向 Team 和 Enterprise。管理员先为组织接上 Salesforce，成员再从 Customize、Plugins 添加插件，用自己的 Salesforce 账号登录；插件只在本人已有的 Salesforce 权限内工作。',['Claude 更新日志','https://claude.com/changelog/salesforce-in-claude-is-generally-available']],
  ['12-15','slack','connect','off','Slack MCP 服务器新增置顶消息工具','Slack 开发者更新日志日期为 December 15, 2026。Slack MCP 服务器新增三项工具：代表已登录用户把消息置顶到频道、取消置顶，以及列出频道里已置顶的消息。置顶和取消置顶不能用于 Slack Connect 频道。',['Slack 开发者更新日志','https://docs.slack.dev/changelog/']],
  ['12-15','chatgpt','agent','off','ChatGPT Plus 上的 dot 可以用邮件收任务，也能代发邮件','发布说明日期为 December 15, 2026。Plus 上的 dot 开始可以用邮件：认领一个地址后，可以从收件箱给它派任务、转发邮件串或附件，也可以抄送它并说明要怎么帮忙；它会回信并同步进展，不必把收件箱连到 ChatGPT。Plus、Pro 和 Business 还可以让 dot 代为给别人发信，例如询问场地档期；对方可以回复，但只有本人能下指令。已经批准过发给谁、发什么之后，它可以不再逐封询问就发出，默认把本人留在抄送里。',['ChatGPT 发布说明','https://help.openai.com/en/articles/6825453-chatgpt-release-notes']],
  ['12-14','chatgpt','entry','off','ChatGPT 把 Chat 和 Work 合到同一个对话，企业版先以测试版推出','发布说明日期为 December 14, 2026。ChatGPT 取消单独的 Chat 和 Work 标签，从随口一问到复杂项目都可以在同一个对话里做。更复杂的任务会自动从 Instant 切到更高推理档；中等或更高推理时，任何模型都可以在云端创建或编辑文件，并用内置浏览器在网上操作。套餐里的模型不变。ChatGPT 和 Codex 共用一份用量，Instant 上的文字对话在用完额度后仍不限量。统一体验当日起向 Plus、Pro 和 Business 在手机、网页和桌面端推出。企业版以测试版开始推出，管理员可以选择哪些角色能用。桌面应用里的 Codex 仍是单独入口。',['ChatGPT 发布说明','https://help.openai.com/en/articles/6825453-chatgpt-release-notes']],
  ['12-14','google','govern','off','Workspace Studio 可以为单个步骤要求人工批准','12 月 14 日的更新写，Workspace Studio 可以为任意一个动作步骤打开 My approval required。这项开关默认关闭；打开后画布上会标出需要批准，执行到这一步会停下，直到创建者在审批页回应，也盖过自动批准的默认设置。打开 Chat 通知的话，审批请求还会发到 Chat。同一次更新还可以用自定义 Gmail 标签触发流程，并在发送 webhook 时附加自定义 HTTP 头。快速发布和计划发布域已经可用。',gw('2026/12/more-control-over-workspace-studio-flows-with-per-step-approvals-custom-Gmail-label-triggers-and-webhook-headers.html')],
  ['12-11','chatgpt','price','off','ChatGPT 的 Business 和 Enterprise 开始可用 GPT-6.3 Astra','发布说明写，GPT-6.3 Astra 分阶段向符合条件的 Plus、Pro、Business、Enterprise 和 Edu 账号开放，改进编程、视觉设计和分析。ChatGPT Work 和 Codex 里，Plus、Pro、Business 和 Enterprise 可以上传视频，询问画面和声音里发生了什么；音频理解也在向这些档位推出。同一账号在 Work 和 Codex 里的权限可以不同，托管工作区还取决于工作区设置。',['ChatGPT 发布说明','https://help.openai.com/en/articles/6825453-chatgpt-release-notes']],
  ['12-11','slack','connect','off','企业可以把自有 Agent 批量装进 Slack','自建 Agent 平台的公司可以用 Add to Slack：由一个管理应用为每个 Agent 创建、安装并管理对应的 Slack 应用，从而按规模把 Agent 放进 Slack。',['Slack 开发者更新日志','https://docs.slack.dev/changelog/2026/12/11/add-to-slack/']],
  ['12-11','claude','agent','off','Claude Cowork 改在云端运行，桌面 Dispatch 退役','Dispatch 已对所有人退役，包括 Team 和 Enterprise。Cowork 可以在云端运行，从网页、桌面或手机就能发起和查看任务，不必再靠 Dispatch。不能再发 Dispatch 消息，原先在 Dispatch 里创建的定时任务也不再在电脑上运行。手机上可以改用云端 Cowork，或在符合条件的方案里用 Projects 测试版。记忆和聊天不会自动迁移；组织允许时可以下载，Pro、Max 和 Ultra 也可以复制到私人项目。',['Claude 更新日志','https://claude.com/changelog/dispatch-is-now-retired']],
  ['12-10','claude','agent','off','Claude Duet 退出研究预览，在 150 多个国家开放','主动干活的 Claude Duet 不再是研究预览，也没有等候名单，在 150 多个国家向 Pro、Max、Ultra 和 Team 用户开放，欧洲经济区、英国和瑞士仍在准备。它是独立应用，覆盖 iOS、安卓、Mac 和网页，默认用 Opus 5.5，自带云端电脑和浏览器，人离开后也能继续。它会查看已连接的邮件和日历，不等吩咐就接手工作，例如提议下次客户会议的时间、把拖着的幻灯片做出来，或按会议转写做网站原型，并在常用应用里备好草稿，发出去之前仍由人决定。开始处理邮件、日历和文档类工作前，它请求确认的次数大约少了三分之一；付款和删除仍要批准，重要动作会先由单独的分类器核对是否符合用户的要求。企业方案可以申请非公开测试。',['Claude 官方文章','https://claude.com/resources/articles/claude-duet-waitlist-lifted']],
  ['12-10','google','connect','off','Gemini 应用推出插件，把技能和连接应用打包','插件把连接应用和技能按主题捆在一起，用户安装后可以在对话里用 @ 调用。先上线三款，面向 18 岁及以上用户：效率套件做晨间简报、收件箱分拣、从邮件串提取待办、在日历上留出专注时间并做周报；旅行插件覆盖目的地、机票酒店、行程、预订和签证检查；商业插件给小企业主比较价格和评价、回顾上月结果、准备客户会议和做营销帖。须用户自己打开。快速发布和计划发布域已经可用，面向所有 Workspace 客户、Workspace Individual 和个人账号。',['Google Workspace Updates','https://workspaceupdates.googleblog.com/2026/12/get-more-out-of-gemini-app-with-new-plugins.html']],
  ['12-09','google','agent','off','Gemini agent 向全球企业开放，团队 minis 有自己的 Workspace 账号','Sundar Pichai 宣布 Gemini agent 面向企业全球开放（网页和移动端），直接进入 Workspace，并连接 Jira、Microsoft 365、Salesforce、ServiceNow、Slack 等。新推出的协作 Agent「minis」预览上线，无需写代码即可处理入职、周报、发布检查这类重复协调工作；个人 mini 和团队 mini 都有自己的身份，团队 mini 有独立 Workspace 账号。管理员当天起可以加入 Anthropic 的 Claude Opus 5.5 和 Sonnet 5.5，OpenAI 模型下周进入预览。',['Google 博客','https://blog.google/company-news/inside-google/message-ceo/gemini-agent-expansion/']],
  ['12-09','google','govern','off','Workspace 管理后台可查看 Gemini Notebook 用量','Google Workspace 管理员可以在管理后台的 Gemini 报告里看到 Gemini Notebook 的使用情况：组织层面看各类生成操作的次数和独立用户数，可按日期、组织部门或群组筛选；用户层面看每个人的采用程度并导出。也可以通过 Admin SDK Reports API 或 BigQuery 日志导出查询相关事件。默认开启，面向所有能访问 Gemini 报告的 Workspace 客户。',['Google Workspace Updates','https://workspaceupdates.googleblog.com/2026/12/view-gemini-notebook-usage-metrics-in-the-Gemini-reports-dashboard-in-the-Admin-console.html']],
  ['12-08','chatgpt','connect','off','ChatGPT Business 上线房产经纪插件 Real Estate Agent','住宅房产团队可以在 ChatGPT Business 里用 Real Estate Agent 插件写房源和营销材料、调研物业、准备客户跟进、整理交易截止日期。Standard 和 Premium 工作区的网页版和桌面版可用，访问受工作区插件和应用设置控制，部分流程需要成员连接受支持的服务商账号。',['ChatGPT Business 发布说明','https://help.openai.com/en/articles/11391654-chatgpt-business-release-notes']],
  ['12-08','chatgpt','agent','off','ChatGPT 的 dot 有了自己的邮箱，Enterprise 默认关闭','可以给 dot 设一个专属邮箱：转发邮件或附件、抄送 dot 并说明要它做什么，它会回信和同步进展，不需要把自己的收件箱连到 ChatGPT，dot 只响应本人的邮件和指令。向 Pro 和 Business 全球推开；Enterprise 在预览期默认关闭，管理员可在工作区设置里打开。',['ChatGPT 发布说明','https://help.openai.com/en/articles/6825453-chatgpt-release-notes']],
  ['12-03','feishu','agent','media','豆包工作「AI 同事」向全部飞书企业客户开放','由 9 月的「豆包工作伙伴」升级更名而来：AI 同事在飞书里有姓名、部门和直属上级，须经管理员同意，并经直属上级和部门负责人审批后才上岗。它可在群聊里被 @ 接任务、跨群对齐进度、读写云文档和多维表格，授权后还能进入业务系统查数、填台账、走审批；涉密群可开启群信息隔离。开通赠送 14 天免费试用额度。',['量子位','https://www.qbitai.com/2026/12/514978.html']],
  ['12-03','google','know','off','Meet 会后自动生成带 AI 旁白的视频回顾','同时开启录制和「帮我记笔记」的会议，会由 Google Vids 生成一段短视频回顾，根据笔记和录像挑出关键片段并配 AI 旁白摘要。链接会放进会后邮件、日历活动、Chat 回顾和会议笔记文档；会议所有者可以在 Vids 里剪辑，回顾存进 Drive 并沿用录像的保留规则和共享权限。上线时只支持英文会议。',gw('2026/12/catch-up-on-missed-meetings-with-video-recaps-in-Google-Meet.html')],
  ['12-02','chatgpt','govern','off','ChatGPT Work 和 dot 可用 1Password 登录网站，密码不给模型看','Business 工作区成员可以连接个人 1Password 密码库，在 ChatGPT Work 需要登录网站时（包括 dot 请求登录时）选择并批准使用已存的登录信息，密码不会展示给 AI 模型。可在登录提示时连接，也可在 设置 > 密码 中连接。',['ChatGPT Business 发布说明','https://help.openai.com/en/articles/11391654-chatgpt-business-release-notes']],
  ['12-01','m365','connect','off','Copilot 联合连接器可以在第三方服务里新建、修改和删除内容','此前联合型 Copilot 连接器只能实时读取第三方数据；12 月 1 日的发布说明称，Microsoft 365 Copilot 现在可以在 Copilot Chat 里直接对第三方服务执行新建、更新和删除，以用户自己的账号操作，每次执行前需用户确认。管理员可在 Microsoft 365 管理中心停用不合规的连接器。',['Microsoft 365 Copilot 发布说明','https://learn.microsoft.com/en-us/microsoft-365/copilot/release-notes']],
  ['12-01','m365','agent','off','Planner 基础计划也能和 Planner Agent 对话','Planner 的基础计划加入内置的 Agent 聊天：可以用自然语言问「这周有哪些任务到期」，自动找出相关任务，并在计划里直接管理任务；此前基础计划里这一功能受限或不可用。Windows 和网页版可用。',['Microsoft 365 Copilot 发布说明','https://learn.microsoft.com/en-us/microsoft-365/copilot/release-notes']],
  ['12-01','notion','know','off','Notion 推出内置会议记录 Notion Notetaker','每位成员都有内置在 Notion 里的会议记录助手：转写通话（也可以一个人录音），生成摘要和待办，适用于各种视频会议工具，可与日历同步自动开始，桌面版体验最好。官方强调这些转写、任务和项目会成为 Agent 的上下文，整理好的上下文也能让 Agent 少用 token。',NTN('12-01')],
  /* ---------- 11 月（截至 11-28） ---------- */
  ['11-26','chatgpt','price','media','OpenAI 修正 GPT-6.2 计费错误，Astra 和 Sol 会更快用完额度','OpenAI 称 GPT-6.2 上线时计费有误，Astra 和 Sol 的用量被少计。纠正后，同样的工作会比上周更快用完套餐额度：Astra 约快 40%，Sol 约快 25%。不会追溯补收已发生的用量，订阅价格和其他模型不受影响；Go、Plus、Pro 和 Business 用户获赠一次预存重置，从 11 月 26 日起可用。',['Decrypt','https://decrypt.co/384053/openai-fixes-chatgpt-billing-error-promises-to-make-it-40-worse']],
  ['11-24','claude','connect','off','MCP 服务器可以向 Claude 下发技能，长任务和中途询问正式可用','Skills over MCP 进入公开测试：服务器可以把技能和工具一起提供，Claude 用到时再加载；Shopify、HubSpot、Atlassian 等已接入。默认对 Pro、Max、Ultra 开启，Team 需管理员打开，Enterprise 即将支持。Tasks（后台长任务）和 Elicitation（执行中向用户确认）在 Claude 和 Claude Code 正式可用，正向 Team 和 Enterprise 推开。',['Claude 官方文章','https://claude.com/resources/articles/skills-over-mcp-tasks-and-more']],
  ['11-24','claude','connect','off','Claude 可以往已连接的应用发送文件，也可以从应用保存文件','测试版：Claude 能把文件发给连接目录里已支持的应用，或把应用提供的文件保存下来；自己添加的自定义连接器和 MCP 服务器不适用。正向 Pro、Max、Ultra 陆续开放，Team 和 Enterprise 需所有者打开，Free 随后跟进；可用于网页版、桌面版、手机和 Claude Code。首次向某个应用发文件前会询问。',['Claude 帮助中心','https://support.claude.com/en/articles/18534325-send-files-to-connected-apps-and-save-files-from-them']],
  ['11-24','google','connect','off','Workspace MCP 服务器和命令行工具正式可用，AI Agent 访问须走 MCP','Google 托管的 MCP 服务器让 Agent 直接调用 Gmail、云端硬盘、Docs、Sheets、Slides、日历、Chat 和 Tasks；命令行工具面向本地终端。管理员可在管理控制台设置敏感操作的人工确认并查看 Agent 审计日志，DLP 规则自动生效。API 分标准档（免费）和规模档，规模档 2027 年 4 月 1 日起计费；Agent 须改用 MCP，2027 年 2 月 1 日起强制执行。',['Google Workspace Updates','https://workspaceupdates.googleblog.com/2026/11/mcp-servers-cli-standardized-usage-tiers-now-available.html']],
  ['11-23','claude','govern','off','Claude 平台上线零数据留存测试版，加密副本存进客户自己的云','Enterprise Frontier Safeguards 面向使用最强模型的符合条件组织：Anthropic 不留存提示和回复，加密副本存进客户云账号的存储桶；新增 webhook 事件，在存储桶检查失败或恢复时通知。',['Claude 平台发布说明','https://platform.claude.com/docs/en/release-notes/overview']],
  ['11-23','google','entry','off','Google Chat 里应用和 Agent 发的消息可以带表格和标题','应用和 Agent 通过 Chat API 用 Markdown 发送表格和三级标题，对话里所有人都能看到；网页版可在消息内滚动，手机端点「显示表格」查看；不能在输入框里手写。管理员没有开关。',['Google Workspace Updates','https://workspaceupdates.googleblog.com/2026/11/make-messages-in-google-chat-from-apps-and-agents-easier-to-read-with-tables-and-headings.html']],
  ['11-20','m365','price','off','Copilot 可用 GPT-6.2 Sol 和 Astra','Sol 向符合条件的用户在 Copilot Chat、Cowork、Copilot Studio，以及 Excel、PowerPoint、Word 中全球推开；Astra 先在 Cowork 和 Studio 推开，Frontier 用户还能在 Chat 和这三款应用里使用。Work IQ 只按本人已有权限取用文件、会议和聊天。管理员在 Microsoft 365 管理中心配置。',['Microsoft Copilot 博客','https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/available-today-openais-gpt-6-2-sol-and-gpt-6-2-astra-in-microsoft-copilot/4574229']],
  ['11-20','claude','agent','off','Claude 电脑操作向 Team 和 Enterprise 开放测试','电脑操作让 Claude 看见用户允许的屏幕，并在这些桌面应用里干活；可在新的 Claude 桌面体验里使用，网页版和手机版需打开电脑访问。正在按组织陆续开放。',['Claude 帮助中心发布说明','https://support.claude.com/en/articles/12138966-release-notes']],
  ['11-20','chatgpt','price','off','ChatGPT Space 开始向 Plus 用户开放','18 岁及以上的 Plus 用户可以在 Space 里做出可交互的页面和演示，并邀请同样开通了 Space 的人一起改。打开别人分享的页面或演示，需要 Plus、Pro、Business 或 Enterprise 账号，且本人已开通 Space。',['ChatGPT 发布说明','https://help.openai.com/en/articles/6825453-chatgpt-release-notes']],
  ['11-19','google','govern','off','管理员可以限制 Workspace Studio 流程联系别人','新增「协作步骤」：可以允许流程发邮件、在 Chat 发消息、改共享文件，也可以收成只有创建者能看到的动作，例如通知、草稿和修改自己的文件。默认开启，可按网域、组织单位或群组调整。',gw('2026/11/new-admin-setting-to-control-collaboration-steps-in-Workspace-Studio-flows.html')],
  ['11-19','dingtalk','entry','media','钉钉 9.0.10：工作状态扩到 23 种，AI 表格里可直接创建千问办公智能体','11 月 19 日发布 9.0.10：工作状态扩充到 23 种，请假、出差、外出审批通过后自动同步；AI 卡片 3.0 支持用自然语言生成消息卡片，PC 输入框新增 AI 语音；AI 表格无需跳转登录即可创建千问办公智能体。',['BigSaaS','https://www.bigsaas.com/article-1124.html']],
  ['11-18','slack','agent','off','Slack 工作流可以直接交给 Slackbot 或其他 Agent','Workflow Builder 可以加入和 Slackbot 或第三方 Agent 的对话步骤；Slackbot 任务能在新消息或表情出现时启动，Agent 任务可以把一条提示词设成定时运行。AI 写出的内容会先停下给人改、给人批，通过后才写入 Jira、表格或 Salesforce。Workflow Builder 含在 Pro、Business+ 和 Enterprise 里。',['Slack 博客','https://slack.com/blog/news/agents-in-workflow-builder']],
  ['11-18','slack','agent','off','Slack 给 Agent 的私信新增「任务」页，可交办定时的重复工作','使用 Agent 消息体验的 Agent，私信里会多出「任务」页，用户可以把晨报、周报这类重复工作交给 Agent，由它自动运行；默认开启，开发者可在 App 设置里关闭，关闭后已有任务全部暂停。',['Slack 开发者更新日志','https://docs.slack.dev/changelog/2026/11/18/agent-tasks-tab/']],
  ['11-18','muse','connect','off','Muse 接上加拿大零售商 Loblaw，语音在加拿大上线','Loblaw 是首家接入 Muse 的加拿大零售商，用户可以在 Muse 里规划餐食、建立购物车并结账；语音在加拿大的手机、网页和 Mac 上线。用户也可以用一句话做自己的 space。发信和付款前仍要本人确认，密码和支付方式不进入 Agent 视野。',['Meta 新闻室','https://about.fb.com/news/2026/11/meta-welcomes-loblaw-as-first-canadian-retail-partner-to-muse/']],
  ['11-16','google','agent','off','Gemini 技能可以分享，还能带上 Drive 和 Notebook 文件','在 Gemini 网页版的技能页按查看或编辑权限分享技能，接收方确认后安装；创建技能时可加入 Drive、Gemini Notebook、Google Photos 里的文件，Drive 文件实时同步；管理员可在管理控制台关闭分享。',gw('2026/11/share-skills-add-files-from-Drive-Notebook-Photos-to-skills-Gemini-app.html')],
  ['11-16','google','connect','off','Apps Script 里的 Gemini 正式可用：一句话写脚本、一键修报错','描述需求即可生成脚本，改动逐块确认；「修复错误」会解释运行时报错并给出修法；面向 Business、Enterprise 的 Standard 和 Plus 版及 Google AI Pro、Ultra，11 月 12 日起陆续上线。',gw('2026/11/customize-and-extend-workspace-with-apps-script.html')],
  ['11-12','claude','govern','off','Claude 企业部署可按 Purview 敏感度标签拦截文件','管理员设置后，带 Microsoft Purview 标签的 OneDrive、SharePoint、Outlook 内容会被拦截；联网搜索和网页读取也能设为「每次询问」或「禁止」，用户不能自行放宽。',CLG],
  ['11-12','feishu','price','media','豆包工作接入 Kimi、GLM、DeepSeek，选模型时标出额度倍率','与飞书共用账号的豆包工作新增 Kimi 3.1 Pro、GLM 5.3、DeepSeek V4.1 Flash 等第三方模型，此前已先向企业客户开放；选择页标出每个模型的额度消耗倍率，并有限时优惠。',['新浪科技 · 爱范儿','https://finance.sina.com.cn/tech/roll/2026-11-12/doc-iniynaxi3809511.shtml']],
  ['11-12','chatgpt','govern','media','ChatGPT Business 管理员可以修改成员邮箱','全局管理员可以为符合条件的非 SCIM 用户更改邮箱，受域名和频率限制。',RLS],
  ['11-09','google','agent','off','Gemini 技能在 Docs、Slides、Drive 等应用上线','可复用的自定义指令在 Workspace Studio、Docs、Gmail、Slides、Drive、Chat 中上线，Sheets 和 Meet 暂不支持；仅限 18 岁以上用户。',gw('2026/11/skills-in-workspace.html')],
  ['11-09','dingtalk','entry','media','千问办公 2.0：多人和 Agent 在同一个协作空间干活','协作空间可关联多个钉钉群聊、文档、AI 表格和 AI 听记，可以给数字员工派任务；新增自动任务，按指定人消息、群内 @ 或审批事件触发；全部功能已在千问办公客户端全量上线。',['科技日报','https://www.stdaily.com/web/gdxw/2026-11/09/content_610951.html']],
  ['11-05','claude','price','off','Claude 网关管理员可设支出上限和共享预算','新增「Apps gateway admin」菜单，用来设置支出上限、共享预算并导出花费；设置页的用量卡片显示网关上报的额度。',CLG],

  /* ---------- 10 月 ---------- */
  ['10-30','m365','agent','off','Copilot 推出 Autopilot：有自己账号、邮箱和文件的常驻 Agent','在云端始终在线的个人 Agent，有独立的账号、邮箱和文件，受审批护栏约束，由 Agent 365 统一治理；11 月向 Frontier 用户开放。',MSO],
  ['10-30','m365','entry','off','Copilot Notebooks 升级为 Copilot Workspaces，可多人实时共编','团队共享的空间汇集上下文、成员和工作文件，带实时光标；可在空间里创建和编辑 Word、Excel、PPT，先向 Frontier 用户开放。',MSO],
  ['10-30','m365','govern','off','Purview 数据防泄漏覆盖 Cowork','一条策略同时管 Copilot Chat 和 Cowork，拦截含敏感信息的提示词和带标签的内容，10 月公开预览；Copilot 记住的内容也能按 Purview 保留策略留存。',MSO],
  ['10-30','m365','know','off','Teams 不保存转写也能出会议总结，SharePoint 新增知识库','智能会议回顾不再依赖保存的转写，10 月全球上线；SharePoint 知识库从 Microsoft 365 内容里整理共享知识，供人、Copilot 和 Agent 使用，先向 Frontier 开放。',MSO],
  ['10-26','chatgpt','govern','media','ChatGPT Business 工作区设置迁到独立管理控制台','所有者和管理员可以在 admin.openai.com 管理成员和工作区设置。',RLS],
  ['10-19','notion','agent','off','Notion 重做 Agent：自带电脑和浏览器，可连续工作 24 小时','Agent 有自己的电脑和浏览器，单个任务最长可以跑 24 小时；模型路由 Auto 宣称以约九成更低的成本达到前沿模型的效果。',NTN('10-19')],
  ['10-19','google','know','off','会议结束后，Google Chat 自动发出会议回顾卡片','开启「帮我记笔记」的会议结束后，会议的 Chat 空间会收到一张卡片，包含摘要、关键决定、待办和笔记链接。',gw('2026/10/follow-through-on-your-meeting-tasks-with-meeting-recaps-in-Google-Chat.html')],
  ['10-14','wecom','entry','media','WorkBuddy 进入企业微信通讯录，在聊天里就能派任务','企业微信 5.0.12 里，WorkBuddy 以可对话机器人的身份进入企业联系人列表；WorkBuddy 5.8.0 支持企业微信账号登录，获得消息、文档、会议、微盘等十项能力授权；面向已认证企业开放，有限免名额。',WWB],
  ['10-14','wecom','govern','media','企业微信可按岗位给 AI 设权限，限制它接触高敏信息','管理员可以配置企业的 WorkBuddy 机器人、分配账号、管理用量和购买算力；按组织角色设置权限，限制 AI 访问高敏感信息；支持多模型、多 Agent 按岗位组合。',WWB],
  ['10-13','notion','connect','off','Notion 3.8：Agent 可连接 150 多个工具，可用 ChatGPT 套餐驱动','Notion Agent 和自定义 Agent 能连接 150 多个工具，管理员可以查看和撤销 AI 工具连接；可以用 ChatGPT Plus 或 Pro 套餐驱动 Notion AI。',NTN('10-13', '3.8')],
  ['10-08','claude','entry','off','Claude 把 Chat 和 Cowork 合成一个应用','企业部署可以先行开启统一版（beta），也可以关掉 Chat 和 Cowork 只留 Code；没有设置的组织从 11 月 10 日起默认开启。',CLG],
  ['10-01','chatgpt','connect','media','ChatGPT Business 管理员统一管理插件和插件市场','所有者和管理员在管理控制台里控制插件和插件市场；10 月 15 日起可以一次批量处理最多 25 个插件。',RLS],
  ['10-01','claude','govern','off','标成「需询问」的连接器工具，跳过审批时也要人确认','连接器工具设为「Restrict to Ask」后，即使在「跳过所有审批」模式下也会弹出确认；Claude 创建的定时任务在组织允许时默认自动批准。',CLG],

  /* ---------- 9 月 ---------- */
  ['09-30','m365','connect','off','微软推出统一插件目录，在 Agent 365 里集中管理','汇集微软、合作伙伴和自建插件，供 Copilot 和 Microsoft 365 应用使用；IT 管理员通过 Microsoft 365 管理中心和 Agent 365 集中管理，9 月上线。',MSS],
  ['09-30','m365','entry','off','Teams Phone Agent：AI 接线员，支持 60 多种语言','回答常见问题、预约或改约，把来电连同摘要转给合适的人；在 Copilot 输入框里打「/」可以直接调用 Agent。',MSS],
  ['09-30','m365','know','off','管理员可把最多 100 个 SharePoint 站点标为权威来源','被标记的站点在 Copilot 搜索和对话中优先作为依据，9 月在 Microsoft 365 管理中心上线。',MSS],
  ['09-29','chatgpt','entry','media','@ChatGPT 进入 Slack 和 Microsoft Teams','组织安装并启用后，Business 用户可以在 Slack 和 Teams 里直接 @ChatGPT；同日上线共享的 Pages、Spaces、插件和定期任务。',RLS],
  ['09-29','chatgpt','agent','media','ChatGPT 团队任务：按时间或事件自动运行，可以共享','同事之间能共享按计划或触发条件运行的定期任务；管理员可以给团队配置共用的应用连接。',RLS],
  ['09-29','muse','connect','off','Meta 推出 Muse 小企业版，能连 Shopify、Slack、QuickBooks','给 Muse 一个经营目标，它用你已有的工具去推进；可连接 Asana、Box、Canva、Figma、Notion、Shopify、Slack、Stripe、Zoom、QuickBooks 等，以及 Facebook、Instagram 商家账号和广告账户。',MSB],
  ['09-29','muse','govern','off','Muse 小企业版：没有你批准，不发布、不发送、不花钱','Muse 会标出需要回复的邮件、写初稿、给建议，但发布内容、发送消息和花钱都要先经用户批准；多数需求免费，另有订阅档。',MSB],
  ['09-29','claude','connect','off','Claude 可从新对话直接创建 Google 文档、表格和幻灯片','连接 Google Drive 后，新对话的输出选择器可以直接创建 Google 文档、表格或幻灯片。',CLG],
  ['09-28','muse','agent','media','Meta 成立企业平台，把 Muse Agent 卖给企业','Meta Enterprise Platform 首批包含 Muse Agent、Meta Business Agent、Muse API 和编程工具 Muse Code；Model API 已在全球开放。',['The Neuron','https://www.theneuron.ai/news/muse-is-a-hit-now-meta-wants-an-enterprise-ai-business/']],
  ['09-24','chatgpt','govern','media','管理员决定 ChatGPT Sites 能不能调用已连接的应用','全局管理员可以控制 Sites 是否使用成员已连接的应用、应用能否访问 ChatGPT Ads；预览期两项默认关闭。',RLS],
  ['09-23','dingtalk','price','media','钉钉发布四个 AI 商业版本，10 月 21 日起生效','新增 AI 基础版、AI 高级版、AI 尊享版、AI 旗舰版，均接入千问办公；Office 套件、AI 表格高级功能并入商业版本，免费标准版保留。',['腾讯新闻','https://news.qq.com/rain/a/20260924A0CADK00']],
  ['09-15','feishu','agent','media','飞书 8.0 为 Agent 重构：Agent 的权限始终和使用者一致','飞书 8.0 向 Agent 开放数据与工具能力，让 Agent 能像人一样使用各类产品；员工看不到的信息，Agent 也拿不到；与豆包工作共用一套账号体系。',FS8],
  ['09-15','feishu','agent','media','飞书推出团队智能体「豆包工作伙伴」','有独立的身份、权限和记忆；企业统一设置它的权限、能力和用量，全员可以和同一个智能体协作，不用各自配置。',FS8],
  ['09-15','feishu','govern','media','飞书管理员可设 AI 用量上限，单独管控高消耗模型','管理员可以统一管理 Agent、追溯使用情况、设定 AI 用量上限，并对高消耗的模型和场景单独管控。',FS8],
  ['09-15','slack','entry','off','Slackbot 能把对话变成可交互的仪表盘、演示和报告','Slackforce Surfaces 从对话生成团队可以筛选、评论、操作的实时界面；Big mode 给 Slackbot 一个全屏工作区写长文、做研究；Slackbot 进频道还在早期试点。',SLK],
  ['09-15','slack','connect','off','Slack Code：人和第三方 Agent 在代码频道里协作','代码频道里可以接入 Cedar、Coderabbit、Datadog、Lovable、Mistral、Replit、Snowflake 等第三方 Agent，即日可用。',SLK],
  ['09-15','slack','price','off','Salesforce 里的 Slackbot 含在 Business+ 和 Enterprise+ 订阅里','在 Salesforce 记录旁打开 Slackbot 的能力包含在 Slack Business+ 和 Enterprise+ 里，其他客户用 Flex Credits；双向语音和视频生成今年秋天推出。',SLK],
  ['09-15','google','connect','off','Docs、Sheets、Slides 侧栏的 Gemini 可通过 MCP 连接外部工具','Gemini 能使用 Asana、Atlassian Rovo、HubSpot、Salesforce 等工具的 MCP 集成，入口在 Docs、Sheets、Slides 侧栏和 Chat，默认开启。',gw('2026/09/connect-to-more-tools-with-gemini-in-Google-Workspace.html')],
  ['09-15','notion','agent','off','Notion 3.7：团队共享技能库，会议总结完成后自动触发 Agent','技能是教 AI 按团队方式做事的可复用说明，可以在团队里共享；自定义 Agent 能在会议总结完成后自动运行，也能调用其他 Agent。',NTN('09-15', '3.7')],
  ['09-15','claude','govern','off','Claude 管理员可关闭定时任务，限定默认模型和投入上限','关闭后，Cowork 和 Code 里的定时任务停用、定时页隐藏；新增设置管理默认模型、默认投入程度和最高投入程度。',CLG],
  ['09-08','muse','agent','media','Meta 发布个人 Agent Muse，免费版加 20、100 美元两档订阅','Muse 能读邮件、订行程、填表、谈价并用你的卡付款，在美国的 iOS、安卓和网页上推出，AI 眼镜支持随后跟进；产品里没有广告。',['The Next Web','https://thenextweb.com/news/meta-muse-personal-ai-agent-launch']],
  ['09-03','grok','agent','off','Grok Bot 向企业开放：每个 Bot 有自己的云电脑','Bot 像同事一样接收消息、汇报进度，看一遍就能学会一个流程并独立重复，验证过的 Bot 可以作为模板分享；Grok 和 Cursor 企业客户两周免费，可邀请全组织。',XAI],
  ['09-03','grok','govern','off','Grok Bot 默认没有任何权限，企业统一管访问、网络和审计','每个用户的工作在隔离环境里运行，Bot 只能进入你为它登录的账号；这次发布加入访问、网络和审计控制，供企业规模化管理。',XAI],

  /* ---------- 8 月 ---------- */
  ['08-31','m365','agent','off','Outlook 能用自建 Agent，Planner Agent 生成状态报告','自定义引擎 Agent 可以在 Outlook 里使用；Planner Agent 生成包含进展、风险和下一步的状态报告，可调受众、语气和篇幅，先向 Frontier 开放。',MSA],
  ['08-31','m365','entry','off','Copilot 的对话可以按链接分享，对方能接着聊','可以分享整段对话或单条回答，接收方看到只读版本并能继续对话；手机上描述一封邮件，Copilot 直接生成 Outlook 草稿。',MSA],
  ['08-31','m365','price','off','Cowork 可选投入程度，/cost 显示任务消耗的额度','用户可以在 Light 到 Max 之间选择质量、速度和额度消耗的平衡；/cost 显示预计额度、本月剩余比例和重置日期。',MSA],
  ['08-31','m365','govern','off','Agent 365 和 Copilot 看板可导出去标识的用量数据','管理员可以导出逐行的使用指标做自定义报表，个人标识已去除，9 月陆续推出。',MSA],
  ['08-13','google','know','off','Google 会议笔记支持线下会议','在 Meet 首页点「记笔记」即可为线下会议录音，结束后 Gemini 把结构化摘要、待办和完整转写整理成 Google 文档存进 Drive；安卓 8 月 11 日起陆续上线。',gw('2026/08/take-notes-with-me-for-in-person-meetings-is-now-available.html')],
  ['08-13','chatgpt','connect','media','ChatGPT 能在对话旁打开 Google 文档、表格和幻灯片','网页端可以把 Google 文档、表格或幻灯片放在对话旁阅读、总结和修改，需要先连接 Google Drive；共享云端硬盘暂不支持，移动端之后跟进。',['Nerdschalk','https://nerdschalk.com/chatgpt-can-now-open-google-docs-sheets-and-slides-side-by-side-in-chat/']],
  ['08-12','grok','agent','media','xAI 推出 Grok Bot 测试版：常驻 Agent 自己登录工作应用','每个 Bot 有一台云电脑，能登录没有 API 或 MCP 接口的应用和网站，记得之前的对话；测试版面向 SuperGrok Heavy、Cursor Ultra 和 Cursor Teams Premium 订阅用户，团队和企业可以排队申请。',['eWEEK','https://www.eweek.com/news/grok-bot-ai-agent/']],
  ['08-07','notion','agent','off','Notion 可从分享菜单直接把文档交给自定义 Agent','在分享菜单里就能把文档或数据库共享给自定义 Agent，不必再进 Agent 的设置页。',NTN('08-07')],

  /* ---------- 7 月 ---------- */
  ['07-27','wecom','entry','media','企业微信 AI 助理「大圆」开启内测','在企业微信任意界面左滑，或点电脑端侧边栏「智能助理」即可唤起；能汇总聊天和文档写周报、提炼群聊要点生成待办，调用智能文档、表格、会议、日程等能力，还能根据和微信客户的聊天分析客户需求。',['36氪','https://www.36kr.com/p/3916363882387074']],
  ['07-23','feishu','agent','media','飞书 aily 升级：主动跟进工作，多个智能体分工协作','在授权范围内基于消息、文档、日历、会议、任务和多维表格主动跟进；团队可以共享智能体、拉进项目群；「智能体队长」拆分任务交给不同 Agent 再汇总；管理员能看到每个智能体的来源、负责人和使用情况。',['新华网','https://www.news.cn/tech/20260723/5a84c09560134a5c9937a825773fba95/c.html']],
  ['07-18','wecom','agent','media','腾讯 WorkBuddy 推出独立 App，可导入腾讯文档作资料','iOS、安卓、鸿蒙同步上线，支持连接电脑和云端工作两种模式；通过资料库连接腾讯文档与 ima 知识库。',['DoNews · WAIC 2026 报道','https://www.donews.com/news/detail/1/6645946.html']],
  ['07-09','chatgpt','agent','media','ChatGPT Work 上线：交代目标，Agent 产出文档、表格和演示','连接应用和文件后，Agent 分步完成多步骤项目，可产出文档、表格、演示、网页和报告；先向 Pro、Enterprise、Edu 开放。',['JustAINews','https://justainews.com/companies/chatgpt-work-brings-ai-agents-into-everyday-office-tasks/']],
  ['07-01','notion','agent','off','Notion 3.6：Claude、Cursor 能作为外部 Agent 在看板上领任务','可以在团队共享看板里给外部 Agent 派任务、像同事一样 @ 它们，并实时查看执行过程。',NTN('07-01', '3.6')],
];

/* 月报：标题、导语、各主题小结（只用上面出现过的事实） */
const REPORT = {
  1: {
    h1: '1 月，办公 Agent 开始<mark>接入运营商模型，隐私问题也有了公开回应</mark>',
    lead: '截至 1 月 2 日，1 月收录 2 条。中国联通元景算力接入腾讯 WorkBuddy，用户可直接调用元景模型，词元包 10 元每月起。Anthropic 工程负责人就 Claude 隐私事件公开道歉，承诺公布隐私准则并审计供应商。',
    sum: {
      connect: '中国联通元景算力自 1 月 1 日起接入腾讯 WorkBuddy，用户可在桌面端或手机端直接调用元景模型。',
      govern: 'Anthropic 工程负责人就 Claude 隐私事件公开道歉，承诺公布隐私保护准则，并审查供应商合作和自身数据收集做法。'
    }
  },
  12: {
    h1: '12 月，办公 Agent 开始<mark>接上行业应用和统一存储</mark>',
    lead: '12 月收录 61 条。基金公司把投研能力接入 WorkBuddy、豆包工作和千问办公，豆包工作上线「创作」入口。月末 WorkBuddy 对两款 Flash 模型限时免费，腾讯总办新年信称它成为行业第一。两名用户就 Claude 桌面端设备检测起诉 Anthropic。',
    sum: {
      agent: '腾讯总办新年信称混元进入国内第一梯队，WorkBuddy 成为 AI ToB 办公行业第一。豆包工作「AI 同事」向全部飞书企业客户开放，并开放 AI 同事实时参会技术预览。Claude Cowork 改在云端运行，桌面 Dispatch 退役；Duet 退出研究预览，之后可选模型和投入程度。Claude Projects 支持跨项目互发消息。IDC 评估国内智能办公 AI Agent，腾讯 WorkBuddy、豆包与 WPS 居前三，竞争焦点转向直接交付能力。',
      entry: '豆包工作上线「创作」入口，点选技能和参考即可批量生成商品套图，也可配置生成带货视频，并升级「工作台」、新增可视化操作面板。WorkBuddy Code 小程序上线，打开微信即可连上自己的电脑，在手机上派活、审批和看 Diff。Google Chat 新增 Agents 分区。Muse Network 上线，用户的 Muse 可以和亲友、同事的 Muse 协作。ChatGPT 把 Chat 和 Work 合到同一个对话。',
      connect: '腾讯网盘开始发放内测名额，定位为 WorkBuddy 套件的 Agent 存储基座。基金公司把投研能力封装成可调用的技能或智能体，接入 WorkBuddy、豆包工作和千问办公；易方达基金入驻千问办公桌面端。Copilot 接入 Claude Opus 5.6 与 Sonnet 5.6。Workspace MCP 和 CLI 新增 Tasks、Chat 工具。Claude Enterprise 的 MCP tunnels 正式可用，Salesforce in Claude 在 Team 和 Enterprise 正式可用。',
      govern: '两名 Claude 订阅用户起诉 Anthropic，指控桌面端暗中运行设备检测程序。Anthropic 发文说明 Claude Desktop 反欺诈测试于 12 月 15 日至 27 日覆盖不到 10% 个人账号，Team 和 Enterprise 未纳入，并正在删除所收集数据。Windows 负责人称 AI 智能体成为新用户，微软用执行容器限制其可访问的文件和网络。Claude Opus 5.6 和 Sonnet 5.6 上线，Enterprise 默认关闭。Workspace Studio 可以为单个步骤要求人工批准。ChatGPT Work 和 dot 可用 1Password 登录网站，密码不给模型看。',
      price: 'WorkBuddy 对 DeepSeek-V4.1-Flash 和 GLM-5.3-Flash 限时免费至 2027 年 1 月 14 日。Copilot 开始可用 GPT-6.3 Astra，管理员控制开放范围和支出。ChatGPT 的 Business 和 Enterprise 开始可用 GPT-6.3 Astra。豆包工作接入 Kimi K3.2 Flash，统一扣减豆包订阅额度，限时优惠倍率 0.08x。Copilot Cowork 开始推出 Mistral Large 4。',
      know: 'ChatGPT Dots 在 macOS 上线实时会议纪要与会中私密问答。Gemini Notebook 的沉浸式音频概览扩展格式，并新增用 Nano Banana 3 生成漫画。Claude Data 的认证查询和实时共享正式可用。Work IQ 更深入理解文件内容的能力，在 Copilot Studio 和 Work IQ MCP 服务器开放预览。Notion 推出内置会议记录 Notetaker。Meet 会后自动生成带 AI 旁白的视频回顾。',
    },
  },
  11: {
    h1: '11 月至今，管理员开始<mark>管预算、管敏感文件</mark>',
    lead: '11 月：OpenAI 修正 GPT-6.2 计费错误，Astra 和 Sol 会更快用完额度；Claude 的 MCP 服务器可以向 Claude 下发技能，也可以与已连接的应用互传文件；Google Workspace MCP 服务器和命令行工具正式可用；Copilot 接入 GPT-6.2；Claude 的电脑操作向 Team 和 Enterprise 开放测试。完整月报在 11 月 30 日 18:00 生成。',
    sum: {
      govern: 'Workspace Studio 可以限制流程只能做创建者自己看得见的动作；Claude 企业部署可按 Purview 标签拦截 OneDrive、SharePoint、Outlook 内容。',
      price:  'Copilot 可选 GPT-6.2 Sol 和 Astra；ChatGPT Space 开始向 Plus 开放；豆包工作接入第三方模型并标出额度倍率；Claude 网关管理员可以设支出上限和共享预算。',
      agent:  'Claude 电脑操作向 Team 和 Enterprise 开放测试；Slack 工作流可以直接交给 Slackbot 或第三方 Agent，并强制人工审阅；Google 的 Gemini 技能可分享给同事。',
      entry:  '千问办公 2.0 推出协作空间，关联钉钉群、文档和 AI 表格，多人和 Agent 一起干活。',
      connect: 'Claude 的 MCP 服务器可下发技能，并可与已连接的应用互传文件；Muse 在加拿大接上 Loblaw，并可在当地用语音；Apps Script 里的 Gemini 正式可用。',
    },
  },
  10: {
    h1: '10 月，AI 同事开始<mark>有自己的账号</mark>',
    lead: '13 条新动态里，「管控与安全」4 条，是最多的一类。微软的 Autopilot 有独立的账号、邮箱和文件，WorkBuddy 以机器人身份进了企业微信通讯录，Notion 的 Agent 自带电脑和浏览器、能连续跑 24 小时。与此同时，管理员手里的开关变多了：Purview 防泄漏覆盖 Cowork，企业微信按岗位给 AI 设权限，ChatGPT 和 Claude 都把插件和连接器的审批收到管理员手里。',
    sum: {
      govern:  'Purview 防泄漏覆盖 Cowork；企业微信按组织角色给 AI 设权限、限制接触高敏信息；ChatGPT Business 把工作区设置迁到独立控制台；Claude 的「需询问」工具在跳过审批时也要人确认。',
      agent:   '微软推出有独立账号、邮箱和文件的 Autopilot；Notion 重做 Agent，单个任务可跑 24 小时。',
      entry:   'WorkBuddy 进入企业微信通讯录，在聊天里派任务；Copilot Workspaces 支持多人实时共编；Claude 把 Chat 和 Cowork 合成一个应用。',
      connect: 'Notion 3.8 让 Agent 连接 150 多个工具；ChatGPT Business 管理员统一管理插件和插件市场。',
      know:    'Teams 不保存转写也能出会议总结，SharePoint 新增知识库；Google Chat 在会议后自动发回顾卡片。',
    },
  },
  9: {
    h1: '9 月，各家把 Agent <mark>交到企业手里</mark>',
    lead: '9 月收了 23 条，是 7 月以来最多的一个月。Grok Bot 向企业开放，飞书 8.0 为 Agent 重构并推出团队智能体「豆包工作伙伴」，Meta 先发个人 Agent Muse，月底又推出小企业版和企业平台。几家都给出了管控答案：Grok Bot 默认没有任何权限，飞书让 Agent 的权限和使用者一致，Muse 发布、发送、花钱前都要用户批准。',
    sum: {
      agent:   'Grok Bot 向企业开放，每个 Bot 有自己的云电脑；飞书 8.0 让 Agent 像人一样使用飞书，并推出团队智能体；Meta 发布 Muse 并成立企业平台；ChatGPT 团队任务可共享；Notion 3.7 推出团队技能库。',
      govern:  'Grok Bot 默认无权限、加入审计控制；飞书管理员可设 AI 用量上限；Muse 小企业版的关键动作须用户批准；ChatGPT Sites 调用应用需管理员开启；Claude 管理员可关闭定时任务、限定投入上限。',
      connect: '微软推出统一插件目录；Muse 小企业版可连 Shopify、Slack、QuickBooks 等；Gemini 通过 MCP 连接外部工具；Slack Code 接入第三方 Agent；Claude 能直接创建 Google 文件。',
      entry:   '@ChatGPT 进入 Slack 和 Teams；Slackbot 能把对话变成可交互的仪表盘；Teams Phone Agent 当 AI 接线员。',
      price:   '钉钉发布四个 AI 商业版本，10 月 21 日起生效；Salesforce 里的 Slackbot 含在 Business+ 和 Enterprise+ 订阅里。',
      know:    '管理员可把最多 100 个 SharePoint 站点标为 Copilot 的权威来源。',
    },
  },
  8: {
    h1: '8 月，Agent 开始<mark>自己登录工作应用</mark>',
    lead: 'xAI 推出 Grok Bot 测试版，每个 Bot 有一台云电脑，能登录没有 API 的应用和网站。微软在 Outlook 里开放自建 Agent，Planner Agent 能写状态报告，Cowork 让用户自己选投入程度、看额度消耗。Google 会议笔记扩展到线下会议。',
    sum: {
      agent:   'Grok Bot 测试版用云电脑登录工作应用；Outlook 能用自建 Agent，Planner Agent 生成状态报告；Notion 可从分享菜单把文档交给自定义 Agent。',
      entry:   'Copilot 的对话可以按链接分享，接收方能接着聊。',
      connect: 'ChatGPT 能在对话旁打开并修改 Google 文档、表格和幻灯片。',
      govern:  'Agent 365 和 Copilot 看板可导出去标识的用量数据。',
      price:   '微软 Cowork 让用户选投入程度，并显示每个任务消耗的额度。',
      know:    'Google 会议笔记支持线下会议，结束后自动整理成文档。',
    },
  },
  7: {
    h1: '7 月，AI 从助手<mark>变成同事</mark>',
    lead: '7 月收了 5 条，方向一致：飞书 aily 升级为能主动跟进工作、多个智能体分工协作的「AI 同事」；Notion 让 Claude、Cursor 在团队看板上领任务；ChatGPT Work 交代目标就能产出文档、表格和演示；腾讯 WorkBuddy 推出独立 App，企业微信的 AI 助理「大圆」开启内测。',
    sum: {
      agent: '飞书 aily 主动跟进工作、由「智能体队长」分派任务；Notion 让外部 Agent 在看板领任务；ChatGPT Work 分步完成多步骤项目；腾讯 WorkBuddy 推出独立 App。',
      entry: '企业微信 AI 助理「大圆」开启内测，在任意界面左滑即可唤起。',
    },
  },
};

const ANNUAL = {
  h1: '2026 年度报告，办公 Agent 从 AI 同事<mark>接到行业应用和存储</mark>',
  lead: '2026 年 7 月至 12 月共收录 129 条 B 端 AI 办公动态。7 月，飞书 aily 升级为能主动跟进工作的「AI 同事」。8 月，Grok Bot 测试版让每个 Bot 有一台云电脑。9 月，各家把 Agent 交到企业手里，并给出管控办法。10 月，微软 Autopilot 有独立的账号、邮箱和文件。11 月，管理员开始管预算、管敏感文件。12 月，基金公司把投研能力接入 WorkBuddy、豆包工作和千问办公，腾讯网盘开始发放内测名额，定位为 WorkBuddy 套件的 Agent 存储基座。',
  takeaways: [
    ['AI 从助手变成能接任务的同事', '7 月飞书 aily 升级为能主动跟进工作、多个智能体分工协作的「AI 同事」，Notion 让 Claude、Cursor 在团队看板上领任务。8 月 Grok Bot 测试版用云电脑登录没有 API 的应用和网站。'],
    ['企业接手 Agent 时，账号、权限和预算一起跟上', '9 月 Grok Bot 默认没有任何权限，飞书让 Agent 的权限和使用者一致。10 月微软 Autopilot 有独立的账号、邮箱和文件。11 月 Workspace Studio 可以限制流程只能做创建者自己看得见的动作，Claude 网关管理员可以设支出上限和共享预算。'],
    ['办公 Agent 开始连接行业能力和统一存储', '12 月基金公司把投研能力封装成可调用的技能或智能体，接入 WorkBuddy、豆包工作和千问办公；腾讯网盘开始发放内测名额，定位为 WorkBuddy 套件的 Agent 存储基座。'],
  ],
  sum: {
    agent: '7 月，飞书 aily 主动跟进工作，腾讯 WorkBuddy 推出独立 App。8 月，Grok Bot 测试版用云电脑登录工作应用。9 月，Grok Bot 向企业开放，飞书 8.0 推出团队智能体「豆包工作伙伴」，Meta 发布 Muse。10 月，Notion 重做 Agent，单个任务可跑 24 小时。12 月，豆包工作「AI 同事」向全部飞书企业客户开放，Claude Cowork 改在云端运行。',
    entry: '7 月，企业微信 AI 助理「大圆」开启内测。9 月，@ChatGPT 进入 Slack 和 Teams。10 月，WorkBuddy 进入企业微信通讯录，在聊天里派任务。11 月，千问办公 2.0 推出协作空间，多人和 Agent 一起干活。12 月，豆包工作上线「创作」入口，WorkBuddy Code 小程序可在手机上派活、审批和看 Diff，ChatGPT 把 Chat 和 Work 合到同一个对话。',
    connect: '8 月，ChatGPT 能在对话旁打开并修改 Google 文档、表格和幻灯片。9 月，微软推出统一插件目录，Gemini 通过 MCP 连接外部工具。10 月，Notion 3.8 让 Agent 连接 150 多个工具。11 月，Claude 的 MCP 服务器可下发技能，并可与已连接的应用互传文件。12 月，腾讯网盘定位为 WorkBuddy 套件的 Agent 存储基座，基金公司把投研能力接入 WorkBuddy、豆包工作和千问办公。',
    govern: '8 月，Agent 365 和 Copilot 看板可导出去标识的用量数据。9 月，Grok Bot 默认无权限并加入审计控制，Muse 小企业版的关键动作须用户批准。10 月，Purview 防泄漏覆盖 Cowork，企业微信按组织角色给 AI 设权限。11 月，Claude 企业部署可按 Purview 标签拦截 OneDrive、SharePoint、Outlook 内容。12 月，Workspace Studio 可以为单个步骤要求人工批准，ChatGPT Work 和 dot 可用 1Password 登录网站，密码不给模型看。',
    price: '8 月，微软 Cowork 让用户选投入程度，并显示每个任务消耗的额度。9 月，钉钉发布四个 AI 商业版本。11 月，豆包工作接入第三方模型并标出额度倍率，Claude 网关管理员可以设支出上限和共享预算。12 月，Copilot 开始可用 GPT-6.3 Astra，管理员控制开放范围和支出；豆包工作接入 Kimi K3.2 Flash，统一扣减豆包订阅额度。',
    know: '8 月，Google 会议笔记支持线下会议，结束后自动整理成文档。9 月，管理员可把最多 100 个 SharePoint 站点标为 Copilot 的权威来源。10 月，Teams 不保存转写也能出会议总结，SharePoint 新增知识库。12 月，ChatGPT Dots 在 macOS 上线实时会议纪要，Notion 推出内置会议记录 Notetaker，Meet 会后自动生成带 AI 旁白的视频回顾。',
  },
};

return { NOW: '2027-01-02', START: '2026-07-01', MONTHS: [12, 11, 10, 9, 8, 7], LATEST_FULL: 11, U, REPORT, ANNUAL };
})();

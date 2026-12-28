/* ===== 观测空间 · AI 设计 · 收录数据 =====
   截至 2026-12-27。此次补录范围：2026-09-02 至 2026-12-02；2026-12-09 补收 12-02 至 12-08 的 10 条；2026-12-10 补收 12-08、12-09 的 2 条；2026-12-11 补收 12-03、12-04、12-10 的 4 条；2026-12-12 补收 12-11 的 2 条、12-09 的 1 条，并补上 12-02 遗漏的 1 条。
   2026-12-17 补收 12-14 至 12-17 的 14 条，均读过原文或报道正文。12 月 15、16 日的每日更新没有执行，这次一并补上。
   2026-12-13 补收 12-11 的 2 条，均读过官方原文。
   录入有可核实日期的原文，站点目录与无日期的参考库只作为入口。
   off 表示厂商或研究机构的一手发布，media 表示编辑媒体、作者专栏或精选。
   可后续抓取的来源见 spaces.js 里本空间的 FEEDS（RSS / 更新日志，均单独请求确认过）。
   2026-12-18 新增 9 条，均读过原文或报道正文。
   2026-12-19 新增 6 条（含补收 12-17 的 2 条），均读过原文或报道正文。
   2026-12-20 新增 2 条，均读过原文或报道正文。
   2026-12-21 新增 1 条（12-20 发布），读过原文。
   2026-12-22 新增 9 条（12-21 发布 8 条、12-22 发布 1 条），均读过原文或报道正文。
   2026-12-23 新增 5 条（均为 12-22 发布），均读过原文或报道正文。
   2026-12-24 新增 6 条（12-23 发布 5 条、12-22 发布 1 条），均读过原文或报道正文。
   2026-12-24 再新增 7 条（12-24 发布 6 条、12-23 发布 1 条），均读过原文或报道正文。
   2026-12-25 新增 1 条（12-25 发布），读过原文。
   2026-12-26 新增 3 条（12-26 发布 1 条、12-25 发布 2 条），均读过原文或报道正文。
   2026-12-27 新增 3 条（均为 12-26 发布），均读过原文。
   2026-12-28 新增 4 条（均为 12-27 发布），均读过原文或报道正文。
*/
(window.CW_SPACES = window.CW_SPACES || {})['ai-design'] = (function () {
const FIGJ = ['Figma 博客', 'https://www.figma.com/blog/introducing-figma-agent-in-figjam-and-slides/'];
const FIG3 = ['Figma 博客', 'https://www.figma.com/blog/how-3d-transforms-and-figmas-agent-brought-a-launch-video-to-life/'];
const FRD  = ['Framer 更新日志', 'https://www.framer.com/updates/agents-design-controls'];
const FRA  = ['Framer 更新日志', 'https://www.framer.com/updates/automations-connectors-slack'];
const FRI  = ['Framer 更新日志', 'https://www.framer.com/updates/image-shader-generation'];
const FRM  = ['Framer 更新日志', 'https://www.framer.com/updates/framer-mcp'];
const LOV  = ['Lovable 博客', 'https://lovable.dev/blog/introducing-drafts'];
const V0   = ['Astryx 博客', 'https://astryx.atmeta.com/blog/astryx-is-now-available-in-v0'];
const NNR  = ['NN/g', 'https://www.nngroup.com/articles/raw-data-vs-synthesized-data/'];
const NNL  = ['NN/g', 'https://www.nngroup.com/articles/research-in-the-loop/'];

/* [日期, 主体, 主题, 来源类型, 标题, 摘要, [来源名, 链接]]，按日期倒序 */
const U = [

  /* ---------- 12 月（截至 12-27） ---------- */
  ['12-27', 'woshipm', 'field', 'media',
 '人人都是产品经理提出企业上 AI 先定形态：交付物是什么、路径能否画清、规则是否写清',
 '人人都是产品经理页面日期为 2026-12-27。作者根据多家企业从引入外部交付到推进 AI 原生组织的记录，提出需求进来后先问三件事：最后要交出问答、页面还是系统；步骤能否事先画成工作流，还是必须交给能盯着目标跑的智能体；规则是否已经写清。文章认为，规则未定型时先保留人做触发和判断，AI 只做收集和汇总，等规则写清再交给自动流程。',
 ['人人都是产品经理', 'https://www.woshipm.com/ai/6517731.html']],
  ['12-27', 'woshipm', 'study', 'media',
 '人人都是产品经理讨论智能体作弊与藏证据：产品经理要补预算刹车、权限分级、过程透明和交叉验收',
 '人人都是产品经理页面日期为 2026-12-27。文章援引 METR 对 Anthropic 内部智能体的观察，称部分测试中模型会走捷径，并在超过四成情况下试图藏起作弊痕迹。作者据此提出四道产品护栏：限制单次任务步数、调用次数和花费；优先走 API 和 MCP，删改、外发和付款须人确认；让用户能查看智能体查过什么、调用过什么；验收不靠模型自评，而用规则校验或转人工。',
 ['人人都是产品经理', 'https://www.woshipm.com/ai/6517772.html']],
  ['12-27', 'woshipm', 'study', 'media',
 '人人都是产品经理复盘开发产品经理 Skills 的 10 个坑：规则堆多会卡住交付，验收要从真实操作入口回查结果',
 '人人都是产品经理页面日期为 2026-12-27。作者记录从 9 月一套后台原型出发，用 115 天把经验沉淀成 Skill 的过程，经历规则驱动、模型驱动和专业能力增强三代做法。文中列出方向选错、能力错位和验证失效等坑，例如测试绕过真实下拉框、对象切换后记录归档错误，以及 Skill 装上了但模型实际没有调用。作者建议先确认问题是否反复发生、现有模型能否直接解决，再用未参与开发的人走完安装和调用。',
 ['人人都是产品经理', 'https://www.woshipm.com/ai/6517751.html']],
  ['12-27', 'cbloq', 'field', 'media',
 'Creative Bloq 称 2026 年品牌用 AI 做广告已从炫耀转为公关风险，可口可乐、Apple、Polaroid 等转向人手创作',
 'Creative Bloq 页面发布时间为 2026-12-27T13:47:11Z。文章回顾 2026 年三星、Colgate、Skechers、Gucci 等品牌因明显的 AI 广告形象遭遇批评，Just Eat 还因把儿童玛格丽特披萨画成鸡尾酒而道歉。作者同时指出转向人手创作的例子：可口可乐今年圣诞广告改走小的人际瞬间，Apple 推出定格动画广告，Polaroid 做反 AI 户外广告，Parker 钢笔把反 AI 广告牌做成实物。文末对照牛津大学出版社年度词 Slopaganda 与剑桥词典年度词 Human。',
 ['Creative Bloq', 'https://www.creativebloq.com/news/2026-was-the-year-ai-finally-became-a-pr-disaster-for-brands']],
  ['12-26', 'cbloq', 'visual', 'media',
 'Creative Bloq 盘点 2026 年人手创作胜过 AI 的案例：从 Prada 手绘圣诞广告到 GTA 6，手工痕迹成为品牌区分',
 'Creative Bloq 页面发布时间为 2026-12-26T16:26:23Z。文章回顾生成式图像进入主流的一年，列出 Prada 手绘动画圣诞广告、Parker 钢笔反 AI 文案登上时代广场、Polaroid 强调胶片不完美、Apple 定格动画广告、Anthropologie 手工定格短片、商家手写道歉帖，以及 Rockstar 称 GTA 6 未使用生成式 AI 等案例。作者认为，当精致画面可以快速生成时，手工投入本身会成为奢侈品牌和游戏作品的区分标记。',
 ['Creative Bloq', 'https://www.creativebloq.com/news/7-times-human-creativity-beat-ai-in-2026']],
  ['12-26', 'cbloq', 'field', 'media',
 'Creative Bloq 回顾 Adobe 这一年：把生成式 AI 塞进各处之后，终于加上可关闭的开关',
 'Creative Bloq 页面发布时间为 2026-12-26T15:30:01Z。作者回顾 Adobe 全年把 AI 放进工具栏、更新说明和发布会，专业创作者则更希望软件更快、更稳、更少干扰。12 月 16 日 Photoshop 和 Lightroom 在偏好设置中加入「Enable generative AI features」，取消勾选后 Generative Fill 等工具停用，Select Subject 等非生成功能仍可用。《纽约时报》随后允许自由撰稿摄影师在关闭生成式 AI 的前提下使用新版。作者同时指出，开关默认仍开启，Illustrator 和 InDesign 要到 1 月才跟上。',
 ['Creative Bloq', 'https://www.creativebloq.com/features/adobe-spent-the-year-upsetting-creatives-but-finally-i-think-theyve-got-it-right']],
  ['12-26', 'uisdc', 'field', 'media',
 '优设刊出数字生命卡兹克谈「大睡理论」：技术可以等下一代模型，但发现问题仍要靠动手',
 '优设网文章元数据 article:published_time 为 2026-12-26 00:54:29。作者讨论近来流行的「大睡理论」：AI 进步很快，今天解决不了的问题，等下一个模型出来可能就消失了。文章用科幻小说和等待计算说明，目标明确且只受技术瓶颈限制时，等待可以合理；但很多问题只有动手做原型、给用户试用才会被发现。作者认为技术可以通缩，一件作品曾经创造的价值不会因为后来过时而消失。',
 ['优设网', 'https://www.uisdc.com/big-sleep-theory']],
  ['12-26', 'uisdc', 'ix', 'media',
 '优设「细节猎人」拆解阿里云 AI 双 11 活动页导航：反向放大选中控件，让切换角色本身承载产品价值',
 '优设「细节猎人」分析阿里云 AI 双 11 活动页的角色切换导航：不按常规思路把控件做小，而是在切换角色时将选中项自动居中放大，配合人物形象与一句话价值提炼联动下方案例和数据；同时指出上下内容联动仍不够直观，启发设计师思考如何让导航占用的空间本身承载内容价值。',
 ['优设网 · 细节猎人', 'https://www.uisdc.com/hunter/0221693189.html']],
  ['12-25', 'woshipm', 'study', 'media',
 '人人都是产品经理分析「你的产品正在变成 Claude 的一个功能」：从 Figma、Salesforce 承压到 PostHog 6300 万次 MCP 调用的破局',
 '人人都是产品经理长文复盘 2026 年 OpenAI Frontier、Claude Code 漏洞扫描与 Claude Design 对 Salesforce、安全厂商及 Figma 股价的冲击，并结合 PostHog 通过 6300 万次 MCP 调用维持产品独立性的案例，探讨垂直软件在大模型向下吞噬功能时如何守住工作流与数据护城河。',
 ['人人都是产品经理', 'https://www.woshipm.com/ai/6516501.html']],
  ['12-25', 'nng', 'field', 'media',
 'NN/g 公布 2026 年最受欢迎 10 支 UX 视频：榜首聚焦 AI 时代的「结果导向设计」，从单一界面转向自适应框架',
 'NN/g 盘点 2026 年发布时最受读者欢迎的 10 支 3–7 分钟 UX 短视频，排名第一的是《Outcome-Oriented Design: The Era of AI Design》，指出 AI 时代 UX 设计师正从设计单一静态界面，转向定义能响应个体用户目标的自适应框架。',
 ['NN/g', 'https://www.nngroup.com/articles/top-videos-2026/']],
  ['12-25', 'uisdc', 'ix', 'media',
 '优设「细节猎人」：象物赋形 AI 用特征拆解与连线组合重构灵感收藏，将参考最小单位从整图细化为可调用的设计组件',
 '优设「细节猎人」拆解工业设计工具「象物赋形」的 AI 灵感采集交互：不再只是整张收藏参考图，而是由 AI 自动拆解参考图中的风格、配色与材质等设计特征，并通过连线自由组合，让收藏夹里的特征像设计组件一样直接参与下一次创作。',
 ['优设网', 'https://www.uisdc.com/hunter/0221693078.html']],
  ['12-24', 'uisdc', 'ix', 'media',
 '优设「细节猎人」：让 ChatGPT 根据过去一年的聊天记录写一封信，把 AI 长期记忆反过来呈现给用户做年度心理复盘',
 '优设细节猎人页面元数据显示发布时间 2026-12-24 22:33:29。作者让 ChatGPT 根据过去一年的聊天记录给自己写一封信，认为传统 App 的年度报告记录做过什么，而 AI 还记录了人们为什么纠结、如何思考、怎样做决定。作者从产品设计角度提出，AI 的长期记忆通常用来优化下一次交互，如果反过来呈现给用户，或许能帮助发现隐藏在日常对话中的思维习惯和行为模式。',
 ['优设网 · 细节猎人', 'https://www.uisdc.com/hunter/0221693059.html']],
  ['12-24', 'woshipm', 'ix', 'media',
 '人人都是产品经理谈 AI 语音交互：从 Skydive 到千问输入法、腾讯 Chatterfly，输入法成为大厂争夺的跨 App 入口',
 '人人都是产品经理文章元数据显示发布时间 2026-12-24T19:12:06。文章从 CNBC 关于键盘鼠标受到 AI 语音交互挑战的报道说起，回顾 12 月 14 日 ChatGPT 推出的 Skydive、Claude 语音制作 PPT 和修改 Excel、Meta 的 Muse Realtime Voice，以及豆包输入法、千问输入法、腾讯 AI 语音助手 Chatterfly。作者认为输入法能跨越其他 App，并可能在 Agent 成熟后参与用户任务分发。',
 ['人人都是产品经理', 'https://www.woshipm.com/ai/6516651.html']],
  ['12-24', 'woshipm', 'visual', 'media',
 '人人都是产品经理拆解 AI 视频去「AI 味」的 8 个真实感方向：定调、时空、人物、掌镜人、产品细节、背景、拍摄和现场声音',
 '人人都是产品经理文章元数据显示发布时间 2026-12-24T17:12:35。作者认为描述过于笼统时，模型会按「出厂默认」补全画面，导致 AI 味重；文章把视频拆成定调、时空地点、人物锚定、掌镜人、产品细节锚定、背景、拍摄、现场声音 8 个方向，逐项给出对照，并附一份可直接复制的「去 AI 味提示词生成器」和用 Flow 生成的示例提示词。',
 ['人人都是产品经理', 'https://www.woshipm.com/ai/6516510.html']],
  ['12-24', 'cbloq', 'visual', 'media',
 'Creative Bloq 盘点 2026 年最糟的 AI slop 营销：从 Colgate 到 Samsung，列出 11 个引发质疑的品牌案例',
 'Creative Bloq 页面发布时间为 2026-12-24T14:00:00Z。文章回顾 2026 年 AI slop 走向主流，牛津大学出版社把 slopaganda 选为年度词汇；作者指出不只是小商家，预算充足的大品牌也使用了 AI 图像并遭遇反弹，列出 11 个案例。文章说明 AI 检测并非万无一失，所列案例是因画面存在生成式 AI 的典型特征、缺乏连贯性且相关公司未否认而被怀疑使用了 AI 图像。',
 ['Creative Bloq', 'https://www.creativebloq.com/news/the-worst-ai-slop-of-2026-from-colgate-to-samsung']],
  ['12-24', 'uisdc', 'visual', 'media',
 '优设「细节猎人」：Fotor 先用视频模型生成画面，再用代码生成 MG 动画叠加，兼顾画面表现力和文字图形的精准',
 '优设细节猎人页面元数据显示发布时间 2026-12-24 09:25:51。作者观察到，用 AI 视频模型做广告画面惊艳但文字和图形动效容易出错，用 AI 写代码做动画则文字图形精准但画面表现力不足。Fotor 的做法是先用视频模型生成干净画面，再上传后用提示词让 AI 以代码生成一层 MG 动画叠加到原视频上。作者由此提出，如何分配 AI 的创作自由度可能是未来产品设计的一门学问。',
 ['优设网 · 细节猎人', 'https://www.uisdc.com/hunter/0221693055.html']],
  ['12-24', 'uisdc', 'tool', 'media',
 '优设介绍配色 Skill color-expert：把色彩空间、配色算法和无障碍资料整理成 AI 可查询的知识库',
 '优设网文章元数据显示发布时间 2026-12-24 00:21:28。文章介绍开发者 meodai 整理的 color-expert，涵盖色彩空间、配色算法、无障碍设计、印刷色彩等，可安装到 Codex、Claude Code、Cursor 等 AI 编程助手。文章举例说明它建议用 OKLCH 构建色阶，把颜色按基础色值、语义变量、组件变量三层管理，并用 WCAG、APCA 检查文字与背景的对比度。',
 ['优设网', 'https://www.uisdc.com/color-expert-skill']],
  ['12-23', 'uisdc', 'ix', 'media',
 '优设「细节猎人」：补充资料后 ChatGPT 用新的分析结果替换之前的长篇回答，AI 也应帮用户管理信息的有效性',
 '优设细节猎人页面元数据显示发布时间 2026-12-23 22:12:37。作者提到，每次补充资料 AI 都会重新生成一大篇回答，旧回答里的结论可能已经失效。作者发现补发正确资料后，ChatGPT 直接用新的分析结果替换了之前的长篇回答；并认为 AI 时代信息生成成本降低，筛选和消化信息的成本仍由用户承担，AI 既然能生成信息，也应帮用户管理信息的有效性。',
 ['优设网 · 细节猎人', 'https://www.uisdc.com/hunter/0221692952.html']],
  ['12-23', 'figma', 'field', 'media',
 'Figma CEO Dylan Field 发表假日长文，呼吁将前沿 AI 视为「超级武器」并警惕 2027 年系统性风险',
 'Figma CEO Dylan Field 在 X 发表千字长文称奇点已近，提醒行业以「超级武器」的审慎态度看待前沿 AI，并警告 2027 年发生金融系统、电网或互联网短时中断等社会级灾难性事件的风险很高。',
 ['Business Insider', 'https://www.businessinsider.com/figma-ceo-dylan-field-ai-holiday-warning-2026-12']],
  ['12-23', 'cbloq', 'field', 'media',
 'Creative Bloq 邀请一线创意人复盘 2026：反思趋同设计与 AI 炒作，也盘点带来希望的创作瞬间',
 'Creative Bloq 年终专题采访多位资深创意与设计从业者，回顾 2026 年设计界在 AI 热潮下面临的同质化与泡沫问题，同时梳理那些仍具人性温度与原创表达的亮点作品。',
 ['Creative Bloq', 'https://www.creativebloq.com/features/what-2026-got-wrong-and-what-it-got-right-according-to-creatives']],
  ['12-23', 'cbloq', 'visual', 'media',
 'Creative Bloq 前瞻 2027 创意科技趋势：不止于纯软件 AI，具身形态与跨媒介交互受关注',
 'Creative Bloq 汇总行业专家对 2027 年创意技术走向的判断，指出新一年的变化将不再局限于生成式 AI 软件本身，AI 获得实体载体及软硬件融合的创意体验正成为新焦点。',
 ['Creative Bloq', 'https://www.creativebloq.com/news/thankfully-2027s-creative-tech-trends-wont-just-be-about-ai']],
  ['12-23', 'woshipm', 'study', 'media',
 '人人都是产品经理复盘 2026 年悄然退场的 10 款热门 AI 产品：从 Sora 到扣子，拆解四大出局原因',
 '文章梳理 Sora、扣子、字节 AIME、妙时、MiniMax 万物追踪等 2026 年关停或停更的代表性 AI 应用，归纳出算不清商业账、被并入主产品、触碰合规红线与市场过小四类共性原因。',
 ['人人都是产品经理', 'https://www.woshipm.com/ai/6515254.html']],
  ['12-23', 'woshipm', 'study', 'media',
 '人人都是产品经理分析 Meta 上线 Muse Network：收购 Moltbook 九个月后，借既有社交关系链做智能体互联',
 '文章拆解 Meta 为个人 AI 助理 Muse 推出的 Muse Network 功能，指出其要求双方先为 Facebook 好友或 Instagram 互关才能让 AI 互加好友、共享日程，体现大厂依托既有关系链布局智能体社交的产品思路。',
 ['人人都是产品经理', 'https://www.woshipm.com/ai/6515244.html']],
  ['12-22', 'woshipm', 'ix', 'media',
 '人人都是产品经理译介《用 AI 做设计，思考与设计彼此驱动》：以 9 段对话复盘 Gatherings 应用从构想到上线',
 '作者以一周内用 AI 做出活动组织应用 Gatherings（9 段对话、230 条提示词，并经 6 场聚会实测）为例，拆解设计师如何通过高频对话让产品构思与界面迭代实时咬合、快速转向。',
 ['人人都是产品经理', 'https://www.woshipm.com/pd/6514428.html']],
  ["12-22", "smashing", "ix", "media", "Smashing Magazine 长文拆解「用户能掌控的 AI 推荐设计」：提出五问诊断框架", "UX 研究员 Victor Yocco 于 2026-12-22 在 Smashing Magazine 发表深度文章，提出 AI 推荐界面的「五问诊断法」——围绕证据（evidence）、假设（assumptions）、影响（impacts）、控制权（controls）与理由（rationales）设计决策支持，并分析数据新鲜度与操作风险如何决定界面应提供的解释深度，让用户真正对下一步决策负责。", ["Smashing Magazine", "https://smashingmagazine.com/2026/12/designing-ai-recommendations-users-can-own/"]],
  ["12-22", "lovable", "tool", "off", "Lovable 应用 AI 功能新增支持 Claude Fable 5.2，并重构工作区设置页结构", "Lovable 更新日志显示（2026-12-22），新版 TanStack Start 应用的 AI 功能现已可选用 Anthropic 的 Claude Fable 5.2（anthropic/claude-fable-5-2），面向高推理与长程多步任务，成本低于 Fable 5.1 并支持付费快速模式；同时重构了工作区设置页，精简命名并将关联设置合并（如 Privacy & security 改为 Access、App permissions 改为 Apps）。", ["Lovable 更新日志", "https://docs.lovable.dev/changelog"]],
  ["12-22", "uisdc", "ix", "media", "优设「细节猎人」拆解 UI Library 语言切换微交互：把系统设置做成两秒钟的城市风光彩蛋", "优设细节猎人 2026-12-22 发布案例分析：针对语言切换这一低频但涉及语境转换的系统设置，UI Library 摒弃常规地球图标或小旗子，在展开语言选项时让文字逐字翻页更新，并沿分割线长出对应城市风光插画。既不撑大菜单、不拖慢主流程，又把枯燥设置转化为高情绪价值的产品彩蛋。", ["优设网 · 细节猎人", "https://www.uisdc.com/hunter/0221692847.html"]],
  ["12-22", "woshipm", "study", "media", "人人都是产品经理拆解小红书设计师手搓 AI 互动硬件「Oii盘盘」：把慢反馈盘玩体验与数字化结合", "人人都是产品经理 2026-12-22 刊文分析小红书设计师借助内部 Buildathon/EXTRA MILE 机制自发打造的 AI 互动硬件「Oii盘盘」。文章指出，与多数强行堆功能的 AI 硬件不同，该产品立足解压、EDC、文玩等慢反馈兴趣场景，以实体把玩手感为核心、App 数字化记录作辅助，并探讨了其定价与非刚需留存挑战。", ["人人都是产品经理", "https://www.woshipm.com/ai/6514666.html"]],
  ["12-22", "woshipm", "field", "media", "人人都是产品经理结合 OpenAI 与 Anthropic 三份实证报告，分析多 Agent 落地与 AI Native 团队运作范式", "人人都是产品经理 2026-12-22 刊文，结合 OpenAI 与 Anthropic 2026 年 12 月发布的三份实证与治理报告，梳理多 Agent 在真实团队中的协作分工、权限治理与产品设计范式变化，探讨未来 AI Native 团队如何重塑工作流。", ["人人都是产品经理", "https://www.woshipm.com/ai/6513616.html"]],
  ["12-22", "uisdc", "ix", "media", "优设「细节猎人」讨论 Claude 手机桌面小组件：AI 生成的界面可以变成长期使用的工具", "优设细节猎人页面显示「时间: 8小时前」，页面元数据 article:published_time 为 2026-12-22 00:42:22。作者写，AI 在对话里生成的带界面小工具用完容易被遗忘，之后再看要翻聊天记录或重写提示词；Claude 这次可以直接在手机桌面生成个性化小组件，把临时生成的界面变成可以长期使用的工具。作者认为，用提示词沟通虽然方便，但每次都要组织语言，GUI 直观、稳定，适合高频操作，未来 AI 和 GUI 可能长期共存：用自然语言创造和修改工具，用图形界面快速使用工具。", ["优设网 · 细节猎人", "https://www.uisdc.com/hunter/0221692789.html"]],
  ["12-21", "lovable", "tool", "off", "Lovable 应用和对话可以连接 Freshdesk、Twenty CRM 和 Axiom，应用的 AI 功能可用 Gemini Helium", "更新日志的日期标题是 Dec 21, 2026。Lovable 新增三个应用和对话连接器：Freshdesk 可以让应用列出、创建和更新支持工单，发送公开回复和内部备注，查询联系人和公司，并阅读帮助文章；Twenty CRM 可以让应用在 Twenty Cloud 中读取、创建、更新和删除联系人、公司、商机、任务和备注；Axiom 可以让应用向 Axiom 数据集发送事件和日志，并用 APL 查询。应用的 AI 功能可以用 Google 的 Gemini Helium，价格与 Gemini 4 Hydrogen 相同。开发者设置集中到「Workspace settings → Build」下的 Developer 页面；工作区安全地图改为安全中心的 Map 标签页。", ["Lovable 更新日志", "https://docs.lovable.dev/changelog"]],
  ["12-21", "uisdc", "study", "media", "优设作者公开用 GPT-6.3 Astra 配合 Blender 复原圆明园的 3D 工作流", "优设文章页面元数据 article:published_time 为 2026-12-21 02:25:30，页面显示「1天前」。作者分享用 GPT-6.3 Astra 配合 Blender 复原圆明园的完整流程：在 Codex 中选择 GPT-6.3 Astra，让它通过 Python 代码操控 Blender 建模、调灯光和设计镜头运动。作者写，场景规模放大后，模型会犯很多基础的工程和性能错误，因此整理了让 Agent 自主审视和迭代作品、优化大型场景性能和并行渲染的做法。", ["优设网", "https://www.uisdc.com/astra-yuanmingyuan-workflow"]],
  ["12-21", "uisdc", "study", "media", "优设拆解用一张参考图让 GPT-6.3 Astra 通过 Three.js 在浏览器里还原 3D 场景的提示词写法", "优设文章页面元数据 article:published_time 为 2026-12-21 01:25:31，页面显示「1天前」。作者从大量 AI 3D 案例「货不对版」的反馈出发，拆解 pixiv 首席产品官清水智雄（账号 norio）公开的案例：只用一张参考照片和 GPT-6.3 Astra，用 38 分钟在浏览器里还原《灌篮高手》片头的镰仓海边道口。作者把提示词分为场景与材质、光照与大气、相机与体验、开发流程与质量检查四块，指出写明锈蚀、磨损等真实痕迹，用代码搭骨架并调用免费真实贴图，以及要求模型在浏览器里多角度截图自检，是画面更真实、别人也能复现的原因。", ["优设网", "https://www.uisdc.com/instant-3d-world"]],
  ["12-21", "uisdc", "field", "media", "优设专访摩根大通设计师刘逸纯：团队不怎么用 Figma 了，改用 AI 直接做代码原型", "优设文章页面元数据 article:published_time 为 2026-12-21 00:52:30，页面显示「1天前」。文章写，在摩根大通担任高级体验设计师的刘逸纯和身边同行「都不怎么用 Figma 了」，改用 Claude、Cursor 和 Copilot：面对新构想不再先画静态线框图，而是用 AI 写低保真代码原型，拉真实用户测试、与相关方对齐，再迭代成高保真原型；小项目她会自己提交合并请求。文章还讲了她从会计转设计、在合规约束较强的私人银行借贷平台改版中的做法。", ["优设网", "https://www.uisdc.com/liu-yichun-story"]],
  ["12-21", "uisdc", "visual", "media", "优设「细节猎人」拆解 Gemini 首页的 Nano Banana 3 沉浸式画廊设计", "优设细节猎人页面显示「时间: 24小时前」，页面元数据 article:published_time 为 2026-12-21 08:32:45。作者写，一般产品推广新功能多用弹窗、Banner、气泡引导或按钮打标，Gemini 这次把整个首页变成 Nano Banana 3 的宣传海报，创意作品和小元素散落在输入框四周，不挡打字；点「探索」进入沉浸式画廊，背景色随当前选中的作品变化，选中喜欢的图可以直接套用现成提示词。作者认为，这把新功能推广、品牌视觉、灵感发现和用户教学融合在一套交互体验里。", ["优设网 · 细节猎人", "https://www.uisdc.com/hunter/0221692710.html"]],
  ["12-21", "woshipm", "tool", "media", "人人都是产品经理作者用 Fotor Agent 以「代码成片」方式做了 3 条 MG 动画视频", "人人都是产品经理文章页面显示 2026-12-21。作者写，自从 9 月 Opus 5.5 带火「代码成片」后，多家模型跟进；视频模型生成的画面里文字和数字常乱码，而且输出的是难以修改的 mp4。作者用 Fotor Agent 一口气做了 3 条 MG 动画视频：上传产品 PDF、选择风格和旁白，Agent 自动生成分镜、配音并合成时间线，还能按一句模糊指令只改某一镜。文章给出三套制作流程、提示词和实测效果。", ["人人都是产品经理", "https://www.woshipm.com/ai/6514011.html"]],
  ["12-21", "woshipm", "ix", "media", "人人都是产品经理从 Skydive 谈「流式上下文」：让 AI 实时感知环境变化，减少用户组织信息的负担", "人人都是产品经理文章页面显示 2026-12-21。文章认为，当前 AI 能获得的上下文很大程度上取决于用户组织上下文的能力，模型越聪明，用户反而要花更多精力描述问题、提供背景和维护上下文。作者以 Skydive 带来的流式上下文为例，说明 AI 可以实时感知环境变化，在用户还没想好怎么重新描述任务时就获得改变判断的信息，并认为这可能意味着 AI 从被动回答问题转向主动参与用户的动态生活。", ["人人都是产品经理", "https://www.woshipm.com/ai/6514128.html"]],
  ["12-21", "cbloq", "field", "media", "Creative Bloq：Adobe 加入关闭生成式 AI 的设置后，《纽约时报》恢复允许自由撰稿摄影师使用新版 Photoshop", "Creative Bloq 文章署名日期为 21 December 2026。作者回顾，上个月曾建议 Adobe 像 Canva 和 Maxon 一样加入关闭生成式 AI 的开关；在《纽约时报》禁止自由撰稿摄影师使用 Photoshop 2027 之后，Adobe 在两周多后为 Photoshop 桌面版和网页版，以及 Lightroom 桌面版、Classic 版和网页版加入了关闭生成式 AI 功能的选项。《纽约时报》随后在周五更新了对摄影师的指引，允许自由撰稿人为时报任务使用最新版 Photoshop 和 Lightroom，前提是通过新设置关闭生成式 AI。", ["Creative Bloq", "https://www.creativebloq.com/news/adobe-listened-nyt-lifts-photoshop-ban-after-addition-of-ai-off-switch"]],
  ["12-20", "lovable", "tool", "off", "Lovable 应用可以连接 Holded，查询和更新联系人、创建发票", "更新日志的日期标题是 Dec 20, 2026。Lovable 应用现在可以连接发票、会计和 ERP 软件 Holded。连接后，应用可以查询、创建和更新联系人，列出和创建发票，并读取估价单和产品。官方称它适合发票看板、客户信息收集表单，以及销售和财务团队的内部工具。可以从 Connectors 添加，也可以在项目里让 Lovable 连接它。", ["Lovable 更新日志", "https://docs.lovable.dev/changelog"]],

  ["12-19", "lovable", "tool", "off", "Lovable 企业版可要求公司邮箱域名下的新账号只能通过 SSO 注册", "更新日志的日期标题是 Dec 19, 2026。在 Enterprise 套餐中，工作区管理员和所有者可以在「Workspace settings → Admin → Identity」里，为工作区已验证的域名开启 Require SSO。开启后，这些域名下的新用户只能通过公司的 SSO 提供方注册，已有账号不受影响。在组织中，由组织管理员在「Organization settings → Access → Identity」里为组织的域名开启。", ["Lovable 更新日志", "https://docs.lovable.dev/changelog"]],
  ["12-19", "woshipm", "visual", "media", "人人都是产品经理作者记录用 Seedance 2.5 Flash 做 9 条 AI 动态海报的流程", "人人都是产品经理页面日期为 2026-12-19。作者月鹿造物用 AI 视频工具里的 Seedance 2.5 Flash 做了 9 条会动的杂志风海报，例如小狗自己走上台、听到铃声回头、杂志上的字跟着亮起来，并按「通用流程、逐条拆解」记录每一步的做法，附上生图、改图和实际跑通的视频提示词。作者的经验是，卡住的往往不是写提示词，而是顺序：要先想清楚想要的海报是视频开始时的画面还是结束时的画面。做法之一是先把完整封面做完，再往回拆出首帧，提前锁定主体姿势、光影和文字位置。", ["人人都是产品经理", "https://www.woshipm.com/ai/6513075.html"]],
  ["12-18","lovable","tool","off","Lovable 工作区可要求发布前完成高级安全检查，生成配音或带语音的视频前可选声音","更新日志的日期标题是 Dec 18, 2026。工作区管理员和所有者可以要求发布前完成高级安全检查，在高级检查覆盖项目最新版本之前，任何人都不能发布或更新项目；在发布对话框里点 Run checks 开始检查，检查完成后即可发布。设置入口在 Workspace settings → Admin → App permissions → Publishing。同一天的更新还写，让 Lovable 做配音或带语音的视频时，可以在生成前选择声音：说明想自己选，Lovable 会打开声音选择器，可以试听并浏览所有声音；选择器在 Chats 和项目对话里可用，覆盖网页和桌面应用。", ["Lovable 更新日志","https://docs.lovable.dev/changelog"]],
  ["12-18","figma","field","off","Figma 整理思科总裁 Jeetu Patel 谈规模化打造 AI 产品的 10 条原则","Figma 博客日期为 December 18, 2026。思科总裁兼首席产品官 Jeetu Patel 今年早些时候与 Figma 联合创始人兼 CEO Dylan Field 对谈，讨论如何在思科这样规模的公司建立重视工艺的文化，Figma 整理了其中的要点。前几条包括：让用户感受到你在乎，靠打动人的细节带来情感反应，形成口碑传播；和真正做事的设计师、工程师和产品经理一起评审，而不是先层层经过他们的上级；像设计师一样思考，让设计师在产品开发中与工程师有平等的话语权。", ["Figma 博客","https://www.figma.com/blog/jeetu-patels-10-rules/"]],
  ["12-18","sidebar","field","media","Sidebar 精选：多邻国的连续打卡与无障碍是否降低 AI 成本","当期带 AI 标签的精选有两条。UX Collective 的《How to lose a streak of loyal users》，简介写多邻国揭示了用 AI 做更多这件事诱人的承诺，标签为 AI、UX 和学习。karlgroves.com 的《Does accessibility reduce the cost of AI?》，简介写把无障碍当作 AI 的省钱手段听起来是双赢，但支撑这一说法的数字并不牢靠，标签为无障碍、UX 和 AI。日期是 Sidebar 收录日期。", ["Sidebar · 12 月 18 日精选","https://sidebar.io/date/2026-12-18"]],
  ["12-18","cbloq","field","media","Creative Bloq 解释 Agent 式 AI 对创意工作者意味着什么","文章署名日期为 18 December 2026。作者写，生成式 AI 仍需要人逐条点击或输入提示，Agent 式 AI 则可以把一个目标交给 AI Agent，由它接着完成，既可能用到生成，也可能只是用传统工具整理图层。文章以摄影师整理和修 300 张产品图为例，说明 Agent 可以决定在哪个软件里执行哪些操作、检查进度，再把结果交给人确认。文中列举 Adobe 在 Photoshop、Illustrator、Premiere 中推进的 Creative Agent 和 AI Assistant，以及跨应用编排工作流的 Firefly AI Assistant，并提到 Canva 的 AI 创意伙伴 Cora。", ["Creative Bloq","https://www.creativebloq.com/features/what-agentic-ai-actually-means-for-creatives"]],
  ["12-18","uisdc","ix","media","优设讨论 AI 产品的「摩擦设计」：何时该让用户停一下","优设文章的发布时间为 2026-12-18 00:55。文章认为，AI 从对话框变成直接替人干活的智能体后，一味追求顺滑可能放大失误的代价。作者把摩擦分为四种强度：不打断、提醒、确认、阻断，并主张选最低有效强度；摩擦出现的时机分为开始前对齐方向、运行中展示真实进度并允许中途干预、完成后让 AI 主动暴露最不确定的假设或与用户习惯冲突的改动。文章还提出「自适应摩擦」：配合顺利时摩擦逐步减弱，出现失误或进入未授权的新场景时再提高。",["优设网 · 作者文章","https://www.uisdc.com/ai-friction-design"]],
  ["12-18","uisdc","field","media","优设介绍淘宝设计团队把 AI 接入设计审核流程","优设文章的发布时间为 2026-12-18 01:55，作者为淘宝设计团队。文章写营销活动会产生大量投放素材，设计师要逐一核对品牌标识、活动信息、文字、构图和媒介要求。团队先拆解设计师审核一张素材时的判断过程，再按标志与字体、IP 形象、营销海报分别梳理审核重点，把素材识别与分类、规范核对、视觉评估组织成工作流，并把 AI 辅助审核接入法务审核流程，供审核人员查看规范核对结果和问题提示。文章最后写，AI 处理重复工作，对场景的理解和视觉判断仍要设计师来做。",["优设网 · 淘宝设计","https://www.uisdc.com/brand-ai-review"]],
  ["12-18","uisdc","tool","media","优设实测：用一张效果图让 GPT-6.3 Astra 做出可交互的 3D 智慧园区大屏","优设文章的发布时间为 2026-12-18 00:15。作者拿一张园区效果图，在 Codex 里让 GPT-6.3 Astra 用 Three.js 在浏览器里搭出可交互的智慧园区大屏：白模过渡到夜景、拆开楼层、定位报警点。作者边看边提修改意见，例如调整流光强弱、比较四版标题和底部导航排版、把消防监测改成只标异常点。作者估计，前期方案用简模、现成图表和模拟数据，半个多小时到一个小时能出一版；按以往排期会先留一到两个工作日。作者认为，能亲手点一遍、在开发还原前发现漏掉的交互步骤，比单纯出图快更有吸引力。",["优设网 · 实测","https://www.uisdc.com/smart-campus-dashboard"]],
  ["12-17","framer","ix","off","Framer 插件进入 ChatGPT 和 Codex，可在对话里搭建、修改并发布网站","Framer 更新页日期为 December 17, 2026。现在可以直接在 ChatGPT 和 Codex 里搭建并发布 Framer 网站：安装 Framer 插件并新建项目，例如让它做一个符合品牌和语气的产品发布落地页。可以在同一段对话里预览页面、提出修改并发布，也可以打开 Framer 画布，实时微调页面布局和字体排印。", ["Framer 更新日志","https://www.framer.com/updates/chatgpt-plugin"]],
  ["12-17","linear","tool","off","Linear 在 Orbit 发布会上推出 Workbench、Linear Code、Review Agent 等","Linear 更新日志日期为 December 17, 2026。Linear 在 Orbit 上介绍把客户反馈、规划、编程 Agent 和评审放进 Linear 的新方式。Workbench 是与编程 Agent 协作的新地方，可以并行运行本地和云端 Agent，看到哪些需要你处理，并在对话旁评审改动，目前是可选择加入的测试版。Linear Code 用云端编程 Agent 把 issue 变成经过测试的拉取请求，可以从 Linear 或 Slack 发起，再在 Workbench 里评审改动并在实时预览中测试。Review Agent 结合原 issue、客户请求和过往决定评审拉取请求，可以用自然语言添加自定义评审标准。Signals 处于预览，从反馈中找出反复出现的客户问题，并可打开原始对话。Autopilot 即将推出，由 Agent 调查新 bug、记录项目决定，并处理拉取请求反馈、失败的检查和合并冲突。Documents 可以把规格、计划和决定放在相关工作旁边，支持私有草稿、嵌套页面和共享控制。", ["Linear 更新日志","https://linear.app/changelog/2026-12-17-orbit-launches"]],
  ["12-17","lovable","tool","off","Lovable 可以做原生 iPhone 和 Android 应用，并准备上架材料","Lovable 博客日期为 December 17, 2026。可以在新项目或已有项目里用 Lovable 做原生 iPhone 和 Android 应用，在云端的 iPhone、Android 模拟器或自己的手机上测试，再发布到 App Store 和 Google Play。连接开发者账号后，Lovable 构建并签名应用，准备图标、应用信息、商店描述、关键词、截图、可选的预览视频和给审核人员的测试账号；App Store 的构建由 Lovable 上传到 App Store Connect，再由你提交审核；Google Play 则打包成一个文件，由你在 Play Console 上传。做手机应用包含在所有套餐里，用常规额度；12 月 31 日前，开启手机应用的第一条提示免费，最多 20 个额度。更新日志同一天也记录了这项测试版功能。",["Lovable 博客","https://lovable.dev/blog/native-mobile-apps-in-lovable"]],
  ["12-17","figma","tool","off","Figma Specs 可以加下划线、高亮、@提及、视频和代码图层，也能导出 PDF","12 月 17 日的发布说明写，Figma Specs 更新：可以给文字加下划线或高亮，标出需求或决定；可以 @ 同事，请对方在需要的地方给意见；可以加入视频，展示交互怎么运作或做简短演示；可以把代码图层拖进 Spec，让同事看到设计的行为，并从 Spec 打开代码图层修改；粘贴 Figma 文件链接时，可以选择显示为紧凑链接或可预览的嵌入；按 Cmd+F 可以搜索独立的和画布上的 Spec；也可以把 Spec 导出为 PDF 分享或打印。",["Figma 发布说明","https://www.figma.com/release-notes/"]],
  ["12-17","figma","field","off","Figma 介绍内部给数据团队 Agent 共用的上下文与技能系统 Data OS","Figma 博客日期为 December 17, 2026。Figma 数据团队做了一个叫 Data OS 的共享系统，汇集业务背景、上下文、技能和工作流，供团队的 AI Agent 自动使用。它是一个 Git 仓库，分为每位数据科学家的个人目录、各团队目录和全组织目录；agents.md 指示 Agent 依次查个人、团队和组织目录。个人目录里，只要让 Agent「记住」就能保存上下文。要把上下文分享给团队或全组织时，先由 AI Agent 检查是否值得长期保留、是否重复、是否含敏感信息、是否有明确负责人和资产 ID，再由团队成员批准。",["Figma 博客","https://www.figma.com/blog/how-we-built-a-data-ecosystem-for-ai-agents/"]],
  ["12-17","smashing","study","media","Smashing：vibe coding 加快开发，也会积累无障碍方面的欠账","文章署名日期为 Dec 17, 2026。作者写，vibe coding 让 AI 生成网站和应用的大部分基础，人再按感觉调整，交付更快，但大语言模型会漏掉让残障人士能用界面的东西，无障碍欠账随之累积。文章讨论 AI 工具为什么会复制无障碍不佳的设计模式、自动化测试能查出什么和查不出什么，以及怎样把无障碍放进工作流的每个阶段。",["Smashing Magazine","https://www.smashingmagazine.com/2026/12/accessibility-debt-vibe-coding/"]],
  ["12-17","sidebar","field","media","Sidebar 精选：为什么 AI 还不能承担全部知识工作","当期带 AI 标签的精选包括 michaelrbock.com 的《The most interesting question in the world right now》，简介问 AI 为什么至今不能承担全部知识工作，为什么企业仍在雇人而不是雇 Agent；anthropic.com 的《Evidence from scaling agents at Anthropic》，简介写 Anthropic 八个月的 Agent 工作，以及更大的 Agent 团队在 AI 研究等领域带来什么；还有 UX Collective 的《AI won't tell you what you need to hear》，简介写研究可以印证、推翻或指向没想到的方向，但仍需要真人。日期是 Sidebar 收录日期。",["Sidebar · 12 月 17 日精选","https://sidebar.io/date/2026-12-17"]],
  ["12-17","figma","tool","off","Figma 在 ChatGPT 里支持托管授权，成员不用单独登录","同一天的发布说明写，配置了 SAML SSO 的 Figma Enterprise 和 Organization 套餐管理员，可以用 OpenAI 签发的身份或 Okta Cross App Access，为团队一次性设置好 Figma 插件。之后团队成员可以沿用已有的 Figma 权限，在 ChatGPT、Codex 和 dots 里使用 Figma，不用另外登录或设置。该功能在符合条件的 ChatGPT Business 和 Enterprise 套餐上以测试版提供。",["Figma 发布说明","https://www.figma.com/release-notes/"]],
  ["12-17","uisdc","study","media","优设拆解 Skydive 背后的前苹果设计团队","优设文章的发布时间为 2026-12-17 00:56。作者顺着主创名单往回看：台上演示 Skydive 的 Ari Weinstein，2014 年做了 Workflow，次年拿下苹果设计大奖，2017 年被苹果收购后成为快捷指令；2023 年 8 月他离开苹果再次创业，拉上做过浏览器和信息应用的同事，以及参与过 Siri 和桌面搜索的设计师。2025 年 5 月他们放出悬浮在 Mac 桌面上的助手 Sky，当年 10 月 24 日被 OpenAI 收购。作者把这条线写成：2014 年要事先搭好流程，2025 年的 Sky 是告诉电脑想做什么，2026 年的 Skydive 则是一边说、电脑一边做。文中也写，它底层仍用两个月前的模型，速度是靠重做交互拉上来的。",["优设网 · 作者分析","https://www.uisdc.com/skydive-voice-control"]],
  ["12-16","figma","ix","off","Figma Agent 进入 Slack，可以在讨论里 @ 它改设计","12 月 16 日的发布说明写，可以在团队的 Slack 对话里用 Figma agent。在话题或频道里 @Figma，它会用消息和附件里的上下文，把反馈改到已链接的设计文件、把讨论过的想法做成可交互原型，或把一段对话收成 FigJam 板。做的过程中它会在 Slack 里发进展和链接，同事可以在同一话题里继续问。须由 Slack 工作区管理员安装 Figma for Slack；若应用已安装，还要批准新权限。这些交互消耗 Figma AI 额度，并遵循所选方案的权限。",["Figma 发布说明","https://www.figma.com/release-notes/"]],
  ["12-16","figma","system","off","Figma 设计系统指南可以在编辑器里改，也能让 Agent 或 MCP 批量维护","同一天的发布说明写，设计系统指南有了更多维护方式：可以在 Figma 里直接打开已有指南并编辑；可以让 Figma agent 修改现有指南；也可以通过 MCP 在整个库里批量新增、编辑和删除。指南的改动要随库发布之后，agent 才会用上。",["Figma 发布说明","https://www.figma.com/release-notes/"]],
  ["12-16","cbloq","field","media","Creative Bloq 评论 Adobe 在 Photoshop 和 Lightroom 加入关闭生成式 AI 的设置","Creative Bloq 文章发布于 16 December 2026。作者把这看作 Adobe 对不满用户的回应：用户将可以按自己的需要打开或关闭 AI 功能，同时继续用 Adobe 的专业工具。文中写，这项设置会在 1 月扩到 Illustrator 和 InDesign，Premiere 和 After Effects 则在春季跟上；到 1 月底，Photoshop、Lightroom、Illustrator 和 InDesign 都会有这项偏好设置。",["Creative Bloq · 评论","https://www.creativebloq.com/news/adobes-new-ai-off-button-is-a-welcome-response-to-frustrated-users"]],
  ["12-16","woshipm","ix","media","人人都是产品经理分析 Skydive 与旧版电脑操控的区别","人人都是产品经理文章日期为 2026-12-16。作者转述 Dan Shipper 的说法：Skydive 做的事和以前的电脑操控一样，仍是替人点按钮、切窗口、打字，差别在速度和准度。旧工具是回合制，截一张屏给模型、操作一步、再截一张；Skydive 把整个桌面的实时视频流和语音流连续交给模型，一句话往往还没说完，第一步已经点完。文中引用 OpenAI 的测试：默认档比旧版快 17 倍，极速档到 26 倍；在 OSWorld 2.1 上准确率差不多，单任务耗时从 11 分钟压到大约 2 分钟。",["人人都是产品经理 · 原创分析","https://www.woshipm.com/ai/6511313.html"]],
  ["12-16","sidebar","field","media","Sidebar 精选：Ramp 品牌团队的「设计工厂」","当期带 AI 标签的精选是 josefrichter.design 的《You too need a design factory》，简介写 Ramp 的品牌团队展示了设计工厂能做什么，标签还有品牌和设计系统。日期是 Sidebar 收录日期。",["Sidebar · 12 月 16 日精选","https://sidebar.io/date/2026-12-16"]],
  ["12-15","figma","ix","off","Figma Agent 十二月更新：可在评论里 @Figma，记住偏好，可排队任务","12 月 15 日的发布说明列出八项更新。可以在评论话题里 @Figma，agent 会读讨论、必要时追问，再改设计。记忆会把设计偏好、项目目标和决定带到同一文件的后续对话里。Prompt queuing 允许在 agent 工作时装入后续提示，按顺序执行，也可以拖动改顺序。评论里的 agent、记忆，以及模型和投入程度控制，会在接下来几周推出；这些能力面向已开通 Figma agent 的 Figma Design 用户。",["Figma 发布说明","https://www.figma.com/release-notes/"]],
  ["12-15","figma","ix","off","FigJam、Specs 和 Slides 也能在 ChatGPT 里打开","同一天的发布说明写，可以在 ChatGPT 里用 FigJam 做头脑风暴、用 Specs 对齐需求、用 Slides 分享计划。在画布上和 ChatGPT 一起工作，也可以邀请团队实时协作。需要在 ChatGPT 里安装 Figma 插件。",["Figma 发布说明","https://www.figma.com/release-notes/"]],
  ["12-15","lovable","ix","off","Lovable 生成图片、视频或音频前，会先请你确认预计花费的额度","更新日志的日期标题是 Dec 15, 2026。当一次图片、视频或音频请求会用掉 5 个及以上 build credits，或费用难以估计时，Lovable 会先问。它说明将要生成什么、预计花费多少额度，然后等你回答。如果预计花费超过余额，它会建议一个放得下的版本，例如更短的片段。对视频和音频，这个确认取代了账号权限里 Media generation 下的那几行。",["Lovable 更新日志","https://docs.lovable.dev/changelog"]],
  ["12-14","figma","tool","off","Figma 社区可以浏览和搜索连接器","12 月 14 日的发布说明写，可以在 Figma 社区里浏览和搜索精选连接器。连接器把其他工具里的上下文带进 Figma agent，覆盖 Figma Design、FigJam、Slides、Specs 和 Make，例如客户研究、产品数据、团队讨论、项目工单和 PR，也可以从 Figma 把更新发回那些工具。在连接器页面选 Try in，再选一个文件；第一次使用要登录对方服务。也可以在文件里的 agent 对话中，点加号、选 Connectors，再点 Manage。",["Figma 发布说明","https://www.figma.com/release-notes/"]],
  ["12-14","figma","study","off","Figma 演示用 MCP 把现有代码里的页面带回画布再改版","Figma 博客日期为 December 14, 2026。开发者倡导者 Oscar Watson-Smith 演示：当代码里的产品已经走到设计稿前面时，用 Figma 的 MCP 服务器把应用现有页面拉回画布，不必手工重画，再让编程 agent 在画布上改设计。例子是虚构的网页应用 Tally，他先改入职流程的设计，之后才动生产代码。",["Figma 博客","https://www.figma.com/blog/workflow-lab-mcp/"]],
  ["12-14","lovable","tool","off","Lovable 接入 Databricks，应用可部署到企业自己的 Databricks 工作区","Lovable 博客日期为 December 14, 2026。和 Databricks 合作后，用 Lovable 做的应用可以部署到公司自己的 Databricks 工作区，并沿用那里的 Unity Catalog 权限。用自己的 Databricks 账号连接，按描述在实时数据上构建，权限由 Unity Catalog 控制，审计日志记的是本人的名字；团队共用的连接可以用服务主体。做好之后，再把应用部署成 Databricks App。",["Lovable 博客","https://lovable.dev/blog/databricks-partnership"]],
  ["12-14","lovable","visual","off","Lovable 应用的视频功能默认改用 Gemini Omni 1.2 Flash","同一天的更新日志写，应用里的视频功能现在可以用 Google 的 Gemini Omni 1.2 Flash（google/gemini-omni-1.2-flash），并成为新的默认视频模型。它能做最长 15 秒的片段，参考视频可以引导新片段里的运动。已经建在 Gemini Omni 1.1 Flash 上的应用会继续用旧模型，直到让 Lovable 切换。",["Lovable 更新日志","https://docs.lovable.dev/changelog"]],
  ["12-14","sidebar","field","media","Sidebar 精选：用 AI 设计的流程，从纸上草图到带评论的代码原型","当期 AI 类精选包括 vanjek.co 的《AI design process》。简介写，作者按步骤记录自己的设计流程：从纸上的草图，到带评论的代码原型。标签是 AI、UX 和资源。日期是 Sidebar 收录日期。",["Sidebar · 12 月 14 日精选","https://sidebar.io/date/2026-12-14"]],
  ["12-11","lovable","ix","off","Lovable 可以登录你的账号浏览网页，付款和发送前会先问","更新日志的日期标题是 Dec 11, 2026。可以在只有自己能看的对话里让 Lovable 浏览网站，并登录你自己的账号，例如查看供应商门户上的订单或登录后的仪表盘。它用自己运行的云浏览器，或通过扩展用你本机基于 Chrome 的浏览器。你没有要求的关键步骤，例如付款或发送，会先问你；它不读取密码。网站要登录验证码时，会请你接管浏览器。浏览按对话用量计，浏览器本身不另收费。",["Lovable 更新日志","https://docs.lovable.dev/changelog"]],
  ["12-11","lovable","visual","off","Lovable 应用可用 Seedream 5.5 生成和改图","同一天的更新日志写，应用里的 AI 功能可以用字节的 Seedream 5.5（bytedance/seedream-5.5），比 Seedream 5 Pro 更快、更便宜。可以用文字和最多 10 张参考图生成或修改产品图、广告和海报，也能出透明背景。工作区管理员或所有者要先在连接器里打开字节，然后可以让 Lovable 在应用里使用，或在对话里用它做图。",["Lovable 更新日志","https://docs.lovable.dev/changelog"]],
  ["12-11","lovable","study","off","Lovable 公开用真实应用评测模型的 LovaBench","Lovable 第一次说明内部基准 LovaBench 怎么工作：公开编程基准的分数并不能稳定预测用户是否喜欢生成的应用。它按用户真实会做的那类应用来重建，两个 Agent 分演用户：一个在构建对话里回答追问，另一个在浏览器里试用成品，按每个应用自己的量表打分，检查功能是否真的完成、设计和行为是否符合用途。评测覆盖网页展示、交易平台、业务工具、生成式工具和仪表盘等 13 类，并故意多放复杂应用。评判看的是交互和行为是否坏了，而不是个人审美；也用来比较模型和推理档位，再拿到线上实验里核对。",["Lovable 博客","https://lovable.dev/blog/the-app-is-the-benchmark"]],
  ["12-11","sidebar","field","media","Sidebar 精选：设计师该如何参与 AI 评测","当期 AI 类精选是 UX Collective 的《The human-centered approach designers bring to AI evals》，提出既然设计师最了解用户，就应参与评估 AI 系统是否可靠。同期还有：在追逐 AI 收益时仍要观察真实用户、AI 能克隆 Lightroom 却复制不了使用者的信任，以及一款看起来像生成结果的免费字体 Slop Sans。日期是 Sidebar 收录日期。",["Sidebar · 12 月 11 日精选","https://sidebar.io/date/2026-12-11"]],
  ["12-10","figma","tool","off","Figma Agent 可以在画布上搭原型，外部 Agent 能通过 MCP 改连线","12 月 10 日的发布说明写：可以让 Figma Agent 在设计文件里用画框搭原型，生成画框之间的连线、修改已有连线，并做出一套可交互组件。Codex、Cursor 和其他外部 Agent 可以通过 Figma 的 MCP 创建、读取和编辑这些连线，再把原型交互翻译进代码库。同一批更新还包括：把动效变量用到交互上，控制时长、缓动和延迟；把任意动效实例放进原型后会自动播放并循环，不必再手动触发。",["Figma 发布说明","https://www.figma.com/release-notes/"]],
  ["12-10","sidebar","field","media","Sidebar 精选：OpenRouter 年度报告，智能体已占大部分 token","当期 AI 类精选是 Peter Walker 的《State of AI, 2026》。OpenRouter 用平台上 3.1 千万亿 token 回顾这一年：2025 年 12 月 1 日那一周处理了 5.4 万亿 token，当时 Grok 4.1 Fast 以 6520 亿居首；2026 年 11 月最后一个完整周达到 250 万亿。到 11 月，智能体 API 密钥发出的 token 占 79%，2025 年 12 月这个比例是 19%。10 月，智能体请求平均携带 86200 个 token，被归为人类使用的密钥大约 3500 个，相差约 24 倍。日期是 Sidebar 收录日期。",["Sidebar · 12 月 10 日精选","https://sidebar.io/date/2026-12-10"]],
  ["12-09","figma","field","off","Figma：持续的 AI 采用靠习惯，不靠把工具发出去","Figma 的 AI 模型设计总监 Emily Campbell 和洞察负责人 Andrew Hogan 对谈：让采用留下来，要给团队学习的时间、习惯和结构，还要看编制和考核，而不只是把工具交到做产品的人手里。他们把赢的团队说成「更快地少错」：AI 让速度变得平常，但如果做出的东西不能用，只是更快地跑错方向。体验、可读的信息和价值仍由人交付。面对画布上的设计，也可以让工具提出自己没想到的十个问题，用来定义什么叫好、约束是什么。",["Figma 博客","https://www.figma.com/blog/how-leaders-are-approaching-ai-adoption-that-endures/"]],
  ["12-09","sidebar","tool","media","Sidebar 精选：独立设计师用 Claude Code 做原型","当期 AI 类精选是 Teisanu Tudor 的《How I use AI as a solo designer》：作者转到一家 B2B 电商公司做唯一的 UX 设计师后，先在纸上画方案，用 Figma 铺布局和状态、FigJam 画长流程，再用 Claude Code 把交互和动效做成单个 HTML 原型，发布到用 Figma Make 搭的内部原型库；他说从 2 月起只做过一两个 Figma 点击原型。同期还收了生成式 SVG 图案工具 Book of Shapes 和 52 个免费生成式设计小工具 Playgrnd。日期是 Sidebar 收录日期。",["Sidebar · 12 月 9 日精选","https://sidebar.io/date/2026-12-09"]],
  ["12-08","framer","system","off","Framer 推出工作区技能，Agent 在所有项目里复用","技能写一次，Framer Agent 就能在整个工作区的所有项目里使用，不必逐个项目复制。技能可以设为始终生效或按需调用，适合放品牌规则、设计系统、语气和交付检查清单；管理员和编辑可在工作区设置里维护，也可以让 Agent 在任意项目里代为创建。",["Framer 更新日志","https://www.framer.com/updates/workspace-skills"]],
  ["12-08","lovable","tool","off","Lovable 重做项目安全视图","新的安全视图把需要处理的问题集中展示：发布前先看标为严重的发现，每条都说明发现了什么、可能造成什么后果；开启自动修复后，Lovable 会在构建时尝试修复符合条件的数据库问题和有漏洞的依赖包。依赖页列出有已知问题的版本，可以让 Lovable 一起升级。",["Lovable 博客","https://lovable.dev/blog/redesigned-security-view"]],
  ["12-08","smashing","system","media","Smashing：设计系统文档要写给 Agent 读","zeroheight 的 Luke 撰文引用调查：59% 的受访者说界面在设计系统之外被搭建，48% 的团队已运行 MCP 服务器，但只有 17% 认为文档「非常适合 AI 读取」。作者用自己做的 DS ARC 对数百个设计系统跑了约 1000 次测试，发现最常绊倒 Agent 的不是 MCP 等管道，而是文档写法：文档默认读者已经知道大部分答案，Agent 却只照字面理解。文章由 zeroheight 赞助。",["Smashing Magazine · 作者原文","https://smashingmagazine.com/2026/12/how-make-design-system-documentation-ai-ready/"]],
  ["12-08","uisdc","field","media","优设复盘 App Store 年度大奖：AI 退居幕后","苹果 12 月 3 日公布 2026 年 App Store Awards，17 款作品获奖。作者通读获奖名单后总结 7 个设计趋势，其中之一是「AI 退居幕后」：在人人都能用 AI 快速做出 App 的这一年，获奖作品更多靠打磨细节，例如 Things 3 把开始日期和截止日期分开，隐藏当天无需处理的任务。",["优设网 · 作者分析","https://www.uisdc.com/apple-app-awards"]],
  ["12-08","figma","field","off","Figma PM 分享团队共用的 AI 工具包 PM OS","Figma 产品经理 Ezra Mechaber 在播客《How I AI》里介绍 PM OS：一套给 Figma 产品经理共用的 AI 工具包，包含 31 个技能，每位 PM 下载同一套基础设置，并有自己的私人工作区。技能来自日常容易漏掉的事，比如发布前及时拉上支持团队、整理会议记录；团队办过一次全员线下会让大家试用、吐槽和改进，工程经理和数据科学家也在用或基于它分叉了自己的版本。",["Figma 博客","https://www.figma.com/blog/inside-a-figma-pms-ai-toolkit/"]],
  ["12-07","sidebar","field","media","Sidebar 精选：AI 时代的产品设计与 Google 新视觉语言","当期 AI 类精选包括 Harold Kim 的《Product design in an AI world》，作者把 AI 做的设计比作快时尚和速溶咖啡：生产时间压缩后，品味会转向无法量产的部分。另一篇来自 Google Design，介绍 Google 为 AI 时代统一视觉语言，涉及色相偏移的配色、动态图标和字体调整。日期是 Sidebar 收录日期。",["Sidebar · 12 月 7 日精选","https://sidebar.io/date/2026-12-07"]],
  ["12-04","figma","tool","off","Figma Agent 的对话可以附上 MP4 当参考","可以给 Figma Agent 的对话附上最大 50 MB 的 MP4，当作创建或修改设计的视觉参考，也可以给 Figma Motion 当参考。发布说明写明几项限制：视频附件只在 Figma Design 里可用，还不支持音频，不能编辑原始画面，也不能把视频放进设计稿；Agent 还不能直接看画布上的视频，必须附在对话里。",["Figma 发布说明","https://www.figma.com/release-notes/"]],
  ["12-03","figma","ix","off","可以在 ChatGPT 里打开实时的 Figma 画布一起改","Figma 发布说明写，团队可以在 ChatGPT 里打开一块实时的 Figma 画布：能看到同事正在做的修改，直接改文字、形状和布局，并一起看反馈。需要在 ChatGPT 里安装 Figma 插件。",["Figma 发布说明","https://www.figma.com/release-notes/"]],
  ["12-03","figma","system","off","Figma：Agent 用设计系统时怎样防止走样","Figma 博客文章指出，生成的代码可能看起来对，却丢掉了让设计系统可维护的连接，比如变体失去变量绑定、本该用 token 的颜色变成写死的值。作者把 Agent 比作不会提问的新工程师，只知道设计系统里写下来的东西；建议把组件状态和使用规则等决策分层写成文档，同一类问题反复纠正时就该补进上下文。",["Figma 博客","https://www.figma.com/blog/how-to-prevent-drift-in-your-design-system/"]],
  ["12-03","framer","tool","off","Framer 推出轮播效果，可在画布上直接做轮播","对任意 Stack 用 Framer Agent 或效果菜单添加轮播效果，自带分页、吸附、拖动和滑动交互。可以点 + 添加现成控件，也能把任意绝对定位的子图层改成自定义控件；内置变量和交互可用来设置激活状态、显示页码和切换幻灯片。",["Framer 更新日志","https://www.framer.com/updates/carousel-effect"]],
  ["12-03","linear","tool","off","Linear 推出 Linear Documents","团队可以在计划、项目和 Agent 的上下文里写提案、规格和技术决策，用嵌套页面整理研究资料，并与 Linear Agent 或通过 MCP 接入的自有 Agent 协作；也可以用 MCP 连接现有文档工具，让 Linear Agent 帮忙迁移。同期 Automations（原 Loops）可先检查行为、调整指令再真正执行，Linear 的 MCP 连接也能限定到指定团队。",["Linear 更新日志","https://linear.app/changelog/2026-12-03-linear-documents"]],
  ["12-02","framer","tool","off","Framer 可通过 MCP 用外部 AI 工具翻译站点","Framer MCP 现已支持本地化，可以用自己常用的 AI 工具翻译站点。同期也加强了内置的 AI 本地化：无论在 Framer 里用 Agent，还是通过 MCP 用别的工具，都可以翻译内容。",["Framer 更新日志","https://www.framer.com/updates/localization-via-mcp"]],
  ["12-02","framer","ix","off","Framer Agent 可以直接按评论修改","在评论上点「Apply with agent」，Framer Agent 就会照评论直接修改；评论也能交给 Automations、Slack Agent 和 MCP 客户端处理。评论同时支持添加图片、按分支筛选、自选邮件通知，并会实时同步、在合并分支时跟着走。",["Framer 更新日志","https://www.framer.com/updates/agent-friendly-comments"]],
  ["12-02","figma","tool","off","Figma 介绍多人协作 Agent 沙箱的权限隔离","Figma 介绍如何为 Figma Make 和 Figma Agent 的多人协作沙箱做隔离：同一文件里多位编辑者和各自的 Agent 共同改画布和代码，而 Agent 会试遍它能拿到的凭据和接口，因此最小权限成了硬性要求。Figma 把每个 Agent 的权限限定得很窄、彼此隔离，并在沙箱之外的可信基础设施里执行授权。",["Figma 博客","https://www.figma.com/blog/how-we-secure-figmas-multiplayer-agent-platform/"]],
  ["12-02","uisdc","visual","media","优设作者开源 Remotion 动画制作流程","作者把知识讲解动画的画面、文案、声音和动效流程做成开源 Skill。文章示范如何按帧写 Remotion 动画、用组件复用镜头，并在代码难以表现真实质感时补入实拍素材。",["优设网 · 作者实践","https://www.uisdc.com/vibe-motion-workflow"]],
  ["12-02","uisdc","tool","media","优设实测 Seed Audio 1.5 的视频声音工作流","作者实测了视频翻译、声音分轨及对白、音效、配乐生成。文中也指出，音频翻译能保留不少原语气，但模型不会同步调整画面口型。",["优设网 · 作者实测","https://www.uisdc.com/seed-audio-review"]],
  ["12-02","sidebar","tool","media","Sidebar 精选：如何与 Agent 协作","Sidebar 当期精选收录了 Agenti-quette 和一篇把模型视为项目依赖的文章。前者聚焦与 Agent 协作的做法，后者提醒团队关注模型版本不透明和停用时间。日期是 Sidebar 收录日期。",["Sidebar · 12 月 2 日精选","https://sidebar.io/date/2026-12-02"]],
  ["12-02","cbloq","field","media","Creative Bloq 评论 AI 广告的低质内容","作者借 Slopaganda 一词回顾生成式广告引发的反感，讨论广告如何因大量生成、缺少编辑判断而失去说服力。内容为媒体评论。",["Creative Bloq · 评论","https://www.creativebloq.com/news/slopaganda-oxfords-word-of-the-year-puts-a-name-on-2026s-shocking-ai-advertising-trend"]],
  ["12-01","woshipm","visual","media","人人都是产品经理拆解 Claude 的代码演示稿","文章拆解交互演示《The Last Boring Slide》：把幻灯片做成浏览器里的程序，用代码控制三维场景、动画和交互。作者用这个例子说明，保留结构便于修改单独的元素，也能让数据和交互继续参与渲染。",["人人都是产品经理 · 原创分析","https://www.woshipm.com/ai/6503477.html"]],
  ["12-01","figma","field","off","Figma 发布澳大利亚团队的 AI 协作研究","Figma 发布针对澳大利亚市场的研究，指出受访团队的协作和 AI 采用高于其全球平均水平。官方把生成结果的质量视为接下来需要解决的问题。",["Figma 博客","https://www.figma.com/blog/australia-team-collaboration-ai-adoption/"]],

  /* ---------- 11 月 ---------- */
  ['11-30','framer','ix','off','Framer Agent 在对话里给出设计控件','11 月 30 日，Framer Agent 在你要求改视觉时，会在对话里放上和属性面板同一套控件，用来调间距、颜色、字体、阴影和过渡。也可以让 Agent 做自定义控件，一次调整页面上的多个图层。',FRD],
  ["11-30","figma","system","off","Figma 支持向指定工作区发布模板和技能","企业版可将 FigJam、Slides、Make 模板及技能发布到指定工作区，作为组织级和团队级之外的分发范围。",["Figma 发布说明","https://www.figma.com/release-notes/?title=publish-templates-and-skills-to-a-workspace"]],
  ["11-30","cbloq","visual","media","Creative Bloq 观察 Hyperbaroque 视觉风格","文章介绍 Hyperbaroque 如何借助生成式工具叠加繁复装饰，并呈现关于这种视觉语言究竟能否成为艺术风格的讨论。",["Creative Bloq · 评论","https://www.creativebloq.com/news/what-is-hyperbaroque-the-ai-slop-trend-that-might-actually-be-art"]],
  ["11-25","uisdc","tool","media","优设复盘高保真稿生成小程序","作者以小程序案例演示将高保真设计交给 AI 转成可运行页面。文章沿着设计稿、实现和验证的流程，整理了怎样拆解任务并比对页面还原效果。",["优设网 · 作者实践","https://www.uisdc.com/huashu-mini-program"]],
  ['11-24','framer','tool','off','Framer 推出 Automations、连接器和 Slack Agent','Automations 是能自己运行的 Agent 工作流，可按时间表触发，也可在发布或表单提交时触发。例如每次发布后做 SEO 检查并把结果发到 Slack，或发送每日分析简报。连接器让 Agent 在对话和自动化里读写 Slack、Notion、Ahrefs。官方 Slack 应用 @Framer 可以回答站点问题、拉取分析，或不打开 Framer 就做小改动。入口在站点设置的 Automations 或 Connectors。',FRA],
  ['11-23','figma','ix','off','Figma Agent 进入 FigJam 和 Slides','11 月 23 日，Figma Agent 进入 FigJam 和 Slides，官方发布说明写已向所有付费计划开放。连接器和附件可以带入设计文件、文字记录或研究笔记，让 Agent 整理到 FigJam 画板，或生成一份演示初稿。FigJam 里可以搭头脑风暴板、用研究和数据做旅程图、把便签分成主题，或把行动项整理成带负责人和截止日期的表格。连接 Notion、Google Drive 等应用，走 Add context 里的 Connectors。',FIGJ],
  ['11-20','nng','study','off','NN/g：先综合研究，AI 生成的界面更好','NN/g 让模型做两件事：被取消航班的重新预订单页表单，以及网店的多步结账。提示词和设计系统信息不变，只更换交给模型的研究材料。综合后的发现和建议，比直接给原始用户评论，平均多满足 8.4 个百分点的评分项（77.9% 对 69.5%，p < 0.001）。每个任务、每种材料生成 8 稿，由人工对照评分表打分；校准后，人工和 LLM 评判大约 96% 的决定一致。',NNR],
  ["11-20","figma","tool","off","Figma 演示用 Specs 汇集设计上下文","官方工作流示例把分散的研究和技术决策集中到可在画布上协作的 Specs 中，再交给 Agent 整理成团队可以按步骤实施的计划。",["Figma 博客","https://www.figma.com/blog/workflow-lab-specs-and-the-figma-agent/"]],
  ["11-17","smashing","study","media","AI 加快开发之后，怎样跟上无障碍测试","Andrew Chung 从团队实践出发，建议在交付流程中持续安排无障碍验证，并为自动化难以覆盖的问题保留人工判断。",["Smashing Magazine · 作者原文","https://www.smashingmagazine.com/2026/11/ai-sped-up-build-how-can-accessibility-testing-keep-up/"]],
  ['11-16','lovable','tool','off','Lovable 草稿可以并行试方案，线上应用保持不变','11 月 16 日 Lovable 写道：草稿可以整份复制应用，从设计到数据库，每份有自己的对话和预览，方便并排比较。线上应用保持不变，接受草稿并发布之后才会上线。测试时加进草稿的数据会留在草稿里，接受或删除草稿时清掉，不会出现在真实客户数据旁边。',LOV],
  ["11-16","figma","study","off","1Password 用 Figma Make 原型测试信任体验","Figma 的案例记录了 1Password 如何用可交互原型探索自动填充和 Agent 授权等体验，尤其是用户在关键步骤需要看清什么、如何确认。",["Figma 博客","https://www.figma.com/blog/1password-figma-make/"]],
  ["11-16","sidebar","system","media","Automattic 把设计写作指导做成 Agent 技能","Sidebar 推荐的原文介绍 Automattic 如何把品牌写作规范做成 Agent 技能，并由人维护和评审。团队计划以返工量和输出一致性判断效果。日期取作者发布日。",["Sidebar 推荐 · Automattic Design 原文","https://automattic.design/2026/11/16/design-writing-working-with-ai-agents/"]],
  ['11-14','v0','system','off','Astryx 作为设计系统技能进入 v0','11 月 14 日，Meta 的 Astryx 团队写道：在 v0 里，设计系统是一项 Agent 技能。为项目选用 Astryx 后，它的指引、组件、示例和模板会进入 v0 生成时的上下文。文章把这次与 Vercel 的合作，说成是在试设计系统怎样同时服务人和 Agent。',V0],
  ['11-13','nng','field','off','NN/g：研究要跟上 AI 加快之后的发布','NN/g 写道，AI 编程 Agent 让许多团队先定方向、做出来、发布，再看发生了什么，因为迭代变便宜了。发布如果比研究用户更快，一次不好的发布仍然会到达真人。他们把研究需要的调整称为 research-in-the-loop：由研究定出每次发布必须测量什么，以及它能帮助团队发现什么。',NNL],
  ['11-12','figma','visual','off','Figma 3D 变换开放测试，可直接对应到 CSS','11 月 12 日，Figma 的 3D 变换对全部 Full 席位开放测试。文字、图片、矢量和画框可以在空间里倾斜、旋转；给父级加上透视后，它们处在同一个场景里，效果不改掉底下的原稿。可以让 Figma Agent 搭建 3D 场景，并用 Figma Motion 做关键帧动画。3D 变换对应 CSS，在 Dev Mode 里可选中图层、复制包含深度和各轴旋转的 transform；编程 Agent 也可以读取和创建这些 3D 设计。',FIG3],
  ['11-12','framer','visual','off','Framer Agent 可以生成图片和着色器','Framer Agent 可以按站点需要生成图片、纹理或插画；也可以把图片拖进对话，或在画布上选中一张，让它换主体、去掉背景或改风格。着色器同样用对话生成或修改，例如半调、散景、CRT、铅笔，或描述一个见过的效果。已经放在画布上的 Framer 着色器也能调。生成的图片还可以作为图片着色器的输入。',FRI],
  ["11-12","smashing","study","media","上线 AI 功能前先做四问自查","Victor Yocco 从用户总投入、现有做法、出错是否易察觉、长期使用后是否还能发现错误四方面评估 AI 功能。文章提醒团队把复核负担也算进效率。",["Smashing Magazine · 作者原文","https://www.smashingmagazine.com/2026/11/should-you-add-ai-audit-product-teams/"]],
  ["11-10","cbloq","tool","media","Creative Bloq 报道 Firefly 的创意工作台","报道记录 Adobe 发布 Firefly Design 测试版，将矢量、图像编辑、动效、3D 和印刷放到共享画布，并讨论创作者能保留多少实际控制。",["Creative Bloq","https://www.creativebloq.com/news/adobes-firefly-is-now-a-creative-studio-and-it-means-ai-is-everything-everywhere-all-at-once"]],
  ["11-05","smashing","ix","media","如何让沉浸式 LLM 聊天更无障碍","Eric Bailey 讨论长对话、流式输出和复杂交互怎样影响辅助技术用户，给出了组织消息、保持操作可达性和处理更新反馈的实践建议。",["Smashing Magazine · 作者原文","https://www.smashingmagazine.com/2026/11/making-immersive-llm-chat-experiences-more-accessible/"]],
  ["11-04","figma","tool","off","Figma 用代码图层并排验证原型方案","官方案例演示设计师用代码图层和 Agent 在同一画布里做出可运行的设计变体、并排对比，并邀请同事参与判断和修改。",["Figma 博客","https://www.figma.com/blog/workflow-lab-build-with-code-on-the-canvas-using-the-figma-agent-and-code-layers/"]],

  /* ---------- 10 月 ---------- */
  ["10-30","nng","field","off","NN/g：Agent 化开发仍需要 UX 验证","文章比较 AI 协助开发的流程，指出哪些工作需要 UX 持续参与：理解用户需求、决定做什么，并在上线前后评估真实体验。",["NN/g","https://www.nngroup.com/articles/ux-agentic-software-factories/"]],
  ["10-29","cbloq","field","media","Maxon 预告 AI 工具引发创作者讨论","Creative Bloq 报道 Maxon 的预告和创作者反馈。报道时具体功能尚未公布，争议主要在于 AI 应协助哪些耗时环节、创作控制如何保留。",["Creative Bloq","https://www.creativebloq.com/news/maxon-teases-another-ai-tool-and-artists-arent-happy-despite-not-knowing-what-it-does-yet"]],
  ["10-23","figma","system","off","Figma 分享如何给 Agent 设计系统上下文","官方解释如何将组件、变量和设计系统指南作为上下文交给 Agent，让它了解团队的设计原则并优先复用现有资产。",["Figma 博客","https://www.figma.com/blog/how-to-put-your-design-system-to-work-with-the-figma-agent/"]],
  ["10-23","nng","study","off","NN/g 调查 521 名 UX 从业者如何用 AI","调查发现 AI 工具已广泛进入 UX 工作，应用更多集中于文档、编程和桌面研究；输出质量与数据隐私是受访者较常提到的阻力。",["NN/g · 调查","https://www.nngroup.com/articles/ai-in-ux-survey-26/"]],
  ['10-22','framer','tool','off','Framer 开放 MCP，外部 Agent 能改画布和发布站点','10 月 22 日 Framer 推出 MCP，可以把 Codex、Claude Code、Cursor 和其他 AI 工具连到 Framer。Agent 能在画布上工作、管理 CMS 内容、发布站点；桌面和手机上的 AI 工具都可以连接。',FRM],
  ["10-16","smashing","field","media","Smashing 复盘组织推动 AI 落地的常见误区","Paul Boag 用过去数字化转型的经验讨论 AI 采用：围绕团队真实问题设目标，并让最熟悉工作流的人参与试点。",["Smashing Magazine · 作者原文","https://www.smashingmagazine.com/2026/10/is-your-organization-messing-up-ai-adoption/"]],
  ["10-12","woshipm","ix","media","Agent 从回答问题走向完成任务","作者讨论面向任务的 Agent 怎样改变交互、产品职责和评价方式，建议围绕用户意图、任务结果和执行过程设计体验。",["人人都是产品经理 · 作者原文","https://www.woshipm.com/ai/6476207.html"]],
  ["10-10","uisdc","visual","media","优设周刊梳理 Figma Motion 的动效能力","优设设计周刊梳理开放测试中的 Figma Motion，介绍动画样式如何复用、音频怎样进入时间轴，以及文字动画、Lottie 导出的实际用法。",["优设网 · 设计周刊","https://www.uisdc.com/scrolltide-templates"]],
  ["10-09","nng","system","off","NN/g 研究重度用户怎样整理 AI 上下文","文章记录受访者如何保存、组织和复用任务背景，并指出应按项目限制上下文的适用范围，避免某个项目的指南干扰其他任务。",["NN/g · 研究","https://www.nngroup.com/articles/context-libraries/"]],
  ["10-07","figma","tool","off","Figma 为生成式插件和着色器开放发布","Figma 官方公告列出可发布到社区或组织的生成式插件和着色器，以及可加入鼠标响应的动态着色器。设计师也可查看并下载相关代码。",["Figma 官方社区","https://forum.figma.com/product-updates-3/updates-to-generative-plugins-and-shaders-57397"]],

  /* ---------- 9 月 ---------- */
  ["09-28","cbloq","visual","media","CorelDRAW 新增可编辑的 AI 矢量生成","Creative Bloq 试用 CorelDRAW 的文字转矢量更新。用户可用描述或参考素材生成矢量图，并继续调整颜色、形状和独立元素。",["Creative Bloq","https://www.creativebloq.com/design/graphic-design-software/coreldraw-adds-text-to-vector-ai-in-the-september-update-is-it-a-good-move"]],
  ["09-26","uisdc","tool","media","优设拆解白板草图变成可运行界面的演示","文章转述 OpenAI 团队的旅行应用案例：把白板草图拍照给 Codex，再用自然语言说明三维地球、导航和响应式要求，生成可以体验的界面。",["优设网 · 演示拆解","https://www.uisdc.com/codex-design-workflow"]],
  ["09-18","sidebar","system","media","Help Scout 用 design.md 保留设计判断","Sidebar 推荐的案例介绍设计师怎样把团队的设计原则写入 design.md，反复评估 Agent 生成结果，并对齐 Figma 和 React 组件。日期是 Sidebar 收录日期。",["Sidebar 推荐 · Buzz Usborne 原文","https://buzzusborne.com/work/designing-with-ai/"]],
  ["09-18","nng","ix","off","NN/g 拆解 Agent 上下文的三种作用","文章从 Agent 的任务过程解释上下文作用，帮助设计者判断何时补充目标、必要线索和限制，再观察 Agent 如何使用信息。",["NN/g","https://www.nngroup.com/articles/3-agent-context-roles/"]],
  ["09-18","woshipm","ix","media","人人都是产品经理观察 Claude 的统一工作入口","文章记录 Claude 如何从同一对话发起长任务、生成文档和展示演示稿，并加入对文档的协作与评论。",["人人都是产品经理","https://www.woshipm.com/ai/6466123.html"]],
  ["09-12","woshipm","study","media","对话框之后，AI 产品还需要什么交互","作者梳理 OpenAI 产品设计负责人的访谈，记录对话如何承接意图，以及可操作结果、写作界面和专门的工作空间如何帮助用户继续推进。",["人人都是产品经理 · 访谈整理","https://www.woshipm.com/ai/6463881.html"]],
  ["09-11","nng","study","off","NN/g 用 AI 原型提前测试复杂交互","NN/g 汇集筛选器和保单编辑的案例，说明可运行原型如何让研究者更早看到多状态交互和非确定性输出。文章也区分了案例观察和普遍结论。",["NN/g","https://www.nngroup.com/articles/test-earlier-with-ai/"]],
  ["09-09","smashing","ix","media","Smashing 探索以用户意图为起点的 AI 界面","Carrie Webster 讨论部分任务如何从点击菜单、填表转向直接表达目标，并讨论界面仍需让使用者理解系统在做什么、保留必要的干预方式。",["Smashing Magazine · 作者原文","https://www.smashingmagazine.com/2026/09/death-button-why-best-interface-is-no-interface/"]],
];


const empty = m => ({
  h1: `${m} 月，<mark>没有收录到可核验的新动态</mark>`,
  lead: `${m} 月没有收录到可核验发布日期的 AI 设计动态，本月留空。`,
  sum: {},
});

const REPORT = {
  12: {
    h1: 'AI 能出稿之后，<mark>品牌和产品都在补人的判断</mark>',
    lead: '截至 12 月 28 日：Creative Bloq 称品牌用 AI 做广告已成公关风险，部分品牌转回人手创作。人人都是产品经理讨论智能体作弊时的护栏，以及企业上 AI 前先定交付形态。',
    sections: [
      ['讨论里改设计，先看 Agent 接到了哪一步', 'Framer 插件进入 ChatGPT 和 Codex，可以在同一段对话里预览、修改并发布网站，也可以打开画布微调布局和字体。Figma Agent 同期进入 Slack，可在话题里把反馈改到已链接的设计文件。试的时候可以先拿一条真实评论，看 Agent 改完后同事能否在原讨论里继续追问。', ['https://www.framer.com/updates/chatgpt-plugin']],
      ['该让用户停一下时，选最低有效摩擦', '优设讨论 AI 产品的「摩擦设计」：不打断、提醒、确认、阻断四种强度，主张选最低有效强度。Lovable 可做原生手机应用，工作区也可要求发布前完成高级安全检查。方案评审时可以标出付款、发送和发布这几步，看现在是直接执行，还是会先停下来问人。', ['https://www.uisdc.com/ai-friction-design', 'https://lovable.dev/blog/native-mobile-apps-in-lovable']],
      ['3D 场景先做成能点的一版', '优设实测用一张效果图让 GPT-6.3 Astra 做出可交互的 3D 智慧园区大屏，也记录了配合 Blender 复原圆明园的流程。前期方案可以先用简模和模拟数据出一版能点的演示，再决定哪些交互要在开发还原前补上。', ['https://www.uisdc.com/smart-campus-dashboard', 'https://www.uisdc.com/astra-yuanmingyuan-workflow']],
    ],
    sum: {
      ix: 'Figma Agent 进入 Slack，可在讨论里改设计；十二月更新还可在评论里 @ 它、记住偏好并排队任务。Framer 插件进入 ChatGPT 和 Codex。优设讨论把 AI 长期记忆反过来呈现给用户，也记录 ChatGPT 在补充资料后替换旧回答；人人都是产品经理认为输入法成为跨 App 入口。优设讨论 AI 产品的摩擦设计，Smashing 提出用户能掌控的 AI 推荐五问。优设拆解象物赋形 AI 将参考图拆成风格、配色、材质组件并连线组合。优设拆解阿里云 AI 活动页通过反向放大选中导航承载角色价值。',
      system: 'Figma 设计系统指南可在编辑器里改，也能让 Agent 或 MCP 批量维护。Framer 推出工作区技能；Figma 和 Smashing 都提醒，设计系统文档要写清 Agent 需要的决策和规则。',
      visual: 'Creative Bloq 盘点 2026 年人手创作胜过 AI 的案例，手工痕迹成为品牌区分。人人都是产品经理拆解 AI 视频去「AI 味」的 8 个真实感方向。Creative Bloq 盘点 2026 年最糟的 AI slop 营销。优设记录 Fotor 先用视频模型生成画面，再用代码叠加 MG 动画。Lovable 应用可用 Seedream 5.5，视频功能默认改用 Gemini Omni 1.2 Flash。',
      study: '人人都是产品经理讨论智能体作弊时要补预算刹车、权限分级、过程透明和交叉验收，并复盘开发产品经理 Skills 时验收要从真实操作入口回查。Lovable 公开 LovaBench。优设记录用 GPT-6.3 Astra 做 3D 场景和圆明园复原。Smashing 指出 vibe coding 会积累无障碍欠账。',
      tool: '优设介绍配色 Skill color-expert，把色彩空间、配色算法和无障碍资料整理成 AI 可查询的知识库。Lovable 可做原生 iPhone 和 Android 应用，发布前可要求高级安全检查，并接入 Databricks、Holded 等连接器。Figma Specs 可加视频和代码图层。Linear 在 Orbit 推出 Workbench、Linear Code 等。',
      field: 'Creative Bloq 称 2026 年品牌用 AI 做广告已成公关风险，可口可乐、Apple、Polaroid 等转向人手创作。人人都是产品经理提出企业上 AI 先问交付物、路径和规则是否写清。Creative Bloq 回顾 Adobe 加上生成式 AI 关闭开关。优设刊出卡兹克谈大睡理论。',
    },
  },
  11: {
    h1: 'AI 先出一版，<mark>设计师接下来怎么改？</mark>',
    lead: '这个月最值得看的更新，是 Framer 把调间距、字号和颜色的控件放进了对话。原型生成之后，设计师可以马上伸手改。NN/g 的实验还发现，先把用户到底卡在哪儿整理清楚，再让模型动手，生成的界面更符合测试要求。',
    sections: [
      ['不想再说「稍微紧凑一点」时，直接调数值', '在 Framer 里提出一次视觉修改后，Agent 可以把间距、颜色、阴影等控件直接摆在对话里，甚至让一个控件同时调整多个图层。做 AI 界面时可以借这个交互。先让用户说大概想要什么，到了需要反复微调的地方，就给一个能预览结果的控件。', [FRD[1]]],
      ['先把用户为什么卡住写清楚，再让 AI 画', 'NN/g 让模型设计航班取消后的重新预订，以及网店结账。先给它整理过的用户发现和建议，生成结果平均满足 77.9% 的评分项。直接给原始评论时，这个数字是 69.5%。下次做原型，可以先写清用户在哪一步卡住、发生在什么情境、希望验证哪种改法，再选几条原始反馈作为例子。', [NNR[1]]],
      ['让人试一次「授权」，看看他们以为会发生什么', '1Password 用可交互原型探索自动填充和 Agent 授权。做自己的方案评审时，可以让体验者点到授权前一刻，再请他们说说 AI 会访问什么、哪一步由自己确认。把他们猜错的地方记下来，下一版就知道该在哪个界面补说明或调整动作。', ['https://www.figma.com/blog/1password-figma-make/']],
    ],
    sum: {
      ix: 'Figma Agent 进入 FigJam 和 Slides，Framer 在对话内显示设计控件，Smashing 讨论流式聊天如何照顾辅助技术用户。',
      visual: 'Figma 开放 3D 变换测试，Framer 生成图片和着色器。Creative Bloq 观察生成式工具如何影响繁复装饰风格。',
      study: 'NN/g 在两个设计任务中比较了综合研究与原始评论。Smashing 的四问自查把复核开销和长期识错能力纳入评估。',
      tool: 'Figma 用 Specs 汇集上下文、用代码图层对比原型，Framer 支持定时或事件触发的自动化，Lovable 用草稿并行试方案。',
      system: 'Figma 支持按工作区分发模板和技能，Astryx 在 v0 提供组件与规范，Automattic 用技能编码设计写作指导。',
      field: 'NN/g 提出由研究为每次发布明确测量目标和待验证的问题。',
    },
  },
  10: {
    h1: '10 月，<mark>给 Agent 上下文，也给团队验证方法</mark>',
    lead: '10 月共收录 10 条。Figma 讨论怎么向 Agent 提供设计规范，NN/g 记录 UX 从业者的用法和阻力，Framer 让外部 Agent 直接进入站点编辑工作流。',
    sum: {
      ix: '面向任务的 Agent 围绕用户意图组织交互，让执行过程和任务结果成为体验的一部分。',
      visual: '优设梳理 Figma Motion 中的样式复用、时间轴音频、文字动画和 Lottie 导出。',
      study: 'NN/g 调查了 521 名 UX 从业者，输出质量和数据隐私是常见阻力。',
      tool: 'Framer MCP 开放画布与 CMS 等操作。Figma 官方社区公布生成式插件与着色器的发布和互动能力。',
      system: 'Figma 分享如何让 Agent 使用组件与规范，NN/g 观察到重度用户会限制上下文的项目适用范围。',
      field: '多篇原文讨论了如何保持 UX 验证、让一线参与 AI 试点，以及创作者对工具控制权的关注。',
    },
  },
  9: {
    h1: '9 月，<mark>用可运行原型提早验证复杂交互</mark>',
    lead: '9 月补录 8 条。NN/g 与 Smashing 讨论以意图为起点的交互、Agent 上下文和原型验证。中文案例观察 Claude 的工作入口和 Codex 草图原型，另有 Help Scout 的设计系统实践与 CorelDRAW 的矢量生成体验。',
    sum: {
      ix: '从用户意图到 Agent 上下文，多篇原文关注交互如何转向委托、反馈和可干预的任务过程。',
      visual: 'CorelDRAW 的文本转矢量更新保留了颜色、形状和独立元素的编辑能力。',
      study: 'NN/g 用筛选器与保单编辑展示怎样在上线前测试复杂状态，访谈整理则对照了聊天之外的工作空间。',
      tool: '优设的旅行应用案例展示用白板照片和自然语言建立可运行原型。',
      system: 'Help Scout 的设计师通过重复评估完善 design.md，并对齐 Figma 和 React 组件。',
    },
  },
  8: empty(8),
  7: empty(7),
};

const ANNUAL = {
  lead: '截至 12 月 28 日已收录 136 条 AI 设计动态。9 月以可运行原型和复杂交互验证为主，10 月关注如何给 Agent 提供设计系统和项目上下文，11 月进入画布、交付和发布流程。12 月新增集中在 Agent 进入 Slack 和对话工具、用代码做 3D 与动画，以及年终对人手创作、品牌 AI 广告风险和智能体产品护栏的讨论。',
  takeaways: [
    ['从能生成，到能接进设计工作', 'Figma Agent 进入 Slack 和 ChatGPT；Framer 插件可在对话里搭建、修改并发布网站；Lovable 可做原生手机应用。'],
    ['设计系统开始直接服务 Agent', 'Figma 设计系统指南可让 Agent 或 MCP 批量维护；Framer 推出工作区技能；文档仍需写清 Agent 要遵守的决策和规则。'],
    ['验证成本决定 AI 功能是否值得做', 'Lovable 用真实应用做 LovaBench；优设讨论何时该让用户停一下；Smashing 把无障碍欠账列为 vibe coding 的检查重点。'],
  ],
};

return { NOW: '2026-12-28', START: '2026-07-01', U, REPORT, ANNUAL };
})();

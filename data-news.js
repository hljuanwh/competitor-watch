/* ===== 观测空间 · AI 热门资讯 · 收录数据 =====
   口径：2026-07-01 起收录，截至 2026-12-19。全部是公开信息，每条附来源链接；2026-11-15 检索并读过原文或报道正文；2026-11-28 补收 11-27 的 6 条。
   2026-12-17 补收 12-14 至 12-16 的 14 条，均读过原文或报道正文。12 月 15、16 日的每日更新没有执行，这次一并补上。
   2026-12-14 补收 12-13 的 2 条，均读过报道正文。上次更新于 12 月 13 日 08:13（北京时间）写入截至日，这两条发布得更晚。
   2026-12-13 补收 12-10、12-11、12-12 的 3 条，均读过官方原文。
   2026-12-12 补收 12-11 的 5 条，均读过官方原文。
   2026-12-11 补收 12-03、12-10 的 5 条，均读过官方原文。
   2026-12-09 补收 12-01 至 12-08 的 7 条，均读过原文或报道正文。
   2026-12-10 补收 12-09 的 5 条，均读过原文或报道正文。
   范围：模型发布、新产品、新功能、新趋势、资本动向、监管与行业事件，重点是前三类和趋势。
   「官方」= 公司自己的博客或新闻稿；「媒体」= 新闻报道、周报或第三方索引。
   周报类来源（Tech Startups、Digital Applied、AI Funding）只用于它们明确写出日期和主体的条目。
   OpenAI 官方页面检索时返回 403，相关条目用媒体报道或发布说明索引。
   2026-12-18 新增 4 条，均读过原文或报道正文。
   2026-12-19 新增 6 条（含补收 12-17 的 1 条），均读过原文或报道正文。
*/
(window.CW_SPACES = window.CW_SPACES || {}).news = (function () {
const RLS = ['ChatGPT Business 发布说明（releases.sh 索引）', 'https://releases.sh/openai/chatgpt-business'];
const TS  = ['Tech Startups · 10 月 5–9 日周报', 'https://techstartups.com/2026/10/09/top-ai-news-stories-this-week-october-5-9-2026/'];
const DA  = ['Digital Applied · 7 月模型发布周', 'https://www.digitalapplied.com/blog/seven-days-seven-releases-july-2026-model-wave'];
const TC55 = ['TechCrunch', 'https://techcrunch.com/2026/09/22/anthropic-releases-opus-5.5-with-lower-prices-and-fable-level-performance/'];
const FS8 = ['科技日报', 'https://www.stdaily.com/web/gdxw/2026-09/16/content_581901.html'];

/* [日期, 主体, 主题, 来源类型, 标题, 摘要, [来源名, 链接]]，按日期倒序 */
const U = [
  /* ---------- 12 月（截至 12-19） ---------- */
  ['12-19','anthropic','money','media','Anthropic 股价单日涨 12% 创新高，市值首次突破 2 万亿美元','IT之家页面时间为 2026/12/19 6:43:42。报道写，Anthropic 美东时间 12 月 18 日周五收盘股价报 155.07 美元，涨幅 12.78%，为上市以来第二大单日涨幅，此前已连续六天上涨；市值达到 2.03 万亿美元，首次突破 2 万亿美元。', ['IT之家','https://www.ithome.com/1/044/349.htm']],
  ['12-18','openai','model','off','OpenAI 发布语音模型 GPT-Live-1.2，ChatGPT 可以同时听、说、看','OpenAI 页面日期为 December 18, 2026。GPT-Live-1.2 原生支持全双工视频，ChatGPT 可以一边听、一边说、一边看。实时视频适合分步指导、主动反馈和翻译文字，例如把摄像头对准正在组装的家具，在每一步得到实时提示，或在国外旅行时翻译路牌；也可以共享手机屏幕，边聊边看屏幕上的内容。摄像头只在用户打开实时视频时启用。GPT-Live-1.2 成为 Plus、Pro、Business 和 Enterprise 用户在 ChatGPT 里的默认语音模型，在 iOS 和 Android 上包含实时视频和屏幕共享，也用于 Codex 的语音和与 dot 的通话。Free 和 Go 用户的默认语音模型是 GPT-Live-1.2 Quip。同时新增 15 种声音，覆盖英式、印度、澳大利亚、爱尔兰英语，埃及阿拉伯语，普通话，西班牙语（西班牙）和土耳其语，ChatGPT 共有 11 种语言、41 种声音。开发者可以在 OpenAI API 中使用 GPT-Live-1.2，包括全双工视频。ChatGPT 发布说明同一天也记录了 Live 1.2、视频和屏幕共享。', ['OpenAI','https://openai.com/index/introducing-gpt-live-1-2/']],
  ['12-18','google','model','off','Google 发布 Gemini Helium，面向高并发任务，输出 token 比 Hydrogen 少 40% 以上','Google 博客日期为 Dec 18, 2026。Gemini Helium 面向速度、效率和高并发任务，也用于并行子 Agent 和复杂的日常事务。官方称，在默认思考设置下，它达到 Hydrogen 最高智能得分，同时输出 token 少 40% 以上；内部实时编程测试中，中等思考设置下估算成本降低 20% 到 30%，xhigh 设置下完成编程回合最快可达两倍速度。当天可在 Gemini API 和 Google AI Studio 里使用，也可以在 Gemini 应用和 Google 搜索里试用。', ['Google 博客','https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/']],
  ['12-18','meta','model','off','Meta 以 Apache 2.0 开放 300 亿参数多模态模型 Muse Glimmer 1.5，可在单张消费级 GPU 或 Mac 上运行','Meta AI 研究博客日期为 December 18, 2026。Muse Glimmer 1.5 是 300 亿参数的稠密多模态语言模型，面向在 Mac 或配备单张消费级 GPU 的 PC 上运行，沿用 Muse Glimmer 1.0 的高效架构。官方称它在 Agent 和编程能力上有明显提升，推理时工具调用更少，在本地硬件上运行更快。已在 dev.meta.ai 和 Hugging Face 提供全精度版本、两个量化版本和 DFlash-2 drafters，并开源用于本地运行的 muse-inference；支持 llama.cpp、ExecuTorch 等运行时，可用 vLLM 和 SGLang 规模化部署，可用 TorchTitan 微调。以 Apache 2.0 发布。', ['Meta AI 研究博客','https://research.meta.ai/blog/muse-glimmer-1-5']],
  ['12-18','openai','feature','media','ChatGPT 的 Skydive 语音操控电脑登陆 Windows，Plus 和 Business Standard 限时每周可免费试用一小时','The Verge 页面时间为 Dec 18, 2026, 11:04 PM UTC（北京时间 12 月 19 日 07:04）。报道写，OpenAI 本周早些时候在 macOS 上推出 Skydive 语音操控电脑模式，现在已可用于 Windows 版 ChatGPT 桌面应用。Skydive 最初面向 Pro（每月 100 美元起）和 Business Premium 用户；到 1 月 2 日前，ChatGPT Plus（每月 20 美元）和 Business Standard 订阅用户每周可免费试用 Skydive 一小时。使用时需要允许它录制音频和屏幕内容，OpenAI 称不会保存屏幕图像或音频。', ['The Verge','https://www.theverge.com/ai-artificial-intelligence/1059712/openai-chatgpt-skydive-windows-voice-control']],
  ['12-17','openai','feature','off','ChatGPT 的 dot 登陆 Apple Watch，iPhone 上的 ChatGPT 可使用提醒事项、通讯录、家庭和闹钟','发布说明日期为 December 17, 2026。新的 Apple Watch 版 ChatGPT 应用可以查看 dot 发来的消息、打字或口述回复，或在应用内与 dot 语音通话，也可以在表盘上添加对话、听写和语音通话的快捷方式。用 iPhone 登录后，手表可以通过 Wi-Fi 或蜂窝网络独立连接，不带手机也能和 dot 交谈。需要已开通 dot、watchOS 26 或更高版本，以及配对 iPhone 上的最新 ChatGPT 应用；普通 ChatGPT 对话不能在 Apple Watch 上使用。面向符合条件、年满 18 岁的 Plus、Pro 和 Business 用户全球推出，不适用于 Enterprise、Edu、Healthcare 工作区，以及要求单点登录的工作区。同一天的更新还写，iPhone 上的 Plus 和 Pro 用户可以让 ChatGPT 查找联系人并创建明天打电话的提醒、关闭客厅灯或设置闹钟；在 ChatGPT 里设置的闹钟可以在闹钟插件设置里管理，不会出现在时钟应用里。', ['ChatGPT 发布说明','https://help.openai.com/en/articles/6825453-chatgpt-release-notes']],
  ['12-17','anthropic','trend','off','Anthropic 发布 Claude Conjectures：Claude 从公开科学数据找出的生物学候选发现目录，并提供最多 1 亿美元资助','Anthropic 页面标注 Published Dec 17, 2026。过去两个月，Anthropic 分子生物团队和多组 Claude Agent 一起分析公开的基因组数据，做出数万个候选发现。现在公开其中精选的数百个，作为开放目录 Claude Conjectures，研究者可以查看每条背后的证据，挑选自己认为值得的继续研究；同时启动资助计划，提供最多 1 亿美元，支持科学家验证这些猜想。',['Anthropic','https://www.anthropic.com/conjectures']],
  ['12-17','meta','model','off','Meta 向开发者开放语音到语音模型 Muse Realtime Voice，可接到自己的 Agent 上','Meta 开发者博客日期为 Dec 17, 2026。Muse Realtime Voice 是面向 Agent 场景、低延迟的语音到语音模型，已在 Meta Model API 上线。它自己处理对话轮次，需要查询、深入推理或执行动作时，把工作交给开发者已有的 Agent，或交给 Muse 推理模型；后台工作进行时对话可以继续。可选 200 多种音色、11 种语言，可以设定人设和回复前等待的时长。价格为每分钟会话 0.02 美元，加上委派产生的推理 token。Meta AI Research 博客同日的文章写，它已经支撑 Muse 的语音能力。',['Meta 开发者博客','https://dev.meta.ai/resources/blog/introducing-muse-realtime-voice']],
  ['12-17','other','model','off','Mistral 预览开放权重模型 Mistral 5 Nano 和 Mistral 5 Flash','Mistral 官方博客日期为 December 17, 2026。Mistral 与 NVIDIA 及 Nemotron 联盟合作，发布 Mistral 5 系列的预览版 Mistral 5 Nano 和 Mistral 5 Flash，均为开放权重。Nano 有 950 亿参数（70 亿激活），约为一般前沿模型体积的十分之一，可在单张 NVIDIA Hopper GPU 上运行；Flash 有 4220 亿参数（240 亿激活），官方称其表现与 DeepSeek、GLM、千问的最新模型相当，在 Artificial Analysis 智能指数上得 40.4 分。',['Mistral 官方博客','https://mistral.ai/news/mistral-5/']],
  ['12-17','tencent','model','media','腾讯混元发布图像模型 Hy Image 3.5，可直出透明背景素材','量子位文章时间为 2026-12-17 11:24，正文写 12 月 17 日腾讯混元正式发布混元图像 3.5（Hy Image 3.5）。它支持文生图和图生图，单次最多上传 5 张参考图，最高 2K 分辨率，支持基于历史上下文的连续创作与编辑；新增透明图生成，可直出带 Alpha 通道的素材，也能抠图和分割图层；支持英语及日语、韩语、法语等 10 余种语言的指令，并在画面中渲染对应文字。腾讯内部数百名设计师盲测显示，较上一代 Hy Image 3.5 preview 文生图提升 20%、图生图提升 27%、多轮生成一致性提升近 50%。2K 图像在腾讯云 API 的价格为 0.20 元/张，已上线元宝、WorkBuddy、ima 等产品。',['量子位','https://www.qbitai.com/2026/12/517675.html']],
  ['12-16','google','model','off','Google 发布实时对话模型 Gemini Live 1 和全双工 Gemini Live Duplex 1','Google 博客日期为 Dec 16, 2026。Gemini Live 1 和 Gemini Live Duplex 1 都做低延迟的音视频对话。Duplex 1 是全双工模型，可以同时看、听和说；Live 1 则是面向全球规模的生产引擎升级。当天可以在 Google AI Studio 试用两个模型，手机上的 Gemini 应用可以用 Gemini Live 1。',['Google 博客','https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-live-duplex-1/']],
  ['12-16','google','model','off','Google 发布网络安全模型 Gemini Titanium，只向审核通过的合作方开放','同一天的博客介绍 Gemini Titanium，称为面向网络防御的前沿安全模型。它通过 Fairwind 计划里新的 Fairwind Beacon 档位提供给通过额外审核的合作方，这一档要求更严的治理和该计划里最强的安全控制。',['Google 博客','https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-titanium-frontier-cyber-defense/']],
  ['12-16','google','feature','off','Gemini Notebook 推出沉浸式音频概览测试版','同一天的博客写，Gemini Notebook 最常用的功能之一推出沉浸式音频概览测试版，原有的 Deep Dive 和 Brief 格式继续保留。新格式可以自选音乐、音效，以及多名说话人、语言和口音；Notebook 会按资料建议格式，也可以自己做。官方称人们已经做过超过 2.5 亿个音频概览。未来几周向符合条件的个人、Workspace 和教育账号推出，须年满 18 岁，覆盖网页和手机。',['Google 博客','https://blog.google/innovation-and-ai/products/gemini-notebook/immersive-audio-overviews-gemini-notebook/']],
  ['12-16','byte','model','media','字节发布视频模型 Seedance 2.6、Seed 2.2 Turbo 和世界模型 Seed-World 1.0 Preview','爱范儿 12 月 16 日 14:16 报道火山引擎 FORCE 原动力大会：火山引擎发布视频生成模型 Seedance 2.6、豆包大模型 Seed 2.2 Turbo，以及世界模型 Seed-World 1.0 Preview。Seedance 2.6 计划本周上线旗舰版和 Flash 版，官方称高动态画面、画面美感和长镜头一致性有提升，对提示词的遵循也更强；下一代 Seedance 3.0 已在路上。Seed 2.2 Turbo 新增音频输入，并加强游戏开发和三维建模等多模态 Agent 任务。现场演示里，Seed-World 可以把一张画还原成可探索的场景，用键盘移动、拖动物体或用自然语言触发事件，并记住已经发生的改变。',['爱范儿','https://www.ifanr.com/1701883']],
  ['12-15','ali','model','media','阿里发布实时视频生成世界模型 HappyOyster 1.5，文本指令响应快至 1 秒','AIBase 写，发布时间是 2026-12-15 17:54。阿里巴巴 ATH 推出实时视频生成世界模型 HappyOyster 1.5，官方定位为全球首个主动式实时交互的开放式世界模型。它支持 720p、超过 3 分钟的长程生成，并针对闪烁和纹理漂移做了优化。新增实时文本指令控制，除移动和视角外，还可以用文字引导角色行动、编辑场景，从指令到画面响应快至 1 秒；同时引入 3D 增强型时空记忆，镜头折返或主体重新入镜时更稳定地保持场景和身份。1.0 于今年 4 月发布。报道称模型已在官网开放体验。',['AIBase','https://news.aibase.cn/news/32912']],
  ['12-15','google','model','off','Google 发布决策模型 Gemini Decision 2，支持文本、图像、音视频和 PDF','Google 博客日期为 Dec 15, 2026。Gemini Decision 2 原生支持文本、图像、音频、视频和 PDF。官方称它在 Artificial Analysis Decision Index 上领先，比上一代高 13 分，也比 Gemini Decision 1 更快，输入价仍是每百万 token 0.10 美元，输出 token 不计费。当天可通过 Google AI Studio 里的 Gemini Decisions API 使用，并在 Gemini for business 公开预览。',['Google 博客','https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/']],
  ['12-15','google','model','off','Google 发布音乐模型 Lyria 4，可围绕自己的录音作曲并局部修改','同一天的博客介绍 Lyria 4。它会先规划整首歌再生成，可以围绕用户自己的录音来写，也能只改一段或一件乐器，已经满意的部分保留下来。当天起在 Google Flow Music、Gemini API、Google AI Studio 和 Gemini 应用推出。',['Google 博客','https://blog.google/innovation-and-ai/models-and-research/google-deepmind/lyria-4/']],
  ['12-15','meta','feature','media','Meta 的 Muse 推出 Windows 应用','The Verge 的文章时间是 Dec 15, 2026, 6:46 PM UTC。Meta 开始推出 Muse 的 Windows 应用，可从 Microsoft Store 下载。这是完整的 Windows 应用，不是渐进式网页应用，支持 x64 和 ARM64；可以把电脑权限授给应用，但权限是可选的。Meta 曾在 10 月说 Windows 版会推出，Mac 版已在 9 月发布。',['The Verge','https://www.theverge.com/games/1056824/meta-muse-windows-app']],
  ['12-15','openai','trend','off','OpenAI 报告：领先企业与一般企业的 AI 用量差距从 4.9 倍扩大到 8.1 倍','OpenAI 文章日期为 December 15, 2026。2026 年企业 AI 用量增长很快，接近中位数的一般企业过去一年用量增加了一倍多；领先企业（前 10%）与一般企业的差距仍从 5 月的 4.9 倍扩大到 11 月的 8.1 倍。用 AI agent 浏览网站和操作软件的经常性使用，领先企业是一般企业的 7 倍。文中举例，Asana 的工程师最多并行使用 4 个 Codex agent，替换一套让代码更难升级的旧测试系统。',['OpenAI','https://openai.com/index/enterprise-ai-in-2027']],
  ['12-14','deepseek','model','off','DeepSeek 发布 V4.1-Flash-1214，强化自主操作电脑和并行工具调用','DeepSeek 新闻页日期为 2026/12/14。V4.1 Flash 更新到 V4.1-Flash-1214，官方网页、App 和 API 已同步换成新模型，API 调用方式不变。相比 1017 版本，在总输出长度相近时，并行工具调用减少了等待工具返回的次数和时间。页面着重写它通过 Agent 框架自主使用电脑：用户给出权限和明确指令后，模型可以在后台看屏幕并完成一连串操作。这项能力可在 DeepSeek Harness 0.3.0-rc2、Codex、Claude Code 和 OpenCode 里调用。',['DeepSeek 新闻','https://api-docs.deepseek.com/zh-cn/news/news261214/']],
  ['12-14','openai','product','off','OpenAI 发布 Skydive，在 Mac 上用语音或文字实时操作电脑','OpenAI 文章日期为 December 14, 2026。Skydive 把说出或打出的话变成电脑上的动作，可以看见屏幕、点击、输入并在各个应用间切换，速度超过 ChatGPT 现有电脑操作能力的 10 倍。用户可以看着它做、中途改方向；用语音时，对着它说就能做电脑上的任务。它还能在屏幕上叠一层图示，说明自己在做什么。当天起通过 macOS 版 ChatGPT 桌面应用向欧洲经济区、英国和瑞士以外的全部 Pro 用户，以及全球的 Business Premium 用户推出。',['OpenAI','https://openai.com/index/meet-skydive']],
  ['12-14','openai','feature','off','ChatGPT 把 Chat 和 Work 合到同一个对话','发布说明日期为 December 14, 2026。ChatGPT 取消单独的 Chat 和 Work 标签，从随口一问到复杂项目都可以在同一个对话里做。更复杂的任务会自动从 Instant 切到更高推理档；中等或更高推理时，任何模型都可以在云端创建或编辑文件，并用内置浏览器在网上操作。统一体验当日起向 Plus、Pro 和 Business 推出，企业版以测试版开始推出。',['ChatGPT 发布说明','https://help.openai.com/en/articles/6825453-chatgpt-release-notes']],
  ['12-14','google','product','off','Google 推出新版 Gemini agent，在一段连续对话里处理日常事务','Google 博客日期为 Dec 14, 2026。新版 Gemini agent 在一段连续对话里处理跨应用和网页的日常事务：主动呈上收件箱里的更新、协调日程，并在后台办杂事。先在美国、加拿大、澳大利亚和韩国推出，可在 Gemini 应用里打开 Agent 标签试用。同一篇还把新的 Gemini Live 能力带到全球 70 多种语言。',['Google 博客','https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-agent/']],
  ['12-14','google','feature','off','Gemini Live 可以边聊边并行处理多个任务，挂断后继续完成','同一天的博客写，Gemini Live 从回答问题的助手变成能把事做完的 agent。它可以在对话继续的同时并行处理多项请求，在说话的间隙自然插进进展；人挂断之后它仍会继续。也可以中途打断，让它另做一件事，其他任务接着跑。摄像头和屏幕共享做在 Live 里，可以对着眼前的东西直接派任务。这些更新免费，在已有的 Gemini Live 对话里使用。',['Google 博客','https://blog.google/innovation-and-ai/products/gemini-app/new-gemini-live-agent/']],
  ['12-13','other','feature','media','MiniMax 的 M Plan 上线自部署的 DeepSeek V4.1 Flash','IT之家 12 月 13 日 16:34 报道，MiniMax 称 M Plan 里 M4 消耗偏快，办法是给出不同价位，而不是再堆一长串模型。即日起，M Plan 全档位除自有模型外，正式支持 MiniMax 自部署的 DeepSeek V4.1 Flash，可在 MiniMax Code 以及各类 Agent 工具里直接用。要保持全局一致的复杂任务仍由 M4 从头做到尾；能拆开的任务由 M4 做规划与把关，Flash 做检索、编码和测试。MiniMax 称，常见基础研发任务上这种搭配接近 M4 单独做，token 成本降低 72%，同样额度能完成的任务量大约扩大到 3 倍。Flash 的 API 价格与 DeepSeek 官方刊例价一致，并按峰谷分时计价，M Plan 另给数倍用量倍率。MiniMax 还称，在 DeepSeek 开源的 DeepInfer 上做了投机解码和算子优化，同等算力和负载下 Prefill 吞吐提高 5%，Decode 提高 15%。',['IT之家','https://www.ithome.com/1/041/188.htm']],
  ['12-13','kimi','feature','media','月之暗面称 Kimi K3.1 Pro 已在昇腾超节点完成推理适配和 LoRA 微调','第一财经 12 月 13 日 12:31 报道：12 月 12 日的 2026 昇腾开源软件大会上，月之暗面企业业务负责人黄震昕称，Kimi K3.1 Pro 已在昇腾超节点完成 0Day 推理适配，并在 128 卡昇腾 Atlas 950 SuperPOD 上完成 LoRA 训练微调验证。报道写，后续还会继续做通信与算子适配、联合评测、部署文档和参考架构。同一篇里，MiniMax 首席架构师介绍了 M4 与昇腾联合做的 MSA2 和 MFlashKV：单 token 的 KV 容量下降 4 倍，Prefill 和 Decode 吞吐分别提升 4.48 倍和 8 倍。DeepSeek 在昇腾上的生产级推理是此前已披露的情况，不是这次的新发布。',['第一财经','https://www.yicai.com/news/103479976.html']],
  ['12-12','deepseek','feature','off','DeepSeek Harness 0.3.0 候选版可连飞书、钉钉和腾讯文档','官方 GitHub 发布说明写，0.3.0 系列的首个候选版 dsh-v0.3.0-rc.1 发布于 2026-12-12。新增 MCP 与 CLI 连接器，官方连接器包括 Linear、Notion、腾讯文档、飞书、企业微信、腾讯会议和钉钉，可统一管理账号与授权、按需加载工具，也能从 Codex 和 Claude Code 导入 MCP 服务器。实验性即时通讯插件支持 QQ、Telegram、飞书和 Lark，可扫码绑定机器人，在群聊和私聊里派任务、收发文字和媒体。同期还有代码审阅页，可在页面里打开会话，和智能体一起审 PR。',['DeepSeek Harness 发布说明','https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.3.0-rc.1']],
  ['12-11','other','feature','off','GitHub Copilot 正式可用 GPT-6.3 Astra','GitHub 更新日志日期为 December 11, 2026。GPT-6.3 Astra 在 GitHub Copilot 正式可用，面向智能体编程、长时间任务和终端操作。早期测试里，它完成终端任务的水平不低于 GPT-6.2 Astra，但用掉的 token 和步骤明显更少；代码审查里找出的真实问题将近 GPT-6.1 Sol 的两倍。按供应商标价、按用量计费。Pro+、Max、Business 和 Enterprise 可在 VS Code、Visual Studio、Copilot CLI、编程智能体、github.com、手机端、JetBrains、Xcode 和 Eclipse 的模型选择器里选用，逐步推出。Business 和 Enterprise 管理员可在模型策略里开关；若没关掉新模型默认启用，新模型会自动打开。',['GitHub 更新日志','https://blog.github.com/changelog/2026-12-11-gpt-6-3-astra-in-github-copilot/']],
  ['12-11','openai','model','off','OpenAI 发布 GPT-6.3 Astra，可直接理解音视频','OpenAI 称 GPT-6.3 Astra 是目前最强的编程、视觉设计和分析模型，12 月 11 日起在 ChatGPT、Codex 和 API 推出，API 模型名为 gpt-6.3-astra。它可以直接理解录音和视频：听得出语气变化和两人同时说话，视频里能把声音和画面动作对上，必要时再听一段或用更高帧率看几秒。持久模式让它就一个请求连续工作数小时，自己检查进展并换方法；在 Codex 里选中该模型后，点推理滑杆旁的无限符号开启，会明显多用 token。Responses API 的持久推理为测试版，单次请求最长 24 小时。',['ChatGPT Learn','https://learn.chatgpt.com/docs/whats-new/gpt-63-astra']],
  ['12-11','openai','feature','off','ChatGPT 停用 Advanced 和 Standard 语音，默认改用 GPT-Live','发布说明写，此前预告的退役已经生效：ChatGPT 语音里的 Advanced 和 Standard 已停用，默认改用 GPT-Live。符合条件的订阅用户仍可在 iOS 和安卓 App 里分享实时视频或屏幕；若 App 版本较旧，实时视频和屏幕共享仍走 Advanced Voice。',['ChatGPT 发布说明','https://help.openai.com/en/articles/6825453-chatgpt-release-notes']],
  ['12-11','openai','model','off','OpenAI API 上线三款医疗模型配置','GPT-6.3 Astra Healthcare、GPT-6 Luna Healthcare 和 GPT-6.1 Terra Healthcare 已通过 Responses API 向符合条件的客户提供。开启网页搜索后，这些配置可以检索专用的医疗索引并引用医学证据。',['OpenAI 模型发布说明','https://help.openai.com/en/articles/9624314-model-release-notes']],
  ['12-11','google','model','off','Gemini 4 提示缓存写入将按 1.25 倍输入价计费','Gemini API 发布说明写，自 2027 年 1 月 12 日起，所有 Gemini 4 模型的缓存写入按所在服务档位基础输入价的 1.25 倍计费；作为交换，提示缓存更可预期，读取按 0.05 倍计费，默认最短保留 5 分钟。可以提前选择退出。',['Gemini API 发布说明','https://aistudio.google.com/docs/changelog']],
  ['12-11','anthropic','feature','off','Claude Cowork 可以在云端跑，Dispatch 已退役','Cowork 的 Dispatch 已对所有人退役。Cowork 可以在云端运行，从网页、桌面或手机就能发起和查看任务。不能再发 Dispatch 消息，在 Dispatch 里创建的定时任务也不再在电脑上运行。记忆和聊天不会自动迁移；组织允许时，任何档位都可以在用过 Dispatch 的电脑上打开设置下载记忆、聊天和任务列表，选项至少保留到退役通知出现后 30 天。Pro、Max 和 Ultra 也可以把这些内容复制到私人项目。',['Claude 更新日志','https://claude.com/changelog/dispatch-is-now-retired']],
  ['12-10','anthropic','product','off','Claude Duet 退出研究预览，在 150 多个国家开放','主动干活的 Claude Duet 不再是研究预览，也没有等候名单，在 150 多个国家向 Pro、Max、Ultra 和 Team 用户开放，欧洲经济区、英国和瑞士仍在准备。它是独立应用，覆盖 iOS、安卓、Mac 和网页，默认用 Opus 5.5，自带云端电脑和浏览器，人离开后也能继续。它会查看已连接的邮件和日历，不等吩咐就接手工作，并在常用应用里备好草稿。开始处理邮件、日历和文档类工作前，请求确认的次数大约少了三分之一；付款和删除仍要批准。企业方案可以申请非公开测试。',['Claude 官方文章','https://claude.com/resources/articles/claude-duet-waitlist-lifted']],
  ['12-10','google','model','off','Google 发布语音转写模型 Gemini Transcribe Live 1 和 Transcribe 1','这是第一批改用新命名的 Gemini Audio 模型。Live 1 做实时转写，面向级联语音代理和 8kHz 电话，支持 88 种语言，能处理短促、嘈杂的应答和字母数字串；Transcribe 1 做最长 8 小时的批量转写，带词级时间戳，15 分钟以内的录音最多区分 8 个说话人，支持 93 种语言。两者都可以加最多 1000 个自定义词。官方称 Live 1 在 Voice Arena 的流式词错误率和实体准确率排第一，预录音频排第三；在 Artificial Analysis 上，Live 1 流式词错误率 2.6%，Transcribe 1 非流式 2.2%（上一代为 2.6%）。开发者和企业客户当天可在 Google AI Studio 和 Gemini API 使用。',['Google 博客','https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/']],
  ['12-10','google','feature','off','Gemini 已接入 70 多个连接应用，可以在对话里交办','Google 称 Gemini 至今已接入 70 多个连接应用，把原本要切换应用的日常事务放在一处交办。当天继续推出的连接包括：用 any.do 管日历和待办、用 ReadAI 看会议回顾、用 GoDaddy 查域名、用 Hublocal 看店铺数据、用 Realtor.com 找房、用 Calm 放松，以及用 Cost Plus Drugs 比较药价。即将在 Gemini 应用和搜索里支持连接 Apple Health 等健康应用。可以在设置里连接，也可以在对话里用 @ 或直接写出应用名。',['Google 博客','https://blog.google/innovation-and-ai/products/gemini-app/connected-apps/']],
  ['12-10','google','feature','off','Chrome 里的 Gemini 技能可以附参考文件，也能自动套用','技能上线后已有人创建了数百万个。这次有三项更新：技能可以附上参考文件，例如团队检查清单或写作样本；可以直接和 Gemini 对话来创建技能，它会追问细节，也可以改技能库里的现成技能，或导入、下载开放的 SKILL.md，保存前由 VirusTotal 扫描提示词注入、恶意软件和钓鱼链接；Gemini 还可以在技能和当前页面相关时自动套用，每项技能能单独开关，仍可用斜杠或加号手动运行。发邮件、加日历等敏感动作前会先请用户确认。',['Google 博客','https://blog.google/products-and-platforms/products/chrome/gemini-chrome-skills-update/']],
  ['12-10','anthropic','event','off','Anthropic 上调风险评估：失准维持「低」，自动化研发改为「不确定」','页面日期为 Dec 10, 2026。Anthropic 更新 8 月风险报告：失准造成的灾难性风险仍评为「低」，但高于 8 月认为证据所显示的「极低」；这次不是因为内部事故，而是当前最强内部模型 Model 7 能力明显更强，评估更难下定论，新判断部分依赖主观估计。自动化 AI 研发的风险从「低」改为「不确定」：还没有模型从零做出自己的后继，但已出现模型独立做出、可直接用于生产的改进；官方认为目前没有前沿实验室挡得住最强的模型权重窃取。下一代前沿模型的预训练推迟到 1 月，不满意还会再延；小规模研发和已有基座的后训练没有停。他们也在试验：新前沿模型先等 14 天，再用于能力研究。',['Anthropic 新闻','https://www.anthropic.com/news/risk-report-updates']],
  ['12-09','google','product','off','Google 把 Gemini agent 推向全球企业，并推出协作 Agent「minis」','Sundar Pichai 宣布 Gemini agent 面向企业全球开放，进入 Workspace 并连接 Jira、Microsoft 365、Salesforce、ServiceNow、Slack 等；预览推出的 minis 是不用写代码就能配置的协作 Agent，团队 mini 有独立的 Workspace 账号。管理员当天起可加入 Claude Opus 5.5 和 Sonnet 5.5，OpenAI 模型下周进入预览。他还提到近 90% 的财富 100 强企业在用 Gemini。',['Google 博客','https://blog.google/company-news/inside-google/message-ceo/gemini-agent-expansion/']],
  ['12-09','google','feature','off','Google AI Ultra 订阅可在第三方编程 Agent 里用 Gemini 4','Google 启动试点：Google AI Ultra 个人订阅用户可以在 Amp、Vercel 的 fx、Hermes Agent、omp、OpenClaw、OpenCode 和 Pi 里直接用 Gemini 4 模型，单独享有每月额度，不占 Antigravity、Gemini App 和 AI Studio 的用量；额度用完可以接 Gemini API 密钥继续。连接只授予推理权限，试点到 2027 年 1 月 9 日，仅限个人 @gmail.com 账号。',['Google 博客','https://blog.google/innovation-and-ai/technology/developers-tools/google-ai-ultra-eligible-coding-agents/']],
  ['12-09','google','feature','off','Gemini Notebook 换用 Gemini 4，幻觉减少 93%','Google 介绍 Gemini Notebook 对话的一轮升级：由 Gemini 4 推理模型驱动，内部评测中近九成回答比 Gemini 3 更受偏好，总幻觉减少 93%，引用频率提高 21%；最多 600 个来源的大笔记本检索更好，回答平均快 13%，复杂问题快 33% 以上。新增可完全关闭网页搜索的开关，让回答只基于自己提供的资料。',['Google 博客','https://blog.google/innovation-and-ai/products/gemini-notebook/better-quality-speed-gemini-notebook/']],
  ['12-09','openai','feature','off','ChatGPT 健康可接入化验结果并查找就诊预约','美国用户可以把 Labcorp 和 Quest Diagnostics 的化验结果接入 ChatGPT 的 Health，查看指标随时间的变化或准备就诊问题；还可以通过 Zocdoc 找医生的空余预约，通过 Labcorp 和 Quest 找化验预约，再跳转到对方网站预订。面向美国的 Free、Go、Plus 和 Pro 用户逐步推出。',['ChatGPT 发布说明','https://help.openai.com/en/articles/6825453-chatgpt-release-notes']],
  ['12-09','ali','event','media','阿里成立企业 AI 事业部，整合千问办公、钉钉、Qoder 和瓴羊','阿里巴巴 12 月 9 日宣布在 ATH 成立企业 AI 事业部，把千问办公、钉钉、Qoder、瓴羊团队及其企业级软件产品整合到一起，由钉钉 CEO 陈宇森统筹，丁宇负责千问办公和 Qoder 的产研。阿里认为模型在编程和 Agent 上的突破正在消融软件边界，企业工作流将由多智能体协同重构。',['南方都市报（网易）','https://m.163.com/dy/article_v5/LDN7M4RU05129QAF.html']],
  ['12-08','ali','model','media','阿里发布视频生成模型 HappyWan，单次直出 45 秒','阿里巴巴 12 月 8 日发布新一代视频生成模型 HappyWan，可一次生成最长 45 秒的视频，最多接收 70 个参考素材（50 张图片、10 段视频、10 段音频），支持数十种语言与方言和按时间戳精准编辑；它由 ATH 多模态生成实验室在 Wan 和 HappyHorse 基础上打造。标准版 480P/720P/1080P 的 API 价格为每秒 0.3/0.6/1.2 元。',['澎湃新闻','https://www.thepaper.cn/newsDetail_forward_34650552']],
  ['12-08','google','model','off','Google 发布图像模型 Nano Banana 3，可拆成图层精细编辑','Google 称 Nano Banana 3 是其最精确的图像模型：可以选中图中任一物体单独编辑而不影响其余画面，把图片拆成可编辑图层，并支持透明背景、更一致的角色和多轮编辑。当天起在 Gemini App、Google AI Studio 以及 Adobe、Figma 等创意工具中可用。',['Google 博客','https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/']],
  ['12-08','openai','feature','off','ChatGPT 的 dot 有了专属邮箱，转发邮件就能派活','可以给 dot 设一个专属邮箱：转发邮件或附件、抄送 dot 并说明要它做什么，它会回信和同步进展，不需要把自己的收件箱连到 ChatGPT，dot 只响应本人的邮件和指令。向 Pro 和 Business 全球推开；Enterprise 在预览期默认关闭，管理员可在工作区设置里打开。',['ChatGPT 发布说明','https://help.openai.com/en/articles/6825453-chatgpt-release-notes']],
  ['12-05','anthropic','event','off','Anthropic 与 OpenAI 联合声明：未发布模型发现部分密码学弱点','两家称，研究人员在测试未发布模型时分别发现保护互联网的部分密码学在底层数学上存在弱点；这些发现不影响 NIST 的后量子标准，也不构成对公众的即时威胁。双方已向美国政府报告并就披露内容和时机密切协商，政府在 12 月 2 日的公告中提到了这些发现；两家支持政府加快迁移到后量子密码的呼吁。',['Anthropic 新闻','https://www.anthropic.com/news/joint-statement-cryptography']],
  ['12-04','other','model','off','MiniMax 发布 2.74 万亿参数原生多模态模型 M4','M4 总参数 2.74 万亿、单 Token 激活 660 亿、支持百万 Token 上下文；全部 68 个注意力层采用新的稀疏注意力 MSA2，并配套 MFlashKV 降低单 Token 的 HBM 需求。官方称它在编程、专业知识、芯片设计、金融商业、设计和 Computer Use 等任务上处在国内和开源模型前沿。品玩报道 API 每百万 Token 输入 5 元、输出 20 元，权重将在安全评测完成后、预计数周内开放。',['MiniMax 官方博客','https://www.minimax.cn/blog/m4']],
  ['12-03','google','feature','off','Meet 实时语音翻译换用 Gemini 4 Live Translate','实时语音翻译升级到 Gemini 4 Live Translate。在已扩展到 63 种语言的基础上，翻译开始前的典型等待从 3 秒以上降到 2 秒以内，说话人轮换和中途换语言时的自动语言检测更稳，并更好保留语气、节奏和音高。会议开始时翻译默认关闭，参与者可在会中打开。博文日期为 12 月 3 日。',['Google Workspace Updates','https://workspaceupdates.googleblog.com/2026/12/faster-more-accurate-real-time-speech-translation-in-Google-Meet-with-Gemini-4-Live-Translate.html']],
  ['12-03','byte','product','media','豆包工作「AI 同事」全量开放，进飞书通讯录、走审批','由 9 月的「豆包工作伙伴」升级更名而来：AI 同事在飞书里有姓名、部门和直属上级，须经管理员同意，并经直属上级和部门负责人审批后才上岗。它可在群聊里被 @ 接任务、跨群对齐进度、读写云文档和多维表格，授权后还能进入业务系统查数、填台账、走审批；涉密群可开启群信息隔离。开通赠送 14 天免费试用额度。',['量子位','https://www.qbitai.com/2026/12/514978.html']],
  ['12-02','openai','product','off','ChatGPT 的主动助理 dot 向 Plus 开放','dot 是能在对话之间持续工作的主动助理，比如发现涨价并帮忙议价、提醒没注意到的日程冲突，或长期维护销售跟进表。12 月 2 日起向支持地区年满 18 岁的 Plus 用户开放，欧洲经济区、英国和瑞士的 Pro 用户也可以使用。',['ChatGPT 发布说明','https://help.openai.com/en/articles/6825453-chatgpt-release-notes']],
  /* ---------- 11 月（截至 11-28） ---------- */
  ['11-29','other','product','off','Amazon WorkSpaces 预览版：每个云桌面自带一个 AI Agent','11 月 29 日 AWS 宣布 WorkSpaces 的 Agent 能力进入预览：每位用户的 WorkSpace 里有一个按岗位配置、受组织策略管控的 AI Agent，通过聊天、终端或完整桌面和人一起干活；管理员在控制台为不同角色选 Bedrock 模型、连接 GitHub、Asana 等工具、发布组织技能，Agent 在沙箱中运行，模型调用走客户自己的 AWS 账号，日志可送到 CloudWatch、S3 或 Data Firehose；请求在美国区域处理。',['AWS 官方','https://aws.amazon.com/about-aws/whats-new/2026/11/amazon-workspaces-agentic-preview/']],
  ['11-27','openai','event','media','OpenAI 反诉苹果窃取商业秘密并施压供应商','OpenAI 和 io Products 于 11 月 27 日在加州北区联邦法院对苹果提出反诉，指控苹果窃取硬件商业秘密、施压共用供应商限制与 OpenAI 合作，并利用个人设备和云盘监控离职员工。苹果回应称，反诉是在转移对其原诉讼的注意，原案指控 OpenAI 员工窃取苹果未发布技术的保密信息。',['9to5Mac','https://9to5mac.com/2026/11/27/openai-countersues-apple-alleging-trade-secret-theft-and-supplier-threats/']],
  ['11-27','tencent','model','off','腾讯混元发布 3D 大模型 Hy3D 3.6','腾讯混元发布新一代 3D 大模型 Hy3D 3.6，重点提升高模几何质量与 PBR 材质贴图，并已上线腾讯云 TokenHub 提供 API；腾讯 AI 创意智能体 Miora、游戏资产生成平台 LAP、AIGC 漫剧平台 WorkRally 等已接入。',['腾讯云官方','https://news.qq.com/rain/a/20261127A075JG00']],
  ['11-27','byte','feature','media','豆包工作接入剪映，可用一句话剪视频','豆包工作独家接入剪映官方插件，支持用一句话描述需求完成剪辑和多轨编辑，也可再通过对话修改或打开多轨草稿细调；还可调用剪映 Hub，把文稿、代码、脚本或商品图生成科普动画、知识短视频、短漫剧或营销短片。',['第一财经','https://www.yicai.com/news/103456679.html']],
  ['11-27','kimi','product','off','Kimi 科研支持计划开放申请','月之暗面推出 Kimi for Science：首期面向自然科学、工程学及相关交叉学科的科研人员开放申请，入选者最高可获 15 万元 Kimi API 额度（约合 70 亿 tokens），并提供技术支持、新模型优先体验和长期合作机会；首期申请截止 12 月 8 日。',['Kimi 官方','https://www.kimi.com/news/kimi-for-science-program']],
  ['11-27','deepseek','feature','media','DeepSeek 灰度测试「显示本轮消耗额度」','DeepSeek 网页端和 App 正在灰度测试该功能：一轮对话结束后会弹出详情，列出本次输入（缓存未命中）和输出的 Token 消耗及按 API 价格估算的金额，并提示当前上下文占用比例；报道称个人用户目前仍显示为免费。',['新浪科技','https://finance.sina.com.cn/tech/shenji/2026-11-27/doc-inkacqym1148912.shtml']],
  ['11-27','deepseek','feature','media','DeepSeek 正式公开 API 工具延迟加载机制','DeepSeek 更新官方 API 文档，公开 Deferred Tool Loading：客户端可按需检索工具并把新工具定义追加到对话末尾，以减少上下文占用且不破坏已有缓存前缀；目前仅 deepseek-flash 的 Anthropic Messages 和 OpenAI Responses 接口支持。',['动察 Beating','https://www.beating.news/flash/379661']],
  ['11-26','openai','feature','media','OpenAI 修正 GPT-6.2 计费错误，Astra 和 Sol 会更快用完额度','OpenAI 称 GPT-6.2 上线时计费有误，Astra 和 Sol 的用量被少计。纠正后，同样的工作会比上周更快用完套餐额度：Astra 约快 40%，Sol 约快 25%。不会追溯补收已发生的用量，订阅价格和其他模型不受影响；Go、Plus、Pro 和 Business 用户获赠一次预存重置，从 11 月 26 日起可用。',['Decrypt','https://decrypt.co/384053/openai-fixes-chatgpt-billing-error-promises-to-make-it-40-worse']],
  ['11-26','tencent','model','media','腾讯混元开源草稿模型 DFly2，Hy4 flash 长文本生成最高提速 4.2 倍','混元宣布开源新一代草稿模型 DFly2，面向长文本和智能体任务，用投机采样在不改 Hy4 flash 权重和输出结果的前提下加快生成；长文本场景加速约 3.2 倍，AgentLongBench 上最高 4.2 倍。它可共享目标模型的 KV 缓存和稀疏索引。权重已随 Hy4 及 Hy4 flash 开源，训练代码集成在 AngelSpec 框架中。',['凤凰网','https://news.qq.com/rain/a/20261126A0AP2700']],
  ['11-26','kimi','product','off','Kimi 发布游戏开发与创意工作解决方案','基于 K3.1 系列模型、Kimi Code 和 Kimi Work，以及 Unity、Unreal Engine、Blender 等插件，帮助游戏团队做可玩原型、改现有工程和美术资产，并把玩家反馈带回迭代。立项前可用 Godot 在一两天内做出试玩 Demo；正式开发时可在 Unity、虚幻引擎里改工程并留下差异和验证记录。',['Kimi 官方','https://www.kimi.com/news/kimi-game-solutions']],
  ['11-26','other','event','media','美国联邦通信委员会批准 SpaceX 建设最多 100 万颗轨道数据中心卫星','FCC 在感恩节前一天发布命令，授权 SpaceX 建设并运营名为 Starmind 的轨道计算星座，规模最多 100 万颗卫星。命令要求 2033 年 11 月 25 日前发射首批、2038 年部署一半、2040 年完成全部部署。SpaceX 与英伟达合作制造；马斯克称预计 2027 年第三季度首次发射。',['Spaceflight Now','https://spaceflightnow.com/2026/11/26/fcc-green-lights-spacexs-plan-to-launch-1-million-starmind-data-center-satellites/']],
  ['11-25','anthropic','trend','off','Anthropic 把 Messages API 从 Python 迁到 Rust，未中断服务','官方称这是客户和 Claude Code、Cowork 访问 Claude 的主接口。Claude 约一周写出核心请求路径初版，团队用生产流量对照新旧实现，并派 Agent 修复差异。迁成 Rust 后，单次请求 CPU 约降 70%，首个 token 的中位等待时间约短 20%，过程中服务没有停机。',['Anthropic 官方','https://www.anthropic.com/research/migrating-api-to-rust']],
  ['11-24','anthropic','feature','off','Claude 可以把产物安装成 Mac 和 Windows 应用','在 Claude 桌面版里把产物装成独立应用，有自己的窗口和图标，改产物后应用会自动更新；可使用 Claude 和已连接的应用，调用计入套餐额度。测试版向各档用户开放；Team 默认开启但完全访问默认关闭，Enterprise 需所有者打开。Claude Docs、Slides 和 Sheets 不能这样安装。',['Claude 官方文章','https://claude.com/resources/articles/install-as-app']],
  ['11-24','anthropic','feature','off','MCP 服务器可以向 Claude 下发技能，长任务和中途询问正式可用','Skills over MCP 进入公开测试：服务器可以把技能和工具一起提供，Claude 用到时再加载；Shopify、HubSpot、Atlassian 等已接入。默认对 Pro、Max、Ultra 开启，Team 需管理员打开，Enterprise 即将支持。Tasks 和 Elicitation 在 Claude 和 Claude Code 正式可用。',['Claude 官方文章','https://claude.com/resources/articles/skills-over-mcp-tasks-and-more']],
  ['11-24','byte','product','media','豆包推出个人 AI 助理「小豆」，邀请制公测','豆包官方账号 11 月 24 日宣布，小豆是能主动帮用户办事的个人 AI 助理，公测期间凭邀请码开通并赠送一定免费额度；其能力和体验之后会逐步上线豆包 App。',['腾讯新闻 · 安溪报转述豆包官方','https://news.qq.com/rain/a/20261124A0AW0500']],
  ['11-24','tencent','model','media','腾讯混元发布并开源第三代翻译模型 Hy MT3','包含 1.8B、7B、30B-A3B（MoE）三个尺寸，面向 PC、手机等端侧场景；已在腾讯 Hy 翻译 App 和小程序上线，开源模型可自行下载部署。',['腾讯新闻 · 界面新闻','https://news.qq.com/rain/a/20261124A0AWGA00']],
  ['11-23','anthropic','feature','off','Anthropic 推出 Claude Ship 测试版：Agent 审 PR、修问题、按团队策略批准','Claude Ship 由已正式可用的 Code Review 和两个测试版 Agent 组成：PR Steward 负责保持 PR 通过检查，修失败的检查和合并冲突；Claude Approvals 按团队设定的策略决定哪些改动可以批准；团队可以控制它在哪里运行、哪些改动必须有人审。',['Claude 官方文章','https://claude.com/resources/articles/introducing-claude-ship']],
  ['11-23','google','feature','off','Gemini API 上线文件切片控制，并原生支持 Office 文件','开发者可只让模型读取 PDF 的指定页、表格的指定工作表和单元格范围、音视频的指定片段，只按实际读取的部分计费；同时可以直接上传 Word、Excel、PowerPoint 和 OpenDocument 文件。适用于全部 Gemini 4 模型，已在 AI Studio 和 Gemini 平台可用。',['Google 官方博客','https://blog.google/innovation-and-ai/technology/developers-tools/file-slicing-controls/']],
  ['11-23','other','model','off','Z.ai 发布 GLM-5.4：首个基于循环 Transformer 的旗舰模型','把 GLM-5 底座的 28 层循环跑两遍，参数规模 7500 亿；官方称智能水平相当于 2T–3T 参数的模型，高峰期约 70–80 token/秒；API 即将开放，权重计划在安全加固后开源。官方也提到模型容易陷入过长的「马拉松式思考」。',['Z.ai 官方博客','https://z.ai/blog/glm-5.4']],
  ['11-23','openai','product','off','OpenAI 与思科推出开源运行时 Shirudo：不重启就能给在跑的 Linux 系统加防护','基于 eBPF，把临时「护盾」挂到运行中的服务上，在补丁上线前挡住漏洞利用；官方演示由 Codex 生成的护盾拦下了针对运行中 Elasticsearch 的 Java4Shell 攻击。护盾需签名并经运维批准，项目采用 BSD 2-Clause 协议开源。',['OpenAI 官方博客','https://openai.com/index/introducing-shirudo/']],
  ['11-23','anthropic','product','off','Claude 平台上线 Enterprise Frontier Safeguards 测试版：零数据留存','符合条件的组织使用最强模型时，Anthropic 不留存提示和回复；加密副本（Sealed Safety Data）存进客户自己云账号的存储桶。在 Claude 平台、AWS 上的 Claude 平台和 Google Cloud 上的 Claude 模型（Anthropic 托管）开放测试。',['Claude 平台发布说明','https://platform.claude.com/docs/en/release-notes/overview']],
  ['11-23','google','feature','off','Google 搜索的个性化 AI 模式可连接 Wallet，Drive 和 Gemini 应用随后跟进','用户自愿开启后，AI 模式可读取 Google Wallet 里的消费和银行卡信息来给出省钱、用卡建议，只读、不能转账；Drive 和 Gemini 应用的连接将在未来几周上线，与已有的 Gmail、日历、照片并列。',['Google 官方博客','https://blog.google/products-and-platforms/products/search/google-search-personal-intelligence-apps/']],
  ['11-20','other','model','off','Thinking Machines 发布 Inkling 2 Mini，约 20GB 可在笔记本上跑','循环混合专家模型，总参数 264 亿、每 token 激活 34 亿，中间层对每个 token 跑三遍；权重大约 20GB，开放权重，当天可在 Tinker 上推理和定制。官方称在 1000 亿参数以下的开放模型里，DeepSWE v1.1 为 48.2%。',['Thinking Machines Lab','https://thinkingmachines.ai/news/inkling-2-mini/']],
  ['11-20','anthropic','feature','off','Claude 电脑操作向 Team 和 Enterprise 开放测试','电脑操作让 Claude 看见用户允许的屏幕，并在这些桌面应用里干活；可在新的 Claude 桌面体验里使用，网页版和手机版需打开电脑访问。正在按组织陆续开放。',['Claude 帮助中心发布说明','https://support.claude.com/en/articles/12138966-release-notes']],
  ['11-20','openai','feature','off','ChatGPT Space 开始向 Plus 用户开放','18 岁及以上的 Plus 用户可以在 Space 里做出可交互的页面和演示，并邀请同样开通了 Space 的人一起改；页面和幻灯片可以按已连接的应用自动更新。免费用户打不开别人分享的页面或演示。',['ChatGPT 发布说明','https://help.openai.com/en/articles/6825453-chatgpt-release-notes']],
  ['11-20','anthropic','money','off','Anthropic 完成 IPO 交割：每股 83 美元发行约 11.27 亿股','承销商全额行使超额配售权，一并完成同期私募；Anthropic 公告称 IPO 总募资约 935 亿美元（含现有股东出售的股份），另有 260 亿美元私募。',['Anthropic 公告','https://www.anthropic.com/news/ipo-close']],
  ['11-19','google','product','off','Genie 4 进入 Gemini API 和 AI Studio','开发者可以用文字、参考图或两者，生成连续的 720p、每秒 24 帧互动世界，并带同步的原生音频；键盘和实时文字提示可以改天气、光线、物体或事件。Google 称由 Gemini 的推理保持世界状态连贯，输出带 SynthID 水印。',['Google 博客','https://blog.google/innovation-and-ai/technology/developers-tools/genie-4-in-gemini-api/']],
  ['11-19','google','feature','off','Gemini Mac 版上线 computer use：在后台窗口替你点选、输入、跨应用做事','可跨本地文件、桌面应用和网页完成多步任务，在独立窗口运行、聊天里实时预览；由用户选择可访问的应用，关键操作需确认；目前仅限美国英文、个人账号的 Google AI Plus/Pro/Ultra 用户，需 Apple 芯片 Mac。',['Google 博客','https://blog.google/innovation-and-ai/products/gemini-app/computer-use-mac/']],
  ['11-19','ali','model','media','Qwen4-Max 正式上线，输入价每百万 token 0.075 美元','2.4 万亿参数、每个 token 激活 710 亿，原生支持视觉，上下文 100 万 token；通过 QwenCloud Token Plan、API 以及 QwenWork、QwenStudio 使用；阿里称较 Qwen3.8-Max 高强度推理少用 35% token、单任务成本降约 60%，并计划稍后发布更小的开源 Qwen4 模型。',['TokenPost','https://www.tokenpost.com/news/technology/61191']],
  ['11-18','meta','feature','off','Muse 在加拿大接上 Loblaw，并上线语音','Loblaw 是首家接入 Muse 的加拿大零售商，用户可以在 Muse 里规划餐食、建立购物车并结账；语音在加拿大的手机、网页和 Mac 上线，也可以用一句话做自己的 space。发信和付款前仍要本人确认。',['Meta 新闻室','https://about.fb.com/news/2026/11/meta-welcomes-loblaw-as-first-canadian-retail-partner-to-muse/']],
  ['11-18','byte','money','media','豆包工作日活破 800 万，企业 ARR 破 20 亿元','第一财经称，11 月 18 日字节跳动宣布，豆包工作上线三个月，日活突破 800 万，企业客户年度经常性收入突破 20 亿元。',['第一财经','https://www.yicai.com/news/103446257.html']],
  ['11-18','tencent','money','media','腾讯称 WorkBuddy 日活超 1000 万，七日收入年化超 5 亿美元','同一报道称，腾讯披露截至 11 月初 WorkBuddy 日活超过 1000 万，日均 token 调用超过 100 万亿；按最近七天收入年化，规模超过 5 亿美元。',['第一财经','https://www.yicai.com/news/103446257.html']],
  ['11-18','google','model','off','Google 发布 Gemini 4 Neon：定位介于 Carbon 与 Hydrogen 之间的前沿模型','面向复杂编程、知识工作和科研，上下文 100 万 token，价格每百万 token 输入 3 美元、输出 15 美元；Google 称在 Artificial Analysis 智能指数得 61 分、排第三；已在 Gemini API、Gemini for business、Antigravity 和 Gemini App（Pro/Ultra）上线，Gemini 里的任务也可以用它跑。',['Google 博客','https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/']],
  ['11-17','openai','model','off','OpenAI 发布 GPT-6.2 Astra 和 Sol，Astra API 价格下调 20%','Astra 面向最难的专业任务，Sol 面向日常工作，两者用更少输出 token 完成任务；Astra 每百万 token 输入 8 美元、缓存输入 0.4 美元、输出 40 美元，Sol 沿用 GPT-6.1 Sol 的价格；ChatGPT Work、Codex 和 API 同日上线。OpenAI 称 Astra 生成的幻灯片、表格和文档更贴合用户模板与行业惯例。',['OpenAI','https://openai.com/index/introducing-gpt-6-2-astra-sol']],
  ['11-15','other','model','media','美团开源 LongCat-2.5：1.6 万亿参数的 Agent 模型','混合专家架构，每个 token 激活约 480 亿参数；权重以 MIT 许可开放，可商用；报道称完全在国产硬件上训练，示例部署用的是华为昇腾。',['The Decoder','https://the-decoder.com/meituan-releases-a-1-6-trillion-parameter-agent-model-that-never-touched-an-nvidia-gpu/']],
  ['11-13','other','trend','media','Sierra 发布个人 Agent 协议 Poppy 1.0，Shopify 全站启用','企业用这个协议告诉来访的 Agent 它在替谁办事、可以做什么；Shopify 为平台上所有店铺开启，Meta Muse 访问网站时会先找 Poppy；100 多家公司参与设计，规范仍标为草案。',['The Next Web','https://thenextweb.com/news/sierra-poppy-1-0-shopify-meta-muse-personal-agents']],
  ['11-12','other','event','media','英伟达 CEO 黄仁勋辞职，CFO 暂代','TechCrunch 报道，黄仁勋承认与一名被指为中国间谍的人有婚外关系后辞职，英伟达任命 CFO Colette Kress 为临时 CEO；报道认为英伟达对开源 AI 的支持存在变数，约 130 亿美元收购 Hugging Face 一事尚未完成。',['TechCrunch','https://techcrunch.com/2026/11/12/jensen-huangs-exit-puts-nvidias-support-for-open-source-in-question']],
  ['11-12','byte','feature','media','豆包工作接入 Kimi、GLM、DeepSeek 等第三方模型','新增 Kimi 3.1 Pro、GLM 5.3、DeepSeek V4.1 Flash 等模型，此前已先向企业客户开放；选择页标出各模型的额度消耗倍率，豆包 2.1 Lite 和 DeepSeek V4.1 Flash 的倍率下调。',['新浪科技 · 爱范儿','https://finance.sina.com.cn/tech/roll/2026-11-12/doc-iniynaxi3809511.shtml']],
  ['11-11','google','product','off','Google 推出 Gemini Decisions API，专做打分和判断','由新模型 Gemini Decision 1 驱动，用于路由、规则检查、评分这类有限选项的判断：一次给候选项打分，返回概率和确定度，单次最多 1000 个问题；输入每百万 token 0.1 美元，输出免费。',['Google 博客','https://blog.google/innovation-and-ai/technology/developers-tools/gemini-decisions-api']],
  ['11-11','ali','model','media','Qwen4-Max 预览版先上线阿里 Token Plan','新一代千问大模型 Qwen4 即将发布，旗舰版 Qwen4-Max 预览版先在阿里 Token Plan 上线，限时最低 1 折；千问办公、Qoder、千问 App、QwenStudio 等已接入。',['财联社','https://m.cls.cn/detail/2531047']],
  ['11-09','ali','product','media','千问办公 2.0：多人和 Agent 在同一个协作空间干活','号称首个支持多人与 Agent 协作的办公 Agent：协作空间关联钉钉群聊、文档、AI 表格，可给数字员工派任务；新增按事件触发的自动任务；已在客户端全量上线。',['科技日报','https://www.stdaily.com/web/gdxw/2026-11/09/content_610951.html']],
  ['11-09','anthropic','model','media','Anthropic 发布 Claude Fable 5.2 和 Mythos 5.2','编码、推理和视觉能力提升，速度比 5.1 快最多 30%；价格为每百万 token 输入 8 美元、输出 40 美元，当周付费用户有额外用量。',['9to5Mac','https://9to5mac.com/2026/11/09/anthropic-upgrades-claude-with-new-fable-5-2-model-details-here/']],
  ['11-02','google','model','off','Google 10 月发布 Gemini 4 Argon，两周后公布 Gemini 4 Carbon','Argon 是前沿推理模型，面向复杂编程、金融分析和法律工作流，已进入 AI Studio、Gemini API、Google Cloud、搜索和 Gemini App；Carbon 主打长程工程和网络安全防御，先给美国政府和可信防御方测试；同期发布实时交互世界模型 Genie 4。',['Google 博客 · 10 月 AI 动态汇总','https://blog.google/innovation-and-ai/technology/ai/google-ai-updates-october-2026/']],

  /* ---------- 10 月 ---------- */
  ['10-26','anthropic','money','media','Anthropic 提交上市申请，股票代码 ANT','上半年收入同比增长 1300% 至 163 亿美元，调整后经营利润 16 亿美元；报道称估值可能在 1.5 万亿到 2 万亿美元之间，最快 11 月上市。',['NPR（KUOW 转载）','https://www.kuow.org/npr-news/2026-10-26/ai-giant-anthropic-files-for-an-ipo-that-could-break-records']],
  ['10-17','deepseek','model','media','DeepSeek 发布 V4.1-Flash-1017','作为 V4.1-Flash 的小幅更新，各项基准测试明显提升；DeepSeek 称它在多个 Harness 下达到新的性能与费用帕累托最优，即最佳性价比。',['财新','https://www.caixin.com/2026-10-19/102494713.html']],
  ['10-14','tencent','product','media','WorkBuddy 进入企业微信通讯录，在聊天里就能派任务','企业微信 5.0.12 里，WorkBuddy 以可对话机器人的身份进入企业联系人列表；WorkBuddy 5.8.0 支持企业微信账号登录，管理员可按组织角色设权限、限制 AI 接触高敏信息。',['科技日报','https://www.stdaily.com/web/gdxw/2026-10/14/content_595889.html']],
  ['10-09','meta','trend','media','Meta 与 Sierra 推出个人 AI Agent 开放标准','这项开放标准让个人 AI 助手能与企业安全交互，是 Agent 代人办事之后出现的「接口」需求。',TS],
  ['10-09','other','event','media','中国出台指导意见抑制 AI 投资泡沫；欧盟向 30 多家 AI 公司要合规信息','中国政府发布指导意见，在抑制 AI 投资泡沫的同时推动自主可控；欧盟委员会为 AI 法案辩护，并要求 30 多家 AI 公司提交合规信息。',TS],
  ['10-08','openai','money','media','Axios：OpenAI 年化收入约 500 亿美元','不是此前流传的 700 亿美元。',TS],
  ['10-08','other','money','media','Manus 解除与 Meta 的收购后融资超过 5 亿美元','开发 Manus 的 Butterfly Effect 在收购取消后完成新一轮融资。',TS],
  ['10-08','other','trend','media','美联社民调：64% 的美国人认为 AI 发展太快','AP-NORC 民调结果，同一周还有多家公司转向大额举债建设 AI 基础设施。',TS],
  ['10-07','anthropic','model','media','Anthropic 发布 Claude Haiku 5.5','Claude 5.5 系列的又一款模型；9 月 22 日发布的 Opus 5.5 是这个系列的第一款。',TS],
  ['10-07','openai','feature','media','GPT-6 和 Intelligent UI 进入 ChatGPT Business','向符合条件的 Business 工作区陆续推出；10 月 26 日 GPT-6.1 Terra 也在 Work 和 Codex 中推出。',RLS],

  /* ---------- 9 月 ---------- */
  ['09-29','openai','product','media','OpenAI DevDay：ChatGPT 推出团队空间 Space 和协作文档 Pages','Space 是带助手的团队共享空间，面向 Pro、Business、Enterprise；Pages 是人和 Agent 共同编辑的文档；协作版 Slides 宣布将在几周内上线。',['The Decoder','https://the-decoder.com/openais-reveals-a-new-chatgpt-that-looks-less-like-a-chatbot-and-more-like-an-operating-system/']],
  ['09-29','openai','model','media','GPT-6.1 Sol 在 ChatGPT Work 和 Codex 推出','先向 Pro 用户推出；同日 @ChatGPT 进入 Slack 和 Teams，团队可以共享定期任务。',RLS],
  ['09-29','meta','product','off','Meta 推出 Muse 小企业版','给 Muse 一个经营目标，它用你已有的工具去推进，可连接 Shopify、Slack、QuickBooks 等；发布内容、发送消息和花钱都要先经用户批准。',['Meta 新闻室','https://about.fb.com/news/2026/09/introducing-muse-small-business/']],
  ['09-28','meta','trend','media','Meta 成立企业平台，做消费级 Agent 的公司开始卖给企业','Meta Enterprise Platform 首批包含 Muse Agent、Meta Business Agent、Muse API 和编程工具 Muse Code；扎克伯格称企业 AI 会成为公司的下一个主要业务。',['The Neuron','https://www.theneuron.ai/news/muse-is-a-hit-now-meta-wants-an-enterprise-ai-business/']],
  ['09-22','anthropic','model','media','Anthropic 发布 Claude Opus 5.5，价格下调','Anthropic 称它是测过的最强模型，多项基准超过更大的 Fable；输出价格从每百万 token 25 美元降到 20 美元，速度更快。上一代 Opus 5 在 7 月 24 日发布。',TC55],
  ['09-15','byte','product','media','飞书 8.0 发布，推出团队智能体「豆包工作伙伴」','飞书 8.0 为 Agent 重构，Agent 的权限始终和使用者一致；豆包工作伙伴有独立的身份、权限和记忆，企业统一配置。',FS8],
  ['09-15','other','feature','off','Slackbot 能把对话变成可交互的仪表盘和演示','Slackforce Surfaces 从对话生成团队可以筛选、评论、操作的实时界面；Slack Code 让人和第三方 Agent 在代码频道里协作。',['Slack 博客','https://slack.com/intl/en-ie/blog/news/ai-powered-interface-for-work']],
  ['09-10','deepseek','model','media','DeepSeek 发布 V4.1 Flash，合并快速、专家和识图模式','开放平台通知称 V4.1 Flash 在 9 月 10 日前后发布、原生支持多模态；V4 Pro 于 9 月 14 日下线，请求改由 V4.1 Flash 处理并按它的价格计费。',['科创板日报','https://www.chinastarmarket.cn/detail/2479030']],
  ['09-08','meta','product','media','Meta 发布个人 Agent Muse','能读邮件、订行程、填表、谈价并用你的卡付款；在美国的 iOS、安卓和网页上推出，免费版之外有 20 和 100 美元两档订阅，产品里没有广告。',['The Next Web','https://thenextweb.com/news/meta-muse-personal-ai-agent-launch']],
  ['09-03','xai','product','off','Grok Bot 向企业开放','每个 Bot 有自己的云电脑，像同事一样接收消息、汇报进度；默认没有任何权限，只能进入你为它登录的账号，企业可统一管理访问、网络和审计。',['xAI 新闻','https://x.ai/news/grok-bot-for-enterprise']],

  /* ---------- 8 月 ---------- */
  ['08-19','other','money','media','Nebius 发行 43 亿美元可转债，是 8 月最大一笔 AI 融资','据 AI Funding 月报，8 月较大的几笔还有 Firmus 20 亿美元、Thrive Holdings 20 亿美元（估值 120 亿美元）、Hadrian 14 亿美元。',['AI Funding · 2026 年 8 月融资月报','https://aifunding.me/newsletters/august-2026']],
  ['08-13','openai','feature','media','ChatGPT 能在对话旁打开 Google 文档、表格和幻灯片','网页端可以把 Google 文档、表格或幻灯片放在对话旁阅读、总结和修改，需要先连接 Google Drive。',['Nerdschalk','https://nerdschalk.com/chatgpt-can-now-open-google-docs-sheets-and-slides-side-by-side-in-chat/']],
  ['08-13','google','feature','off','Google 会议笔记支持线下会议','在 Meet 首页点「记笔记」即可为线下会议录音，结束后 Gemini 把摘要、待办和完整转写整理成 Google 文档。',['Google Workspace Updates','https://workspaceupdates.googleblog.com/2026/08/take-notes-with-me-for-in-person-meetings-is-now-available.html']],
  ['08-12','xai','model','media','xAI 发布 Grok 4.6：50 万 token 上下文，面向长任务','为多步骤复杂任务调优，提供 low 到 xhigh 四档推理；20 万 token 以内每百万输入 2 美元、输出 6 美元；当天进入 xAI API、Cursor 和 Grok Build。',['Enterprise DNA','https://enterprisedna.co/resources/news/spacexai-grok-4-6-enterprise-agents-august-2026/']],
  ['08-12','xai','product','media','Grok Bot 测试版：常驻 Agent 用云电脑登录工作应用','能登录没有 API 或 MCP 接口的应用和网站，看一遍就能学会流程；测试版面向 SuperGrok Heavy、Cursor Ultra 和 Cursor Teams Premium 订阅用户。',['eWEEK','https://www.eweek.com/news/grok-bot-ai-agent/']],

  /* ---------- 7 月 ---------- */
  ['07-23','byte','product','media','飞书 aily 升级为能主动干活的「AI 同事」','基于消息、文档、日历、会议和多维表格主动跟进任务；「智能体队长」拆分任务交给不同 Agent 再汇总，预置上百个专业 Agent。',['新华网','https://www.news.cn/tech/20260723/5a84c09560134a5c9937a825773fba95/c.html']],
  ['07-23','other','trend','media','一周七个模型：7 月 17–23 日模型密集发布','Kimi K3、千问三款、Gemini 3.6 Flash 等三款、poolside Laguna S 2.1、蚂蚁 Ling-3.0-flash 在七天内相继发布，Black Forest Labs 预告 FLUX 3。',DA],
  ['07-21','google','model','media','Google 发布 Gemini 3.6 Flash、3.5 Flash-Lite 和 3.5 Flash Cyber','三款模型在同一份公告中发布。',DA],
  ['07-21','ali','model','media','千问三天发布三款模型','7 月 19 日 Qwen3.8-Max-Preview，20 日 Qwen-Audio-3.0-TTS，21 日 Qwen-Image-3.0。',DA],
  ['07-18','tencent','product','media','腾讯 WorkBuddy 推出独立 App','iOS、安卓、鸿蒙同步上线，支持连接电脑和云端工作两种模式；可连接腾讯文档与 ima 知识库。',['DoNews · WAIC 2026 报道','https://www.donews.com/news/detail/1/6645946.html']],
  ['07-17','kimi','model','media','月之暗面发布 Kimi K3','7 月中旬模型密集发布周里的第一款。',DA],
  ['07-09','openai','model','media','OpenAI 发布 GPT-5.6：Sol、Terra、Luna 三档','全面进入 ChatGPT、Codex 和 API；ultra 模式默认并行跑四个 Agent，max 模式给模型更多推理和自查时间；能把 Slack、Notion、Microsoft 365、Google Drive 里的资料做成演示、文档和表格。',['IT Brief UK','https://itbrief.co.uk/story/openai-launches-gpt-5-6-models-with-new-coding-push']],
  ['07-09','openai','product','media','ChatGPT Work 上线：交代目标，Agent 产出文档、表格和演示','连接应用和文件后，Agent 分步完成多步骤项目，可产出文档、表格、演示、网页和报告；先向 Pro、Enterprise、Edu 开放。',['JustAINews','https://justainews.com/companies/chatgpt-work-brings-ai-agents-into-everyday-office-tasks/']],
];

const REPORT = {
  12: {
    h1: '12 月至今，旗舰模型<mark>能直接听、直接看</mark>',
    lead: '截至 12 月 19 日：OpenAI 发布语音模型 GPT-Live-1.2，ChatGPT 可以同时听、说、看；Google 发布 Gemini Helium，Meta 开放 Muse Glimmer 1.5；ChatGPT 的 Skydive 登陆 Windows；Anthropic 市值首次突破 2 万亿美元。此前 Anthropic 发布 Claude Conjectures，公开 Claude 从公开科学数据里找出的生物学候选发现目录，并提供最多 1 亿美元资助。Meta 向开发者开放语音到语音模型 Muse Realtime Voice，Mistral 预览开放权重模型 Mistral 5 Nano 和 Mistral 5 Flash，腾讯混元发布图像模型 Hy Image 3.5。此前 Google 发布实时对话模型 Gemini Live 1 和全双工 Gemini Live Duplex 1，以及只向审核通过的合作方开放的网络安全模型 Gemini Titanium。OpenAI 发布可在 Mac 上用语音或文字实时操作电脑的 Skydive；DeepSeek 更新至 V4.1-Flash-1214，强化自主操作电脑和并行工具调用。',
    sum: {
      model: 'GPT-6.3 Astra 可直接理解音视频，持久模式最长可到 24 小时；API 另上线三款医疗模型配置。Gemini 4 提示缓存写入将按 1.25 倍输入价计费。此前 Transcribe Live 1 做 88 种语言的实时转写，Nano Banana 3 支持拆图层，HappyWan 单次直出 45 秒，MiniMax M4 总参数 2.74 万亿。',
      product: 'Claude Duet 退出研究预览，自带云端电脑，在 150 多个国家开放；Gemini agent 面向全球企业开放并推出 minis；豆包工作 AI 同事向全部飞书企业客户开放；ChatGPT 的 dot 向 Plus 开放。',
      feature: 'MiniMax 的 M Plan 全档位上线自部署的 DeepSeek V4.1 Flash；月之暗面称 Kimi K3.1 Pro 已在昇腾超节点完成推理适配，并在 128 卡上完成 LoRA 微调。此前 DeepSeek Harness 0.3.0 候选版可连接飞书、钉钉和腾讯文档，并试验在飞书群聊里派任务；GitHub Copilot 正式可用 GPT-6.3 Astra。此前 ChatGPT 语音默认改为 GPT-Live；Claude Cowork 可在云端发起和查看任务。Gemini 已接入 70 多个连接应用，Chrome 技能可附参考文件，Meet 实时语音翻译换用 Gemini 4 Live Translate，dot 有了专属邮箱。',
      event: 'Anthropic 把失准风险维持在「低」、把自动化 AI 研发改为「不确定」，预训练推迟到 1 月。此前与 OpenAI 联合声明，支持加快迁移到后量子密码；阿里成立企业 AI 事业部，由陈宇森统筹。',
    },
  },
  11: {
    h1: '11 月至今，新模型<mark>更快、更省</mark>',
    lead: '11 月：OpenAI 反诉苹果窃取商业秘密；腾讯混元发布 Hy3D 3.6；豆包工作接入剪映可一句话剪视频；Kimi 科研支持计划开放申请；DeepSeek 灰度测试对话额度显示，并公开 API 工具延迟加载。完整月报在 11 月 30 日 18:00 生成。',
    sum: {
      model:   'Google 发布 Gemini 4 Neon；OpenAI 发布 GPT-6.2 Astra 和 Sol，Astra 的 API 输入价下调；Qwen4-Max 正式上线；Thinking Machines 发布 Inkling 2 Mini；Anthropic 发布 Fable 5.2 和 Mythos 5.2。',
      money:   'Anthropic 完成 IPO 交割；豆包工作宣布日活破 800 万、企业 ARR 破 20 亿元；腾讯称 WorkBuddy 日活超 1000 万，按最近七天收入年化超过 5 亿美元。',
      product: 'Genie 4 进入 Gemini API 和 AI Studio；Google 推出输出不收费的 Gemini Decisions API；千问办公 2.0 推出多人与 Agent 协作空间。',
      feature: 'Claude 可以把产物安装成桌面应用，MCP 服务器可向 Claude 下发技能；Claude 电脑操作向 Team 和 Enterprise 开放测试；ChatGPT Space 向 Plus 开放。',
      trend:   'Sierra 发布个人 Agent 协议 Poppy 1.0，Shopify 全站启用。',
      event:   '英伟达 CEO 黄仁勋辞职，CFO 暂代。',
    },
  },
  10: {
    h1: '10 月，AI 公司开始<mark>亮出账本</mark>',
    lead: '10 月收了 10 条，资本类占 3 条：Anthropic 提交上市申请，上半年收入 163 亿美元；Axios 报道 OpenAI 年化收入约 500 亿美元；Manus 解除与 Meta 的收购后融资超 5 亿美元。模型方面，Anthropic 发布 Haiku 5.5，GPT-6 进入 ChatGPT Business，DeepSeek 更新 V4.1-Flash。',
    sum: {
      money:   'Anthropic 提交上市申请，股票代码 ANT；OpenAI 年化收入约 500 亿美元；Manus 融资超 5 亿美元。',
      model:   'Anthropic 发布 Claude Haiku 5.5；DeepSeek 发布 V4.1-Flash-1017，称性价比最优。',
      trend:   'Meta 与 Sierra 推出个人 Agent 开放标准；美联社民调显示 64% 的美国人认为 AI 发展太快。',
      feature: 'GPT-6 和 Intelligent UI 进入 ChatGPT Business。',
      product: 'WorkBuddy 进入企业微信通讯录，在聊天里派任务。',
      event:   '中国出台指导意见抑制 AI 投资泡沫，欧盟向 30 多家 AI 公司要合规信息。',
    },
  },
  9: {
    h1: '9 月，个人 Agent <mark>开始收费、开始卖给企业</mark>',
    lead: 'Meta 9 月 8 日发布个人 Agent Muse，免费版之外设 20 和 100 美元两档订阅，月底推出小企业版和企业平台；Grok Bot 向企业开放；飞书 8.0 推出团队智能体。模型方面，Anthropic 发布 Opus 5.5 并降价，DeepSeek 发布 V4.1 Flash，OpenAI 在 DevDay 推出 GPT-6.1 Sol、团队空间和协作文档。',
    sum: {
      product: 'Meta 发布 Muse 和小企业版；Grok Bot 向企业开放；ChatGPT 推出 Space 和 Pages；飞书 8.0 推出团队智能体「豆包工作伙伴」。',
      model:   'Anthropic 发布 Opus 5.5，输出价格降到每百万 token 20 美元；DeepSeek 发布原生多模态的 V4.1 Flash；GPT-6.1 Sol 在 Work 和 Codex 推出。',
      trend:   'Meta 成立企业平台，做消费级 Agent 的公司开始卖给企业。',
      feature: 'Slackbot 能把对话变成可交互的仪表盘和演示。',
    },
  },
  8: {
    h1: '8 月，Agent <mark>有了自己的电脑</mark>',
    lead: 'xAI 发布 Grok 4.6，同时推出 Grok Bot 测试版：每个 Bot 有一台云电脑，能登录没有 API 的应用。资本方面，Nebius 发行 43 亿美元可转债，是当月最大的一笔。ChatGPT 能在对话旁直接改 Google 文档，Google 会议笔记扩展到线下会议。',
    sum: {
      model:   'xAI 发布 Grok 4.6，50 万 token 上下文，四档推理。',
      product: 'Grok Bot 测试版用云电脑登录工作应用。',
      feature: 'ChatGPT 能在对话旁打开 Google 文件；Google 会议笔记支持线下会议。',
      money:   'Nebius 43 亿美元可转债，Firmus、Thrive Holdings 各 20 亿美元。',
    },
  },
  7: {
    h1: '7 月，<mark>一周七个模型</mark>',
    lead: 'OpenAI 7 月 9 日发布 GPT-5.6 三档模型和 ChatGPT Work；7 月 17 日到 23 日，Kimi K3、千问三款、Gemini 3.6 Flash 等七个模型在一周内相继发布。产品方面，飞书 aily 升级为能主动干活的「AI 同事」，腾讯 WorkBuddy 推出独立 App。',
    sum: {
      model:   'GPT-5.6 分 Sol、Terra、Luna 三档；Kimi K3、千问三款、Gemini 3.6 Flash 等相继发布。',
      product: 'ChatGPT Work 上线；飞书 aily 升级为「AI 同事」；腾讯 WorkBuddy 推出独立 App。',
      trend:   '7 月 17–23 日一周内有七个模型发布。',
    },
  },
};

return { NOW: '2026-12-19', START: '2026-07-01', MONTHS: [12, 11, 10, 9, 8, 7], LATEST_FULL: 11, U, REPORT };
})();

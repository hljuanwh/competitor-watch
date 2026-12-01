/* ===== 观测空间 · AI 设计 · 收录数据 =====
   口径：2026-07-01 起收录，截至 2026-11-30。每条都在 2026-12-01 打开原文核对过标题、日期和正文，链接返回 200。
   7–9 月本空间没有收录可核验条目，月报如实留空。10 月 1 条，11 月 9 条。
   「官方」= 厂商或研究机构自己的博客、更新日志。
   可后续抓取的来源见 spaces.js 里本空间的 FEEDS（RSS / 更新日志，均单独请求确认过）。 */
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
  /* ---------- 11 月（截至 11-30） ---------- */
  ['11-30','framer','ix','off','Framer Agent 在对话里给出设计控件','11 月 30 日，Framer Agent 在你要求改视觉时，会在对话里放上和属性面板同一套控件，用来调间距、颜色、字体、阴影和过渡。也可以让 Agent 做自定义控件，一次调整页面上的多个图层。',FRD],
  ['11-24','framer','tool','off','Framer 推出 Automations、连接器和 Slack Agent','Automations 是能自己运行的 Agent 工作流，可按时间表触发，也可在发布或表单提交时触发。例如每次发布后做 SEO 检查并把结果发到 Slack，或发送每日分析简报。连接器让 Agent 在对话和自动化里读写 Slack、Notion、Ahrefs。官方 Slack 应用 @Framer 可以回答站点问题、拉取分析，或不打开 Framer 就做小改动。入口在站点设置的 Automations 或 Connectors。',FRA],
  ['11-23','figma','ix','off','Figma Agent 进入 FigJam 和 Slides','11 月 23 日，Figma Agent 进入 FigJam 和 Slides，官方文章写现已向所有用户开放。连接器和附件可以带入设计文件、文字记录或研究笔记，让 Agent 整理到 FigJam 画板，或生成一份演示初稿。FigJam 里可以搭头脑风暴板、用研究和数据做旅程图、把便签分成主题，或把行动项整理成带负责人和截止日期的表格。连接 Notion、Google Drive 等应用，走 Add context 里的 Connectors。',FIGJ],
  ['11-20','nng','study','off','NN/g：先综合研究，AI 生成的界面更好','NN/g 让模型做两件事：被取消航班的重新预订单页表单，以及网店的多步结账。提示词和设计系统信息不变，只更换交给模型的研究材料。综合后的发现和建议，比直接给原始用户评论，平均多满足 8.4 个百分点的评分项（77.9% 对 69.5%，p < 0.001）。每个任务、每种材料生成 8 稿，由人工对照评分表打分；校准后，人工和 LLM 评判大约 96% 的决定一致。',NNR],
  ['11-16','lovable','tool','off','Lovable 草稿可以并行试方案，线上应用保持不变','11 月 16 日 Lovable 写道：草稿可以整份复制应用，从设计到数据库，每份有自己的对话和预览，方便并排比较。线上应用保持不变，接受草稿并发布之后才会上线。测试时加进草稿的数据会留在草稿里，接受或删除草稿时清掉，不会出现在真实客户数据旁边。',LOV],
  ['11-14','v0','system','off','Astryx 作为设计系统技能进入 v0','11 月 14 日，Meta 的 Astryx 团队写道：在 v0 里，设计系统是一项 Agent 技能。为项目选用 Astryx 后，它的指引、组件、示例和模板会进入 v0 生成时的上下文。文章把这次与 Vercel 的合作，说成是在试设计系统怎样同时服务人和 Agent。',V0],
  ['11-13','nng','field','off','NN/g：研究要跟上 AI 加快之后的发布','NN/g 写道，AI 编程 Agent 让许多团队先定方向、做出来、发布，再看发生了什么，因为迭代变便宜了。发布如果比研究用户更快，一次不好的发布仍然会到达真人。他们把研究需要的调整称为 research-in-the-loop：由研究定出每次发布必须测量什么，以及它能帮助团队发现什么。',NNL],
  ['11-12','figma','visual','off','Figma 3D 变换开放测试，可直接对应到 CSS','11 月 12 日，Figma 的 3D 变换对全部 Full 席位开放测试。文字、图片、矢量和画框可以在空间里倾斜、旋转；给父级加上透视后，它们处在同一个场景里，效果不改掉底下的原稿。可以让 Figma Agent 搭建 3D 场景，并用 Figma Motion 做关键帧动画。3D 变换对应 CSS，在 Dev Mode 里可选中图层、复制包含深度和各轴旋转的 transform；编程 Agent 也可以读取和创建这些 3D 设计。',FIG3],
  ['11-12','framer','visual','off','Framer Agent 可以生成图片和着色器','Framer Agent 可以按站点需要生成图片、纹理或插画；也可以把图片拖进对话，或在画布上选中一张，让它换主体、去掉背景或改风格。着色器同样用对话生成或修改，例如半调、散景、CRT、铅笔，或描述一个见过的效果。已经放在画布上的 Framer 着色器也能调。生成的图片还可以作为图片着色器的输入。',FRI],

  /* ---------- 10 月 ---------- */
  ['10-22','framer','tool','off','Framer 开放 MCP，外部 Agent 能改画布和发布站点','10 月 22 日 Framer 推出 MCP，可以把 Codex、Claude Code、Cursor 和其他 AI 工具连到 Framer。Agent 能在画布上工作、管理 CMS 内容、发布站点；桌面和手机上的 AI 工具都可以连接。',FRM],
];

const empty = m => ({
  h1: `${m} 月，<mark>没有收录到可核验的新动态</mark>`,
  lead: `${m} 月没有收录到可核验发布日期的 AI 设计动态，本月留空。`,
  sum: {},
});

const REPORT = {
  11: {
    partial: true,
    h1: '11 月至今，设计 Agent <mark>走进画布和发布流程</mark>',
    lead: '截至 11 月 30 日共 9 条：Figma Agent 进入 FigJam 和 Slides，3D 变换对 Full 席位开放测试；Framer Agent 能在对话里调设计控件、生成图片和着色器，并加上可自己运行的工作流和 Slack。Lovable 用草稿并行试方案。Astryx 以设计系统技能进入 v0。NN/g 比较了研究材料怎么交给生成模型，并讨论研究如何跟上变快的发布。完整月报在 11 月 30 日 18:00 生成。',
    sum: {
      ix: 'Figma Agent 进入 FigJam 和 Slides，可用连接器带入设计文件和研究笔记；Framer Agent 在对话里给出间距、颜色、字体等设计控件。',
      visual: 'Figma 3D 变换开放测试，对应 CSS，可用 Motion 做关键帧；Framer Agent 能生成图片和着色器，并让图片作为着色器输入。',
      study: 'NN/g 的两个设计任务里，综合后的发现和建议比原始用户评论平均多满足 8.4 个百分点的评分项。',
      tool: 'Framer 的 Automations 可在发布或表单提交后自己运行，Slack 里也能改站点；Lovable 草稿整份复制应用，接受并发布后才影响线上。',
      system: 'Astryx 作为 v0 的设计系统技能，把指引、组件、示例和模板放进生成时的上下文。',
      field: 'NN/g 提出 research-in-the-loop：由研究定出每次发布必须测量什么，以及能帮助团队发现什么。',
    },
  },
  10: {
    h1: '10 月，外部 Agent <mark>开始改 Framer 站点</mark>',
    lead: '10 月收录 1 条。10 月 22 日 Framer 推出 MCP，Codex、Claude Code、Cursor 等工具可以连接 Framer，在画布上改页面、管理 CMS 并发布站点。',
    sum: {
      tool: 'Framer MCP 让外部编程 Agent 在画布上工作、管理 CMS 内容并发布站点，桌面和手机上的 AI 工具都可以连接。',
    },
  },
  9: empty(9),
  8: empty(8),
  7: empty(7),
};

return { NOW: '2026-11-30', START: '2026-07-01', U, REPORT };
})();

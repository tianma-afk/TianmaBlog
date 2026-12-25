export const sections = {
  blog: { title: '博客', description: '关于大模型应用与软件开发的项目笔记。' },
  novels: { title: '小说', description: '故事与短篇。' },
  journal: { title: '日志', description: '生活片段与书房的更新记录。' },
}

export type Section = keyof typeof sections
export function isSection(value: unknown): value is Section {
  return typeof value === 'string' && Object.hasOwn(sections, value)
}

// 项目笔记按简历中的项目结束月份归档，不推断具体发布日期。
export const posts: { slug: string, section: Section, date: string, title: string, summary: string, paragraphs: string[] }[] = [
  {
    slug: 'reading-room', section: 'journal', date: '2026-12', title: '把书房改成了一个博客',
    summary: '撤掉开场幕布，把最近写的文章放到进门就能看见的地方。',
    paragraphs: [
      '原来的首页有一幅酒红色幕布。拉开它，三层木书架依次露出来，简历、博客、小说和日志各占一本书。',
      '后来删掉了木纹、金边和书封上的小字，只留下四根黑白书脊。画面清静了，但想知道书房里最近多了什么，还是得把书一本本翻开。',
      '这次把最近的文章直接放在首页。书架挪到了页头，旁边多了一杯热饮。现在进门就能读到新东西了。',
    ],
  },
  {
    slug: 'carwin', section: 'blog', date: '2026-11', title: '让一句话控制 3D 模型',
    summary: '从语音转写到函数调用，看 Carwin 如何把一句指令变成屏幕上的动作。',
    paragraphs: [
      '在 Carwin 里，语音问答和模型操作共享同一个对话入口。比如「这个零件有什么用」需要解释，而「把这个零件转过来」需要改变屏幕上的画面。',
      '语音先由 Whisper.cpp 转成文字。平台把可用的操作接口通过 Function Calling 提供给大模型，模型根据指令选择接口和参数，实际的模型交互则交给应用执行。',
      '这条链路里，Three.js 负责呈现物体，语音服务负责听和说。调试时可以把问题拆开：先看转写的文字，再看模型选择的函数，最后检查场景里的变化。',
    ],
  },
  {
    slug: 'table-recognition', section: 'blog', date: '2026-10', title: '复杂表格，分几次读',
    summary: '把多层表头的解析拆成几个步骤，再让不同文件并行处理。',
    paragraphs: [
      '读一张表时，人很自然地会先看表头，再沿着行列找到一个数字。如果表头跨了三列，还要往上多看一层，才能知道这个数字究竟对应哪个指标。',
      '在 TableRecognition 项目中，复杂表格的解析被拆成多个阶段。每个智能体拿到当前阶段的目标和相关上下文，把中间结果传给下一步。这样，35B 模型在一次调用里需要处理的关系就少了。',
      '多文件任务还有另一层拆分：单张表内部按阶段处理，不同文件之间则通过流水线和可配置的并发参数安排工作。前者决定一次要读懂多少，后者决定同时读多少张表。',
    ],
  },
  {
    slug: 'experiment-report', section: 'blog', date: '2026-05', title: '生成实验报告之前，先整理数据',
    summary: '一份报告用到三个模块的材料，怎样把它们送到模板里对应的位置？',
    paragraphs: [
      '一份实验报告里，实验背景来自最初的想定，因子来自设计环节，结论又要回到分析结果。写在同一页上的材料，分散在几个不同的模块里。',
      '在 DesignOfExpert 项目中，报告模块先根据模板列出所需材料，再与各模块负责人确认数据的来源和格式。拿到数据后，先解析成报告需要的结构，最后才交给大模型组织文字。',
      '例如报告里出现一个因子名称时，可以沿着模板字段找到它的输入来源。遇到缺项，先检查数据有没有传过来，再检查生成的段落，比直接改提示词更容易定位问题。',
    ],
  },
]

export interface ArticlePost {
  slug: string
  date: string
  title: string
  summary: string
  paragraphs: string[]
}

export const posts: ArticlePost[] = [
  {
    slug: 'reading-room',
    date: '2026-12',
    title: '把书房改成了一个博客',
    summary: '撤掉开场幕布，把最近写的文章放到进门就能看见的地方。',
    paragraphs: [
      '原来的首页有一幅酒红色幕布。拉开它，三层木书架依次露出来，简历、博客、小说和日志各占一本书。',
      '后来删掉了木纹、金边和书封上的小字，只留下四根黑白书脊。画面清静了，但想知道书房里最近多了什么，还是得把书一本本翻开。',
      '这次把最近的文章直接放在首页。书架挪到了页头，旁边多了一杯热饮。现在进门就能读到新东西了。',
    ],
  },
]

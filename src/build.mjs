import fs from 'node:fs'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {makeText, skillFile} from './format.mjs'

process.chdir(fileURLToPath(new URL('../',import.meta.url)))
const read = p=>fs.readFileSync(p,'utf8').replaceAll('\r\n','\n')
const write = (p,s)=>fs.writeFileSync(p,s.trimEnd()+'\n')
const book = JSON.parse(read('catalog.json'))
const {key,cards,resources} = book
const slug = 'awesome-' + key
const home = 'https://github.com/crazycodeboy/'
const repo = home + slug
const asset = repo + '/releases/latest/download/' + slug + '.html'
const title = {ai:'Awesome AI',skill:'Awesome Skill',agent:'Awesome Agent'}[key]
const skill = key === 'skill'
const agent = key === 'agent'
const resource = id => resources.find(r => r.id === id)
const number = i => String(i+1).padStart(2,'0')
const filename = en => en ? 'README.en.md' : 'README.md'
const guide = en => en ? 'examples.en.md' : 'examples.md'
const inline = (label, href) => '[' + label + '](' + href + ')'
function wrap(s) {
  const output = []
  for (const paragraph of s.split('\n')) {
    let line = ''
    const parts = paragraph.match(/[^。！？]+[。！？]?/gu) || ['']
    for (const part of parts) {
      const units = /[\u4e00-\u9fff]/u.test(part) ? part.split(/(?<=[，。；、！？])/u) : part.split(/(?<=\s)/u)
      for (const unit of units) {
        const width = Array.from(line + unit).reduce((n,c)=>n+(c.codePointAt(0)>255 ? 2 : 1),0)
        if (line && width>72) {
          output.push(line.trimEnd())
          line = ''
        }
        line += unit
      }
    }
    output.push(line.trimEnd())
  }
  return output.join('\n')
}


const fence = s => ['```text',wrap(s),'```'].join('\n')
const demo = (c,l) => makeText(c,l) + '\n\n' + (l?'Material':'材料') + '\n' + c.example[l]
const safeID = /^[a-z0-9]+(-[a-z0-9]+)*$/
for (const group of [cards,resources]) {
  assert.equal(new Set(group.map(x=>x.id)).size, group.length, 'Repeated ID')
  group.forEach(x=>assert.match(x.id,safeID))
}
for (const r of resources) {
  assert.equal(new URL(r.url).protocol,'https:')
  assert(cards.some(c=>c.links.includes(r.id)), 'Unreferenced '+r.id)
}
for (const c of cards) {
  assert(c.links.length>=2 && c.links.every(resource),c.id)
  for (const v of [c.title,c.category,c.instruction,c.example,c.check,c.mistake,...(agent?[c.stop]:[]),...(skill?[c.description]:[])]) {
    assert.equal(v.length,2)
    assert(v.every(x=>x && x.trim().length && !x.includes('```')))
  }
  if (skill) {
    assert(c.id.length <= 64 && c.description.join(' ').length <= 1024)
    fs.mkdirSync('skills/'+c.id,{recursive:true})
    write('skills/'+c.id+'/SKILL.md', skillFile(c))
  }
}
fs.mkdirSync('dist',{recursive:true})
const html = read('src/app.html')
  .replace('@@BOOK@@',()=>JSON.stringify(book).replaceAll('<','\\u003c'))
  .replace('@@FORMAT@@',()=>read('src/format.mjs').split('// Module exports')[0])
assert(!/@@[A-Z]+@@/.test(html))
write('dist/'+slug+'.html',html)

const edition = {
  symbol: "toolbox",
  demo: "meeting-commitments",
  outcomes: {"meeting-commitments":["列出谁答应了什么，保留承诺原话。","Keep a supporting quote for each assignment."],"weekly-delta":["标出新增和未更新事项，分清本周与累计。","Separate weekly changes from running totals."],"feedback-counts":["一人留三条评论，分别统计人数与条数。","Count distinct contributors and mentions separately."],"claim-ledger":["把每句话配回原文，标出证据缺口。","Trace each claim back to a passage and flag gaps."],"recall-pairs":["用三个小情境检验你是否真的分得清。","Test the distinction with three short situations."],"audience-briefs":["分别写给参与者、团队和公众，保留必要条件。","Keep conditions intact across three audiences."],"slide-story":["把现状、选项和待定问题排成三页。","Build three slides around a single decision."],"spoken-cut":["按实际语速和停顿算出可用字数。","Budget words for pauses and speaking pace."]},
  lead: ["把常做的事存成 AI 技能。","Turn the instructions you keep repeating into a reusable skill."],
  browse: ["选一个技能","Pick a skill"],
  summary: (n,r) => [n+' 个原创技能可直接贴进聊天框。另有 '+r+' 个外部技能可供对照。',n+' original skills to paste into a chat, plus '+r+' external skills to explore.'],
  title: ["“印刷让果果跟一下？”算谁的待办？","“Could Jo handle printing?” Who owns the task?"],
  invite: ["AI 把果果写进了负责人一栏。这份纪要你会直接发出去吗？","The assistant assigned the job to Jo. Would you send out these minutes?"],
  trial: ["阿南说“我周五出图。”\n小陆问“印刷让果果跟一下？”\n没人接话。决定做 30 份。\n请列出决定和待办。","Nan: I’ll send art Friday.\nLu: Can Jo do printing?\nNo reply. The team agreed\non 30 copies. List the\ndecision and action items."],
  reveal: ["展开看一份不会乱派活的纪要","See the minutes with the missing owner flagged"],
  result: ["**决定**　先做 30 份。\n\n**已确认**　阿南周五出图。\n\n**待确认**　印刷还没人接。果果被提名了，但没有答应。\n\n让 AI 在每个负责人旁边附上当事人接受任务的原话，就能看出哪些事还要追问。","**Decision**　Start with 30 copies.\n\n**Accepted**　Nan will deliver the artwork Friday.\n\n**Open**　Printing has no confirmed owner. Jo was suggested but never agreed.\n\nAsk for a supporting quote next to each assignment so unclaimed work is easy to spot."],
  full: ["复制会议技能","Try the meeting skill"],
  tip: ["下载包只含原创技能和界面说明，没有可执行脚本。解压后，按支持 [Agent Skills](https://agentskills.io/specification) 的客户端说明选择技能文件夹。","The ZIP contains our own skill folders and interface metadata, with no executable scripts. Unzip and select a folder as directed by your [Agent Skills](https://agentskills.io/specification) client."],
  keep: ["点 Star 收藏这组技能，下次整理周报或会议纪要时再用。","Star the collection to reuse these skills after your next meeting or weekly review."]
}
const library = [
  {
    "name": [
      "会议与团队沟通",
      "Meetings and team updates"
    ],
    "refs": [
      "notion-meeting-intelligence",
      "gws-workflow-meeting-prep",
      "internal-comms",
      "gws-gmail-triage",
      "gws-calendar-agenda"
    ]
  },
  {
    "name": [
      "数据、访谈与录音",
      "Data and interviews"
    ],
    "refs": [
      "gws-sheets-read",
      "xlsx",
      "customer-research",
      "transcribe"
    ]
  },
  {
    "name": [
      "提案、资料与笔记",
      "Proposals, research and notes"
    ],
    "refs": [
      "doc-coauthoring",
      "notion-research-documentation",
      "pdf",
      "notion-knowledge-capture",
      "docx"
    ]
  },
  {
    "name": [
      "内容、演示与配音",
      "Writing, slides and audio"
    ],
    "refs": [
      "copy-editing",
      "content-strategy",
      "pptx",
      "theme-factory",
      "canvas-design",
      "speech"
    ]
  }
]

const profile = home.slice(0, -1)
const collection = {
  ai: ['选 AI 工具','Choose AI tools'],
  skill: ['复用技能','Reuse skills'],
  agent: ['委托智能体','Delegate tasks']
}
const sectionIcon = name => '<img src="assets/icons/'+name+'.svg" width="26" height="26" alt="">'
const htmlLink = (name, href) => '<a href="'+href+'">'+name+'</a>'
const badge = (name, alt, href) => htmlLink('<img src="assets/icons/'+name+'.svg" alt="'+alt+'">',href)
const centered = s => '<p align="center">'+s+'</p>'
const pane = (label, body) => ['<details>','<summary><strong>'+label+'</strong></summary>','',body,'','</details>'].join('\n')
const anchor = name => '<a id="'+name+'"></a>'
const table = (cols, rows) => [cols,cols.map(()=>'---'),...rows].map(row=>'| '+row.join(' | ')+' |').join('\n')

for (const l of [0,1]) {
  const t = (zh,en) => l ? en : zh
  const get = inline(t('下载离线版','Download offline')+' · HTML',asset)
  const packURL = repo+'/releases/latest/download/everyday-skills.zip'
  const pack = inline(t('下载技能包','Download skills')+' · ZIP',packURL)
  const guideURL = guide(l)
  const linkedTask = c => inline(c.title[l],guideURL+'#'+c.id)
  const fileLink = c => inline('SKILL.md','skills/'+c.id+'/SKILL.md')
  const link = r => inline(r.name,r.url)
  const other = Object.entries(collection).filter(([id])=>id!==key).map(([id,label])=>inline(label[l],home+'awesome-'+id+(l?'/blob/main/README.en.md':'')))
  const demoCard = cards.find(c=>c.id===edition.demo)
  assert(demoCard,'Missing featured example')
  const shortcut = inline(edition.full[l],guideURL+'#'+demoCard.id)
  const jump = [
    htmlLink('<strong>'+t(skill?'选技能':agent?'选任务':'选工具',skill?'Skills':agent?'Briefs':'Tools')+'</strong>','#tasks'),
    htmlLink(skill?t('技能包','Skill pack'):t('离线版','Offline'),skill?packURL:asset),
    htmlLink(t(cards.length+' 个示例',cards.length+' examples'),guideURL),
    htmlLink(t('English','简体中文'),filename(1-l))
  ]
  const readme = [
    '<h1 align="center"><img src="assets/cover.webp" width="100%" alt="'+title+' · '+book.file[l]+'"></h1>',
    centered([badge('awesome','Awesome','https://awesome.re'),
        badge('download',skill?'Skill pack · ZIP':'Offline · HTML',skill?packURL:asset),
        badge('author','Follow crazycodeboy on GitHub',profile)].join(' &nbsp; ')),
    centered('<strong>'+edition.lead[l]+'</strong>'),
    centered(jump.join(' &nbsp;·&nbsp; ')),
    '## '+sectionIcon('bullseye')+' '+edition.title[l],
    edition.invite[l],
    fence(edition.trial[l]),
    pane(edition.reveal[l],edition.result[l]+'\n\n'+shortcut+(skill?' · '+fileLink(demoCard):'')),
    anchor('tasks'),
    '## '+sectionIcon(edition.symbol)+' '+edition.browse[l],
    edition.summary(cards.length,resources.length)[l]
  ]
  const groups = [...new Set(cards.map(c=>c.category[l]))]
  const topicID = category => 'group-'+cards.find(c=>c.category[l]===category).id
  readme.push(groups.map(group=>inline(group,'#'+topicID(group))).join(' · ')+' · '+inline(t('离线版','Offline edition'),'#offline'))
  if(agent) readme.push('> '+edition.tip[l])
  for (const group of groups) {
    const entries=cards.filter(c=>c.category[l]===group)
    readme.push(anchor(topicID(group))+'\n\n### '+group)
    if(skill) {
      readme.push(table([t('点开试用','Try it'),t('你会得到什么','What you get')],
        entries.map(c=>[linkedTask(c)+' · '+fileLink(c),edition.outcomes[c.id]?.[l] || c.description[l]])))
    } else if(agent) {
      readme.push(table([t('点开任务单','Open a brief'),t('交付到哪一步','Stopping point')],
        entries.map(c=>[linkedTask(c),c.stop[l]])))
    } else {
      for(const c of entries) {
        const choices=c.links.map(id=>resource(id)).map(r=>'- '+link(r)+'　'+r.use[l])
        readme.push('**'+linkedTask(c)+'**\n\n'+choices.join('\n'))
      }
    }
  }
  if(skill || agent) {
    readme.push('## '+sectionIcon('open_book')+' '+(skill?t('外部技能精选','Selected external skills'):t('选产品，还是自己搭？','Ready to use or build your own?')),
      skill?t('下列技能链接固定到核对过的版本，不在下载包内。使用前先看依赖、脚本、账号权限和许可。','Links point to reviewed revisions. External skills are excluded from the ZIP. Inspect dependencies, scripts, permissions and licenses before use.'):
      t('偶尔用一次，先看现成助手。团队需要反复执行的流程，再比较搭建工具和部署要求。','For a one-off task, start with an assistant. Compare builders and deployment needs for repeated team workflows.'))
    for(const group of library) {
      const rows=group.refs.map(id=>{const r=resource(id); return [link(r),r.use[l]]})
      readme.push(pane(group.name[l]+' · '+rows.length,table([t('入口','Source'),t('适用情况与注意事项','When to use it')],rows)))
    }
    assert.deepEqual(library.flatMap(g=>g.refs).sort(),resources.map(r=>r.id).sort())
  }
  readme.push(
    anchor('offline'),
    '## '+sectionIcon('sparkles')+' '+book.file[l],
    get+(skill?' · '+pack:''),
    t('保存 HTML 后用浏览器打开，即可搜索、填入示例、切换语言、复制指令。页面在本地组合文字，不调用模型。打开外部链接需要联网。向助手粘贴内容前，请先移除隐私信息。',
      'Save the HTML file and open it in your browser to search, try examples, switch languages and copy instructions. It assembles text locally without calling a model. External links need internet access. Remove sensitive information before pasting into an assistant.'),
    agent?'':edition.tip[l],
    inline('!['+book.file[l]+'](assets/preview-'+t('zh','en')+'.png)',asset),
    '## '+sectionIcon('star')+' '+t('值得下次再用吗？','Want to use this again?'),
    edition.keep[l]+' '+t('关注 [@crazycodeboy]('+profile+')，可以看到这个系列的新案例。','Follow [@crazycodeboy]('+profile+') for more worked examples.'),
    '**'+t('同系列','More in this series')+'**　'+other.join(' · '),
    t('有让 AI 答错的好例子？[提交一道题]('+repo+'/issues/new/choose)，带上脱敏输入、期望结果和判断依据。','Found a case where an assistant gets it wrong? [Suggest an example]('+repo+'/issues/new/choose) with anonymized input, expected output and supporting evidence.'),
    pane(t('收录标准和核对范围','Selection and review notes')+' · '+book.reviewed,
      t('每项都要有具体任务、可追溯的来源和能核对的结果。题目是虚构的教学示例，答案由本项目编写。已核对链接或源文件，没有逐一实测全部产品。地区、账号、费用和功能限制请以各服务为准。','Each entry needs a job, a source and a checkable outcome. These are fictional exercises with original reference answers. We reviewed links or source files. External products were not all tested hands-on. Regions, account requirements, prices and features vary.')),
    '[Contributing](CONTRIBUTING.md) · [MIT](LICENSE) · ['+t('图标来源','Icon credits')+'](assets/icons/NOTICE.md)'
  )
  write(filename(l),readme.filter(Boolean).join('\n\n'))

  const pages = [
    '# '+title+' · '+t('可复制示例','Worked examples'),
    inline(t('返回首页','Home'),filename(l))+' · '+inline(t('English','简体中文'),guide(1-l))+' · '+get,
    t('先复制整段试用，再换掉“材料”下方的内容。核对要点时看事实和条件，措辞可以不同。','Try an entire block, then replace the text under “Material”. Check the facts and conditions. The wording can vary.'),
    cards.map((c,i)=>'- '+inline(number(i)+' '+c.title[l],'#'+c.id)).join('\n')
  ]
  cards.forEach((c,i)=>{
    pages.push('<a id="'+c.id+'"></a>', '## '+number(i)+' · '+c.title[l],
      (skill?inline('SKILL.md','skills/'+c.id+'/SKILL.md')+' · ':'')+c.links.map(id=>inline(resource(id).name,resource(id).url)).join(' · '),
      fence(demo(c,l)), '**'+t('参考结果','Reference check')+'**　'+c.check[l],
      '**'+t('常见错误','Common error')+'**　'+c.mistake[l],
      inline(t('返回任务表','Back to tasks'),filename(l)))
  })
  write(guide(l),pages.join('\n\n'))
}
console.log(slug+' · '+cards.length+' examples, '+resources.length+' sources')

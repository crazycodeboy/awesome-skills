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
const field = read('src/field.html').replace(/@@IMAGE:([a-z0-9./-]+)@@/g,(_,p)=>'data:image/png;base64,'+fs.readFileSync(p).toString('base64'))
const html = read('src/app.html')
  .replace('@@FIELD@@',()=>field)
  .replace('@@BOOK@@',()=>JSON.stringify(book).replaceAll('<','\\u003c'))
  .replace('@@FORMAT@@',()=>read('src/format.mjs').split('// Module exports')[0])
assert(!/@@[A-Z]+@@/.test(html))
write('dist/'+slug+'.html',html)

// The home pages and field reports are edited by hand. Keep the task index and examples in sync.
for(const l of [0,1]){
  const t = (zh,en)=>l?en:zh
  const guideURL=guide(l)
  const get=inline(t('下载离线版','Offline guide')+' · HTML',asset)
  const language=l?'':'.en'
  const groups=[...new Set(cards.map(c=>c.category[l]))]
  const nav=[ '# '+title+t(' · 工具与练习',' · Tools and exercises'),
    inline(t('首页','Home'),filename(l))+' · '+inline(t('English','简体中文'),'tools'+language+'.md')+' · '+get,
    t('这里的短题和参考答案由作者编写，用来判断工具是否合适。实测文件和记录单独放在首页。','These short exercises and reference answers are author-written. See the home page for measured results.')]
  for (const name of groups) {
    const items=cards.filter(c=>c.category[l]===name)
    nav.push('<a id="group-'+items[0].id+'"></a>\n\n## '+name)
    for(const c of items){
      nav.push('**'+inline(c.title[l],guideURL+'#'+c.id)+'**'+(skill?' · '+inline('SKILL.md','skills/'+c.id+'/SKILL.md'):'')+'\n\n'+c.links.map(id=>{const r=resource(id);return '- '+inline(r.name,r.url)+'　'+r.use[l]}).join('\n'))
    }
  }
  write(l?'tools.en.md':'tools.md',nav.join('\n\n'))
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

// 原始台词、选项、案卷和玩家输入始终留在原有数据层。只在排字和读屏边界取译文。
// 每个本地词包是一列数据。正式版在还原时读成数组，未选语言不构建查询表。
const gamePacks=/*__PACKS__*/{}
// 原字库缺少的少量数学和货币记号，在同样的十二格基线另画，不借用系统字体。
const extraLetterForms=new Map()
// 原字体里的弯引号占一整格。字母文字在词中使用四格宽的撇号，中文仍按十二格。
const westernForms=new Map([
 ['’',{w:4,pts:[1,1,2,1,1,2,2,2,1,3,0,4]}],
 ['‘',{w:4,pts:[2,1,1,2,0,3,1,3,0,4,1,4]}],
 ['“',{w:7,pts:[2,1,5,1,1,2,4,2,0,3,1,3,3,3,4,3,0,4,1,4,3,4,4,4]}],
 ['”',{w:7,pts:[1,1,2,1,4,1,5,1,1,2,2,2,4,2,5,2,1,3,4,3,0,4,3,4]}]
])
for(const [ch,rows] of Object.entries({
 '−':['000000','000000','000000','000000','111111'],
 '‹':['000','000','001','010','100','010','001'],
 '›':['000','000','100','010','001','010','100'],
 '√':['00000011','00000100','00000100','00001000','00001000','11010000','01010000','00100000'],
 '≥':['100000','011000','000110','000001','000110','011000','100000','000000','111111'],
 '≤':['000001','000110','011000','100000','011000','000110','000001','000000','111111'],
 '∗':['00000','00000','10101','01110','11111','01110','10101'],
 '≈':['00000000','00000000','01100001','10011110','00000000','01100001','10011110'],
 '∞':['000000000','000000000','011000110','100101001','100010001','100101001','011000110'],
 '€':['0011110','0100001','1000000','1111110','1000000','1111100','1000000','0100001','0011110'],
 '₽':['011110','010001','010001','010001','111110','010000','111100','010000','010000'],
 '₴':['011110','100001','000010','111111','001000','111111','010000','100001','011110'],
 '₫':['000010','001111','000010','011110','100010','100010','011110','000000','111111'],
 '₺':['010000','010100','011000','110100','011001','110001','010010','010100','011000'],
 '₹':['111111','000100','111111','000100','111000','010000','001000','000100','000010'],
 '✓':['0000000','0000001','0000001','0000010','1000100','0100100','0011000','0010000'],
 '⟶':['00000000000','00000000000','00000000100','00000000010','11111111111','00000000010','00000000100']
})){
 const pts=[]
 for(let j=0;j<rows.length;j++)for(let i=0;i<rows[j].length;i++)if(rows[j][i]==='1')pts.push(i,j+1)
 extraLetterForms.set(ch,{pts,w:rows[0].length+1})
}
const languageNames={'zh-Hans':'简体中文','zh-Hant':'繁體中文',en:'English',ja:'日本語',ko:'한국어',es:'Español',fr:'Français',de:'Deutsch','pt-BR':'Português (Brasil)',pt:'Português',ru:'Русский',it:'Italiano',pl:'Polski',nl:'Nederlands',tr:'Türkçe',id:'Bahasa Indonesia',vi:'Tiếng Việt',sv:'Svenska',da:'Dansk',fi:'Suomi',nb:'Norsk bokmål',no:'Norsk',cs:'Čeština',uk:'Українська',hu:'Magyar',ro:'Română',el:'Ελληνικά',ca:'Català',ms:'Bahasa Melayu',sk:'Slovenčina',hr:'Hrvatski',bg:'Български',sr:'Српски',lt:'Lietuvių',lv:'Latviešu',et:'Eesti',sl:'Slovenščina',fil:'Filipino',tl:'Filipino',is:'Íslenska',af:'Afrikaans',sw:'Kiswahili',eu:'Euskara',gl:'Galego'}
let langKeys,langPrefix,langPatterns
const langBooks=new Map(),langDates=new Map()
const displayLanguages=['zh-Hans',...Object.keys(gamePacks).filter(k=>!k.startsWith('_'))].sort((a,b)=>{
 const order=Object.keys(languageNames),rank=k=>order.includes(k)?order.indexOf(k):order.length
 return rank(a)-rank(b)
})
const languageSaveKey='fogport.echo.language'
let gameLang='zh-Hans',langBook,langMemo=new Map(),langRows=new Map(),langDate
function gameLanguages(){return displayLanguages.slice()}
function completeGameLanguages(){return displayLanguages.filter(c=>c==='zh-Hans'||gamePacks._complete?.includes(c))}
function gameLanguage(){return gameLang}
function isSourceLang(){return gameLang==='zh-Hans'}
function langLatin(){return !/^(?:zh|ja|ko)(?:-|$)/.test(gameLang)}
function langCode(input){
 const key=String(input||'').toLowerCase().trim().replaceAll('_','-')
 const exact=displayLanguages.find(c=>c.toLowerCase()===key)
 if(exact)return exact
 if(/^zh(?:$|-)/.test(key))return /-(?:hk|tw|mo|hant)\b/.test(key)&&gamePacks['zh-Hant']?'zh-Hant':'zh-Hans'
 return displayLanguages.find(c=>c.split('-')[0]===key.split('-')[0])
}
function langIndex(code){
 if(langBooks.has(code))return langBooks.get(code)
 // 所有语言使用同一行序。每页只编制一次前缀和模板表，首选某种语言时才解析它的词列。
 if(!langKeys){
 langKeys=Array.isArray(gamePacks._keys)?gamePacks._keys:JSON.parse(gamePacks._keys)
 langPrefix=new Map();langPatterns=[]
 for(const k of langKeys){
  if(/\{\d+\}/.test(k)){
   // 模板中的 /12、票号和年份是固定字面量，只替换 {0} 等位置。词包不能提供正则表达式。
   const chunks=k.split(/\{(\d+)\}/),keys=chunks.filter((_,i)=>i%2)
   const source=chunks.map((v,i)=>i%2?'([+−＋－-]?\\d+(?:\\.\\d+)?)':v.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('')
   langPatterns.push([new RegExp('^'+source+'$'),keys,k])
  }else if(/[\u3400-\u9fff]/.test(k)){
   const a=langPrefix.get(k[0])||new Set();a.add(k.length);langPrefix.set(k[0],a)
  }
 }
 for(const [ch,ls] of langPrefix)langPrefix.set(ch,[...ls].sort((a,b)=>b-a))
 }
 const column=gamePacks[code],words=Array.isArray(column)?column:JSON.parse(column),exact=Object.create(null),patterns=[]
 for(let j=0;j<langKeys.length;j++)if(words[j]!=null)exact[langKeys[j]]=words[j]
 for(const [rx,keys,k] of langPatterns)if(Object.hasOwn(exact,k))patterns.push([rx,keys,exact[k]])
 const book={exact,prefix:langPrefix,patterns}
 langBooks.set(code,book)
 return book
}
function setGameLanguage(code,remember=true){
 const pick=langCode(code)
 if(!pick)return false
 if(pick!==gameLang){
  gameLang=pick;langMemo.clear();langRows.clear();folio.clear()
  if(!langDates.has(pick))langDates.set(pick,new Intl.DateTimeFormat(pick,{month:'short',day:'numeric'}))
  langDate=langDates.get(pick)
  langBook=pick==='zh-Hans'?null:langIndex(pick)
 }
 if(remember&&!ui.drill){try{localStorage.setItem(languageSaveKey,pick)}catch{writable=false}}
 document.documentElement.lang=pick
 document.title=gameText('无人知晓 · 雾港回声')
 const aria='空格暂停，左右回看，按问号查看键盘操作。'
 stage.setAttribute('aria-label',isSourceLang()?'无人知晓，雾港回声。'+aria:document.title+' · '+gameText(aria))
 ime.setAttribute('aria-label',gameText('输入文字'))
 if(window.echoReady){tubeFX.forget();paint()}
 return true
}
function restoreLanguage(){
 let chosen
 try{chosen=localStorage.getItem(languageSaveKey)}catch{}
 setGameLanguage(langCode(new URLSearchParams(location.search).get('lang'))||langCode(chosen)||'zh-Hans',false)
}
function langLookup(s,book){
 if(!book)return
 if(Object.hasOwn(book.exact,s))return book.exact[s]
 if(book.patterns.length&&/\d/.test(s))for(const [rx,keys,target] of book.patterns){
  const match=rx.exec(s)
  if(!match)continue
  const values=Object.create(null)
  keys.forEach((key,i)=>values[key]=match[i+1])
  return target.replace(/\{(\d+)\}/g,(_,i)=>values[i]??'')
 }
}
function langPart(s,i,book){
 const a=book?.prefix.get(s[i]);if(!a)return
 for(const n of a){
  if(i+n>s.length)continue
  const k=s.slice(i,i+n)
  if(Object.hasOwn(book.exact,k))return [book.exact[k],n]
 }
}
const locPunct={'，':', ','。':'. ','？':'?','！':'!','、':', ','：':': ','；':'; ','（':' (','）':')','《':'“','》':'”','「':'“','」':'”','　':'  '}
function langJoin(s){
 let out='',prior=false
 const latin=langLatin()
 for(let i=0;i<s.length;){
  if(/\d/.test(s[i])&&s.includes('月')){
   const date=/^(\d{1,2})月(\d{1,2})日/.exec(s.slice(i))
   if(date){
    const stamp=langLookup(date[0],langBook)??(latin?langDate.format(new Date(1986,+date[1]-1,+date[2])):date[0])
    if(latin&&/[\p{L}\d)]$/u.test(out))out+=' '
    out+=stamp;i+=date[0].length;prior=true;continue
   }
  }
  const match=langPart(s,i,langBook)
  const piece=match?match[0]:latin?locPunct[s[i]]??s[i]:s[i]
  if(latin&&(match||prior)&&/[\p{L}\d%)]$/u.test(out)&&/^[\p{L}\d+]/u.test(piece))out+=' '
  out+=piece;i+=match?match[1]:1;prior=!!match
 }
 return latin?out.replace(/ +([,.!?;:])/g,'$1').replace(/([.,!?;:]) +/g,'$1 ').trimEnd():out
}
// 原件上的字按形状选取。即使出现在提示、确认文字中也不把「请」译成动词再印回证物。
const printedClue=ch=>langBook?'\ue010'+ch+'\ue011':ch
function errandOption(j,ch){
 if(!langBook||j.task!=='改字')return ch
 const gloss=gamePacks._errand[gameLang]?.[ch]||gameText(ch)
 return printedClue(gloss===ch?ch:ch+' · '+gloss)
}
function gameText(value){
 const s=String(value)
 if(!langBook||!/[\u3400-\u9fff]/.test(s))return s
 if(s.includes('\ue010'))return s.split(/\ue010(.*?)\ue011/g).map((x,i)=>i%2?x:gameText(x.replaceAll('\ue010',''))).join('')
 if(langMemo.has(s))return langMemo.get(s)
 const t=langLookup(s,langBook)??radioLogText(s)??langJoin(s)
 if(langMemo.size>8192)langMemo.clear()
 langMemo.set(s,t)
 return t
}
// 已分行的文字不再参与词典匹配。用两种不占格的排字标志区分原生点阵和窄体。
const stampWide='\u2062',stampNarrow='\u2063'
function lineString(s){
 s=String(s)
 return s[0]===stampWide||s[0]===stampNarrow?s.slice(1).normalize('NFC'):gameText(s)
}
// 输入法可能逐个提交音标或谚文字母。只合并显示单元，文本及选区仍指向原来的 UTF-16 位置。
let wordSegmenter
function inputUnits(s){
 if(!langBook||!/[\p{M}\u1100-\u11ff]/u.test(s)||!Intl.Segmenter)return [...s]
 wordSegmenter??=new Intl.Segmenter(undefined,{granularity:'grapheme'})
 return Array.from(wordSegmenter.segment(s),q=>q.segment)
}
function locWidth(t,narrow=false,gap=0){
 if(!narrow)return twZH(t,gap)
 let w=0
 for(const ch of t)w+=thinGlyph(ch).w+gap
 return max(0,w-gap)
}
function tw(s,gap=0){
 if(!langBook)return twZH(s,gap)
 return locWidth(lineString(s),String(s)[0]===stampNarrow,gap)
}
function drawLetterLine(x,y,t,c,gap,narrow){
 if(!narrow)return typeZH(x,y,t,c,gap)
 for(const ch of t){
  const g=thinGlyph(ch)
  for(let i=0;i<g.pts.length;i+=2)p(x+g.pts[i],y+g.pts[i+1],c)
  x+=g.w+gap
 }
 return x
}
function type(x,y,s,c,gap=0,width=0){
 if(!langBook)return typeZH(x,y,s,c,gap)
 if(width>0){
  s=cut(s,width)
  if(gap>0&&tw(s,gap)>width)gap=0
 }
 const t=lineString(s),narrow=String(s)[0]===stampNarrow
 if(t.endsWith('…')&&langCuts.has(t))langHint(x,y,locWidth(t,narrow,gap),12,langCuts.get(t))
 return drawLetterLine(x,y,t,c,gap,narrow)
}
function center(x,y,w,s,c,gap=0){
 if(!langBook)return centerZH(x,y,w,s,c,gap)
 const t=lineString(s)
 if(gap&&locWidth(t,false,gap)>w)gap=0
 const narrow=String(s)[0]===stampNarrow||locWidth(t,false,gap)>w
 const fitted=locWidth(t,narrow,gap)>w?shortLine(t,w,'…',narrow):t
 if(fitted!==t||langCuts.has(t))langHint(x,y,w,12,langCuts.get(t)||t)
 drawLetterLine(x+floor((w-locWidth(fitted,narrow,gap))/2),y,fitted,c,gap,narrow)
}
function right(x,y,s,c,width=0){
 if(!langBook)return rightZH(x,y,s,c)
 if(width>1)s=cut(s,width)
 type(x-tw(s),y,s,c)
}
function shortLine(t,width,mark,narrow){
 let row='',left=width-locWidth(mark,narrow)
 for(const ch of t){
  left-=narrow?thinGlyph(ch).w:glyph(ch).w
  if(left<0)break
  row+=ch
 }
 const out=row.trimEnd()+(width>=locWidth(mark,narrow)?mark:'')
 if(mark&&out!==t)langCuts.set(out,t)
 return out
}
function cut(s,width,mark='…'){
 if(!langBook)return cutZH(s,width,mark)
 const t=lineString(s)
 if(String(s)[0]!==stampNarrow&&twZH(t)<=width)return stampWide+t
 return stampNarrow+(locWidth(t,true)<=width?t:shortLine(t,width,mark,true))
}
// 在拉丁字母的词界和东亚文字的标点位置换行。原文指定的换行在空间允许时保留。
function wrapLocalized(t,w,narrow){
 const rows=[],prefix=narrow?stampNarrow:stampWide
 for(const paragraph of t.split('\n')){
  let row='',width=0,allow=0
  for(const ch of paragraph){
   const add=narrow?thinGlyph(ch).w:glyph(ch).w
   if(!row&&/^[ \t]/.test(ch))continue
   if(/[↑↓←→]/.test(ch)&&!/[↑↓←→0-9]$/.test(row))allow=row.length
   if(/\s/u.test(ch)||(/[\u3000-\u9fff\uac00-\ud7a3]/.test(ch)&&!/[，。！？、；：）》”」』】]/.test(ch)&&!/[（《「『【]$/.test(row)))allow=row.length
   if(row&&width+add>w){
    const at=allow||row.length
    rows.push(prefix+row.slice(0,at).trimEnd())
    row=row.slice(at).trimStart();width=locWidth(row,narrow);allow=0
    if(!row&&/\s/u.test(ch))continue
    if(row&&width+add>w){rows.push(prefix+row);row='';width=0}
   }
   row+=ch;width+=add
   if(/[-—/]/.test(ch))allow=row.length
  }
  rows.push(prefix+row.trimEnd())
 }
 return rows
}
function lines(s,w){return langBook?wrapLocalized(lineString(s),w,false):linesZH(s,w)}
function textRows(s,w,limit=0){
 if(!langBook)return textRowsZH(s,w,limit)
 const t=lineString(s),id=w+'|'+limit+'|'+t
 let rows=langRows.get(id)
 if(!rows){
  rows=wrapLocalized(t,w,false)
  if(limit&&rows.length>limit){
   const small=wrapLocalized(t,w,true)
   if(small.length<rows.length)rows=small
   if(rows.length>limit&&t.includes('\n')){
    const tight=wrapLocalized(t.replaceAll('\n',langLatin()?' ':''),w,true)
    if(tight.length<rows.length)rows=tight
   }
  }
  if(langRows.size>2048)langRows.clear()
  langRows.set(id,rows)
 }
 return rows.slice()
}
// 紧凑的左右栏优先让两侧都显示全称，长文本可用鼠标或键盘焦点看全文。
function twoLineKey(x,y,w,h,label,c,left=false){
 const dy=langLatin()?10:12
 if(h<dy*2)return false
 const t=lineString(label)
 if(locWidth(t,true)<=w-2)return false
 const rows=wrapLocalized(t,w-3,true)
 if(rows.length!==2)return false
 const top=y+max(0,floor((h-12-dy)/2))
 rows.forEach((s,i)=>left?type(x,top+i*dy,s,c):center(x,top+i*dy,w,s,c))
 return true
}
function langPair(x,y,w,a,b,c,d,space=6){
 const left=lineString(a),rightText=lineString(b),room=w-space
 let l=tw(a),r=tw(b)
 if(l+r>room){
  l=locWidth(left,true);r=locWidth(rightText,true)
  if(l+r>room){
   l=min(l,clamp(floor(room*.36),floor(room*l/(l+r)),floor(room*.64)))
   r=room-l
  }
 }
 type(x,y,a,c,0,max(2,room-r))
 right(x+w,y,b,d,max(2,r))
}
const langCuts=new Map(),langHelpAreas=[]
function movedAcrossText(x,y,u,v){
 return langBook&&langHelpAreas.some(r=>inBox(r,x,y)!==inBox(r,u,v))
}
let langHelp=null
function langHint(x,y,w,h,t){
 if(ui.dragging||ui.field||!t||board!==frame)return
 langHelpAreas.push([x,y,w,h])
 const z=ui.focus&&zones.find(z=>z.id===ui.focus)
 if(z?inBox(z.r,x+w/2,y+h/2):inBox([x,y,w,h],ui.mx,ui.my))langHelp={x,y,w,h,t}
}
function showLangHelp(){
 if(!langHelp||ui.field||ui.dragging)return
 const {x,y,w,h,t}=langHelp
 const widest=min(435,max(114,twZH(t))),rows=textRows(stampWide+t,widest,17),height=min(17,rows.length)*14+9
 const u=clamp(6,R(x+w/2-widest/2)-6,460-widest),v=y>height+6?y-height-3:min(264-height,y+h+3)
 box(u+2,v+2,widest+14,height,0x170e1b)
 box(u,v,widest+14,height,0xffedc9);box(u,v,3,height,0xb33929)
 for(let i=0;i<min(rows.length,17);i++)drawLetterLine(u+8,v+4+i*14,rows[i].slice(1),0x352132,0,rows[i][0]===stampNarrow)
}
// 票据小字使用单独画的 5×7 字模（横排按墨迹宽度排版，保留上下重音格）。不缩放原字库。
const condensedFace={
 A:[14,17,17,31,17,17,17],B:[30,17,17,30,17,17,30],C:[14,17,16,16,16,17,14],D:[30,17,17,17,17,17,30],
 E:[31,16,16,30,16,16,31],F:[31,16,16,30,16,16,16],G:[14,17,16,23,17,17,14],H:[17,17,17,31,17,17,17],
 I:[7,2,2,2,2,2,7],J:[7,2,2,2,2,18,12],K:[17,18,20,24,20,18,17],L:[16,16,16,16,16,16,31],
 M:[17,27,21,21,17,17,17],N:[17,17,25,21,19,17,17],O:[14,17,17,17,17,17,14],P:[30,17,17,30,16,16,16],
 Q:[14,17,17,17,21,18,13],R:[30,17,17,30,20,18,17],S:[15,16,16,14,1,1,30],T:[31,4,4,4,4,4,4],
 U:[17,17,17,17,17,17,14],V:[17,17,17,17,17,10,4],W:[17,17,17,21,21,21,10],X:[17,17,10,4,10,17,17],
 Y:[17,17,10,4,4,4,4],Z:[31,1,2,4,8,16,31],
 a:[0,0,14,1,15,9,15],b:[8,8,14,9,9,9,14],c:[0,0,7,8,8,8,7],d:[1,1,7,9,9,9,7],e:[0,0,6,9,15,8,7],
 f:[3,4,4,14,4,4,4],g:[0,0,7,9,9,9,7,1,14],h:[8,8,14,9,9,9,9],i:[1,0,1,1,1,1,1],j:[1,0,1,1,1,1,1,1,2],
 k:[8,8,9,10,12,10,9],l:[2,2,2,2,2,2,1],m:[0,0,26,21,21,21,21],n:[0,0,14,9,9,9,9],o:[0,0,6,9,9,9,6],
 p:[0,0,14,9,9,9,14,8,8],q:[0,0,7,9,9,9,7,1,1],r:[0,0,11,12,8,8,8],s:[0,0,7,8,6,1,14],t:[4,4,14,4,4,4,3],
 u:[0,0,9,9,9,9,7],v:[0,0,17,17,17,10,4],w:[0,0,17,17,21,21,10],x:[0,0,17,10,4,10,17],y:[0,0,9,9,9,9,7,1,14],z:[0,0,15,1,6,8,15],
 0:[6,9,9,9,9,9,6],1:[2,6,2,2,2,2,7],2:[6,9,1,2,4,8,15],3:[14,1,1,6,1,1,14],4:[2,6,10,10,15,2,2],
 5:[15,8,8,14,1,1,14],6:[7,8,8,14,9,9,6],7:[15,1,1,2,2,4,4],8:[6,9,9,6,9,9,6],9:[6,9,9,7,1,1,14],
 '?':[6,9,1,2,4,0,4],'!':[1,1,1,1,1,0,1],':':[0,0,1,0,0,1],';':[0,0,1,0,0,1,1,2],'.':[0,0,0,0,0,0,1],',':[0,0,0,0,0,0,1,2],"'":[1,1],'"':[5,5],
 '/':[1,1,2,2,4,4,8],'-':[0,0,0,7],'+':[0,0,2,7,2],'(':[1,2,2,2,2,2,1],')':[2,1,1,1,1,1,2],'…':[0,0,0,0,0,0,21],'·':[0,0,0,1]
}
// 西里尔字母的独立小号字模。相同字形共用点阵，异形和下伸部另画。
Object.assign(condensedFace,{
 Б:[31,16,16,30,17,17,30],Г:[31,16,16,16,16,16,16],Д:[7,5,5,5,5,9,31,17],
 Ж:[21,21,21,14,21,21,21],З:[14,17,1,6,1,17,14],И:[17,17,19,21,25,17,17],
 Й:[10,4,17,19,21,25,17],Л:[7,9,9,9,9,9,17],П:[31,17,17,17,17,17,17],
 У:[17,17,10,4,4,8,16],Ф:[4,14,21,21,21,14,4],Ц:[18,18,18,18,18,18,31,1],
 Ч:[17,17,17,15,1,1,1],Ш:[21,21,21,21,21,21,31],Щ:[21,21,21,21,21,21,31,1],
 Ъ:[24,8,8,14,9,9,14],Ы:[17,17,17,29,21,21,29],Ь:[8,8,8,14,9,9,14],
 Э:[14,17,1,7,1,17,14],Ю:[18,21,21,29,21,21,18],Я:[15,17,17,15,5,9,17],Є:[14,17,16,28,16,17,14],
 б:[1,6,8,14,9,9,6],в:[0,0,14,9,14,9,14],г:[0,0,15,8,8,8,8],д:[0,0,7,5,5,9,31,17],
 ж:[0,0,21,21,14,21,21],з:[0,0,14,1,6,1,14],и:[0,0,9,11,13,9,9],й:[5,2,0,9,11,13,9],
 к:[0,0,9,10,12,10,9],л:[0,0,7,5,5,5,9],м:[0,0,17,27,21,17,17],н:[0,0,9,9,15,9,9],
 п:[0,0,15,9,9,9,9],т:[0,0,7,2,2,2,2],ф:[4,4,14,21,21,21,14,4,4],ц:[0,0,18,18,18,18,31,1],
 ч:[0,0,9,9,7,1,1],ш:[0,0,21,21,21,21,31],щ:[0,0,21,21,21,21,31,1],
 ъ:[0,0,24,8,14,9,14],ы:[0,0,17,17,29,21,29],ь:[0,0,8,8,14,9,14],
 э:[0,0,14,1,7,1,14],ю:[0,0,18,21,29,21,18],я:[0,0,7,9,7,5,9],є:[0,0,7,8,14,8,7],
 ı:[0,0,1,1,1,1,1],ß:[6,9,9,10,9,9,10],ł:[2,2,3,6,2,2,1],Ł:[8,8,12,24,8,8,15],
 đ:[2,7,2,14,18,18,14],Đ:[14,9,9,29,9,9,14],ø:[0,0,7,11,13,9,14],Ø:[15,19,19,21,25,25,30]
})
for(const [ch,source] of Object.entries({А:'A',В:'B',Е:'E',К:'K',М:'M',Н:'H',О:'O',Р:'P',С:'C',Т:'T',Х:'X',І:'I',а:'a',е:'e',о:'o',р:'p',с:'c',у:'y',х:'x',і:'i'}))condensedFace[ch]=condensedFace[source]
const thinRecords=new Map()
// 单层重音单独留格。越南文多层附标等继续读完整的 12 格字体。
function accentedGlyph(ch){
 const [base,accent,...more]=Array.from(ch.normalize('NFD'))
 if(more.length||!accent||!condensedFace[base])return
 const marks={
  '\u0300':[-1,0,0,1],'\u0301':[1,0,0,1],'\u0302':[-1,1,0,0,1,1],'\u0303':[-1,0,0,1,1,0],
  '\u0304':[-1,0,0,0,1,0],'\u0306':[-1,0,0,1,1,0],'\u0307':[0,0],'\u0308':[-1,0,1,0],
  '\u030a':[-1,0,0,1,1,0],'\u030b':[-1,1,0,0,1,1,2,0],'\u030c':[-1,0,0,1,1,0],
  '\u0326':[0,9,-1,10],'\u0327':[0,9,1,10,0,11,-1,11],'\u0328':[0,9,-1,10,0,11]
 }[accent]
 if(!marks)return
 const g=thinGlyph(base==='i'||base==='і'?'ı':base)
 const width=max(g.w,4),x=floor((width-2)/2),small=base!==base.toUpperCase()
 const pts=g.pts.slice()
 for(let i=0;i<pts.length;i+=2)pts[i]+=floor((width-g.w)/2)
 for(let i=0;i<marks.length;i+=2)pts.push(x+marks[i],marks[i+1]+(small&&marks[i+1]<2?1:0))
 return {pts,w:width}
}
function thinGlyph(ch){
 if(westernForms.has(ch)&&langLatin())return westernForms.get(ch)
 if(thinRecords.has(ch))return thinRecords.get(ch)
 const shape=condensedFace[ch]
 let g
 if(shape){
  const pts=[]
  let left=5,right=0
  for(let y=0;y<shape.length;y++)for(let x=0;x<5;x++)if(shape[y]&(16>>x)){
   pts.push(x,y+2);left=min(left,x);right=max(right,x)
  }
  for(let i=0;i<pts.length;i+=2)pts[i]-=left
  g={pts,w:right-left+2}
 }else if(ch===' ')g={pts:[],w:3}
 else g=accentedGlyph(ch)||glyph(ch)
 thinRecords.set(ch,g)
 return g
}

// 「满」在收音机里是女儿名字的一部分，在水桶旁却表示水量。这封信独立排字，不查单字词条。
function radioLogText(s){
 const m=/^私台收录　(\d+\.\d)　(.)$/u.exec(s)
 if(!m)return
 const i=offshore.findIndex(q=>dialNum(q[2])===m[1]&&q[3]===m[2])
 if(i<0)return
 return gameText('私台收录　').trimEnd()+' '+m[1]+' · '+gamePacks._radio[gameLang][i].trim()
}
function radioLayout(parts,w){
 const wide=parts.map(s=>locWidth(s)),sum=xs=>xs.reduce((a,b)=>a+b,0)
 const narrow=sum(wide)>w,widths=narrow?parts.map(s=>locWidth(s,true)):wide
 const width=sum(widths)
 return {width,widths,narrow}
}
function radioStrip(x,y,w,c,done,step=0){
 const parts=gamePacks._radio[gameLang]
 const {width,widths,narrow}=radioLayout(parts,w)
 let u=x+floor((w-width)/2)
 for(let i=0;i<12;i++){
  const lit=done?done.includes(i):i<step
  if(done&&!lit){
   const a=max(2,min(8,widths[i]-1))
   box(u+floor((widths[i]-a)/2),y+9,a,1,c)
  }else{
   drawLetterLine(u,y,parts[i],lit?c:0x754052,0,narrow)
   if(!done&&lit)lampBloom(u+floor(widths[i]/2),y+5,16,16,0xff7d35,.25)
  }
  u+=widths[i]
 }
}

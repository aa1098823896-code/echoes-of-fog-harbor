// 小满想象中的七年前。只有已经领回的磁带可听，不能从画中取证或改变任何人的经历。
const recordShelf=()=>g.books.filter(i=>openSecrets(i)).sort((a,b)=>a-b)
const tapeLetter=a=>a?.from==='林鹭留音'&&a.route==='district'&&recordShelf().includes(a.ref)
let tapeTake=0
function recallTape(i){
 if(!recordShelf().includes(i))return
 go('archiveTape',{i,t:0,play:!ui.dim,words:false,past:0,take:++tapeTake});fx('press')
}
function windTape(s,t,play=false){
 s.t=clamp(0,t,24);s.words=false;s.play=play&&s.t<24;s.past=s.t;s.take=++tapeTake
}
function listenTape(s){
 if(s.words){s.words=false;s.play=true;if(s.t>=24)windTape(s,0,true)}
 else if(s.play)s.play=false
 else windTape(s,s.t>=24?0:s.t,true)
 fx('press')
}
function shelfStep(s,dir){
 const all=recordShelf(),k=all.indexOf(s.i)+dir
 if(k<0||k>=all.length)return
 const text=s.words
 s.i=all[k];windTape(s,0,!ui.dim&&!text);s.words=text;fx('press')
}
function readBeat(s,n){
 if(s.words){windTape(s,clamp(0,tapeLine(s)+n,3)*6);s.words=true}
 else windTape(s,clamp(0,tapeLine(s)+n,3)*6)
}
const tapeLine=s=>min(3,floor(s.t/6))
function rollTape(s,dt){
 if(!s.play||s.words||ui.ask||ui.down)return false
 s.t=min(24,clockSum(s.t,dt))
 if(s.t>=24){s.play=false;fx('press')}
 return true
}
function sceneNoise(s){
 const rec=fieldRecord[s.i][3],last=s.past??s.t
 if(s.play&&s.t>last&&s.t-last<.4)for(let [at,id,pan] of rec)if(last<at&&s.t>=at)foley(id,pan,0,false,id==='tick'?.99:.84)
 s.past=s.t
}
function playHead(s){
 const head=19+R(s.t/24*442)
 box(17,215,446,14,0x0e0c16)
 const hot=hit('spool',13,210,454,21,'拖动看这句，左右键换句',()=>windTape(s,(ui.mx-19)*24/442),'slider',{nudge:j=>windTape(s,s.t+j*.25)})
 for(let i=0;i<=24;i++){
  let x=19+R(i*442/24)
  box(x,222,1,i%6?3:6,i%6?0x705259:0xdba073)
 }
 box(19,218,443,2,0x634045);box(19,218,head-18,2,0xe05836)
 for(let k=0;k<4;k++){
  let x=19+R(k*442/4)
  box(x,217,3,6,0xffd491)
 }
 panel(head-4,212,9,15,0x171224,0xffefb9,hot?0xd84e31:0xca8e56,0x713933)
 box(head,215,1,9,0x5a343d)
}
const tapeWraps=new Map()
function tapeRows(s,w){
 if(langBook)return textRows(s,w,2)
 const key=w+'#'+s
 if(tapeWraps.has(key))return tapeWraps.get(key)
 let rows=[s],cost=Infinity
 if(tw(s)>w){
  const a=Array.from(s)
  for(let j=1;j<a.length;j++){
   const head=a.slice(0,j).join(''),tail=a.slice(j).join('')
   if(/^[，。！？、：；”」）]/.test(tail)||/[“「（]$/.test(head))continue
   let l=tw(head),r=tw(tail)
   if(max(l,r)>w)continue
   const rank=abs(l-r)+(/[。！？]$/.test(head)?0:/[，、；：]$/.test(head)?29:145)
   if(rank<cost){cost=rank;rows=[head,tail]}
  }
  if(rows.length===1)rows=textRows(s,w,2)
 }
 tapeWraps.set(key,rows);return rows
}
function recordSheet(s,z,story){
 sheetOf(11,9,458,215,0xeeb880,s.i)
 sheetOf(14,6,452,218,0xffe6bb,s.i+1)
 if(langBook)langPair(27,16,423,zero(s.i+1)+'　'+z.title,'林鹭　/　点一句回去看',P.ink,P.coffee)
 else{type(27,16,zero(s.i+1)+'　'+z.title,P.ink,1);right(450,16,'林鹭　/　点一句回去看',P.coffee)}
 box(24,36,432,2,P.coffee)
 for(let j=0;j<4;j++){
  let [sound,words]=story[j],v=42+44*j
  const hot=hit('line'+j,23,v,434,43,words,()=>windTape(s,6*j))
  if(hot||j===tapeLine(s))box(23,v,434,43,hot?0xfcbd7f:0xf9d199)
  micro(29,v+6,'00:'+zero(j*6),P.mark)
  if(langBook&&locWidth(lineString(sound),true)>128)text(29,v+14,sound,128,P.coffee,2,12)
  else type(29,v+18,sound,P.coffee,0,128)
  const lines=tapeRows(words,286)
  if(langBook&&lines.length>2)text(166,v+3,words,286,P.ink,3,12)
  else for(let n=0;n<lines.length;n++)type(166,v+(lines.length===1?15:6)+n*15,lines[n],P.ink)
  dotted(25,v+42,427,P.faint)
 }
}
panels.archiveTape=s=>{
 const z=DIST[s.i],all=recordShelf(),k=all.indexOf(s.i)
 if(k===-1){slip('没拿到这一盒');key('go',330,220,95,22,'回去',back,'red');return}
 const story=fieldRecord[s.i][2],i=tapeLine(s),[sound,words]=story[i]
 box(0,0,480,270,0x211824)
 if(s.words)recordSheet(s,z,story)
 else{
  oldScenes.draw(s.i,ui.dim?i*6+3.2:s.t)
  const h=hit('picture',0,0,480,172,s.play?'暂停这一句':'播放磁带',()=>listenTape(s),'object')
  if(h)corners(3,3,474,165,C.gold,5)
  let w=tw(z.title)+51
  box(10,9,w,19,0x24182c);box(10,9,4,19,0xd8432b)
  micro(19,16,zero(s.i+1),C.gold);type(36,12,z.title,C.white)
  box(0,171,480,2,0x100e1a);box(0,173,480,1,0x88605a)
  const lines=tapeRows(words,371)
  if(langBook&&lines.length>2)text(94,175,words,371,0xffebce,3,12)
  else for(let j=0;j<min(2,lines.length);j++)type(94,(lines.length<2?187:180)+j*15,lines[j],0xffebce)
  type(17,179,'林鹭',C.gold,2,61)
  micro(17,198,'00:'+zero(floor(s.t))+' / 24',C.light)
  box(81,179,1,27,0x86484b)
  const n=tw(sound)+16
  box(471-n,145,n,19,0x211824)
  type(479-n,148,sound,C.gold)
  playHead(s)
 }
 box(0,230,480,40,0x392a35);box(0,230,480,1,0x68434b)
 deckKey('prev',12,238,63,'上盒',k>0?()=>shelfStep(s,-1):null)
 deckKey('next',78,238,63,'下盒',k+1<all.length?()=>shelfStep(s,1):null)
 deckKey('play',146,238,66,s.play?'暂停':s.t>=24?'重放':'播放',()=>listenTape(s),s.t>=24)
 deckKey('restart',215,238,62,'倒带',()=>{windTape(s,0,!ui.dim);fx('press')})
 deckKey('words',280,238,95,s.words?'回到画面':'看原话',()=>{s.words=!s.words;s.play=false;fx('key')})
 deckKey('go',385,238,82,'收好',back,true)
}

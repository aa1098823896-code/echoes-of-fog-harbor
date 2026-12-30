// 结尾可回看每一户，不以清单代替结尾的最后一句。
function aftermathScene(id,t){
 fadeReel[id](t)
}
panels.reelArt=s=>{
 const t=ui.dim?1:ui.t,id=s.id,a=sunsets[id]
 aftermathScene(id,t)
 nightCaption(a[0])
 right(455,154,s.later?'几个月后':'结局录音',C.light)
 text(24,181,a[s.later?3:2],431,C.text,3)
 key('turn',22,236,146,23,s.later?'最后的片段':'几个月后',()=>s.later=!s.later,'charcoal')
 key('go',325,236,130,23,'合上录音',back,'lit')
}
function endingLedger(s){
 ledgerBook();leaveX(434,14)
 const id=g.end,q=sunsets[id],stat=[
  ['接通的住户',crowd()+' / 48'],['办成私事',sideCount()+' / 48'],['跨区串线',pairCount()+' / 12'],['公话检修',kioskDone()+' / 12'],['街区留音',g.books.length+' / 12'],['无名的信',logsAt().length+' / 12'],['追影寄出',chaseDone()+' / 12'],['守约',keptCount()+' / 12'],['留下的物证',artifactsHeld()],['留给你的话',g.memo.length],['旧门牌',fileCount()+' / 17'],['代接存根',signedHours()+' / 12']
 ]
 type(44,35,q[0],P.mark,1)
 for(let i=0;i<stat.length;i++){
  const [a,v]=stat[i],y=49+i*13
  if(i===8&&keptScenes().length)pencil(41,y-1,177,'十秒日常　>',keptScenes().length+' / 48',()=>openMoment(keptScenes()[0],true),'moments',false,P.mark,13)
  else if(i===4&&recordShelf().length)pencil(41,y-1,177,'街区留音　>',v,()=>recallTape(recordShelf()[0]),'shelf',false,P.mark,13)
  else if(i===3)pencil(41,y-1,177,'公话簿　>',v,()=>go('boothbook'),'booths',false,P.mark,13)
  else if(i===7)pencil(41,y-1,177,'回望　>',v,()=>go('pledges'),'pacts',false,P.mark,13)
  else if(i===11&&joinedCount())pencil(41,y-1,177,'换班簿　>',v,reliefBook,'hours',false,P.mark,13)
  else if(i===10)pencil(41,y-1,177,'旧门牌　>',v,()=>oldWall(),'doors',false,P.mark,13)
  else{type(44,y,a,P.ink);right(215,y,String(v),P.blue);dotted(44,y+12,171,P.line)}
 }
 key('go',42,211,86,20,'街坊后来',()=>go('after',{d:g.day}),'red')
 key('trophies',134,211,82,20,'收藏',()=>go('collection'))
 if(homeCarbon())key('reply',256,29,91,23,'信　'+homeCarbon(),openAnswer,'red','重读第零号的信')
 else type(259,34,'几个月后',P.mark,2)
 if(g.real)right(427,34,playLength(g),P.coffee)
 text(259,60,q[3],172,P.ink,6,15)
 dotted(259,153,172,P.faint)
 let rewind=!!g.final
 key('replay',258,164,172,20,rewind?'重接最后一通':'存档与回顾',rewind?finalReplay:()=>go('vault'),'blue')
 key('vault',258,189,79,19,rewind?'存档':'结局原话',rewind?()=>go('vault'):()=>s.page=0)
 key('title',343,189,86,19,'回标题',()=>go('title'))
 key('credits',258,212,171,20,'看完片尾',()=>go('roll',{},true),'red')
}
panels.ending=s=>{
 if(s.page===1)return endingLedger(s)
 const t=ui.dim?1:ui.t
 const a=sunsets[g.end]
 aftermathScene(g.end,t)
 nightCaption(a[0])
 right(455,154,g.summary.line||'离开了值班室',C.light)
 const memo=homeMail()&&['laterMe','thinPage'].includes(g.end)
 text(24,181,memo&&g.end==='thinPage'?'你把那三行一字不落地念给她听。'+homeEcho():a[2],431,C.text,3)
 key('go',327,236,129,23,'几个月后',()=>{s.page=1;if(homeCarbon())openAnswer()},'lit')
 key('after',22,236,93,23,'街坊后来',()=>go('after',{d:g.day}),'flat')
 key('collection',126,236,72,23,'收藏',()=>go('collection'),'flat')
 if(homeMail())key('letter',206,236,88,23,'看家书',()=>openHomeMail(true),'flat')
 else key('title',206,236,88,23,'回标题',()=>go('title'),'flat')
}
panels.after=s=>{
 const d=s.d,c=caseOf(d),r=ROOM[d-1],a=g.decisions[d],j=ERRANDS[d-1],z=g.errands[d-1],b=g.cross[c.district]
 slip('留在城里的人',DIST[c.district].area+' · '+idFor(d-1)+' / '+g.day)
 mugShot(d-1,53,65);if(dailyBar(d-1)){
  const on=hit('glimpse',53,65,66,61,'翻看十秒日常',()=>openMoment(d-1,true))
  box(54,109,18,15,on?P.mark:P.blue);poly(P.light,60,112,60,120,67,116)
 }
 type(131,67,r.name,P.mark,2);type(131,86,r.job,P.ink)
 type(131,106,r.spot,P.coffee)
 const phrase=c.ways[a?.pick??0]
 let m=clamp(startAt(d),a?.d===d?a.m:1090,endAt(d)-1)
 photoClip(54,151,c.lead,d,m,144,54)
 if(a){
  if(hit('inspectPhoto',54,151,144,54,'回访现场',()=>seeChange(d),'object'))corners(54,151,144,54,C.gold)
  key('visit',127,126,76,20,'回访现场',()=>seeChange(d),'blue')
 }
 if(g.day>=2)key('car',50,126,72,20,'同车人',()=>carArchive(district(d),true),'blue')
 const label=['转接','私事','串线','旁注']
 const tab=s.tab||0
 for(let j=0;j<4;j++)key('tab'+j,214+42*j,61,39,21,label[j],()=>s.tab=j,j===tab?'blue':'paper')
 key('stand',382,61,44,21,'报亭',()=>go('newsstand',{d}),'red','到报亭看看街坊后来怎么说')
 let pair=CROSS[c.district],subject=tab===0?c.title:tab===1?j.title:RNAME(pair.from)+'　'+pair.word
 let body=tab===0?(a?phrase.reply+'\n'+phrase.later:'电话没有接起来。\n'+r.recall):tab===1?(z?.good?j.good:j.bad)+'\n'+j.request:(b?.good?pair.other+'\n'+pair.answer:pair.otherEnd)
 if(tab===3){
  const mark=matched(d),kept=sewn(d)
  subject=kept?'小满的旁注　'+threadCount()+' / 48':mark?'少了一针':'空白的背面'
  body=kept?sideLines[d]:mark?'那天把东西放在一块比过，没想好怎么连。':'这天没在剪报背面写字。'
  if(kept)key('pair',218,179,202,23,'看当时连起的两件原件',()=>openThread(d),'ghost')
 }
 if(tab===3)key('sketch',351,86,75,21,'速写本',()=>sketchBook(d-1),'ghost')
 if(tab===0&&a?.guest)key('witness',351,86,75,21,'蓝线存根',()=>go('fellow',{d}),'ghost')
 type(217,91,subject,P.mark);text(217,112,body,208,P.ink,7,14)
 key('prev',50,216,75,20,'上一位',()=>s.d=mod(d-2,g.day)+1)
 key('next',130,216,75,20,'下一位',()=>s.d=d%g.day+1)
 key('jump',218,216,93,20,'下个街区',()=>s.d=areaBase(d)+4>=g.day?1:areaBase(d)+5)
 key('go',323,216,103,20,'回尾声',back,'red')
}
function trophyList(){
 const old=g
 if(!g)g=fresh('normal')
 const list=awards()
 g=old;return list
}
panels.collection=s=>{
 const memory=trophyRoom(),badges=trophyList(),ends=Object.keys(sunsets),tab=!!s.tab
 ledgerBook();leaveX(431,11)
 const list=tab?badges:ends.map(id=>sunsets[id]),seen=tab?memory.awards.length:Object.keys(memory.ending).length
 paperTabs([['end','结局录音'],['badges','纪念物']],tab?'badges':'end',id=>{s.tab=id==='badges';s.pg=s.selected=0})
 let off=turnPages(list.length,7,44,210,s),k=clamp(off,s.selected??off,min(list.length-1,off+6))
 let got=i=>tab?memory.awards.includes(list[i][0]):memory.ending[ends[i]]
 for(let j=off;j<min(off+7,list.length);j++){
  let yes=got(j)
  pencil(43,37+24*(j-off),175,(yes?'· ':'')+idFor(j)+' '+(yes?list[j][0]:tab?list[j][0]:'未接通'),yes?'收录':'',()=>s.selected=j,'folio'+j,j===k,yes?P.mark:P.ink,23)
 }
 right(218,214,seen+' / '+list.length,P.blue)
 const q=list[k],yes=got(k)
 type(259,36,yes||tab?q[0]:'一段没听见的尾声',P.mark,1)
 if(tab||!yes){
  tapeBody(297,64,.31*k,yes?0xad453b:0x604557)
  text(260,143,q[1],169,P.blue,4)
 }else{
  text(260,61,q[2],170,P.ink,5,14)
  dotted(260,135,170,P.faint)
  text(260,144,q[3],170,P.blue,5,14)
 }
 if(!tab&&yes)key('art',257,215,64,18,'重看',()=>go('reelArt',{id:ends[k]}),'blue')
 key('go',324,215,102,18,'合上本子',back,'red')
}
panels.roll=()=>{
 let t=ui.t-ui.turn
 farHarbor(ui.dim?5:t,true)
 shadeBox(0,144,480,126,0x1e1028,.94)
 titleSeal(31,39,0x431737);titleSeal(30,37,0xffefd1)
 center(30,83,155,'雾港回声',0xffd479,5)
 let pairs=[['给每个没能说完一句话的人。','雾港，1986 年秋'],['你接起了 '+crowd()+' 户电话，办成 '+sideCount()+' 件街坊私事。','让 '+pairCount()+' 通错过的电话找到了对方。'],['故事、美术与程序　/　无人知晓','点阵字形　/　缝合像素字体']]
 let a=pairs[min(2,floor(t/4))]
 center(0,167,480,a[0],C.white);center(0,193,480,a[1],C.gold)
 key('go',183,231,116,22,'回到尾声',()=>go('ending',{page:1},true),'flat')
}


// 桌上的翻页名片机和留有两联的口信。检索只翻看已经到过的街区。
function openGuide(d,read=false){
 if(!normal()||d<2||d>g.day||read&&!guidedBy(d))return
 const deck=read?Object.keys(g.folders).map(Number).filter(guidedBy).sort((a,b)=>b-a):[]
 go('guideBox',{d,read,chosen:read?guidedBy(d):0,query:'',pg:read?floor(deck.indexOf(d)/5):0})
}
function guideList(s){
 const terms=langBook?bookTerms(s.query):(s.query||'').trim().split(/\s+/).filter(Boolean)
 const list=[]
 for(let k=s.d-1;k>0;k--){
  let r=ROOM[k-1],c=caseOf(k)
  const labels=RNAME(k-1)+r.job+r.spot+r.about+r.recall+c.title+DIST[r.district].area+c.ids.filter(id=>g.seen[id]).map(id=>F(id).name).join('')+zero(k)+(g.contacts[k-1]?r.number:'')
  const translated=langBook&&terms.length?[RNAME(k-1),r.job,r.spot,r.about,r.recall,c.title,DIST[r.district].area,...c.ids.filter(id=>g.seen[id]).map(id=>F(id).name)].map(gameText).join(' ').toLowerCase():''
  const indexed=translated?searchFold(translated):''
  if(terms.every(z=>labels.includes(z)||indexed.includes(z)))list.push(k)
 }
 return list
}
function wheelBook(s,list){
 const fixed=s.read
 box(6,235,220,24,0x1a101e)
 chamfer(8,18,217,239,5,ink)
 chamfer(9,14,215,240,4,0x6d352c)
 chamfer(11,11,211,236,3,0xb26f46)
 for(let y=0;y<7;y++)box(14,12+y*36,205,34,y%2?0x733d36:0x7f4432)
 box(12,13,209,2,0xf2aa62);box(14,243,206,3,0x42212a)
 panel(20,20,191,23,ink,0xface75,0x47273a,0x975731)
 for(let x of [26,203])screwAt(x,31)
 center(30,25,171,'引 路 人',P.light,2)
 if(!fixed){
  field('guideSearch',21,49,159,21,'姓名、行业、旧物',s.query||'',v=>{s.query=v;s.pg=0;s.chosen=0;s.second=0},()=>{s.pg=0},16)
  key('clear',183,49,28,21,'清',()=>{s.query='';s.pg=0},'charcoal','清空检索')
 }else center(20,55,191,'共收到 '+linkCount()+' 张口信',P.light)
 for(let i=0;i<6;i++)box(27-i,72+i,177+2*i,4,i%2?0xa76447:0xd89251)
 box(17,79,198,137,0x301a25)
 for(let y=85;y<211;y+=6){box(27,y,177,2,0x38202c);box(27,y+2,177,1,0x482535)}
 for(let x of [29,194]){box(x,81,7,133,0x1f1320);box(x+1,82,4,131,0x94614e);box(x+2,82,1,131,0xc49263)}
 for(let j=0;j<2;j++){let x=43+80*j;dotted(x,207,67,0x9f5c45);dotted(x+8,203,52,0x8e4c3e)}
 if(list.length>5)box(71,220,102,22,0xeeb578)
 const off=turnPages(list.length,5,75,222,s,P.ink)
 if(list.length<=5)center(23,226,185,list.length+' 位街坊',C.text)
 list.slice(off,off+5).forEach((k,j)=>{
  const y=80+27*j,active=fixed?s.d===k:s.chosen===k,r=ROOM[k-1],c=caseOf(k),done=!!g.decisions[k]
  const h=hit('friend'+k,20,y,192,26,(fixed?'重读口信　':'认人　')+r.name+'　'+c.title,()=>{
   if(fixed){s.d=k;s.chosen=guidedBy(k);s.first=0}
   else{s.chosen=k;s.second=0}
   fx('press')
  })
  const l=h?16:active?18:21
  sheetOf(l,y,190,24,h?0xffe6b7:active?0xffcf8c:0xedc797,k)
  for(let x of [l+4,l+181]){
   box(x,y+5,5,14,0x4d2628);box(x+1,y+6,2,11,0xbd7654)
   p(x+2,y+6,P.light)
  }
  const selected=fixed?s.d===k:active
  box(l+14,y+3,3,18,selected?P.mark:done?0xb87959:0xce9e71)
  type(l+22,y+6,fixed?RNAME(guidedBy(k)-1):r.name,selected?P.mark:P.ink)
  right(l+175,y+6,cut(fixed?'给'+r.name+'引路':r.spot,103),selected?P.mark:done?P.blue:P.coffee)
  if(!done&&!fixed)micro(l+66,y+9,'?',P.mark)
 })
 if(!list.length)text(42,116,'没翻到。试试上一班的地点、物件或一个字。',151,C.text,5)
 for(let x of [12,212]){
  for(let j=0;j<8;j++){box(x,168+j*4,6,4,0x422132);box(x,168+j*4,4,2,0xc88953)}
 }
}
function guideEmpty(s,z){
 const d=s.d,id=needed(d)
 type(252,63,'找一位见过这件事的人',P.mark)
 text(252,88,z.trace,189,P.ink,3,15)
 dotted(250,139,190,P.faint)
 type(252,148,'带给对方的原件',P.coffee)
 const ready=!!g.seen[id]
 if(ready){
  type(252,169,F(id).name,P.blue)
  key('look',377,164,66,22,'翻看',()=>inspectFact(id),'ghost')
 }else{
  type(252,169,'还没留底',P.coffee)
  key('look',365,164,77,22,'回看',()=>followCue(d,id),'ghost')
 }
 text(251,201,'翻左边的名片。记不起名字，试试搜职业或房间。',192,P.blue,3,14)
}
function followCue(d,id){
 if(g.seen[id])return inspectFact(id)
 if(g.mode==='hard'&&!g.hints[d])return go('replay',{d})
 return jumpEvent(F(id))
}
function guideSlip(s,z,k){
 const d=s.d,r=ROOM[k-1],old=caseOf(k),ok=k===z.by,paid=guidedBy(d),id=needed(d)
 const memo=pickedScene(k-1),p=paid?g.folders[d].kind:g.decisions[k]?.pick??(memo?3:undefined)
 sheetOf(249,50,74,85,0xffefc9,k)
 mugShot(k-1,253,54)
 tapeOn(263,45,31)
 stillTag(k-1,249,119,74)
 type(337,54,r.name,P.mark,2)
 type(337,74,r.job,P.coffee)
 text(337,94,cut(old.title,190),109,P.ink,2,14)
 dotted(250,143,191,P.faint)
 function lineCard(str,col,rows=4){text(250,150,str,195,col,rows,14)}
 if(!ok){
  lineCard(r.recall,P.ink,4)
  key('backToHint',250,215,92,23,'重听线索',()=>{s.chosen=0},'ghost')
  key('go',348,215,96,23,'问问看',()=>{s.chosen=0;tell(r.name+'没见过，再找找。');fx('fail')},'red')
 }else if(p===undefined){
  const film=!!dailyBar(k-1)
  lineCard(film?'找对人了。还不认识？看看那十秒日常，认出一件事，也能跟对方搭上话。':'找对人了。先办妥这位街坊自己的案子，或者按原来的办法找两件证物。',P.blue)
  key('main',250,215,86,23,'回查号台',back)
  key('go',344,215,98,23,film?'先看十秒':'看这桩旧案',()=>film?openMoment(k-1):go('journal',{d:k}),'red')
 }else if(!g.seen[id]){
  lineCard('“'+z.first+'”',P.ink)
  key('files',250,215,86,23,'案卷',()=>go('journal',{d}))
  key('go',344,215,98,23,'找这件东西',()=>followCue(d,id),'red')
 }else if(!s.second&&!paid){
  lineCard('“'+z.voice+'”',P.blue)
  key('past',250,215,83,23,p===3?'看定格':'当时的事',()=>p===3?openMoment(k-1):go('consequence',{d:k}),'ghost')
  key('go',338,215,106,23,'还记得我吗',()=>{s.second=k;fx('mail')},'red')
 }else{
  if(paid&&s.first===k){
   lineCard('“'+z.voice+'”',P.blue)
   key('go',250,215,195,23,'翻到背面',()=>s.first=0,'red')
   return
  }
  const intro=p===3?'提起'+heldMoments[k-1][0]+'，'+r.name+'笑了。\n“还记得啊？我去替你问问。”':z[['kept','printed','boxed'][p]]
  lineCard(intro,P.ink,3)
  type(250,195,paid?['当时由本人私下引见','当时由报社带话','已付 4 元调档费','凭一段日常引见'][p]:guideCost(p),P.mark)
  if(paid){
   key('again',250,215,88,23,'翻到正面',()=>s.first=k,'ghost')
   key('go',344,215,99,23,'读这份剪报',()=>ui.history.at(-1)?.[0]==='directory'&&(ui.history.at(-1)[1].d??g.job)===d?back():go('directory',{d},true),'red')
  }else{
   if(memo&&p!==3)key('memory',250,215,84,23,'提起往事',()=>meetGuide(s,k,true),'blue','记得一段日常，可以不记账请人引见')
   else key('first',250,215,84,23,'前一句',()=>{s.second=0},'ghost')
   key('go',339,215,105,23,'留下口信',()=>meetGuide(s,k,p===3),'red')
  }
 }
}
panels.guideBox=s=>{
 deskWood()
 const list=s.read?Object.keys(g.folders).map(Number).filter(guidedBy).sort((a,b)=>b-a):guideList(s)
 wheelBook(s,list)
 sheetOf(241,21,222,234,0xc18258)
 sheetOf(237,15,220,237,0xf5dfb5)
 const d=s.d,c=caseOf(d),z=registerCues[d]
 box(239,17,215,22,P.blue)
 type(250,22,zero(d)+'　'+(s.read?'口信':'查')+'　'+cut(c.title,110),P.light)
 leaveX(441,9)
 for(let a of [52,135,226]){oval(237,a,4,4,0xb7754a);oval(236,a,3,4,0x472131)}
 if(s.chosen)guideSlip(s,z,s.chosen)
 else guideEmpty(s,z)
}

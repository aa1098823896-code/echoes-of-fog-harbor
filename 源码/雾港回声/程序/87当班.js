// 原铭牌占用的 40 × 15 格。翻开后看已收到的差事，不改显示器内任何位置。
function dutyPlate(){
 let [x,y,w,h]=layout.桌面.铭牌
 const hot=ui.focus==='plate'||inBox([x,y,w,h],ui.mx,ui.my)
 const warn=bellTime()||g.hunger<22||g.sleep<22||g.heat>=8||g.m>=1200&&dueAt(g.day).length
 const shade=ui.dim?0:sin(ui.t*3.5)
 const edge=warn?0xda4124:0xa25c33
 box(x,y+1,w,h-1,0x1e131f);box(x+1,y+1,w-2,h-2,0xba7451)
 box(x+2,y+1,w-4,h-3,hot?0xffedaf:0xfcc47b)
 box(x+2,y+1,w-4,1,0xffe1a2);box(x+2,y+13,w-4,1,0xa46746)
 type(x+4,y+1,'当班',hot?P.mark:0x4c252a,0,25)
 box(x+29,y+2,1,11,0xc4814e);box(x+30,y+2,1,11,0xffda9e)
 oval(x+34,y+7,3,4,0x632d2d);oval(x+34,y+7,2,3,edge)
 if(ui.on){
  oval(x+34,y+7,2,2,warn?mix(0xf85223,0xffcf45,.5+.42*shade):0xe8873b)
  box(x+33,y+5,2,2,0xffebab)
 }
}
function pointToWork(ep){
 if(g.mode==='hard'&&!g.hints[g.day]||ui.review||ui.quad||!ui.on||ui.page!=='watch')return
 // 动静暂停时提示看哪一路。不会替玩家切换或点中物件。
 if(!ui.playing){
  const q=FACTS.find(a=>a.day===g.day&&!g.seen[a.id]&&anytime(g.m,a)&&a.cam!==ep.cam)
  if(q&&!available(g.day,g.m,ep.cam)){
   const z=zones.find(z=>z.id==='cam'+(q.cam-areaBase(g.day)))
   if(z&&!ui.focus&&!inBox(z.r,ui.mx,ui.my)){
    const c=ui.dim?C.gold:mix(C.gold,0xeb6d31,.5+.4*sin(ui.t*3.2))
    corners(...z.r,c,4)
    if(!ui.hint&&ui.t%9<4)ui.hint=feedName(q.cam)+'有动静，点右边小窗'
   }
   return
  }
 }
 if(!ui.hint&&g.day<=4&&ui.t-ui.turn>4&&ui.t-ui.turn<12&&g.m<465)ui.hint='点「当班」看下一步和时限'
}
function slotBoard(){
 deskWood()
 const x=11,y=12
 chamfer(x+4,y+5,222,245,6,0x170e19)
 chamfer(x,y,222,245,5,0x110f1c)
 chamfer(x+1,y+1,220,242,4,0xa48a73)
 chamfer(x+2,y+2,218,240,4,0x6d5360)
 chamfer(x+3,y+4,216,237,4,0x352e42)
 chamfer(x+4,y+5,214,234,3,0x4c4457)
 box(17,40,210,208,0x241f32)
 box(19,40,206,207,0x282439)
 box(21,42,202,202,0x2f2b42)
 box(22,174,200,2,0x1c192c);box(22,176,200,1,0x695b63)
 for(let [u,v] of [[21,25],[221,25],[21,246],[221,246]]){
  oval(u,v,3,3,0x151221);oval(u-1,v-1,2,2,0xb99271);line(u-2,v,u+1,v-2,0x624050);p(u-2,v-2,0xffcb87)
 }
 for(let i=0;i<74;i++){let u=ri(20,219),v=ri(18,244);box(u,v,ri(1,4),1,mix(read(u,v),0xc5b49e,.103))}
}
function incomingSheet(s,act){
 const d=g.day,c=caseOf(d),r=ROOM[c.lead],p=act.p
 type(30,22,'第 '+zero(d)+' 班',C.gold,0,78)
 right(211,22,date(d)+'  '+hm(g.m),C.text,98)
 sheetOf(24,43,196,128,0xffe6b9,d)
 box(29,47,70,80,0xb98767);box(30,47,68,78,0x6d4441)
 mugShot(c.lead,31,48);tapeOn(28,42,28);tapeOn(81,119,22)
 let show=hit('who',29,47,70,80,'认认'+r.name,()=>openPerson(c.lead),'object')
 if(show)corners(29,47,70,80,P.mark,4)
 type(107,51,c.title,P.mark,1,105)
 dotted(107,69,105,P.faint)
 const short=langBook&&locWidth(lineString(r.name),true)+locWidth(lineString(r.spot),true)>100
 if(short){type(107,71,r.name,P.ink,0,106);type(107,84,r.spot,P.blue,0,106)}
 else if(langBook)langPair(107,75,106,r.name,r.spot,P.ink,P.blue)
 else{type(107,75,r.name,P.ink);right(213,75,r.spot,P.blue)}
 const count='留底 '+found(d).length+' / 3',status=p===5?(langBook?'已接通':'接通'):p===0?'未接':'调查中',color=p===5?P.blue:P.mark
 if(langBook)langPair(107,short?98:95,105,count,status,P.coffee,color,4)
 else{type(107,95,count,P.coffee);right(212,95,status,color)}
 if(p===5){type(106,112,cut(c.ways[g.decisions[d].pick].text,108),P.ink)}
 else if(g.folders[d])type(107,112,'电话 '+r.number,P.blue,0,107)
 else micro(108,114,'HZ  /  '+zero(d)+'     1986',P.coffee)
 dotted(30,129,182,P.faint)
 text(31,132,act.line,183,P.ink,3,13)
 const names=['留底','查号','求证','复原','接线']
 box(47,186,153,3,0x151323);box(47,187,152,1,0x978375)
 for(let [i,n] of names.entries()){
  let a=46+i*38
  oval(a,187,7,7,0x433341);oval(a,186,7,7,0x71605f)
  oval(a,186,6,6,0x1a172a)
  if(i<p){oval(a,186,5,5,0xda512b);tickMark(a-3,186,0xffebad,6)}
  else if(i===p){oval(a,186,4,4,0xb05425);oval(a,185,3,3,0xffcc54);box(a-1,183,2,2,0xffefb5)}
  else oval(a,186,3,3,0x483344)
  const tip=['看当日的回放','查看查号台','给'+r.name+'打电话','看复原台','看接线去向'][i]
  const reopen=[()=>go('replay',{d}),()=>go('directory',{d}),()=>talkTo(d),()=>openPuzzle(d),()=>openWire(d)]
  const on=i<=p&&hit('lamp'+i,a-17,178,34,33,i===p?act.verb:tip,i===p?act.next:reopen[i])
  if(on)corners(a-17,178,34,33,C.gold,3)
  const ink=on||i===p?C.gold:i<p?C.text:0xc8bac3
  if(!langBook||!twoLineKey(a-18,193,36,21,n,ink))center(a-18,196,36,n,ink)
 }
 key('journal',27,216,64,24,'看案卷',()=>go('journal',{d}),'charcoal')
 key('go',96,216,120,24,act.verb,act.next,'lit')
}
function workList(s,rows,old){
 sheetOf(251,10,207,240,0xc28758,15)
 sheetOf(246,14,213,239,0x9c5c48,12)
 sheetOf(242,17,221,236,0xffebc6,g.day)
 for(let i=0;i<12;i++){let a=251+15*i;oval(a,20,2,2,0x9e7159);oval(a,19,2,2,0x432b30)}
 leaveX(435,11)
 key('due',252,29,84,20,'有期限 '+rows.length,()=>{s.old=false;s.pg=0},s.old?'paper':'red')
 key('old',340,29,84,20,'漏接 '+old.length,()=>{s.old=true;s.pg=0},s.old?'blue':'paper')
 const list=s.old?old:rows,last=max(0,Math.ceil(list.length/5)-1)
 const pg=s.pg=clamp(0,s.pg||0,last)
 const count=list.slice(pg*5,pg*5+5).length
 if(count)counterStamp(count)
 if(!list.length){
  const a=s.old?'之前的线路都已接过。':'暂时没人等你答复。'
  const b=s.old?'办过的案子可以从案卷里按日回访。':'信封里有街坊的消息。去阁楼看看，再决定什么时候交班。'
  type(260,69,a,P.blue,0,187)
  text(260,91,b,188,P.ink,3,15)
  if(!s.old)key('letters',257,137,187,21,'去看门口的信',()=>go('mail'),'ghost')
 }else list.slice(pg*5,pg*5+5).forEach((a,i)=>{
  const x=252,y=54+i*21,soon=a.due===g.day,late=soon&&a.cost>=endAt(g.day)-g.m,tip=a.kind+'　'+a.label
  const hover=hit(a.id,x,y,201,21,tip,a.fn)
  if(hover)box(x,y,201,20,0xf6c997)
  const width=langBook?min(73,max(34,locWidth(lineString(a.kind),true)+4)):34
  box(x+1,y+2,width,16,soon?P.mark:s.old?P.blue:0x967054)
  center(x+1,y+4,width,a.kind,P.light)
  const last=s.old?a.tail:late?'来不及':soon?'本班':postDate(a.due)
  if(langBook)langPair(x+width+6,y+4,192-width,a.label,last,hover?P.mark:P.ink,soon?P.mark:P.coffee)
  else{
   type(x+40,y+4,cut(a.label,95),hover?P.mark:P.ink)
   right(x+198,y+4,last,soon?P.mark:P.coffee)
  }
  dotted(x+width+4,y+20,195-width,P.line)
 })
 if(s.old&&list.length){
  if(last){
   key('prev',252,162,45,18,'上页',pg?()=>s.pg--:null)
   center(297,165,110,(pg+1)+' / '+(last+1),P.coffee)
   key('next',407,162,45,18,'下页',pg<last?()=>s.pg++:null)
  }else center(252,165,200,'补接一条，少领六元',P.coffee)
 }else if(!s.old&&rows.length){
  const n=rows.filter(a=>a.due===g.day).length
  center(252,165,200,n?'交班后会错过 '+n+' 件':'最迟在所写日期交班前答复',n?P.mark:P.coffee)
 }
}
function shiftBudget(){
 const b=nightBill(),danger=b.critical||b.damage||b.check||b.debt
 box(251,183,202,1,P.ink);box(251,185,202,1,P.line)
 const left=b.debt?'欠 '+b.debt:'余 '+b.cash
 const y=189
 type(253,y,'现有 '+g.purse,P.ink,0,63)
 center(319,y,66,'房租 '+b.fee,P.coffee)
 right(451,y,left+' 元',b.debt?P.mark:P.blue,64)
 const checks=[]
 if(b.damage)checks.push(b.critical==='ill'?'健康将耗尽':'健康减 '+b.damage)
 if(b.check)checks.push(g.loss>=2?'第三次稽查':b.charge?'稽查扣 '+b.charge+' 元':'稽查一次')
 const tip=checks.join('，')||(b.critical==='rent'?'欠租将超过 69 元':b.debt?'钱不够付清，去工牌接活':g.arrears?'一并还欠租 '+g.arrears+' 元':!g.today.food?'灶上还有一碗免费热粥':'现在交班，结余如上')
 center(251,205,201,tip,danger?P.mark:P.blue)
 key('job',251,222,59,22,'接活',()=>go('job'))
 const act=b.check&&(b.critical!=='ill')
 key('care',313,222,59,22,act?'外出':'歇会儿',()=>go(act?'city':'life'))
 key('off',376,222,77,22,'交班',closeDay,'red')
}
panels.duty=s=>{
 slotBoard()
 incomingSheet(s,shiftAction())
 workList(s,shiftSlips(),looseEnds())
 shiftBudget()
}
// 纸面留白的旧邮戳。水纹和港标用褪色的红印油，记下当日线路及日期。
function counterStamp(n){
 const rule=0xe3c599
 for(let i=n;i<5;i++){
  const y=54+i*21
  dotted(290,y+20,161,rule)
  line(253,y+20,282,y+20,rule)
 }
 if(n>2)return
 const x=407,y=128,c=0xdd9975,l=0xe3aa80,base=0xffebc6
 for(let r of [27,26,23]){
  for(let i=0;i<240;i++){
   let u=i*PI/120
   if(r===23&&abs(sin(u))<.28)continue
   p(x+cos(u)*r,y+sin(u)*r,r===26?l:c)
  }
 }
 for(let i=-2;i<3;i++)for(let j=0;j<119;j++){
  let a=262+j,b=y+i*5.5+sin((j+6)*.108)*2.9
  if(i===-2&&j<45||i===2&&j<21||i===0&&j<6)continue
  p(a,b,i%2?l:c)
 }
 box(x-26,y-6,53,13,base)
 line(x-26,y-6,x+26,y-6,c);line(x-26,y+6,x+26,y+6,c)
 let a=g.day+2
 center(x-25,y-6,51,(a>30?'10':'09')+'·'+zero(a>30?a-30:a),c)
 for(let i=0;i<2;i++){
  const a=x+(i?-14:7)
  path(l,a,y-16,a+2,y-14,a+5,y-16)
 }
 poly(c,x-5,y-8,x-3,y-16,x+3,y-16,x+5,y-8)
 path(l,x-6,y-16,x+6,y-16,x,y-21,x-6,y-16)
 box(x-1,y-17,3,4,base);box(x-2,y-10,2,1,base)
 line(x-7,y-8,x+7,y-8,c)
 micro(x-12,y+10,'HZ '+zero(g.day),c)
 path(c,x-9,y+17,x-4,y+19,x+4,y+19,x+8,y+17)
 for(let i=0;i<420;i++){
  let u=ri(x-30,x+28),v=ri(y-28,y+27)
  if(read(u,v)===c||read(u,v)===l)p(u,v,base)
 }
}

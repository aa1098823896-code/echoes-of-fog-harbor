// 回线时把转盘搁在一旁。同一幅 250 × 173 原格，右边的纸留给讲话的人。
function callShell(s,x,y){
 const c=s.line
 const t=ui.dim?9:ui.t-(s.began??0)
 const glance=ui.dim?22:s.glance==null?22:ui.t-s.glance
 const b=blindRoom(c),v=b?null:studio.liveLine(c,t,glance)
 const muted=b||v.black
 const a=v?.wire,ring=muted?t<1.17:!a?.off
 const pickTime=muted?1.52:(a?.arrive??0)+1.21
 const waiting=t<pickTime
 const copper=0x9a503f,caseDark=0x211321
 panel(x-9,y-24,268,213,0x120e19,0xce9866,0x573945,0x301b2c)
 box(x-7,y-22,264,206,0x251c2a)
 panel(x-3,y-3,256,179,caseDark,0x0c0914,0x0d0a12,0xb37350)
 if(!muted){
  blit(v.image,250,x,y,250,173)
  if(!ui.dim&&ring&&s.noise!==floor(t/1.33)){
   if(s.noise!==-1)fx('ring');s.noise=floor(t/1.33)
  }
  if(!ring&&!s.clack){
   s.clack=true
   if(!ui.dim)foley('wood',-.26,0,true,.85)
  }
 }else{
  box(x,y,250,173,0x201729)
  for(let j=0;j<250;j+=5){
   box(x+j,y,1,173,j%4?0x2b2033:0x1a1123)
   box(x+j,y+89,1,1,0xa76762)
  }
  redLetter(x+73,y+39,true)
  center(x,y+108,250,'留白　只接听话音',C.text)
  center(x,y+126,250,'07:24 以后再开画面',C.gold)
 }
 const lit=muted?C.dim:ring?(a.ring?C.gold:C.rust):waiting?C.gold:C.red
 oval(x+6,y-13,4,4,C.black);oval(x+6,y-13,3,3,lit);p(x+5,y-14,C.light)
 type(x+16,y-19,muted?'守约':ring?'响铃':waiting?'摘机':langBook?'已接通':'接通',lit)
 box(x+47,y-18,1,10,copper)
 type(x+54,y-19,ROOM[c].spot,C.text)
 right(x+247,y-19,s.no+'  '+hm(g.m),C.gold)
 for(let i=0;i<25;i++)box(x+i*10,y+179,7,2,0x21101a)
 const active=s.swap&&answeredRoom(c)
 let hot=''
 if(s.swap&&!active&&!muted&&!waiting){
  detailsOf(c).forEach(([a,b,w,h,n],k)=>{
   if(hit('pickHere'+k,x+a,y+b,w,h,'指给'+RNAME(c)+'看　'+n,()=>sayWhat(s,k),'object')){
    corners(x+a,y+b,w,h,C.gold,6);hot=n
   }else if(ui.inspect||s.miss!=null||g.mode!=='hard')corners(x+a,y+b,w,h,s.miss===k?C.rust:C.white,3)
  })
 }
 panel(x-8,218,266,45,caseDark,0x9c6455,0x4a2f37,0x1d1120)
 box(x-5,220,260,18,0x211a27)
 for(let j=0;j<12;j++){
  const h=R(1+(waiting?ring&&a?.ring?4*abs(sin(t*21+j)):0:ui.dim?j%4:5*abs(sin(j*.48+ui.t*2.32)*cos(j*.37-ui.t*4))))
  box(x+4+j*3,229-h,2,2*h,j>8?C.red:C.gold)
 }
 let msg=waiting?(muted?'等待接听　没有画面':!ring?'听筒离开了挂钩':a?.walk?'有人朝电话走来':t>(a?.arrive||0)?'有人伸手来接':'电话那边传来回铃声'):muted?'这一段没有画面':s.swap?active?(joinedBy(floor(c/4))?'换班簿上有这条街的名字':'可以把你选的物件给对方看'):hot?'指给对方看　'+hot:'点画面里的一处回应':g.listened[c+1]?joinedBy(floor(c/4))?'这条街已有人答应替班':'借一双眼，问问你的阁楼':'从右边挑一件给对方念'
 type(x+49,222,msg,C.text)
 key('hang',x-4,240,47,20,'挂断',()=>hangUp(s),'flat')
 key('booths',x+46,240,64,20,'公话簿',()=>go('boothbook'),'flat')
 if(waiting){
  return {c,t,pickTime,a,ring,muted}
 }
 if(ui.focus==='pickup')ui.focus=''
 key('exchange',x+113,240,141,20,s.swap?'回到正题':answeredRoom(c)?'再接回线':'借一双眼',()=>exchangeAsk(s),!s.swap&&g.listened[c+1]&&!muted?'lit':'charcoal','请对方认认阁楼里的旧东西')
}
function inCall(s){
 const c=s.line,r=ROOM[c],d=c+1,i=floor(c/4),q=caseOf(d)
 const link=callShell(s,13,34)
 const x=288,w=176
 sheetOf(280,18,193,239,0xa96347,c)
 sheetOf(275,12,195,241,0xffe3ac,c)
 spiralAt(278,23,217)
 leaveX(449,4)
 mugShot(c,287,23);tapeOn(303,18)
 type(364,29,r.name,P.mark,2)
 type(364,49,r.job,P.coffee)
 box(364,65,87,1,P.line)
 key('bio',360,73,92,20,'住户资料',()=>openPerson(c))
 dotted(x,105,w,P.coffee)
 if(link)return lineDrawing(s,link,x,w)
 if(s.swap&&!blindRoom(c)){
  if(!answeredRoom(c)){
   type(x,115,'借一双眼',P.mark,1)
   text(x,137,'“'+otherSide[c][1]+'”',w,P.blue,4)
   if(s.miss!=null)text(x,201,'“'+detailsOf(c)[s.miss][4]+'？再找找。”',w,P.mark,2)
   else text(x,201,'从左边的屋子里指出来。',w,P.coffee,2)
   return
  }
  text(x,115,'“'+otherSide[c][2]+'”',w,P.blue,4)
  text(x,176,joinedBy(i)?RNAME(joinedBy(i).c)+'认出了阁楼里的'+borrowed[i][0]+'。':'拉开回线，让对方看见你选的那一角。',w,P.coffee,3,13)
  key('go',x,221,w,21,joinedBy(i)?'看换班簿':'指给对方看',()=>openReturn(c),'red')
  return
 }
 if(g.decisions[d]||s.chat){
  const msg=s.chat||q.ways[g.decisions[d].pick][g.day>d?'later':'reply']
  text(x,116,msg,w,P.blue,6)
  key('aside',285,219,83,21,s.chat?'回到正题':'聊聊过去',()=>s.chat=s.chat?null:r.recall)
  key('go',372,219,89,21,currentVerb(d),()=>stepInto(d),'red')
 }else if(!g.folders[d]){
  text(x,120,'“先把登记核清。有熟人引见也成。你去查号台问。”',w,P.ink,5)
  key('go',358,218,103,21,'查登记',()=>go('directory',{d}),'red')
 }else if(g.listened[d]){
  text(x,116,'“'+q.reply+'”',w,P.blue,6)
  key('aside',286,219,81,21,'多问一句',()=>s.chat=r.recall)
  key('go',371,219,90,21,currentVerb(d),()=>stepInto(d),'red')
 }else{
  text(x,112,'“'+q.ask[0]+'”',w,P.ink,3,14)
  if(s.bad)type(x,157,'“不是这个。再想想。”',P.mark)
  else type(x,157,'把一件东西念给对方听',P.coffee)
  q.ids.forEach((n,k)=>{
   const f=F(n),yes=g.seen[n]
   pencil(x-2,174+k*23,w,yes?f.name:'回放寻找',yes?'出示':ROOM[f.cam].spot,()=>testify(s,d,n),'show'+k,s.bad===n+1,yes?P.blue:P.coffee,23)
  })
 }
}

// 值班员笔记里的两栋房子。应答前只画线、响铃和现时看到的动作，接起以后才出现谈话。
// 跳过只跨过这段动画，不改变墙上的钟、证物、人物关系或消耗。
function lineDrawing(s,{c,t,a,pickTime,ring,muted},x,w){
 const b=P.blue,k=P.coffee,l=P.line,r=P.mark
 const alt=c%4,H=182
 const lit=ring&&(!muted?a?.ring:mod(t,1.33)<.55)
 const bar=(u,y,m,h=1,z=b)=>box(u,y,m,h,z)
 type(x,114,'呼叫　'+s.no,P.ink)
 right(x+w,114,muted?'只接话音':ring?'等待摘机':'接通中',P.mark)
 // 河岸与阁楼
 bar(x+5,H,47);bar(x+119,H,51)
 for(let i=0;i<15;i++){
  let u=343+mod(i*27,58),y=H+mod(i*8,7)
  bar(u,y,3+mod(7*i,6),1,l)
 }
 const peak=149
 path(b,296,H,296,163,313,peak,330,163,330,H)
 path(b,292,165,313,peak-3,334,165)
 bar(308,161,10,9);bar(309,162,8,7,0xffd68b);bar(313,162,1,7);bar(309,165,8)
 bar(320,169,6,13);bar(322,172,1,5,P.paper)
 for(let i=0;i<6;i++)line(298+i*2,164,298+i*2,166+i,b)
 line(301,158,301,148,b);bar(300,147,5,2);bar(304,149,1,6)
 // 每家由房檐、塔尖、厂房或门廊区别。
 let e=154-alt*3
 if(muted){
  path(k,413,H,413,151,448,151,448,H)
  bar(412,149,38,3,k)
  for(let j=0;j<12;j++)line(414+j*3,153,414+j*3,179+mod(j,2),k)
 }else{
  if(alt===0||alt===2){
   path(b,412,e,430,e-10,449,e,412,e);bar(414,e+2,33)
   if(alt===2)for(let u of [417,442])bar(u,e+4,1,H-e-4)
  }else if(alt===1){
   path(b,429,e,429,e-8,439,e-8,439,e);bar(427,e-10,15);bar(434,e-15,1,5)
  }else{
   path(b,411,e,423,e-7,423,e,435,e-7,435,e,447,e-7,447,e)
  }
  bar(412,e,36);bar(413,e,1,H-e);bar(447,e,1,H-e)
  for(let j=0;j<6;j++){
   const u=419+9*(j%3),y=e+6+10*floor(j/3)
   bar(u,y,5,7);bar(u+1,y+1,3,5,j===4&&(!ring||lit)?r:P.paper)
  }
  if(!ring||lit)for(let j=-1;j<=1;j++)line(451,160+j*3,456,160+j*6,r)
 }
 // 两根旧线杆。墨点沿同一条垂弧来回，听筒到耳边时到达对面。
 const pole=(u,y)=>{
  bar(u-1,y,2,H-y,k);bar(u-5,y+1,11,1,k);bar(u-5,y+5,11,1,k)
  for(let v of [-4,4])bar(u+v,y-1,1,2,k)
 }
 pole(348,137);pole(396,141)
 for(let i of [0,4]){
  wire(331,160+i,348,138+i,3,k);wire(348,138+i,396,142+i,6,k);wire(396,142+i,412,154+i,3,k)
 }
 const f=ring?mod(t*.96,1):1
 oval(348+48*f,138+4*f+24*f*(1-f),2,2,r)
 center(289,191,47,'阁楼',k)
 center(396,191,68,muted?'封帘':ROOM[c].spot,k)
 key('pickup',x,219,w,21,'直接接通',()=>{
  s.began=ui.t-pickTime-.05
  ui.focus=''
 },'red','跳过摘机动作，直接通话')
}


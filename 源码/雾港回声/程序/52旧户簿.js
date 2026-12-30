// 门牌和案卷各有自己的纸张。图中可以挑一个街区，图下按门牌号翻信。
// 街区中心和四个住址都是实打实的原格。海上断线用虚线，查清的地方才有红绳。
const boroughPins=[
 [69,163],[80,106],[43,72],[107,55],[146,96],[133,144],
 [183,166],[199,74],[233,124],[172,43],[229,42],[251,177]
]
function oldChart(z){
 let a=ledgerLine(z.i)||blankLine()
 const W=0xffd690,red=0xd43728,land=0xd49c68,blue=0x505481,ink1=0x502a36
 const dot=c=>{let [x,y]=boroughPins[floor(c/4)];return [x+[0,-14,13,9][c%4],y+[-13,-2,-5,10][c%4]]}
 panel(17,26,263,184,ink,0xd18248,0x6c3940,0x4e2835)
 box(21,30,255,176,blue)
 windowTo(21,30,255,176)
 seed=434
 for(let i=0;i<800;i++){
  let x=ri(21,272),y=ri(29,204)
  box(x,y,ri(1,13),1,pick([0x696595,0x655b81,0x46416c,0x433f6b]))
 }
 const peninsula=[8,20,160,24,147,45,156,60,141,73,157,88,156,109,132,119,108,114,102,144,75,145,85,164,68,178,46,159,32,116,13,118]
 const east=[159,12,290,14,290,172,266,173,247,147,218,144,207,126,219,109,189,92,172,101,169,83,181,69,157,57,174,46]
 const docks=[137,122,163,110,185,111,181,130,200,133,211,158,199,186,158,180,163,160,116,160,111,142]
 const island=[217,162,239,152,272,172,267,210,232,203,210,172]
 for(let landPts of [peninsula,east,docks,island]){
  for(let t=3;t>=0;t--)poly([land,0xf0c97c,0x352c5b,0x938f9a][t],...landPts.map((v,j)=>v+(j%2?t:0)))
 }
 for(let j=0;j<470;j++){
  let x=ri(22,272),y=ri(32,202)
  if(read(x,y)!==land)continue
  let c=pick([0xc9875b,0xb6785b,0xb86f4c,0xdcb271])
  box(x,y,ri(2,7),ri(2,6),c)
  if(y<50){path(0x9c5c49,x-3,y,x,y-5,x+4,y);path(0xffd987,x-1,y-4,x,y-5,x+2,y-2)}
 }
 for(let j=0;j<2;j++)for(let i=38;i<278;i+=28)for(let y=34;y<=206;y+=3){if(!j)p(i,y,0xf8b973);else if(y<=192&&i<202)p(y+46,i,0xffc46f)}
 for(let [i,j] of [[0,1],[1,3],[3,2],[3,4],[3,9],[1,2],[1,4],[5,4],[4,7],[6,5],[6,8],[7,9],[8,7],[8,11],[10,7],[9,10],[6,11],[3,7],[5,1]]){
  let [x,y]=boroughPins[i],[u,v]=boroughPins[j]
  for(let k of [-2,2,1,0,-1])line(x,y+k,u,v+k,abs(k)>1?0x905047:W)
  if(i===3||i===7)for(let f=0;f<1;f+=.06)p(x+(u-x)*f,y+(v-y)*f,ink1)
 }
 for(let i=0;i<5;i++){
  let x=ri(92,125),y=ri(172,200)
  poly(W,x-6,y,x+7,y,x+4,y+3,x-4,y+3);box(x,y-5,1,6,ink);box(x-3,y-4,3,3,red)
 }
 for(let j=0;j<12;j++){
  let [x,y]=boroughPins[j],can=j<=district(g.day)
  for(let k=0;k<4;k++){
   const [u,v]=dot(4*j+k)
   box(u-3,v-2,7,5,can?ink1:0x985753);box(u-2,v-1,5,2,W)
   poly(can?red:0xb3694e,u-4,v-2,u+4,v-2,u,v-5)
  }
 }
 const bright=z.anchors.map(([c])=>floor(c/4))
 for(let e of census){
  if(!namedLine(e.i)&&!(z.i===e.i&&a.pins.every(Boolean)))continue
  const [[x,y],[u,v]]=e.anchors.map(([c])=>dot(c))
  const tone=z.i===e.i?0xfff6b6:ledgerLine(e.i)?.choice===2?0x543344:red
  const mx=R((x+u)/2)+6,my=R((y+v)/2)+10
  path(0x44172a,x,y+1,mx,my+1,u,v+1);path(tone,x,y,mx,my,u,v)
  for(let [m,n] of [[x,y],[u,v]]){
   oval(m,n+1,3,3,0x622333);oval(m,n-1,3,3,tone);box(m-1,n-3,2,2,W)
  }
 }
 for(let j=0;j<12;j++){
  let [x,y]=boroughPins[j],active=bright.includes(j)&&openedLine(z.i)
  let next=census.filter(w=>openedLine(w.i)&&w.anchors.some(([c])=>floor(c/4)===j))
  let u=next.find(w=>w.i>z.i&&!namedLine(w.i))||next.find(w=>!namedLine(w.i))||next[0]
  const hot=hit('area'+j,x-13,y-10,26,20,DIST[j].area,u?()=>{ui.s.i=u.i;ui.focus=''}:null)
  if(hot)corners(x-13,y-10,26,20,W)
  oval(x,y,10,9,ink1);oval(x,y-1,9,8,hot?0xeb5a36:active?red:0x312638)
  micro(x-4,y-3,idFor(j),active||hot?C.white:0xd5ad8c)
  if(active){box(x-6,y+6,12,1,W);box(x-2,y-12,5,2,W)}
 }
 let shownB=boroughPins.findIndex(([x,y])=>abs(x-ui.mx)<13&&abs(y-ui.my)<10)
 const name=shownB>=0&&shownB<=district(g.day)?DIST[shownB].area:'雾港　旧线'
 box(26,184,tw(name)+10,18,0x3b273c)
 type(31,187,name,C.gold)
 windowTo()
}
function censusIndex(s){
 box(14,214,451,44,0x160f20);box(16,213,447,1,0xc37a56)
 for(let i=0;i<17;i++){
  let x=19+26*i,y=s.i===i?212:218,on=openedLine(i),done=namedLine(i),frame=ledgerLine(i)?.frame!=null
  let hot=hit('slip'+i,x,y,24,36,on?census[i].title:date(census[i].day)+' 送到',()=>{s.i=i;ui.focus=''})
  let color=hot?C.gold:s.i===i?P.light:on?0xc1815a:0x5a3e48
  box(x,y+1,24,37,0x372032);box(x+1,y,22,36,color);box(x+2,y+1,20,1,hot||on?0xffdf9d:0x845563)
  if(s.i===i)box(x+3,y+1,18,3,redAdornment)
  micro(x+8,y+8,idFor(i),on||hot||s.i===i?P.ink:0xf2ba85)
  if(done){
   oval(x+11,y+23,7,7,P.mark);oval(x+11,y+23,6,6,color)
   if(ledgerLine(i).choice===census[i].wants)tickMark(x+8,y+24,P.mark,6)
   else box(x+7,y+22,9,2,P.mark)
  }else if(on){
   let st=ledgerLine(i)
   for(let j=0;j<2;j++){let c=st?.pins[j]?P.mark:P.coffee;oval(x+7+j*9,y+21,3,3,c);if(!st?.pins[j])oval(x+7+j*9,y+21,2,2,color)}
   if(frame)box(x+5,y+27,14,2,P.blue)
  }else box(x+7,y+21,9,1,s.i===i?P.mark:0x96664f)
 }
}
panels.wall=s=>{
 const i=s.i??firstDocket(),z=census[i],a=ledgerLine(i)||blankLine()
 s.i=i
 deskWood()
 const record='已交 '+fileCount()+'　如愿 '+heldWord()
 if(langBook)langPair(22,7,254,'门牌复查　/　十七户',record,C.white,C.gold)
 else{type(22,7,'门牌复查　/　十七户',C.white,1);right(276,7,record,C.gold)}
 oldChart(z)
 sheetOf(287,15,175,193,P.paper)
 tapeOn(364,8,44)
 leaveX(441,9)
 const label=openedLine(i)?z.title:'门牌未明'
 type(296,27,(langBook?stampWide:'')+idFor(i)+'  '+gameText(label),P.mark,0,146)
 dotted(297,46,154,P.coffee)
 if(!openedLine(i)){
  type(297,56,date(z.day)+'　来信',P.blue,0,151)
  text(297,langBook?76:82,'七年前，十七户人被并成一户。找齐每家的两条线索，把旧影停在他们说的那一刻。',153,P.ink,6,langBook?13:16)
  text(297,157,'信放在地图背面。交完最后一班前都能补。',153,P.coffee,3,15)
 }else if(a.choice!==null||a.frame!==null){
  type(297,56,z.name,P.ink)
  text(297,78,a.choice===null?z.plea:z.replies[a.choice],154,P.blue,5,15)
  if(a.choice!==null)stampMark(297,151,deedChoices[a.choice],P.mark)
  else type(297,153,'一张没盖章的处理单',P.mark)
  key('go',297,178,153,23,a.choice===null?'填写处理单':'看这家人',()=>go('deed',{i}),'red')
 }else{
  type(296,54,a.pins.every(Boolean)?'两件物证齐了':'去两处找物证',P.coffee)
  for(let j=0;j<2;j++){
   let [c,k]=z.anchors[j],id=floor(c/4),y=73+j*48,ok=a.pins[j],n=DIST[id].area
   let hot=hit('thread'+j,295,y,159,44,n+'　进屋查证',()=>pinTheSlip(s,z,j))
   box(296,y,157,44,hot?0xf6b565:ok?0xeeb888:0xeccb95)
   box(296,y,3,44,ok?P.mark:P.blue)
   type(304,y+6,idFor(id)+'　'+n,P.ink)
   if(ok)tickMark(432,y+11,P.mark,7);else angle(443,y+12,1,P.coffee)
   type(304,y+24,ok?RNAME(c)+' · '+detailsOf(c)[k][4]:j?'第二段口述':'第一段口述',P.blue)
  }
  const all=a.pins.every(Boolean),side=a.pins[0]?1:0
  if(g.end||g.final||g.report)key('go',296,176,158,24,all?'重看旧影':'合上地图',()=>all?playMemory(i):back(),'blue')
  else key('go',296,176,158,24,all?'拼出那一夜':'进屋查证',()=>all?playMemory(i):pinTheSlip(s,z,side),'red')
 }
 censusIndex(s)
}
panels.landmark=s=>{
 const z=census[s.i],[c,k,hint]=z.anchors[s.side],i=floor(c/4),look=detailsOf(s.c)
 const a=ledgerLine(s.i),paired=!!a?.pins[s.side]
 const [d,m]=roomTime(s.c),shot=studio.drawCamera(s.c,d,m)
 deskWood()
 type(20,11,'找物证　/　'+z.title,C.white)
 right(266,12,DIST[i].area,C.gold)
 panel(14,29,258,181,0x0d0b19,0x926557,0x180f1c,0x926654)
 blit(shot.image,250,18,33,250,173)
 for(let [j,[u,v,w,h,n]] of look.entries()){
  let x=18+u,y=33+v
  let hot=hit('object'+j,x,y,w,h,'细看　'+n,()=>examineLead(s,j),'object')
  if(hot||j===s.k||s.help>1||inspectedAt(s.c,j))corners(x,y,w,h,hot||j===s.k?C.gold:C.blue,4)
 }
 for(let j=0;j<4;j++){
  let cam=i*4+j
  deckKey('place'+j,15+j*65,217,64,ROOM[cam].spot,()=>{s.c=cam;s.k=-1;s.warn='';s.help=0},cam===s.c)
 }
 center(15,248,259,'选一间屋　·　点景物或纸上的名称',C.light)
 sheetOf(282,12,180,244,P.paper)
 leaveX(443,10)
 type(293,25,(s.side?'第二':'第一')+'段口述',P.mark,2)
 text(293,48,hint,156,P.ink,3,15)
 dotted(293,95,155,P.coffee)
 type(294,101,RNAME(s.c)+'　'+ROOM[s.c].job,P.coffee)
 look.forEach(([u,v,w,h,n],j)=>{
  let match=s.k===j
  pencil(292,119+j*17,159,n,inspectedAt(s.c,j)?'看过':'',()=>examineLead(s,j),'label'+j,match,P.blue,17)
 })
 let desc=s.warn||[s.k>=0?look[s.k][5]:'挑一件东西，听听街坊怎么说。','回到「'+ROOM[c].spot+'」，找'+RNAME(c)+'留下的物件。','那件东西是「'+detailsOf(c)[k][4]+'」。'][s.help||0]
 text(293,175,desc,157,s.warn?P.mark:P.blue,3,14)
 const closed=g.end||g.report||g.final
 if(!closed&&!paired&&s.help<2)key('hint',291,224,59,23,'提示',()=>{s.help++;s.warn=''},'ghost')
 key('go',354,224,97,23,paired||closed?'回地图':'钉到图上',()=>paired||closed?back():pinObject(s),'red')
}

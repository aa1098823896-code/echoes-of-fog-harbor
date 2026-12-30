// 余湾公用电话。林鹭的近景在本页原生绘制，远海按时刻绘制，不借用监控头像。
function farHarbor(t,day=false){
 seed=416
 for(let y=0;y<270;y++)box(0,y,480,1,gradient([[0,day?0x975f79:0x201634],[45,day?0xe0806c:0x553152],[108,day?0xffd679:0xec7259],[114,day?0xf98949:0x934c4f],[115,0x53355d],[195,0x24162c],[270,0x120f1f]],y))
 const sx=day?335:98,sy=day?51:64
 oval(sx,sy,27,27,day?0xffe79f:0xfcad65)
 lampBloom(sx,sy,86,78,0xff994a,.48)
 for(let j=0;j<66;j++){
  const x=ri(-69,471)+mod(t*.8,70),b=ri(3,88)
  let c=mix(read(260,b),day?0xffdeaf:0xb76775,.28)
  box(x,b,ri(9,56),ri(1,3),c);box(x+6,b+2,ri(3,25),1,c)
 }
 for(let i=0;i<480;i++){
  const a=R(85+6*sin(i*.034)+4*cos(i*.086)+ri(-1,1))
  box(i,a,1,115-a,0x8d465f)
 }
 for(let j=0;j<40;j++){
  let x=j*13-15,b=ri(72,110),w=ri(12,38),c=pick([0x643552,0x502e54,0x874459])
  box(x,b,w,115-b,c);box(x+2,b-3,5,3,c)
  for(let i=0;i<14;i++)box(x+ri(1,w-1),ri(b+1,114),2,1,mix(c,C.gold,rng()*.62))
 }
 for(let j=0;j<1503;j++){
  let x=ri(0,481)-13+R(5*sin(t*.4+j)),b=ri(116,239)
  box(x,b,ri(1,26),1,mix(0x281731,abs(x-sx)<ri(12,63)?0xf7a350:0x9a4861,rng()*.75))
 }
 for(let j=0;j<5;j++){
  let u=mod(67+j*38+9*t,530)-25,v=27+R(11*cos(j*7)+j*4),a=R(2*cos(t*3+j*4))
  path(0x3f243e,u-4,v+a,u,v+3,u+4,v+a)
 }
 gantry(38,52,37,117);gantry(442,43,-52,122)
 box(0,146,480,7,0x1a1023);box(0,146,480,1,0xba5b45)
 for(let j=0;j<9;j++){box(j*61,140,5,67,0x1d1126);box(j*61,140,5,1,0xd48349)}
}

function lastSet(t,stage,s={}){
 const f=stage===0?0:ui.dim||stage!==1||s.raised==null?1:ramp(ui.t-s.raised,0,.58)
 const when=stage===1?s.raised:s.answeredAt
 const age=ui.dim||when==null?99:ui.t-when
 let words=-1
 if(stage===1){
  if(g.books.length<2)words=age>.52&&age<1.82?age-.52:-1
  else words=age>.52&&age<1.09?age-.52:age>2.41?age-2.41:-1
 }
 if(stage===3){
  const delay=({home:g.books.length>=2?1.22:99,hall:.65,word:1.17,company:.53})[s.code]??99
  if(age>delay&&age<delay+(s.code==='company'?1.2:s.code==='home'?1.68:2.8))words=age-delay
 }
 harborAfterDark(t)
 if(stage===3&&s.code&&s.code!=='home')destinationShot(s.code,t,age)
 bayBooth(t,f,stage===0||s.raised==null?0:ui.dim?1:max(0,t-s.raised))
 bayCaller(t,words)
 bayWindow(t,f)
}
panels.last=s=>{
 const k=s.stage,t=ui.dim?5:ui.t
 if(k===2)return lastSwitchboard(s,t)
 lastSet(t,k,s)
 key('vault',8,6,48,20,'存档',()=>go('vault'),'charcoal')
 nightCaption('余湾　/　第十八通')
 right(456,154,'10 月 20 日　21:40',C.light)
 if(k<=1){
  let body=k===0?'拆线的人要来收机器了。灯一盏盏灭下去，余湾那一孔还亮着。\n接起来以前，你听见一阵风。':g.books.length<2?'“能听见我吗？”\n你喊了一声妈。对面沉默了很久。也许只是接错了号码。':'“小满。”\n是林鹭。她叫了一声你的名字，没有问你吃过没有。她问，“这通电话，你想让谁听？”'
  text(26,181,body,425,C.text,3)
  key('go',314,235,141,24,k?'我来接线':'拿起听筒',()=>{if(!k){s.raised=ui.t;fx('tick',.11)}s.stage++;fx('press')},'lit')
  if(!k){
   const answer=homeCarbon(),found=carbonNote()?.found
   key('drawer',22,235,140,24,answer?'信封　'+answer:found?'翻阅底账':'托起桌下的抽屉',openCarbon,'charcoal','抽屉里有本写着你名字的簿子')
   if(!answer&&!found){
    const y=247+R(1.8*sin(t*2.5))
    poly(C.gold,168,y,174,y-4,174,y+4)
   }
  }
  if(k)key('again',22,236,81,23,'再听一次',()=>s.stage=0,'flat')
 }else{
  let q=lastReply(s.code),line=speakLast().find(a=>a[0]===s.code)[4]
  text(25,179,'你　“'+line+'”\n'+q[0],430,C.text,4,14)
  const stride=q.length===4?146:220
  for(let j=0;j<q.length-1;j++)key('answer'+j,23+stride*j,238,stride-8,24,q[j+1],()=>finalChoice(s,j),j?'lit':'charcoal')
  key('back',59,6,52,20,'换一条',()=>s.stage=2,'charcoal')
 }
}

// 最后一通换成八孔总机。已通与断开的孔都可以摸到，断开的孔回报真实条件。
function finalMeter(x,y,t){
 panel(x,y,80,41,0x100d16,0x846151,0x382034,ink)
 panel(x+3,y+3,74,35,ink,0xffca70,0xffde94,0xdd8151)
 for(let j=-12;j<=12;j++){
  let u=x+39+j*2.45,v=y+10+.055*j*j,k=j>8?0xb51e24:plum
  line(u,v,u-j*.21,v+(j%3?2:5),k)
 }
 const a=.3*sin(t*2.2)+.2*sin(t*7.7)+.2
 line(x+39,y+34,x+39+37*sin(a),y+34-22*cos(a),0xaa1529)
 oval(x+39,y+34,4,3,ink);p(x+40,y+33,0xff8940)
 lampBloom(x+40,y+21,57,38,0xffb745,.18)
}
function finalPort(s,o){
 const [id,name,why,ok]=o
 s.code=id
 if(!ok){s.block=id;fx('fail');return}
 s.block=null;s.stage=3;s.answeredAt=ui.t;fx('press')
 if(id==='leave')fx('tick',.12)
 else fx('ring',.13)
}
function lastSwitchboard(s,t){
 const opts=speakLast(),tags=['家里','听证席','街坊','局里','断线','公话','相馆','私台'],ruby=0xc53929
 deskWood()
 for(let j=0;j<5;j++)beam(4,4+j*54,472,54,ink,0x703a32,0x5e2f2c,0xbb6445)
 chamfer(12,7,456,250,7,0x150c19);chamfer(14,8,452,245,6,0x955c48)
 chamfer(15,9,450,241,6,0x493141);chamfer(18,11,444,237,4,0x251b29)
 for(let x of [24,455])for(let y of [18,239])screwAt(x,y)
 box(35,18,106,18,0xd78c55);type(41,21,'余湾　总机',0x391622,2,95)
 right(405,21,'10 月 20 日　21:40',C.gold)
 leaveX(411,15,0x73313a,'back',()=>s.stage=1)
 panel(32,42,416,96,0x100d16,0x85503e,0x462537,0x683948)
 for(let j=0;j<5;j++)beam(36,47+17*j,407,17,0x251724,j%2?0x6d3b36:0x623039,0x522a2d,0xa35238)
 let focus=opts.findIndex(o=>o[0]===s.code),pos=focus<0?0:focus
 let aim=-1
 for(let j=0;j<opts.length;j++){
  const x=61+j*51,y=91,o=opts[j],[id,head,why,ok]=o
  const hot=hit('dest-'+id,x-25,44,50,91,head+'　'+why,()=>finalPort(s,o),'button',{finalPort:j})
  if(hot)aim=pos=j
  panel(x-24,49,48,20,0x251223,0x9c684e,hot?0xffb65d:ok?0xffdda5:0xba8270,0x381e2e)
  center(x-24,53,48,langBook?stampWide+gamePacks._ports[gameLang][j]:tags[j],P.ink,1)
  panel(x-19,70,38,58,0x281125,0x96543e,0x332032,0x5b2f3c)
  socket(x,y,hot,false)
  if(!ok){
   box(x-10,y-3,21,7,0x251826)
   for(let i=0;i<3;i++)line(x-9+i*7,y+2,x-5+i*7,y-2,0xce6b57)
  }
  lampEye(x,116,ok,id==='leave'?C.red:0xffb741,5)
  if(ok)lampBloom(x,116,17,16,0xff7c31,.21+.08*sin(t*2+j))
  if(hot)corners(x-25,46,50,85,C.gold,5)
 }
 let drag=['cable','freeCord'].includes(ui.press?.id)&&ui.dragging
 let x=drag?clamp(20,ui.mx,458):aim>=0?61+aim*51:190,y=drag?clamp(21,ui.my,248):aim>=0?90:142
 if(!drag&&aim<0&&focus>=0){x=61+focus*51;y=91}
 let src=hit('cable',34,138,87,39,'拖动红线选择最后通话',()=>{s.code=null;s.block=null;fx('press')},'wire',{drop:z=>{
  if(z.data?.finalPort!=null)finalPort(s,opts[z.data.finalPort]);else fx('tick')
 }})
 const cable=zones.at(-1)
 if(focus<0)hit('freeCord',174,130,33,38,'拖动悬着的红插头',cable.run,'wire',cable.data)
 box(31,140,89,36,0x140e1b);type(38,152,'来线',C.gold,0,43)
 socket(95,155,src,true,C.red)
 let lift=sin(t*1.8)*2
 patchCord(95,160,x,y+5,drag?22:aim>=0||focus>=0?30:20+lift,ruby)
 if(!drag&&aim<0&&focus<0||drag)box(x-1,y-11,3,12,C.gold)
 plugAt(x,y,ruby)
 let o=opts[pos]
 panel(31,181,417,52,0x0f0c15,0x805544,0x16101e,0x614652)
 finalMeter(36,186,t)
 type(124,langBook?187:190,aim<0&&focus<0?'灯亮的插孔可以接通':o[1],C.gold,1,311)
 let body=aim<0&&focus<0?'按插孔或拖动来线。听到回复后仍能改接。':o[2]
 text(124,langBook?203:209,body,312,C.text,langBook?2:1,12)
 deckKey('vault',366,147,79,'先存档',()=>go('vault'))
 if(aim<0&&focus<0)right(349,152,'公话 '+kioskDone()+'/12　追影 '+chaseDone()+'/12',C.light,222)
}

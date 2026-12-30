// 屏幕里的桌面腾空，抬出两排黄铜插座。线从话务员这一侧垂落，任何时候都让出上面的号码牌。
const redLead=0xea482d,blueLead=0x558edd
function officeCase(){
 deskWood()
 const dark=0x100e19,wood=0x753830
 for(let x of [2,437]){
  chamfer(x,23,41,222,8,dark);chamfer(x+1,24,39,217,7,0xb3623e)
  chamfer(x+2,26,37,213,6,wood)
  for(let i=0;i<55;i++)box(x+ri(3,36),ri(30,165),1,ri(12,65),pick([0x482433,0x592833,0x8b4233]))
  box(x+3,31,1,193,0xd57948);box(x+37,30,2,204,0x32192a)
  for(let j of [33,216]){box(x,j,41,18,dark);box(x+1,j+1,39,15,0x67505a);box(x+2,j+1,2,15,0xaf7562);box(x+36,j+1,2,15,0x312436)}
 }
 for(const [u,v,a,b,r,c] of [[14,10,455,254,8,0x130e1b],[11,6,457,252,8,0x120c16],[12,7,455,248,7,0x916653],[13,8,453,245,6,0x553745],[14,9,451,243,5,0x382634],[17,12,445,238,4,0x100f1b],[18,13,443,236,4,0x5b474e],[19,14,441,233,4,0x24212f]])chamfer(u,v,a,b,r,c)
 for(let i=0;i<232;i++){
  const col=mix(0x171727,0x3b3444,.79-.61*i/232+.06*cos(i*.86))
  box(22,15+i,436,1,col)
 }
 seed=483
 for(let i=0;i<360;i++)glaze(ri(24,454),ri(18,245),pick([0xc89475,0x080614]),.13)
 for(let x of [24,455])for(let y of [22,239])screwAt(x,y)
 box(25,9,425,1,0xbd8362);box(58,10,158,1,0xedb77c);box(41,251,396,2,0x92594e)
 box(51,254,351,1,0x6b4044)
}
function officeHead(d,c){
 officeCase()
 panel(32,19,95,23,0x140e18,0xffdc91,0xd79a57,0x7b3b34)
 box(35,22,89,1,0xeeb663);box(35,38,89,1,0xac6540)
 center(32,24,95,'人工总机',0x3c2030,2)
 for(let x of [39,118]){oval(x,30,2,2,0x632e34);p(x,29,0xffda94)}
 for(let i=0;i<6;i++){
  box(136,21+i*3,39,2,0x64515a);box(136,21+i*3,39,1,0x100e1c)
  box(156,21+i*3,18,2,0x151125)
 }
 for(let i=0;i<3;i++){box(181+i*4,20,3,21,[0xd84b32,0xf18e48,0xe7b374][i])}
 micro(201,24,'NO. '+zero(d),0xdfb389);micro(201,32,'1986',0xc49880)
 right(421,24,c.title,C.text,221)
 leaveX(428,19)
}
function contactFrame(c,t){
 // 照片卡在左边的弹簧片下，最上方是当前来线和电平。
 const o=0x18111c
 panel(31,48,190,104,0x140d1a,0x9f6050,0x53313a,0x351e2b)
 seed=793
 for(let i=0;i<72;i++)box(ri(39,186),ri(51,148),ri(6,27),1,pick([0x62353a,0x462938,0x5e3539]))
 box(35,52,78,94,o);panel(36,53,75,89,0x321724,0xf9c383,0xdca267,0x702d2d)
 mugShot(c.lead,40,59)
 outline(39,58,68,78,0x74363c)
 for(let x of [36,110]){
  let flip=x>70?-1:1
  for(let y of [54,141]){
   let face=y>70?-1:1
   poly(o,x,y,x+12*flip,y,x,y+12*face)
   line(x+10*flip,y+face,x+flip,y+10*face,0x8e5a4a)
  }
 }
 for(let y of [51,53,55])box(62,y,22,3,[0x321d2a,0xbe8660,0x784548][(y-51)/2])
 box(65,52,15,1,0xffdb9e)
 panel(115,52,102,24,0x1d1220,0x311a29,0x201422,0x88504a)
 type(120,58,RNAME(c.lead),C.gold,1,44)
 box(166,55,1,17,0x62343b)
 micro(172,56,'IN',C.red);micro(172,65,ROOM[c.lead].number,0xffdda5)
 for(let j=0;j<6;j++){
  const h=ui.dim?j>2?5:8:2+R(6*abs(sin(t*3.5+j*1.6))*(.42+.58*abs(cos(t*4.85))))
  box(199+j*2,59,1,10,0x522334);box(199+j*2,69-h,1,h,j<4?0xfb9e44:0xff5938)
 }
}
function patchBarrel(x,y,active,c){
 const black=0x170e1a
 for(const [dx,dy,r,fill] of [[2,4,15,0x211322],[0,1,15,black],[0,0,14,0x72413a],[0,-1,13,active?0xffca75:0xc69057],[0,0,12,0x7a4b3a],[0,1,11,0x42222a],[0,0,10,0xea9a52],[0,-1,9,0x472635],[0,0,8,0x190f19],[0,1,7,0x080912]])oval(x+dx,y+dy,r,r,fill)
 path(0xffdfa0,x-12,y-7,x-7,y-12,x-3,y-13,x+4,y-13)
 path(0xf0b35f,x+6,y+12,x+11,y+8,x+13,y+5)
 line(x-7,y+6,x-4,y+8,0xffc175)
 box(x-12,y-4,2,4,0xffc976);p(x-8,y-6,0xffebad)
 box(x+10,y+2,4,2,black);p(x+10,y+4,0xd79451)
 if(!active){
  box(x-4,y+5,6,1,0x534052);box(x-1,y-4,2,3,0x7e5041)
  line(x+1,y-3,x+4,y-2,c)
 }
}
function bakeliteGrip(x,y,c,loose){
 const dark=0x130c17
 oval(x+2,y+4,8,8,dark)
 if(loose){
  box(x-3,y-17,7,17,dark)
  box(x-2,y-17,5,15,0xbf7342);box(x-1,y-17,2,13,0xffdc7f)
  box(x-1,y-16,1,7,0xffefca)
  box(x-3,y-13,7,2,dark);box(x-3,y-9,7,2,dark)
 }
 const band=[dark,mix(c,dark,.46),c,mix(c,0xffe1b1,.46),mix(c,C.white,.85),mix(c,0xffd2ad,.3),c,c,c,mix(c,dark,.31),mix(c,dark,.52),dark]
 oval(x,y,7,7,dark);oval(x,y,6,6,c)
 for(let i=0;i<12;i++)box(x+i-5,y-3+(i===0||i===11?2:0),1,14,band[i])
 box(x-7,y-1,15,2,dark);box(x-6,y-1,13,1,mix(c,0xffcf8d,.66))
 box(x-5,y+8,12,5,dark)
 box(x-4,y+8,10,2,mix(c,0x1c0d21,.45));box(x-4,y+11,10,1,0x926257)
 box(x-3,y+11,2,1,0xffbc70)
}
// 在桌边垂到最低处。手往上提时留一段弧长，松手后轻摆再收住。整条绳每次只落整格。
function exchangeCord(x,y,u,v,h,c){
 const dark=0x120b19,n=max(44,R(hypot(u-x,v-y)*.7)),pts=[]
 for(let i=0;i<=n;i++){
  let t=i/n
  pts.push([R(x+(u-x)*ease(t)),R(lerp(y,v,t)+h*4*t*(1-t))])
 }
 for(const [a,b,z] of [[1,4,0x180d1b],[-1,0,dark],[1,0,dark],[0,2,dark],[0,-2,dark],[0,1,mix(c,dark,.52)],[0,0,c],[0,-1,mix(c,0xffdba8,.45)]]){
  for(let i=1;i<=n;i++){
   const U=pts[i-1],V=pts[i]
   line(U[0]+a,U[1]+b,V[0]+a,V[1]+b,z)
  }
 }
 for(let i=3;i<n-3;i+=5)p(pts[i][0],pts[i][1]-1,mix(c,0xffefd4,.74))
}

function patchContact(s,c){
 const t=ui.dim?1:ui.t,ruby=redLead,azure=blueLead,ns=sortedPorts(c),d=s.d,dark=0x150e1c
 const carry=ui.press?.kind==='wire'&&ui.dragging?ui.press.data?.pair:null
 const srcX=[135,187],ends=[[157,124],[209,124]],sy=109
 contactFrame(c,t)
 const lamps=[]
 function plugDrop(z){
  return target=>{
   if(target?.data?.plug==null){fx('tap');return}
   if(target.data.pair!==z){
    tell(z?'蓝线接「作伴」或「作证」。':'红线接「私线」「公开」或「交局」。',2.4)
    fx('fail');return
   }
   setPort(s,target.data.plug)
  }
 }
 // 每个插孔上半张是姓名，下半张是这条线的用途。蓝色两孔各自有自己的答复。
 for(let j=0;j<5;j++){
  const n=ns[j],x=245+j*44,k=pathFor(c,n),z=Number(k<0),role=z?joinedAs(inviteKind(d,n)):['私线','公开','交局'][k]
  const name=n===-1?'晚报社':portName(n),hue=z?azure:ruby
  const picked=n===(z?s.aux:s.n),active=picked&&carry!==z
  const info=z?name+'愿意'+role:name+'　'+c.ways[k].text
  const hot=hit('jack'+j,x-21,48,43,102,info,()=>{
   if(!ui.dragging)setPort(s,n)
  },picked?'wire':'button',{plug:n,pair:z,drop:plugDrop(z)})
  const glow=active||hot&&(!ui.dragging||carry===z)
  if(picked)ends[z]=[x,sy]
  const bg=z?0x28293e:0x48252d,light=z?0x96c6ff:0xff905b
  panel(x-22,48,45,104,dark,z?0x6f6274:0x975c49,bg,0x25111d)
  panel(x-20,51,41,22,0x150c17,0xa16c4b,active||hot?0xffe2a3:0xe2b67e,0x482432)
  box(x-18,53,36,1,0xffda95)
  if(!langBook||!twoLineKey(x-19,51,39,22,name,P.ink))center(x-20,55,41,name,P.ink)
  box(x-17,73,35,1,0x693540)
  box(x-18,76,37,16,glow?mix(hue,dark,.28):mix(bg,dark,.53))
  if(!langBook||!twoLineKey(x-18,73,37,21,role,glow?C.white:light))center(x-18,78,37,role,glow?C.white:light)
  patchBarrel(x,sy,active,hue)
  const a=hot&&ui.dragging&&z===carry
  lamps.push([x,sy+25,glow,hue,z])
  if(active)bakeliteGrip(x,sy,hue,false)
  for(let f of [-16,16]){box(x+f-1,134,3,2,dark);p(x+f,134,0x795058)}
  if(hot&&(!ui.dragging||a))corners(x-21,50,43,93,light,5)
 }
 for(let [x,y,on,hue,z] of lamps){
  oval(x,y+1,6,6,0x17101e);oval(x,y-1,6,6,0x94544a)
  lampEye(x,y,on,on?z?0x83ccff:0xff7540:hue,5)
  if(on)lampBloom(x,y,20,17,z?0x5090ff:0xff6824,ui.dim?.4:.36+.08*cos(t*5))
 }
 const sources=[]
 for(let z=0;z<2;z++){
  let a=srcX[z],hue=z?azure:ruby
  const hot=hit(z?'auxJack':'jack',115+z*52,78,51,74,(z?'蓝线可请人作伴或作证':'红线选收话人')+'。可拖动或直接点孔。',()=>{
   if(ui.dragging)return
   if((z?s.aux:s.n)!=null)setPort(s,z?s.aux:s.n)
   else{s.grab=s.grab===z?null:z;fx('key')}
  },'wire',{pair:z,drop:plugDrop(z)})
  panel(a-13,78,44,16,dark,mix(hue,C.white,.39),mix(hue,dark,.29),0x261323)
  center(a-13,80,44,z?'蓝线':'红线',C.white)
  patchBarrel(a,sy,true,hue)
  if(hot||s.grab===z)corners(a-15,77,49,71,z?0xb6d9ff:0xffb459,4)
  let [u,v]=ends[z],loose=v!==sy,drag=carry===z
  if(drag){u=clamp(13,ui.mx,466);v=clamp(23,ui.my+9,242)}
  else if(loose&&s.grab===z)v-=7
  const age=ui.dim?10:t-(s['drop'+z]??-10),jig=age>.57?0:sin(41*age)*4*(1-age/.57)**2
  let sag=(loose&&!drag?18:z?23:28)+jig
  if(drag)sag=min(34,(256-v)*.6+4)
  sources.push([a,u,v,hue,loose,drag,sag])
 }
 // 抓起来的线始终画在前面。插好以后堵头也能直接拖往另一个插孔。
 sources.sort((a,b)=>Number(a[5])-Number(b[5]))
 for(let [a,u,v,hue,loose,drag,sag] of sources){
  exchangeCord(a,sy+10,u,v+10,sag,hue)
  bakeliteGrip(a,sy,hue,false)
  bakeliteGrip(u,v,hue,drag||loose)
 }
}
function wireMount(s,c){
 const n=s.n,d=c.day,k=n==null?null:pathFor(c,n),a=lineOffer(d,s.aux)
 if(s.voicing===2&&a&&g.gear.headset)return [RNAME(a.n)+'　耳语',quietAsides[a.n],2]
 if(s.voicing===1&&a)return [RNAME(a.n)+'　'+joinedAs(a.k),partyLines[d-1][a.k][1],1]
 if(s.voicing!==-1&&k!=null)return [portName(n)+'　'+c.ways[k].text,partyLines[d-1][2][k],0]
 return [RNAME(c.lead)+'　'+ROOM[c.lead].spot,c.reply,-1]
}
function connectionDeck(s,c){
 const n=s.n,d=c.day,k=n==null?null:pathFor(c,n),a=lineOffer(d,s.aux)
 const [who,msg,v]=wireMount(s,c),t=ui.dim?1:ui.t
 panel(30,156,419,53,0x181121,0x1e1825,0x171422,0x60515c)
 const col=v>0?0x91bcff:v===0?0xff9770:C.gold
 for(let j=0;j<7;j++){
  let q=1+R(Math.abs(.65*sin(t*4.8+2.4*j)+.35*cos(t*11+j*39))*4)
  box(38+j*3,168-q,2,2*q+1,col)
 }
 const lead=a&&k!=null?v>0?'红线　'+portName(n):'蓝线　'+RNAME(a.n):k==null?'红线必接　蓝线可选':'蓝线可选'
 const wireInk=a&&k!=null?v>0?0xff9874:0xa2ccff:C.light
 if(langBook)langPair(65,161,375,who,lead,col,wireInk)
 else{type(65,161,who,col);right(440,161,lead,wireInk)}
 text(38,177,'“'+msg+'”',402,C.text,2,14)
 let top,bottom
 if(k==null){
  top=s.grab===1?'蓝线只接作伴或作证的孔':'用红线选私线、公开或交局'
  bottom=a?callSideText(a):'拖插头或点插孔。再点可以拔下。'
 }else{
  const b=callBill(d,k,s.aux)
  top=callShortBill(b)
  bottom=a?callSideText(a):b.covered?'使用公话币，免去公开的暴露':'可直接接通，也可以再点一个蓝孔。'
 }
 const upper=k==null?C.gold:C.white,lower=a?0xa6cfff:C.light
 if(langBook&&(locWidth(lineString(top),true)>234||locWidth(lineString(bottom),true)>234)){
  const both=langLatin()&&locWidth(lineString(top),true)>234&&locWidth(lineString(bottom),true)>234
  const dy=both?10:12,len=both?4:3,rows=min(2,textRows(top,234,1).length)
  text(32,210,top,234,upper,rows,dy)
  text(32,210+rows*dy,bottom,234,lower,len-rows,dy)
 }else{
  type(32,215,top,upper,0,234)
  type(32,232,bottom,lower,0,234)
 }
 const order=[-1,...(k!=null?[0]:[]),...(a?g.gear.headset?[1,2]:[1]:[])],next=cycle(order,v)
 deckKey('repeat',272,219,76,order.length===1?'重听':['听委托','听红线','听蓝线','听耳语'][next+1],()=>{
  s.voicing=next
  speak(wireMount(s,c).slice(0,2).join('。'));fx('short')
 })
 deckKey('go',355,219,90,k!=null?'接通':'待接',k!=null?()=>decide(s):null,true)
}

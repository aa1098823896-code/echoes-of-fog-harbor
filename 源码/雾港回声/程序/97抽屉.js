// 底板抬起四格才能越过木榫。手柄位置、夹缝、烟纸和底册共用一段行程。
function wornRing(x,y,w,h,c,light){
 oval(x,y,w,h,0x371b25)
 oval(x,y-1,w-1,h-1,c)
 oval(x-2,y-3,w-5,h-4,light)
 oval(x-1,y-2,w-6,h-5,0x542938)
 oval(x+1,y,w-7,h-7,0x281628)
}
function brassPull(x,y,hot){
 const lit=hot?0xfff3bf:0xffc680,dim=0x8c4832,gilt=hot?0xffb243:0xd38044
 oval(x,y+12,58,11,0x3d1d25)
 for(let a of [x-36,x+36]){
  wornRing(a,y,15,12,dim,lit)
  box(a-5,y-3,11,14,0x321724);box(a-4,y-4,8,12,gilt)
  box(a-3,y-3,2,10,lit);box(a+1,y-3,2,13,dim)
  box(a-5,y+4,10,3,0x6e3028)
 }
 chamfer(x-42,y+6,84,12,4,0x271322)
 chamfer(x-41,y+6,81,10,3,dim);chamfer(x-39,y+6,78,7,2,gilt)
 box(x-36,y+6,73,2,lit);box(x-31,y+8,20,1,0xffed95);box(x-34,y+13,68,1,0x713328)
 for(let k of [-32,-28,29,33]){
  box(x+k,y+6,2,10,0x824032);box(x+k-1,y+6,1,7,lit)
 }
 for(let k of [-21,-8,3,14,26])p(x+k,y+11,gilt)
 box(x-6,y+12,12,1,lit)
}
function drawerFace(y,hot){
 seed=1426
 chamfer(16,y,448,105,5,0x1c1021)
 chamfer(17,y,446,99,3,0xd37343)
 box(18,y+3,444,95,0x47202b)
 box(20,y+6,440,90,0xa5462c)
 for(let j=0;j<760;j++){
  const b=ri(7,93)
  box(ri(20,399),y+b,ri(2,60),1,pick([0xab4a2e,0xbc542d,0x873127,0x933729]))
 }
 box(19,y+3,441,1,0xffad61)
 box(28,y+10,425,77,0x612325)
 box(31,y+13,419,74,0xd36737);box(32,y+13,417,73,0x662329)
 panel(34,y+15,411,69,0x411929,0xa34028,0x823027,0xb44d2c)
 for(let i=0;i<185;i++)box(ri(39,387),y+ri(17,81),ri(4,52),1,pick([0x8a3124,0x722729,0x923929]))
 for(let u of [33,447])for(let v of [y+16,y+81]){
  oval(u,v,4,4,ink);oval(u,v,3,3,0xc3793f);line(u-2,v+2,u+2,v-2,0x6b302c);p(u-1,v-2,0xffc671)
 }
 for(let u of [120,372]){
  oval(u,y+48,23,16,0x552127);oval(u,y+48,21,14,0x77282a)
  oval(u,y+48,19,12,0x511f23);oval(u,y+47,18,11,0x862924)
  oval(u,y+47,9,5,0x5e1821)
 }
 panel(192,y+15,96,23,ink,0xffb959,0x6f392d,0x3b191b)
 box(195,y+17,90,18,0xe1904c);box(197,y+19,87,14,0xebc582)
 center(197,y+20,87,'接线记录',0x641b22,2)
 brassPull(240,y+54,hot)
 box(20,y+93,440,2,0xce5031)
 for(let j=0;j<11;j++){
  let x=ri(197,283)
  line(x,y+95,x+4,y+90,0x673324);p(x+5,y+90,0xf3944b)
 }
}
function smallLedger(x,y){
 // 皮质封面，铜制包角。与旧带中压在钥匙下面的簿子相同。
 chamfer(x-4,y+5,137,108,4,0x180f21);box(x+3,y+2,128,108,0xc5804f)
 for(let j=0;j<5;j++)box(x+5,y+102+2*j,121,1,0x663034)
 chamfer(x,y,132,103,2,0x411b26)
 chamfer(x+1,y,130,100,2,0x992932)
 box(x+2,y+1,128,1,0xf2573a);box(x+1,y+2,2,96,0xbf4331)
 for(let j=0;j<800;j++)p(x+ri(2,129),y+ri(3,98),pick([0xab3533,0xa82d31,0x8a252b]))
 box(x+5,y+2,11,98,0x59192c);box(x+6,y+2,5,96,0x742235)
 box(x+17,y+2,2,97,0xc8362c)
 for(let j=0;j<3;j++)box(x+1,y+9+5*j,16,2,0xe78034)
 outline(x+24,y+7,100,85,0xb74c38);outline(x+27,y+10,94,79,0x6c2324)
 for(let j of [1,-1]){
  let v=j>0?y+1:y+99
  poly(0xe78843,x+129,v,x+120,v,x+129,v+j*11)
  p(x+126,v+j*3,0xffdb6e)
 }
 box(x+39,y+23,67,46,0x5c1c2a);box(x+38,y+22,68,45,0xffdb97)
 box(x+39,y+23,66,43,0xf3bd79);outline(x+41,y+25,62,39,0x9e4234)
 if(y+30>=36)type(x+48,y+30,'值班员',0x834336,4)
 dotted(x+45,y+45,55,0x8d4b32)
 if(y+49>=36)center(x+40,y+49,64,'小满',0x462036,5)
 box(x+59,y+99,9,15,0x952431);line(x+68,y+99,x+68,y+113,0xffab53)
}
function paperKey(x,y){
 wornRing(x,y,14,14,0xffaa4d,0xffde77)
 path(ink,x+4,y+10,x+48,y+54,x+54,y+47,x+10,y+4,x+4,y+10)
 poly(0xbb672f,x+4,y+10,x+48,y+53,x+53,y+47,x+10,y+4)
 line(x+10,y+5,x+52,y+47,0xffe293);line(x+9,y+8,x+49,y+49,0xe89a43)
 for(let j of [29,37,43]){
  line(x+j,y+j+2,x+j-6,y+j+8,0x5b2233);line(x+j-6,y+j+8,x+j-2,y+j+11,ink)
  poly(0xe28d3c,x+j+1,y+j+2,x+j+4,y+j+5,x+j-2,y+j+11,x+j-6,y+j+8)
  line(x+j,y+j+2,x+j-6,y+j+8,0xffdb78)
 }
}
function drawerInside(y){
 panel(39,28,402,197,0x180e1b,0x703638,0x2f1824,ink)
 for(let a of [46,425]){
  box(a,37,9,181,0x0e0b1b);box(a+1,38,3,176,0x946044)
  box(a+4,38,2,176,0x594152)
 }
 const r=y-154
 windowTo(56,32,368,188)
 box(62,r,357,158,0x48202c)
 seed=424
 for(let i=0;i<376;i++)box(ri(67,349),r+ri(4,154),ri(6,60),1,pick([0x753832,0x351628]))
 // 排好旧纸、铜钥匙、压皱的复写纸和几枝铅笔。
 for(let j=0;j<5;j++){
  let a=79+ri(-4,4),b=r+27-j*4
  sheetOf(a,b,116,105,[0xa85539,0x9d6250,0xd88349,0xc57f52,0xeeac6c][j])
  for(let h=0;h<9;h++)box(a+6,b+7+9*h,94,1,0xbe6d43)
 }
 panel(289,r+18,105,123,0x181328,0xce9555,0x332d46,0x15111d)
 for(let i=0;i<46;i++)box(ri(296,355),r+ri(22,127),ri(4,34),1,0x463350)
 for(let j=0;j<4;j++){
  let x=350+j*12,b=r+18+ri(0,30),c=[0xb82324,0xd49647,0x455697,0xcc4230][j]
  box(x,b,10,128,ink);box(x+1,b,7,96,c);box(x+1,b+2,2,93,mix(c,0xffffaa,.34));box(x+6,b,1,93,mix(c,ink,.44))
  box(x,b+8,9,8,0x873a21);box(x,b+8,9,4,0xfaa956)
  poly(0xe8975a,x+1,b+95,x+7,b+95,x+5,b+109,x+4,b+109)
  box(x+4,b+107,2,4,c)
 }
 smallLedger(174,r+15);paperKey(104,r+36)
 for(let j=0;j<32;j++)shadeBox(55,31+j,371,1,0x130f18,.75-j*.021)
 windowTo()
}
function drawerDrag(s){
 return {
  start(){s.drag=[ui.mx,ui.my,s.raise,s.pull||0];s.tip=''},
  move(){
   const a=s.drag;if(!a)return
   const dy=ui.my-a[1]
   if(!s.raise&&dy<=-7){
    s.raise=true;s.hold=ui.my;foley('metal',-.15,0,true)
   }
   if(s.raise){
    if(!a[2])s.hold=min(ui.my,s.hold??ui.my)
    s.pull=clamp(0,a[3]+ui.my-(a[2]?a[1]:s.hold),114)
   }
  },
  release(){
   const a=s.drag;if(!a)return
   s.drag=null
   if(abs(ui.mx-a[0])<4&&abs(ui.my-a[1])<4&&a[2]===s.raise||s.pull>35)moveDrawer(s)
   else if(!s.raise){s.tip='卡住了。握着把手先往上托一托。';foley('wood',-.4,0,true)}
   s.pull=0
  },
  cancel(){s.drag=null;s.pull=0}
 }
}
function moveDrawer(s){
 if(!s.raise){s.raise=true;fx('press');return}
 drawerPulled(s)
}
function shutDrawer(s){
 deskWood()
 const open=s.step==='open',raise=s.raise?5:0
 let start=open?ui.dim?1:ramp(ui.t-s.started,0,.32):0
 let y=R(85+114*start-raise+(s.pull||0))
 let hot=!open&&hit('grip',155,min(y+28,159),170,63,s.raise?'拉开抽屉':'托起把手',()=>moveDrawer(s),'spool',drawerDrag(s))
 panel(3,5,474,258,ink,0x9e5941,0x311b29,0x191122)
 for(let u of [6,449]){
  box(u,11,22,233,0x4e252c);box(u,15,3,225,0x612f31)
  for(let j=0;j<4;j++)box(u+6+j*4,14,2,230,0x301725)
 }
 box(26,29,428,215,0x130f1f)
 drawerInside(y)
 drawerFace(y,hot||s.drag)
 for(let v of [5,11,15,28,37])box(3,v,474,4,v===5?0xb35431:v===11?0x6b2930:v===15?0x4a252d:0x21111d)
 box(10,17,434,11,0x63292a);box(12,19,420,1,0x8c3832)
 if(open){
  const on=hit('book',173,52,134,119,'拿出写着你名字的簿子',()=>{drawerChanged(s,'book');fx('mail')},'object')
  if(start===1&&(on||g.mode!=='hard'))corners(170,51,140,118,on?C.gold:0xffedc7,6)
 }else{
  box(31,31,417,49,0x261221)
  poly(0xaf733d,231,182-raise,240,177-raise,249,182-raise,240,180-raise)
  if(!s.raise)center(40,51,398,g.books.includes(10)?'“抽屉不好关，你得往上托一下。”':'下面钉着一块小木片。',C.text,1)
  else center(40,51,398,'木榫松了。',C.gold,2)
 }
 box(0,229,480,41,0x170e1c);box(0,229,480,1,0x9e412a)
 const msg=open?'最厚的一本。封面上是你的名字。':s.tip||(!s.raise?'把手下沿，磨出了一道浅印子。':'有张薄纸蹭到了手指。')
 type(18,244,msg,C.text)
 key('go',343,236,118,26,open?'翻开记录':s.raise?'向外拉':'托起把手',()=>open?trigger('book'):moveDrawer(s),'lit')
 leaveX(443,6)
}

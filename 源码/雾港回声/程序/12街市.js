// 下楼的十字街：柜台、末班车和渡口都在同一条路边，标牌就是入口。
function portWalk(t,x,y,color,side=1,shade=0x22192d){
 let step=sin(t*6),s=side,k=y-8-R(abs(step))
 for(let j of [-1,1]){
  let u=x+R(j*step*4),v=y-R(max(0,j*cos(t*6))*2)
  line(x+j,k,u,v,shade);line(x+j+1,k,u+1,v,shade);box(u-1,v,3,1,shade)
 }
 poly(shade,x-3,k-9,x+2,k-9,x+4,k,x-4,k)
 box(x-3,k-8,6,7,color)
 box(x-3,k-7,1,5,mix(color,0xffccb1,.7))
 line(x-2,k-7,x-R(step*4),k-1,shade)
 oval(x,k-12,3,4,shade);box(x+s,k-12,2,4,0xdf9567)
 box(x-3,k-15,7,3,shade)
}
function streetCar(x,y,n){
 const slate=0x1d1628,shine=mix(0xfedc9e,0xeb945f,n),paint=0x963634
 for(let q=0;q<3;q++){
  let b=x+q*115
  box(b-7,y+13,12,23,slate)
  for(let i of [17,94]){oval(b+i,y+41,5,5,slate);oval(b+i,y+41,3,3,0x524051)}
  chamfer(b-1,y-1,112,44,4,slate);chamfer(b,y,110,40,4,0xa37969)
  box(b+1,y+5,108,30,shine);box(b,y+27,110,11,paint)
  box(b+3,y+38,104,1,0xe86a3b);box(b+3,y+7,104,1,0x4b2b41)
  for(let i=0;i<7;i++){
   let a=b+4+i*15
   panel(a,y+9,13,16,slate,0xffba57,n>.3?0xffbd72:0x605679,0x784e53)
   if(i%3!==0){
    let c=n>.3?0xb3564d:0x3e3450
    oval(a+6,y+18,3,3,c);box(a+3,y+20,8,4,c)
   }
   line(a+3,y+19,a+10,y+12,n>.3?0xffd687:0x9e7580)
  }
  for(let a of [b+17,b+77]){
   box(a,y+7,17,31,slate);box(a+1,y+8,15,28,0xb17859)
   box(a+3,y+10,11,14,slate);box(a+4,y+11,9,12,0xffca83)
   box(a+8,y+8,1,28,slate)
  }
  box(b+28,y-3,40,4,slate);path(slate,b+44,y-3,b+30,y-10,b+49,y-16,b+54,y-16)
  micro(b+46,y+29,'208',0xffca7d)
  if(!q){lampBloom(b+3,y+31,25,18,0xffc956,.28);box(b+1,y+30,5,4,0xffdd7d)}
 }
}
function shopFront(x,y,w,kind,L,t,label,run,id,desc){
 const dark=mix(0x442538,0x171425,L),wall=[0x8b4d42,0xa75441,0x4c4863,0x985c55][kind]
 const trim=mix(wall,0x26172c,L*.51),lit=mix(0xf2b56c,0xd15a32,L*.75)
 const color=[0x693041,0xb0342a,0x4b3855,0x953034][kind]
 const hot=hit(id,x+1,y+9,w-2,175-y,desc,run)
 box(x,y+1,w,176-y,dark);box(x+2,y+2,w-4,170-y,trim)
 for(let j=0;j<66;j++){
  let u=ri(x+3,x+w-10),v=ri(y+2,157)
  box(u,v,ri(2,7),2,mix(trim,dark,rng()*.41))
 }
 box(x-1,y,w+2,4,dark);box(x-1,y,w+2,1,mix(wall,0xffb867,.44))
 for(let i=0;i<3;i++){
  let u=x+7+i*floor(w/3)-i*2,v=y+9
  box(u-2,v-2,23,26,dark)
  box(u,v,19,22,0x35263c)
  for(let j=0;j<2;j++){
   let lit=(i*9+j+kind)%4===0
   box(u+j*10+1,v+1,8,16,lit?0xffbf68:mix(0x82718a,0x2e223b,L*.83))
   if(lit)box(u+j*10+1,v+1,3,16,0xcf654b)
   box(u+j*10+1,v+6,8,1,dark)
  }
  box(u-3,v+21,26,4,dark);box(u-1,v+21,22,1,0xab6b57)
  if((i+kind)%3===2){
   panel(u+4,v+13,20,11,dark,0xa7837c,0x72606a,0x463442)
   for(let n=0;n<5;n++)box(u+7+n*3,v+16,1,5,0x38293a)
  }
 }
 box(x+3,89,w-6,83,0x201525)
 for(let j=0;j<42;j++)box(x+7,118+j,w-14,1,mix(lit,0x592634,j/45))
 let u=x+8
 if(kind===1){
  for(let j=0;j<5;j++){
   let a=u+5+14*j
   box(a,132,8,3,0x522232);oval(a+4,135,4,4,0xfbc060)
   box(a+2,133,3,6,0xe16c33);box(a,140,8,1,0x722537)
   box(a+4,117,1,16,0x411f32)
  }
  for(let j=0;j<12;j++){
   let r=ri(u+5,u+w-23)
   box(r,153,4,3,0xffd984);box(r+1,156,2,2,0x672b30)
  }
 }else{
  for(let v of [133,142,152]){
   box(u,v,w-16,2,0x603141)
   for(let k=u;k<x+w-15;k+=ri(5,9)){
    let h=ri(3,7)
    box(k,v-h,4,h,pick([0x613349,0x9d4341,0xffdd8b,0x432432]))
    box(k+1,v-h,3,1,0xffc67e)
   }
  }
 }
 let a=x+(kind%2?9:w-32)
 panel(a,114,25,56,dark,lit,0x502738,0x3e2432)
 box(a+3,120,18,32,mix(0xffc064,0x67273a,kind*.1));box(a+12,119,1,35,dark)
 box(a+3,128,18,1,0x542634);box(a+17,144,2,7,0xffeb85)
 for(let j=0;j<2;j++)box(x+4,170+3*j,w-8,2,[0xb2715d,0x5d3b49][j])
 const sign=hot?0xffaf53:color
 panel(x+3,83,w-7,24,dark,0xe68d5a,sign,0x5c2832)
 box(x+6,86,w-13,1,0xe49861)
 center(x+3,89,w-7,label,hot?0x462339:0xffeabb,3)
 let n=floor((w+1)/9)
 for(let j=0;j<n;j++){
  let k=x+1+9*j
  let col=j%2?color:0xffca82
  box(k,108,9,10,col);box(k,118,9,4,mix(col,0x3c1928,.4))
  box(k,108,9,2,mix(col,0xffffff,.27))
  oval(k+4,121,4,2,mix(col,0x3c1928,.35))
 }
 box(x+1,105,w-2,3,0x261226)
 if(hot)corners(x+2,82,w-5,92,C.gold,6)
 for(let j of [x+6,x+w-7])box(j,107,1,63,dark)
 if(L>.1)lampBloom(x+floor(w/2),139,floor(w*.65),41,0xf28639,.19*L)
}
panels.city=()=>{
 const t=ui.dim?10:ui.t,L=daylight(g.m/60,g.day),k=1-L.day,z=district(g.day)
 const top=mix(0x6b8bc0,0x201936,k),low=mix(0xffce8b,0xaf5363,k)
 seed=148+z
 for(let i=0;i<200;i++)box(0,i,W,1,mix(top,low,i/130))
 const sunx=220+z%3*20
 oval(sunx,64,19,19,k>.5?0xffdc9f:0xffedbf)
 lampBloom(sunx,64,56,48,0xffba62,.34)
 for(let j=0;j<45;j++){
  let u=ri(-51,452),v=ri(20,95)
  box(u,v,ri(15,83),1,mix(read(12,v),0xf1a37f,.41))
 }
 for(let j=0;j<30;j++){
  let a=ri(30,430),b=ri(69,119),c=mix(0x795579,0x4c3556,.008*b)
  box(a,b,ri(11,34),118-b,c);box(a+3,b-3,7,4,c)
  for(let l=b+4;l<117;l+=5)for(let p=0;p<5;p+=2)if(rng()>.32)box(a+3+p*3,l,3,2,0xf9a562)
 }
 box(0,117,480,144,mix(0x8b646e,0x45314c,k))
 for(let j=0;j<380;j++)box(ri(0,469),ri(118,249),ri(4,32),1,pick([0xa46a63,0xe6916d,0x45344d]))
 gantry(268,87,-31,120);gantry(200,92,34,119)
 poly(0x221733,171,175,298,175,260,130,216,130)
 for(let i=0;i<10;i++){
  let y=132+i*4,w=19+i*3
  box(238-w,y,w*2,3,i%3?0x885160:0x643c4f)
  box(238-w,y,w*2,1,0xdb8f61)
 }
 shopFront(2,37,98,0,k,t,'劳务所',()=>go('job'),'job','兼职与账本')
 shopFront(102,44,93,1,k,t,'热面',()=>go('life'),'life','吃面、洗澡、打盹')
 shopFront(283,42,100,2,k,t,'五金行',()=>go('shop'),'shop','买器材和补给')
 shopFront(385,34,94,3,k,t,'邮亭',()=>go('mail'),'mail','拆信与查收')
 // 窗台上晾的衬衫、雨棚边的工作广告和两条进户线。
 wire(22,49,181,56,14,0x2a1d32)
 for(let j=0;j<6;j++){
  let x=54+j*18,y=60+R(3*sin((x-20)/62)),c=[0xc26457,0xeeac87,0x824352,0xddd0ba,0xf3ba8a,0x514561][j]
  const r=R(2*sin(t*2+j*.87))
  poly(0x362332,x-3,y,x+11,y,x+12+r,y+15,x-1+r,y+15)
  poly(c,x-2,y,x+10,y,x+11+r,y+13,x+r,y+14)
  line(x+3,y+1,x+6+r,y+12,mix(c,0x724653,.44))
  box(x+1,y-1,1,3,0xf7d088)
 }
 panel(16,124,46,41,0x361523,0xb77253,0x71403d,0x321728)
 for(let j=0;j<8;j++){
  let x=20+j%4*10,y=128+floor(j/4)*16+ri(-1,1)
  box(x,y,9,14,pick([0xde9959,0xffcd90,0xe3b390,0xc55d3f]));box(x+1,y+2,6,2,0xa1422e)
  for(let z=0;z<3;z++)box(x+1,y+6+2*z,ri(3,6),1,0x784134)
 }
 for(let j=0;j<4;j++){let u=139+j*12;box(u,151,7,19,0x391624);box(u-1,149,9,4,0x9a4133);box(u,149,7,1,0xffb344)}
 for(let k of [291,303,315,327]){box(k,129,2,20,0x51334b);box(k-4,127,10,5,0x332435);p(k,130,0xffbb68)}
 for(let k of [392,428,443]){
  box(k,140,13,28,0x48182b);chamfer(k,136,12,28,2,0xa5282a)
  box(k+1,137,10,2,0xf46442);box(k+2,142,8,2,0x2e1727);box(k+3,148,5,6,0xfabba0)
 }
 for(let j=0;j<4;j++){
  let u=25+j*133
  box(u,33,2,23,0x21182d);box(u-8,35,18,2,0x21182d);line(u+2,46,u+20,39,0x201a2b)
 }
 for(let j=0;j<3;j++)wire(24,21+j*4,430,12+j*3,41,0x261831)
 for(let j of [5,191,278,469]){
  box(j,66,3,119,0x20192c);box(j+3,68,1,115,0xdf8056)
  box(j-4,169,10,16,0x29182a);box(j-9,66,21,2,0x23182a)
  oval(j+2,65,4,4,0xffce6d);oval(j+2,65,2,2,0xfff1c0);lampBloom(j+2,65,30,31,0xffad48,.46)
 }
 const goPort=hit('district',198,63,80,111,'去'+DIST[z].area+'走走',()=>go('district',{id:z}))
 panel(201,104,75,20,C.black,0xf4b871,goPort?C.gold:0x4e3652,0x42243a)
 center(202,108,73,'去'+DIST[z].area,goPort?P.ink:C.white)
 for(let i=0;i<3;i++)box(233+i*4,128+i*2,3,2,C.gold)
 for(let a=0;a<560;a++){
  let u=ri(-10,478),v=ri(177,247),w=ri(4,22)
  box(u,v,w,1,mix(read(10,v),pick([0xce7354,0x3b263c,0xe39970]),rng()*.5))
 }
 for(let x of [48,133,332,421])for(let j=0;j<23;j++){
  let a=x+ri(-17,14),b=ri(177,238)
  box(a,b,ri(5,32),1,mix(read(a,b),0xff8039,rng()*.54))
 }
 for(let j=0;j<7;j++){
  let s=j%2?-1:1,u=R(mod(j*79+t*s*(9+j),520))-20
  portWalk(t+j,u,180+j%3*5,[0x97504c,0xe0ac6a,0x57364c,0x343451][j%4],s)
 }
 for(let j of [207,222]){box(0,j,480,4,0x291c2b);box(0,j,480,1,0xca8b76)}
 const car=R(mod(1190-t*46,1400))-385
 if(car<480)streetCar(car,174,k)
 panel(16,203,104,24,C.black,0xf4b871,0x38273d,0x442139)
 box(66,226,3,11,0x241629)
 const tram=hit('ride',16,203,104,26,'绕路甩掉跟踪',rideTram)
 center(16,209,104,'坐一圈电车',tram?C.gold:C.white)
 if(normal()){
  const rings=kioskOpen()
  const at=tramLive(),name=at?nextPassenger(z)+'在等车':'电车时刻表'
  panel(167,202,146,26,C.black,0xffbc60,at?0x972b2b:0x473141,0x251824)
  const hotCar=hit('rail',167,202,146,26,'翻车票，找同车的人',()=>carArchive(z))
  center(167,209,146,name,hotCar?C.gold:C.white,1)
  panel(357,202,110,26,C.black,0xe88847,rings?0x96362f:0x38273d,0x482338)
  const on=hit('public',357,202,110,26,'查看公用电话来电和检修进度',()=>rings?returnStreet(z):go('boothbook'))
  center(357,209,110,rings?'去接公话':'公话检修簿',on?C.gold:C.white)
 }
 box(0,0,480,23,0x171223);type(18,6,'下楼　/　南街',C.gold)
 right(430,6,dayLine(g)+'　'+g.purse+' 元',C.text,195)
 box(0,239,480,31,0x1c1525)
 type(15,248,cut(targetAt()?.tip||'点店招进门　/　电车可以降低暴露',338),C.light)
 key('go',369,243,93,22,'回房间',toWatch,'lit')
 leaveX(445,0)
}
function rideTram(){
 if(!normal())return tell('这一班只在值班时开。')
 if(g.today.ride)return tell('今晚的车开走了。')
 const cost=g.gear.pass?0:4
 ask('去海背面兜一圈？','搭车用掉 50 分钟，车票 '+cost+' 元。暴露下降 25 点。一天只能绕路一次。',()=>{
  if(!spend(50,cost,'车票'))return
  g.today.ride=1;addHeat(-2.5,'绕路');tell('下车时，街口的面包车已经不在了。',4)
 },'上车')
}


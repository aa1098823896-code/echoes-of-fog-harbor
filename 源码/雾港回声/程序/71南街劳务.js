// 木制派工牌及四张套印的劳务票。工时、底薪、完成后的时间都在开工前列明。
const shiftInk=[0xa02f25,0x35415c,0x67405b,0x984421]
function brassPin(x,y,color=0xb9412b){
 oval(x+2,y+2,5,4,0x451c23);oval(x,y,4,4,0x421c25);oval(x,y-1,4,3,color);oval(x-1,y-2,2,1,0xffb568);p(x-2,y-2,0xffefab)
}
// 胶印的四张票头，有限色，印刷网点在原格绘制。
function jobPrint(x,y,w,h,n){
 windowTo(x,y,w,h)
 const c=shiftInk[n],dark=0x322238,sun=0xffcc77,paper=0xf5d7a4,soft=mix(c,paper,.5),orange=0xd65d31,blue=0x595975
 const a=x+w,b=y+h,u=x+floor(w/2)
 box(x,y,w,h,n===0?paper:n===1?c:n===2?soft:orange)
 if(n===0){
  // 穿越海岬的航空信
  oval(x+30,y+27,23,23,orange)
  for(let j=-4;j<5;j++)box(x+4,y+28+j*4,52,1,paper)
  for(let i=0;i<42;i++){
   let l=ri(x,a),v=ri(2,14)
   box(l,b-v,ri(3,8),v,blue)
   if(i%2)box(l+2,b-v-2,1,5,blue)
   if(i%3===0)box(l+1,b-v+2,2,2,paper)
  }
  box(x,b-5,w,4,c)
  for(let k=0;k<5;k++)box(x+10+6*k,y+10+k*5,74-4*k,2,k%2?c:dark)
  const l=u-28,v=y+8
  for(let i=0;i<2;i++){
   let x=l+i*6,y=v+i*4,d=i?dark:c
   box(x,y,68,31,d)
   box(x+2,y+2,64,27,paper)
   poly(soft,x+2,y+29,x+31,y+13,x+66,y+29)
   path(d,x+2,y+28,x+34,y+10,x+66,y+28)
   poly(paper,x+2,y+2,x+66,y+2,x+34,y+21)
   path(c,x+2,y+3,x+34,y+22,x+66,y+3)
   box(x+31,y+18,6,4,c)
  }
  for(let j=0;j<3;j++){
   let x=a-28+j*8,y=b-10-13*j
   path(dark,x-5,y-2,x,y,x+6,y-3)
  }
  for(let x1=x+2;x1<a;x1+=10){line(x1,y+4,x1+4,y,blue);line(x1+5,y+4,x1+9,y,c)}
 }else if(n===1){
  // 电弧和一枚铜丝灯泡
  for(let k=0;k<26;k++){
   let t=TAU*k/26
   if(k%2===0)poly(blue,u,y+22,u+141*cos(t-.07),y+22+75*sin(t-.07),u+150*cos(t+.05),y+22+75*sin(t+.05))
   line(u+22*cos(t),y+21+20*sin(t),u+31*cos(t),y+21+25*sin(t),k%2?paper:orange)
  }
  for(let i of [-1,1]){
   const px=u+i*59
   poly(sun,px+6*i,y+4,px-11*i,y+27,px-2*i,y+27,px-6*i,b-5,px+12*i,y+21,px+4*i,y+21)
   for(let j=-2;j<=2;j++)box(px+17*i-6,y+25+j*5,12-abs(j)*3,1,soft)
  }
  oval(u,y+20,17,17,dark);oval(u,y+20,15,15,sun);oval(u-4,y+15,8,7,paper)
  poly(sun,u-14,y+25,u+14,y+25,u+8,y+38,u-8,y+38)
  path(dark,u-3,y+37,u-8,y+19,u-3,y+24,u,y+19,u+4,y+24,u+8,y+19,u+3,y+37)
  box(u-9,y+37,18,11,dark);box(u-3,y+48,6,2,orange)
  for(let j=0;j<3;j++)box(u-8,y+38+j*3,16,2,j?orange:paper)
 }else if(n===2){
  // 活字架后一台老式打字机
  for(let j=0;j<3;j++)for(let i=0;i<10;i++){
   let k=x+1+i*19,r=y+2+j*18
   panel(k,r,17,16,0x784a51,0xc5936d,0x996156,0x774556)
   let mark='电报邮校急慢改夜单印'[mod(i+3*j,10)]
   if(i<2||i>7)type(k+3,r+1,mark,paper)
  }
  box(u-42,y+1,84,24,paper);box(u-42,y+1,2,24,c)
  for(let i=0;i<4;i++)box(u-35,y+4+i*4,ri(31,68),2,i===1?orange:dark)
  box(u-52,y+19,104,8,dark);box(u-50,y+20,100,1,orange)
  poly(c,u-49,y+26,u+49,y+26,u+57,b,u-57,b)
  for(let j=0;j<3;j++)for(let k=0;k<11;k++){
   const a=u-39+k*8-j,z=y+30+6*j
   oval(a+1,z+1,3,3,dark);oval(a,z,2,2,k===7&&j===1?orange:sun)
  }
  box(u-24,b-5,48,3,dark)
 }else{
  // 挑箱码头
  oval(a-43,y+24,22,22,sun)
  for(let k=0;k<4;k++)box(a-69,y+27+4*k,50,1,orange)
  const water=b-11
  for(let j=0;j<17;j++)box(ri(x,a),water-ri(2,9),ri(2,8),11,c)
  for(let j=0;j<2;j++){
   const u=x+19+j*39
   box(u,water-27,6,28,dark)
   poly(dark,u-8,water-21,u+4,water-33,u+29,water-40,u+31,water-37,u+1,water-28,u+7,water-23)
   line(u+28,water-37,u+24,water-16,dark)
   box(u+17,water-18,13,12,blue);outline(u+18,water-17,11,10,sun)
  }
  box(x,water,w,12,dark)
  poly(dark,u,water-10,a-6,water-10,a-15,water+1,u+10,water+1)
  box(u+27,water-22,31,12,paper);box(u+33,water-30,12,9,c)
  for(let j=0;j<4;j++)box(u+29+j*7,water-20,5,4,dark)
  box(u+13,water-25,1,16,dark);box(u+12,water-27,8,3,paper)
  for(let j=0;j<16;j++)box(ri(x,a-5),water+ri(0,10),ri(2,21),1,j%3?blue:orange)
 }
 for(let j=0;j<h;j+=2)for(let k=mod(j,4);k<w;k+=4)glaze(x+k,y+j,ink,.105)
 windowTo()
}
function hireTicket(x,y,i,sel,hot){
 const [name,minutes,basic]=partJobs[i],col=sel?0xffde93:hot?0xf5d9ae:0xcdad89
 const edge=shiftInk[i]
 x+=sel?5:hot?3:0
 box(x,y+2,174,27,0x311823)
 box(x,y,174,26,col);box(x+1,y,171,1,mix(col,0xffffe8,.74))
 box(x+1,y+1,18,25,edge)
 micro(x+7,y+10,zero(i+1),0xffd4a0)
 for(let j=y;j<y+27;j+=3)box(x+21,j,1,2,0x775143)
 for(let j=y;j<y+25;j+=4)p(x+173,j,0x784036)
 for(let k of [y+5,y+20]){oval(x,k,2,2,0x351e2b);p(x+1,k-1,0xeab281)}
 type(x+28,y+7,name,sel?P.mark:P.ink,0,62)
 right(x+125,y+7,minutes+'分',P.coffee,32)
 box(x+130,y+3,1,20,0xb2856b);right(x+168,y+7,basic+'元',P.ink,35)
 if(sel){poly(0xecd393,x+174,y+5,x+183,y+12,x+174,y+21);p(x+181,y+12,0xfcdda3)}
}
panels.job=s=>{
 deskWood()
 const y=13,x=30,left=42
 panel(x,y,203,242,0x2e1823,0xd69865,0x643635,0x311c28)
 panel(x+4,y+4,195,231,0x291925,0x1e1421,0x3c2230,0xb57853)
 for(let j=0;j<4;j++){box(x+6,57+j*33,191,32,0x533035);box(x+5,58+j*33,190,1,0x8d5041)}
 panel(x+9,20,184,31,0x181626,0x857071,0x363348,0x160e21)
 for(let j of [47,215])screwAt(j,35)
 if(langBook)langPair(58,29,147,'南街劳务所','已接 '+g.today.work+' / 2',C.text,C.gold)
 else{type(58,29,'南街劳务所',C.text,2);right(205,29,'已接 '+g.today.work+' / 2',C.gold)}
 for(let j=0;j<4;j++){
  const v=61+j*33,active=(s.i??0)===j
  const hot=hit('job'+j,40,v-2,188,31,partJobs[j][0],()=>{s.i=j;s.rush=false;fx('snap')})
  hireTicket(left-1,v,j,active,hot)
 }
 const i=s.i??0,fast=!!s.rush&&i<3
 const [label,time,pay,msg]=partJobs[i]
 const valid=g.today.work<2&&time<endAt(g.day)-g.m&&(i!==3||g.sleep>=24)
 const status=g.today.work>=2?'这班的活都接完了':!valid?(i===3&&g.sleep<24?'精力不够，先歇一会':'收工赶不上交班'):''
 type(45,198,'现钱 '+g.purse,C.light,0,84);right(217,198,'欠租 '+g.arrears,g.arrears?C.gold:C.light,84)
 for(let [j,id,name] of [[0,'log','流水'],[1,'shop','五金行'],[2,'life','休息']]){
  key(id,40+j*61,218,57,21,name,()=>id==='log'?go('log',{filter:1}):go(id),'charcoal')
 }
 sheetOf(247,10,198,242,0xbe895c)
 sheetOf(240,15,211,239,0xf8dea8)
 box(243,16,1,236,0xcb7a60)
 dotted(247,41,197,P.coffee)
 brassPin(252,25)
 type(265,23,label,P.ink,1,95);right(417,23,date(g.day),P.coffee,52)
 jobPrint(252,48,186,52,i)
 outline(251,47,188,54,0x774439)
 const bonus=[12,9,9,0][i]+(fast?6:0)
 type(252,109,'底薪 '+pay+' 元',P.ink,0,78);right(440,109,bonus?'奖金至多 '+bonus+' 元':'不计件',P.mark,106)
 type(252,128,hm(g.m)+' 开工',P.blue,0,89);right(440,128,valid?hm(g.m+time)+' 收工':'余 '+remaining()+' 分',P.blue,95)
 box(252,145,188,1,0xc4946e)
 text(252,151,status||(!fast?msg:rushSheets[i]),188,status?P.mark:P.ink,3,14)
 if(i!==3&&valid){
  let hot=hit('rush',250,194,190,19,'加急单，整单无误奖励六元',()=>{s.rush=!fast;fx('snap')})
  box(253,198,11,11,hot?P.blue:P.coffee);box(254,199,9,9,hot?P.rose:P.light)
  if(fast)tickMark(255,203,P.mark,8)
  const ink=hot||fast?P.mark:P.coffee,prize=fast?'已含全对奖 6 元':'全对另奖 6 元'
  if(langBook)langPair(269,197,170,jobWord(0,'加急单'),prize,ink,ink)
  else{type(269,197,'加急单',ink);right(439,197,prize,ink)}
 }else if(i===3&&valid)type(252,197,'费力活，自动做完',P.coffee)
 key('go',252,218,187,24,g.work?'接着做':valid?'接下这班':'回到现场',valid||g.work?()=>jobsOffer(i,fast):toWatch,'red')
 leaveX(425,14);watchCorner()
}

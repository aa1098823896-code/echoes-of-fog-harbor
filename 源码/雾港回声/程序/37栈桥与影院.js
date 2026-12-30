function beaconPier(x,y,kind,t,no,lit){
 const shade=0x221831,hi=0xffce8e
 oval(x,y+21,33,6,0x2d1f37);box(x-8,y-32,16,54,shade);box(x-6,y-28,9,48,0x653747)
 box(x-28,y+9,57,10,shade);box(x-25,y+9,52,5,0x995443);box(x-23,y+11,43,1,0xfcc46f)
 for(let i=0;i<3;i++)box(x-9,y+16+i*2,18,1,honey)
 oval(x,y-24,22,22,shade);oval(x,y-25,21,21,0xeb8b4e)
 oval(x,y-25,19,19,0x513049);oval(x,y-25,18,18,lit?0x923635:0x35233e)
 for(let a of [-13,13])for(let b of [-13,13])p(x+a,y-25+b,puttyRoad)
 const u=x,v=y-26,c=lit?0xfff0ab:hi
 if(kind===0){
  oval(u,v-7,4,4,c);oval(u,v-7,2,2,plum);box(u-1,v-4,3,14,c);box(u-7,v-2,15,2,c)
  for(let a of [-1,1]){path(c,u,v+11,u+7*a,v+7,u+11*a,v+2);path(c,u,v+10,u+7*a,v+6,u+9*a,v+2);poly(c,u+12*a,v,u+12*a,v+6,u+6*a,v+3)}
 }else if(kind===1){
  for(let j of [-1,1]){oval(u+j*3,v+j*5,8,4,c);poly(c,u-j*1,v+j*5,u-j*9,v+j*5-4,u-j*9,v+j*5+4);p(u+j*8,v+j*5-1,ink)}
 }else{
  poly(c,u-12,v+5,u+12,v+5,u+7,v+10,u-7,v+10);box(u,v-13,2,18,c)
  poly(c,u-2,v-10,u-10,v+2,u-2,v+2);poly(c,u+4,v-7,u+11,v+2,u+4,v+2)
 }
 panel(x-17,y-4,35,15,shade,0xb47951,lit?0xffcb6c:0x463343,shade)
 for(let j=0;j<no;j++){
  const a=x+7*j-3*(no-1)
  oval(a,y+3,3,3,lit?0xfff7c8:0xff9d48);p(a-1,y+2,cream)
 }
 if(lit)lampBloom(x,y-9,43,47,0xff9829,.37)
}
roads[0]=(a,s,t,q)=>{
 skyRoad(0,t,285,69,106,21)
 quay(t,0,283,106,160);paving(0,147,291)
 gantry(447,83,-36,113);gantry(410,94,30,111)
 // 灯塔与对岸对时的光斑。
 poly(ink,154,108,159,46,171,46,177,108)
 poly(0xe8ab74,156,107,160,50,169,50,173,107)
 for(let j=0;j<3;j++)box(158,60+j*17,15,7,0xb23d39)
 box(154,44,23,7,ink);box(157,32,17,13,ink);box(159,33,13,10,0xffeba4)
 poly(ink,154,32,165,24,177,32);box(165,17,1,12,plum)
 lampBloom(166,37,27,34,0xffb148,.34+.13*sin(t*2.3))
 railing(0,122,480,31)
 for(let i=0;i<2;i++){let x=80+i*331;wire(x,2,486,19,28+i*11,plum)}
 serviceLamp(463,59,100)
 phoneBox(s,17,13,t,a.coin===1)
 mechanic(124,166,t,-1,!a.cat)
 serviceCase(138,176,a.cat)
 const perch=q.pick!=null&&q.pick!==0?158:141
 const x=a.cat?69:187,y=a.cat?perch:167
 if(perch===141)beam(48,143,41,6,ink,honey,wood,gold)
 if(!a.coin)brassCoin(186,165,0xef8b43,7)
 if(a.cat===1&&!ui.dim&&ui.t-(s.jumped||-20)<.65){
  const v=(ui.t-s.jumped)/.65
  catAt(187-R(118*v),R(lerp(167,perch,v)-33*sin(v*PI)),t,ink,0xffa85e)
 }else catAt(x,y,t,ink,0xffa85e)
 const order=[1,2,0],clicked=a.light||[]
 for(let i=0;i<3;i++){
  const x=239+79*i
  beaconPier(x,141,i,t,[3,1,2][i],clicked.includes(i))
  roadPart(s,'light'+i,[x-25,91,52,65],['铁锚','双鱼','帆船'][i],()=>{
   if(a.coin!==2)return roadNo(s,'灯没电。先把柯枣那枚两分钱投进公话亭。')
   if(i!==order[clicked.length]){a.light=[];return roadNo(s,'铃只响了半声。重新从一颗灯泡的那根柱子开始。')}
   a.light=[...clicked,i];fx('tick')
   if(a.light.length===3)roadSolved(s)
  })
 }
 roadPart(s,'booth',[25,56,44,62],'两分一次　投币口',()=>{
  if(!a.coin)return roadNo(s,'柜子空了。那只猫刚才把一枚铜钱当成了鱼干。')
  a.coin=2;roadYes(s,'三根旧柱子都通电了。依次按一、二、三颗灯泡的柱子。')
 })
 if(!a.cat)roadPart(s,'cat',[169,142,40,36],'哄一哄堤上的猫',()=>{a.cat=1;s.jumped=ui.t;roadYes(s,'它跳上了窗台。刚才蹲着的地方有东西在发亮。')})
 else if(!a.coin)roadPart(s,'coin',[172,151,30,28],'捡起两分钱',()=>{a.coin=1;roadYes(s,'摸出两分钱。投到你左边那座红色电话亭里。')})
 if(q.fix){serviceCase(194,177,true);brassCoin(191,169,0xf3bd58,6)}
 explain(s,!a.cat?'检修匣里少了一枚两分钱。堤上有只猫，它好像知道钱在哪儿。':!a.coin?'猫让开了。看看它原来蹲着的地方。':a.coin===1?'把捡到的钱投进公话亭。':'按灯泡从少到多接通三根信号柱。已经接通 '+clicked.length+' 根。',!a.cat?'点工具箱右边的小黑猫。':!a.coin?'拿走台阶上那枚铜钱。':a.coin===1?'点左边玻璃后面的红电话。':'中间双鱼只有一颗灯，右边的帆船有两颗，最后是左边的锚。')
}
function marqueeBulb(x,y,t,c=0xffb64a){
 let o=ui.dim||sin(t*3+x+y)>.02
 oval(x,y,3,3,ink);oval(x,y,2,2,o?c:0xcd583a);p(x,y-1,o?0xfff8ba:cream)
 if(o)lampBloom(x,y,9,9,0xfa6433,.33)
}
function filmPanel(x,y,part,t,ok){
 const pale=ok?0xffea9c:0xdb9b7a
 panel(x,y,75,88,0x231423,0xa54c41,0x181323,0x572737)
 for(let j=0;j<10;j++)for(let v of [y+4,y+80])box(x+4+j*7,v,4,4,j===2?plum:pale)
 for(let j=0;j<64;j++)box(x+5,y+11+j,65,1,mix(0x634565,pale,j/65))
 oval(x+52,y+29,10,10,0xffdf9f)
 for(let j=0;j<5;j++)box(x+6+j*13,y+39+j%2*4,12,20,0x9a5d5d)
 box(x+5,y+58,65,16,0x34233d);box(x+5,y+58,65,2,0x633048)
 panel(x+45,y+22,19,39,0x452137,0xb56653,0x803242,plum)
 box(x+49,y+26,12,5,pale);box(x+47,y+33,15,24,0x332437)
 box(x+52,y+34,7,11,0xcf4226);box(x+53,y+37,3,4,0xffde89)
 let u=x+[18,34,44][part],v=y+65-(part===2?9:0)
 for(let a of [1,-1]){let i=part===0?3:1;line(u,v-8,u+i*a,v,ink);line(u+1,v-8,u+1+i*a,v,ink)}
 box(u-4,v-18,8,12,ink);oval(u,v-21,5,5,0x291629);box(u+3,v-23,3,4,0xd8845f)
 let a=part!==0?x+44:u+11,b=part!==0?y+65:v-6
 box(a-6,b-10,14,3,pale);for(let j of [a-5,a+4])box(j,b-7,2,8,pale)
 for(let i=0;i<2;i++)line(u,v-15+i,part===2?x+54:x+29,part===2?y+35+i:b-9+i,ink)
 if(part===2)lampBloom(x+55,y+32,14,24,0xffce67,.41)
 for(let a of [x+9,x+62])box(a,y+22,1,26,0xca896e)
}
roads[1]=(a,s,t,q)=>{
 skyRoad(1,t,235,82,109);paving(1,141,153)
 const dark=0x1f1227
 box(0,0,329,145,dark)
 for(let j=0;j<20;j++)for(let k=0;k<25;k++){
  const x=k*14-j%2*7
  if(x<311)box(x,j*7,13,6,pick([0x54243c,0x7c3440,0x653045]))
 }
 panel(14,6,289,43,dark,0xf78439,0x7a2436,plum)
 panel(26,13,265,30,dark,0xff9960,0x321a34,amberRoad)
 center(26,20,265,'星月影院　·　加映',0xffd978,4)
 for(let j=0;j<27;j++){marqueeBulb(23+j*10,9,t);marqueeBulb(23+j*10,46,t)}
 lampBloom(157,29,138,48,0xed4d23,.19)
 panel(12,48,294,101,ink,0xe59c54,0x472040,plum)
 for(let j=0;j<3;j++){
  panel(25,54+j*31,25,30,ink,0xeca166,0xaa3642,0x4e142d)
  type(31,62+j*31,['儿','童','场'][j],cream)
 }
 for(let j=0;j<3;j++)box(0,147+j*7,327-j*10,6,j%2?0x42233f:0x663242)
 for(let j=0;j<52;j++)box(ri(0,225),ri(150,168),ri(2,6),1,0x8f5049)
 serviceLamp(451,61,111)
 phoneBox(s,347,14,t,true)
 mechanic(314,171,t,-1,!a.film)
 const strip=a.seq||[1,2,0]
 for(let j=0;j<3;j++){
  let x=58+j*81
  if(!a.film&&j===1){
   panel(x,56,75,88,plum,wood,dark,0xae6243)
   path(0x63505b,x+7,66,x+65,135);path(0x63505b,x+65,66,x+7,135)
  }else filmPanel(x,56,strip[j],t,q.fix)
  if(a.sel===j)corners(x-2,54,79,92,C.gold,7)
  roadPart(s,'film'+j,[x,56,75,88],!a.film?'缺了一格底片':['搬着凳子','放下凳子','站上凳子'][strip[j]],()=>{
   if(!a.film)return roadNo(s,'还有一截胶片藏在台阶旁的卷筒里。')
   if(a.sel===j){a.sel=null;return}
   if(a.sel==null){a.sel=j;return roadYes(s,'选好一格，再碰另一格交换位置。')}
   let seq=[...strip],j1=a.sel;seq[j1]=strip[j];seq[j]=strip[j1]
   a.seq=seq;a.sel=null
   if(seq.join('')==='012')roadSolved(s)
   else roadYes(s,'还不通顺。顺着小孩的脚步往前想。')
  })
 }
 if(!a.film){
  let x=178,y=170
  for(let i=0;i<3;i++){let a=x+15*i;box(a,159,14,18,ink);box(a+2,162,10,10,honey)}
  roller(x,y,14,t*.2,0xb47854);box(x-16,185,47,2,ink)
  roadPart(s,'roll',[159,152,53,38],'捡起片筒',()=>{a.film=true;roadYes(s,'装进去了。点两格交换位置，让小孩从搬凳子一直走到打通电话。')})
 }
 explain(s,a.film?'点两格胶片交换位置。从左向右，小孩要先搬来凳子，再够到投币口。':'正中间的胶片掉了。散场的人刚把什么东西踢下台阶。',a.film?'第一格搬来凳子，第二格把它放下，最后一格站上去。点任意两格交换。':'点台阶下那卷胶片。')
}

// 中台区的内外四个位置。每扇门和每一份稿件都留着某个人做过的事。
function tallDoor(x,y,w,h,color=0x873f3d,sign=''){
 panel(x-3,y-3,w+6,h+5,ink,0xbf8555,0x60343c,0x3a1b2c)
 panel(x,y,w,h,ink,0xc17c56,color,0x352035)
 box(x+5,y+5,w-10,R(h*.31),0x322c41)
 for(let i=0;i<w-12;i+=4)box(x+6+i,y+6,2,R(h*.31)-2,0x53405a)
 for(let i of [.43,.7])panel(x+5,y+R(h*i),w-10,R(h*.22),0x432237,0x46263c,color,0xd17648)
 if(sign){box(x+4,y+14,w-8,18,0xe4bb85);signage(x+7,y+17,sign,0x562237)}
 box(x+w-7,y+R(h*.56),5,12,ink);oval(x+w-6,y+R(h*.6),3,3,0xe6ab4e)
}
function speakingRod(x,y,d=1){
 box(x-5,y-4,12,5,ink);box(x-5,y-4,10,2,copper)
 heavy(x,y-4,x+5*d,y-18,1,ink);heavy(x+5*d,y-18,x+14*d,y-22,1,0xb57656)
 oval(x+14*d,y-22,4,4,0x201929);p(x+13*d,y-25,amber)
}
function rostrum(x,y,w,s){
 panel(x+3,y+5,w-6,47,ink,0xd78054,0x793741,0x361730)
 beam(x-1,y,w+2,7,ink,0x944030,0xa55c37,0xde8049)
 for(let j=8;j<w-7;j+=7){box(x+j,y+10,4,40,0x4b2540);box(x+j+1,y+10,1,40,0xad5446)}
 let n=s.length*13+8,u=x+R((w-n)*.5)
 panel(u,y+13,n,21,ink,amber,0xdda769,wood)
 signage(u+4,y+18,s,0x642439,1)
}
makeSet(40,[0x68414b,0xa04c3b,0x643440,0],[111,23,0xfaac60],null,[[135,113],[47,104],[189,91],[89,115]],
 [[111,1,'knock'],[163,1,'raise'],[74,-1,'seat'],[134,-1,'talk']],
 [[219,20,30,76,'门缝','门后面那一边磨得发亮。人多的时候，整扇门会往里面鼓。'],[5,142,94,30,'后排','椅子下面掉着一枚旧电车代币。鞋匠给每只凳脚都钉了一个软皮垫。'],[173,84,28,24,'摆在桌上的杯子','杯沿薄薄一圈口红。有人喝掉了给证人倒的茶。']],
 s=>{
  for(let j=0;j<12;j++){let x=3+20*j;box(x,1,19,90,j%2?0x703538:0x713b42);box(x,2,1,87,0x9f5945)}
  tallDoor(181,13,63,116,0x6f3541,'旁听席')
  panel(55,13,112,50,ink,0xeda253,0x772434,wood)
  panel(60,18,102,40,0xefa555,0xf97837,0x872535,0xf58132)
  signage(70,32,'港务听证厅',0xffcf7a,5)
  stageVelvet(0,0,38,111,0x7b1e33,true,.1)
  box(35,0,139,9,0x472038);lampRail(75,9,73,0xfec267)
  for(let j=0;j<3;j++)chairAt(44+55*j,120,0x7e3634,44)
  box(172,0,6,117,0x381c31);box(174,0,2,116,0xc57548)
  oldClock(27,34,14,s.t,true)
 },s=>{
  rostrum(24,105,63,'记录');rostrum(86,112,74,'主持人');rostrum(160,105,78,'证人')
  speakingRod(97,111,1);speakingRod(209,104,-1)
  paperStack(61,104,15,2);paperStack(139,112,16,3)
  for(let a of [43,183]){box(a,92,7,13,0xe7c494);box(a,93,8,2,0x97403a);steamAt(a+2,91,s.t,1)}
  for(let j=0;j<5;j++){
   let x=j*54-4,y=141+R(sin(j*.83)*3)
   panel(x,y,43,36,ink,0x99513e,0x53283e,0x361a2c)
   panel(x+3,y+3,37,27,0x2f192c,0x844340,0x47203a,0x522537)
   box(x+14,y+8,15,4,copper)
  }
 })
// 从机器侧面看过去。字车左行，撞右挡块后再推回去。纸在滚筒之后，按键在手边。
function typeBeat(t){
 const phase=mod(t,4.8),row=min(15,floor(phase*4)),u=mod(phase*4,1)
 return {at:phase<4?row:-1,travel:phase<4?R(row*.57):R(9*(1-ramp(phase,4.2,4.69))),down:phase<4?R(3*sin(PI*u)):0,returning:ramp(phase,4,4.22)*(1-ramp(phase,4.56,4.8))}
}
function writerAt(x,y,t,k=0,rows=0){
 const {at,travel,down,returning}=typeBeat(t),u=x+13-travel
 const lines=clamp(0,rows,4),top=y-25-lines*3
 panel(u-9,top,24,16+lines*3,ink,0xffecc2,0xffd092,copper)
 box(u+11,top+1,3,14+lines*3,0xe69e67)
 for(let j=0;j<lines;j++){
  let n=j===lines-1&&k?Math.max(1,at===-1?15:at):[16,11,17,13][j]
  for(let i=0;i<n;i++)if((i+3*j)%7!==2)box(u-6+i,top+3+j*3,1,1,0x734052)
 }
 box(u-14,y-22,32,7,ink);box(u-14,y-21,28,3,0x623646)
 for(let a of [-14,18]){oval(u+a,y-18,4,4,ink);oval(u+a,y-18,2,2,0x7f514c);p(u+a,y-20,putty)}
 path(copper,u-10,y-19,u-14,y-25,u-21,y-25)
 box(u-23,y-27,8,2,ink);box(u-22,y-27,6,1,amber)
 if(at===15&&k)box(u+11,y-21,3,2,0xff5921)
 panel(x-28,y-5,55,6,ink,0x8b635c,0x402538,0x301b2f)
 poly(ink,x-29,y-3,x-12,y-15,x-6,y-15,x,y-20,x+23,y-20,x+25,y-3)
 poly(0x554054,x-25,y-4,x-10,y-13,x-4,y-13,x,y-19,x+21,y-19,x+23,y-4)
 box(x-4,y-13,24,7,0x332339);box(x-4,y-14,23,2,0x936562)
 for(let j=0;j<5;j++)box(x-1+j*4,y-12,2,4,0x694456)
 oval(x+16,y-15,3,3,ink);oval(x+16,y-16,2,2,copper);p(x+16,y-17,amber)
 for(let j=0;j<3;j++)for(let h=0;h<4;h++){
  let a=x-28+h*4+j*3,b=y-7-j*4+(k&&at>=0&&((at*7)%11)===4*j+h?down:0)
  box(a,b,3,4,0x201628);box(a,b-1,3,2,j===1&&h===2?0xfffce3:putty);p(a+1,b,0x987165)
 }
 if(down>1&&k){line(x-4,y-16,x+1,y-20,putty);p(x+1,y-21,ink)}
}
makeSet(41,[0x635269,0x854150,0x6d4a51,2],[102,46,0xffd77b],[68,8,86,53,2],[[118,121],[193,96],[51,102],[176,130]],
 [[91,1,'type'],[157,1,'sort'],[176,-1,'write'],[73,-1,'fold']],
 [[151,9,63,53,'空白校样','一行字空在了两道蓝线中间。前面的字缩得很小，像是怕挨着谁。'],[4,23,57,54,'过期卷宗','缺少的那几页用报纸暂时代替，隐约有广播主持人读过的文章。'],[95,102,45,25,'字盘','逗号比别的键亮一点。她打完一句生气的话，用逗号替来人留一步。']],
 s=>{
  rack(1,0,61,107,4,0x6f4144,1)
  rack(205,10,48,103,4,0x8a4043,3)
  panel(151,9,63,53,ink,copper,0x985c48,wood)
  for(let i=0;i<2;i++){
   let x=155+i*28;box(x,15,26,41,0xffd6a2)
   box(x+10,14,6,4,copper)
   for(let j=0;j<8;j++)if(j!==3)box(x+3,22+4*j,ri(9,21),1,j%3===0?0xa54341:0x6b5963)
  }
  shortCord(31,0,217,5,11,ink)
  lampRail(81,9,48,0xffd589)
  tableAt(0,105,72);paperStack(29,103,37,8);mailPiece(13,90,25,putty)
  tableAt(175,99,76);paperStack(178,99,22,6);paperStack(221,98,25,8)
  lowCabinet(196,104,60,40,0x6c3e48)
 },s=>{
  tableAt(49,125,143,49,0xac6947,0x67404e)
  const a=s.cast[0],busy=a?.post==='type',speed=a?.elapsed||0
  writerAt(128,124,busy?speed:0,busy?1:0,busy?R(a.blend*min(4,1+floor(speed/4.8))):0)
  paperStack(162,124,25,3);paperStack(59,124,27,3)
  for(let j=0;j<3;j++)mailPiece(191+j*17,139+6*j,34,pick([0xe7b386,0xf2c692,0xffc999]),1)
  for(let i=0;i<5;i++){let u=ri(0,57),v=ri(134,170);oval(u,v,ri(3,7),ri(3,5),0xd7ad95);p(u-1,v+1,0xae5060)}
  box(13,143,26,24,0x45263c);box(10,140,32,6,0x995346)
  for(let j=0;j<3;j++)oval(17+j*9,141,6,4,0xd5ab8f)
 })
function crossingArm(x,y,a,n){
 for(let i=0;i<n;i++){
  let u=x+i*cos(a),v=y-i*sin(a)
  box(u,v-3,3,7,i%21<10?0xd34635:putty)
  p(u,v+3,0x53253a);p(u,v-3,0xf8c883)
 }
 for(let i=15;i<n;i+=21){
  let u=x+i*cos(a),v=y-i*sin(a)
  p(u-2,v-1,ink);p(u+2,v-1,ink)
  path(0xa7342f,u-1,v+1,u,v+2,u+1,v+1)
 }
 panel(x-8,y-12,19,68,ink,copper,0xb84c30,0x5a2439)
 box(x-2,y+12,6,44,0x392337);gearWheel(x,y,7,-a,0xda7b3f)
}
makeSet(42,[0x3d425a,0x6d4255,0x583f4f,1],[177,29,0xffad5b],[3,4,145,105,4],[[173,111],[36,91],[207,58],[82,141]],
 [[147,1,'stamp'],[102,-1,'raise'],[185,1,'sort'],[129,-1,'wheel']],
 [[12,75,96,50,'横杆','油漆底下画着几张不怎么像的笑脸。横杆抬起来，看起来全在仰头等人。'],[150,9,48,48,'门房镜子','圆镜朝下倾斜，正好照见柜台底下摞着的饭盒。'],[193,89,34,25,'印章','蓝印匣下面压着一张红枣糕的配方，写着，等孩子回来再放糖。']],
 s=>{
  windowTo(4,31,143,75)
  box(3,74,145,38,0x5b4354)
  for(let j=0;j<8;j++)box(j*21,89,13,2,putty)
  let u=mod(s.t*15,415)-150
  streetTram(u,17,s.t,false)
  for(let j=0;j<11;j++){let a=j*16;box(a,49,3,58,0x3a2639);poly(0x402538,a-2,51,a+1,43,a+5,51)}
  box(3,57,144,3,0x372436);box(3,88,144,4,0x372436);windowTo()
  for(let x of [3,59,136,240])steelSpar(x,-1,136,0x7e3d47)
  box(3,4,144,6,0x81463e);box(3,5,143,2,0xc77546)
  gearWheel(174,33,22,0,0xbd6e47)
  oval(174,33,19,18,0x3f425d);oval(175,30,16,15,0x595978)
  box(161,35,26,5,0x8f433f);line(161,32,175,18,0xada294);line(165,34,178,20,0x8c8897)
  keySlots(198,10,3,5)
  panel(151,66,45,32,ink,copper,0x884834,wood);signage(159,76,'门卫',0xf9d085,4)
  railSignal(22,89,mod(floor(s.m/35),2))
 },s=>{
  let a=mod(s.m,70),k=min(ramp(a,0,6),1-ramp(a,17,25))
  crossingArm(13,115,.9*k,92)
  rostrum(154,111,101,'访客登记')
  poly(0xffefca,196,109,212,106,221,111,201,113)
  box(199,111,10,1,0x933c3a)
  box(202,103,19,7,0x273556);box(204,105,16,4,0x465b94)
  stampHolder(210,109);paperStack(167,111,28,3)
  box(0,0,250,4,0x2d2436);box(0,164,250,12,0x271a2a)
  for(let j=0;j<12;j++)box(2+j*23,164,12,5,0x9c573c)
 })
function portModel(x,y){
 panel(x,y,67,21,ink,0xce823b,0x773335,0x341d2f)
 for(let j=0;j<7;j++){
  let a=x+j*9+4,v=y+14
  box(a,v-8,6,10,0xc19a66);box(a+1,v-6,2,3,0x492b3c)
  poly(0x542539,a-1,v-8,a+3,v-12,a+7,v-8)
 }
}
makeSet(43,[0x713740,0x9e5139,0x653542,0],[170,53,0xff9a4a],[9,2,228,93,4],[[157,111],[53,107],[209,85],[127,123]],
 [[138,1,'write'],[94,-1,'read'],[175,-1,'look'],[118,-1,'stamp']],
 [[3,91,69,26,'微缩街道','房子一栋也没有少。楼道被涂成了透明的，站在外面就看得见每一扇门。'],[151,122,62,33,'抽屉','底板被人画了两道线。第一道是门牌，第二道藏得深一点，是人的名字。'],[69,94,39,57,'空线头','桌边有一根电话线。尽头没有插头，只有个放得进两枚硬币的铁匣子。']],
 s=>{
  for(let i=0;i<4;i++){box(6+i*60,3,6,99,0x382036);box(7+i*60,3,1,98,0xb36d52)}
  for(let j=0;j<4;j++){box(8,6+j*7,228,4,0x3d2437);box(8,8+j*7,228,1,0x693638)}
  stageVelvet(-6,0,43,125,0x7a1e36,true,.21);stageVelvet(216,0,43,122,0x7a1832,true,.28)
  for(let j=0;j<2;j++)box(30,46+j*33,187,2,0x553140)
  ceilingLight(126,19,0x9d473b,true)
  tableAt(-5,115,83,36);portModel(5,94)
  lowCabinet(196,86,55,58,0x6d3144);floweringPot(220,87,46,1)
  chairAt(103,123,0x953940,53)
  box(95,64,32,7,0x3b1d33);box(98,65,24,4,0x904140)
  bentLamp(194,110,-1,0x63253d)
 },s=>{
  oval(128,151,99,20,0x452034);oval(128,150,94,19,0xad5b43);oval(128,150,88,17,0x733342)
  panel(65,113,158,46,ink,0xefaa5b,0x843436,0x502039)
  for(let j=0;j<2;j++){
   panel(153,124+15*j,58,14,0x441f36,0xaf5a48,0x6f2837,ink);box(175,128+15*j,16,3,0xe69956)
  }
  panel(73,121,75,31,0x482033,0xbb6244,0x722b36,0x9f4638)
  beam(59,110,165,9,ink,0x743132,0x9d5543,0xe4aa4f)
  box(185,106,18,5,ink);box(187,104,14,3,0x63253d)
  box(94,100,9,11,0x2b1f33);shortCord(69,145,97,108,17,ink)
  paperStack(119,110,20,3);stampHolder(149,110)
  booksAt(74,109,3);box(0,169,250,4,0x381934)
 })


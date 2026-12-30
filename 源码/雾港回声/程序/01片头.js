// 片头。雨停在旧城区，亮灯的电话亭是第一处可玩的物件。
function wire(x,y,u,v,bow,color,thick=1){
 for(let a=x;a<=u;a++){
  let f=(a-x)/(u-x),h=R(lerp(y,v,f)+4*f*(1-f)*bow)
  box(a,h,1,thick,color)
 }
}
function lampBloom(x,y,w,h,c,tone){
 for(let j=max(0,y-h);j<=min(H-1,y+h);j++)for(let i=max(0,x-w);i<=min(W-1,x+w);i++){
  let f=bloom(i,j,x,y,w,h)
  if(f>0)glaze(i,j,c,tone*f)
 }
}
function gantry(x,y,k,b){
 let c=0x24182e
 box(x,y,4,b-y,c);box(x-4,y-3,12,5,c)
 path(c,x-2,y-3,x+3,y-19,x+6,y-6,x+k,y-15,x-8,y-2)
 line(x+3,y-19,x+k,y-15,c);line(x+k-3,y-14,x+k-3,y+3,c)
 box(x+k-4,y+1,3,3,c);p(x+3,y-20,0xff624b)
}
function catAt(x,y,t,coat,edge){
 const glow=0xffa766
 for(let i=0;i<17;i++){
  let a=x-2+i,b=y+R(sin(i*.22+t*1.25)*i*.13)+1
  oval(a,b,1,1,coat);p(a,b-1,edge)
 }
 oval(x,y-3,8,5,coat);oval(x-3,y-7,5,7,coat);oval(x-5,y-12,5,4,coat)
 poly(coat,x-10,y-11,x-10,y-17,x-6,y-14,x-2,y-17,x-1,y-10)
 path(edge,x-10,y-11,x-10,y-16,x-7,y-14,x-5,y-14,x-2,y-16)
 path(edge,x-8,y-8,x-8,y-4,x-7,y-3);box(x-9,y-12,1,1,mod(t,3.4)>.17?glow:coat)
 box(x-10,y-10,2,1,0xe69052);line(x-4,y-1,x-4,y-6,edge);box(x-8,y,3,1,glow)
}
function booth(x,y,t,hot,plate=true){
 const soot=0x120f20,side=0x371e32,iron=0x5b2838,red=0xb3382a,fire=0xe8592f,rim=0xffb360,bulb=hot?0xfff8c6:0xffe3a6
 const B=(a,b,w,h,c)=>box(x+a,y+b,w,h,c),L=(a,b,u,v,c)=>line(x+a,y+b,x+u,y+v,c)
 poly(soot,x-7,y+146,x+87,y+146,x+110,y+157,x-8,y+157)
 poly(soot,x-3,y+1,x+54,y-3,x+90,y+10,x+88,y+150,x+54,y+158,x-3,y+156)
 poly(side,x+54,y,x+88,y+9,x+87,y+148,x+54,y+154)
 // 侧玻璃，有灯影、雨痕和反向的房屋轮廓
 for(let i=58;i<85;i++){
  let d=i-58
  B(i,28+R(d*.21),1,111-R(d*.31),mix(0x764054,0x251d36,d/24))
  if(i%5===0)B(i,87-ri(0,18),1,28,iron)
 }
 poly(0x563150,x+61,y+118,x+81,y+75,x+81,y+88,x+61,y+124)
 for(let j=0;j<3;j++){
  let a=55+j*14
  B(a+1,18,4,133,soot);B(a+1,28,1,113,0x873342)
  if(j<2)for(let k of [49,98,133])L(a,k,a+15,k+(k>100?-3:3),0x271526)
 }
 B(0,3,57,152,iron);B(2,19,51,130,soot)
 for(let i=0;i<116;i++)B(5,24+i,47,1,gradient([[0,0xffbb61],[.15,0xb84326],[.52,0x812938],[1,0x271932]],i/116))
 B(7,25,6,101,0x692637)
 B(14,27,2,112,0x702337)
 for(let a of [21,42])B(a,27,1,115,0x652337)
 B(5,25,47,2,0xffad48);B(10,25,36,2,bulb)
 // 手写告示、螺钉和电线管
 B(16,34,13,17,0x531e2b);B(16,33,12,16,0xffca79)
 for(let j=0;j<4;j++)B(18,36+j*3,ri(4,8),1,0x974337)
 B(21,32,3,2,0xe96330)
 B(34,32,10,9,0x7e2630);B(35,33,8,7,rim);B(36,34,6,5,red)
 B(37,36,4,1,cream);B(12,49,1,42,rim)
 B(13,90,32,4,soot);B(14,89,31,1,fire)
 // 投币机，弯线和悬起的听筒
 B(19,54,25,30,soot);B(17,53,24,27,0x311822);B(17,53,23,26,0xa02523)
 B(17,53,21,23,0xdf4328);B(17,53,21,2,0xffa046);B(37,55,2,18,0x8e2023)
 B(28,57,8,4,soot);B(29,57,6,2,0xffd37f)
 for(let j=0;j<4;j++)for(let k=0;k<3;k++){
  B(27+k*3,64+j*3,2,2,0x411926);B(27+k*3,64+j*3,2,1,0xffbe70)
 }
 B(19,62,4,12,0x791d2d);B(17,53,5,22,soot);B(15,54,8,6,soot);B(15,70,8,6,soot)
 B(15,53,7,1,rim);B(16,55,4,1,0x873e3a);B(17,60,1,10,0xff8a37)
 B(16,70,4,1,0xa54131)
 for(let i=0;i<14;i++){B(17+i,77+R(12*sin(i*.23)),2,2,soot);p(x+17+i,y+77+R(12*sin(i*.23)),0x2a1a25)}
 B(10,92,37,2,0xf47c39);B(9,94,39,3,0x581e2d)
 B(24,98,12,37,0x3a192a);B(26,99,3,35,0x672432)
 for(let j=0;j<46;j++)B(ri(6,48),ri(99,136),ri(1,3),1,pick([0x9c392d,0x652736,0x391f31]))
 // 玻璃的刮痕，斜向的街灯倒影
 for(let i=7;i<49;i++)for(let j=26;j<140;j++){
  let n=i+.37*j
  if(n>=39&&n<42||n>=44&&n<52||n>71&&n<72)glaze(x+i,y+j,0xffd598,n>50?.09:.052)
 }
 for(let i=0;i<43;i++){
  let a=ri(9,49),b=ri(32,133);glaze(x+a,y+b,0xffde92,.54);glaze(x+a,y+b+1,0x291627,.7)
 }
 B(2,22,3,127,red);B(1,22,1,127,0xff6738);B(4,28,1,77,0xf4963e)
 B(49,21,4,127,red);B(48,25,1,108,0xe55c2f)
 B(8,26,1,116,iron);B(8,27,1,32,rim)
 for(let a of [42,92,132]){B(5,a,44,2,iron);B(5,a,41,1,0xca3526)}
 B(3,141,50,7,0x772330);B(1,148,54,4,soot);B(0,152,57,3,red);B(-2,155,60,3,soot)
 B(51,66,2,11,0xffad50)
 // 顶灯牌
 poly(iron,x+54,y-3,x+92,y+6,x+92,y+27,x+54,y+24)
 L(56,0,90,8,0x8a393d);L(54,3,90,11,0x632537)
 for(let j=0;j<5;j++)B(60+5*j,12+j,2,7,0x2c192c)
 B(-5,-2,63,27,soot);B(-4,-1,60,24,red);B(-3,0,59,3,fire);B(-4,3,61,3,0x822030)
 B(-5,-3,65,3,soot);B(-3,-2,59,1,rim)
 B(0,5,53,16,iron);B(1,6,51,14,bulb)
 if(plate&&y+18>=0){if(isSourceLang())type(x+7,y+7,'公用电话',0x84262c,-1);else center(x+3,y+7,51,'公用电话',0x84262c)}
 B(-2,22,56,1,0xee6234);B(-1,24,54,1,0xf97632)
 lampBloom(x+25,y+15,52,46,0xff9226,hot?.21:.1)
 lampBloom(x+29,y+25,31,24,0xffad41,.24)
 lampBloom(x+13,y+56,20,35,0xff8130,hot?.32:.1)
}
function coverArt(t,hot){
 seed=409
 // 潮水和层叠云墙
 const sky=[[0,0x13122f],[.16,0x372454],[.34,0x704064],[.54,0xdb6361],[.74,0xff9459],[1,0xffdfa4]]
 const horizon=142
 for(let j=0;j<145;j++)box(0,j,480,1,gradient(sky,j/horizon))
 for(let j=0;j<120;j++){
  let x=R(mod(ri(0,625)+t*(.31+j%5*.15),625))-145,y=ri(1,100),w=ri(20,114)
  let c=gradient(sky,y/horizon),cc=gradient(sky,(y-18)/horizon)
  for(let i=0;i<3;i++)box(x+ri(-18,9),y-i*2,w*ri(4,10)*.1,ri(1,3),mix(c,cc,rng()))
  if(y>56)box(x,y+2,ri(8,53),1,mix(c,0xffba6a,.4))
 }
 for(let j=0;j<113;j++){let a=ri(0,479),b=ri(0,56);glaze(a,b,cream,.17+.46*(cos(j+t*.95)+1)*.5)}
 lampBloom(288,100,122,88,0xff7d38,.7)
 oval(287,97,24,24,0xffffbc)
 for(let j=0;j<10;j++){
  let y=98+j*2
  box(257+ri(-13,13),y,ri(31,88),1,mix(0xfca95a,0xffcb71,j*.04))
 }
 for(let j=0;j<3;j++){
  for(let x=0;x<480;x++){
   let h=R(109+9*j+13*sin(x*.022+j*2)+4*sin(x*.12+j)+1.3*sin(x*.28)+1.2*cos(x*.36+j))
   if(x>230&&x<350)h+=R(15*sin((x-230)/120*PI))
   box(x,h,1,151-h,[0xd56962,0x995066,0x663551][j])
  }
 }
 for(let layer=0;layer<2;layer++){
  let dark=layer?0x2c203c:0x743856
  for(let x=-2;x<480;){
   let w=ri(6,22),top=ri(91,132)+R(23*bloom(x,0,305,0,125,1))+(layer?8:0)
   if(x>245&&x<325)top=max(top,133)
   box(x,top,w,145-top,dark);box(x,top,2,144-top,mix(dark,0xfb8756,.46))
   if(x%3){box(x+1,top-3,w*.57,4,dark);box(x+2,top-8,1,9,dark)}
   for(let y=top+4;y<141;y+=4)for(let k=x+3;k<x+w-1;k+=4)if(rng()<.54)box(k,y,ri(1,2),2,pick([0xffcb73,0xd67149,0x9b4e56]))
   x+=w
  }
 }
 gantry(196,101,39,146);gantry(219,117,34,146);gantry(325,128,-22,146)
 // 高架桥上的一列车
 for(let a=209;a<370;a+=25){
  box(a,130,4,17,0x341d33);line(a+3,130,a+23,139,0x42223b);line(a+3,139,a+23,130,0x42223b)
 }
 box(195,127,178,3,0x361d32);box(195,127,155,1,0xffb760)
 let r=R(mod(t*11+10,284))+136
 for(let j=0;j<4;j++){
  let u=r+j*21;box(u,120,20,7,0x3f2033);box(u,121,20,2,0xda5842)
  for(let z=2;z<18;z+=4)box(u+z,122,3,3,0xffdf83)
  if(!j)box(u,124,2,2,0xfffead)
 }
 // 一座对时钟楼
 box(232,79,12,53,0x43213b);box(234,81,8,45,0x88414b);box(231,81,14,1,0xff8b4f)
 poly(0x3a2036,230,80,238,64,245,80)
 box(238,62,1,9,0x3a2036);p(238,61,0xffe690)
 oval(238,88,5,5,0x4f2236);oval(238,88,4,4,0xffb861);path(0x9d4332,235,88,238,88,238,85)
 for(let j=0;j<3;j++)box(235,96+j*7,3,5,0xe26d43)
 for(let y=144;y<220;y++){
  let f=(y-144)/76
  box(0,y,480,1,mix(0x9b5065,0x221e39,sqrt(f)))
  for(let i=0;i<70;i++){
   let x=ri(-18,480)+R(4*sin(t*1.4+i*.73+y*.69)),v=ri(2,15),k=bloom(x,y,285,151,77,62)
   box(x,y,v,1,mix(pick([0x3e2847,0x65304c,0x472342]),pick([0xff974d,0xffbd64,0xffed96]),sat(k*1.32+rng()*.61-.33)))
  }
  for(let x of [190,235,323,344,370])if(rng()>f*.74)box(x+ri(-7,9),y,ri(2,9),1,mix(0xfa8553,0x5f2541,f))
 }
 for(let j=0;j<6;j++){
  let x=R(mod(221+j*19+4*t,550))-16,y=R(68+9*sin(.47*t+j)-j*3)
  if(x>325||x<126)continue
  path(0x421d37,x-3,y+R(2*sin(t*3+j)),x,y+2,x+3,y+R(2*sin(t*3+j)))
 }
 // 潮湿的街沿、栏杆和近景倒影
 for(let i=0;i<8;i++){let x=116+i*56;box(x,166,4,45,0x171326);box(x,167,1,40,0xb66347);box(x-1,166,6,2,0x1b1327)}
 box(0,167,480,3,0x1b1225);box(130,167,325,1,0x9f5148);box(0,181,480,2,0x1a1328)
 box(0,204,480,66,0x110f20);box(0,206,480,1,0x704051)
 for(let y=209;y<270;y++){
  let x1=R((y-196)*1.6),n=(y-208)/62
  box(0,y,480,1,mix(0x45263e,0x120f20,n))
  if((y-209)%14===0)box(0,y,480,1,0x171225)
  for(let i=0;i<34;i++){
   let x=ri(132,479),f=bloom(x,y,278,208,92,85),q=bloom(x,y,375,221,46,56)
   box(x,y,ri(2,14),1,mix(0x211629,q>f?0xfc5532:0xeb7952,(.2+rng()*.66)*max(q,f)))
  }
  for(let i=0;i<7;i++)box(93*i-x1,y,2,1,0x180e1d)
 }
 // 屋檐透视、陶瓷绝缘子、纵横电线
 for(let x of [12,324,466]){
  const y=x===324?29:x===12?-7:-21
  box(x,y,6,214-y,0x141125);box(x+5,y+3,1,203-y,0x6f3940)
  for(let i=0;i<3;i++){
   let a=y+i*10;box(x-14,a,34,2,0x1b1228)
   for(let k=0;k<6;k++){box(x-13+k*6,a-3,2,4,0x21162c);box(x-14+k*6,a-2,4,1,0x221629)}
  }
  for(let i=0;i<11;i++)box(x-1,y+37+i*4,8,1,0x30172f)
 }
 for(let j of [0,4,16,23]){
  wire(12,-8+j,325,27+j,15+j%4,0x150f23)
  wire(325,27+j,466,-21+j,25,0x1a1225)
 }
 wire(10,-13,324,46,42,0x21162f,2);wire(35,0,461,1,34,0x221932)
 for(let i=0;i<6;i++){let x=302+i*3;box(x,47+(i%2)*2,1,7,0x23152d)}
 wire(328,64,392,93,27,0x181328,2)
 for(let j=0;j<6;j++){
  let x=ri(201,279),y=R(lerp(-4,31,(x-12)/313)+15*4*(x-12)*(325-x)/(313*313))
  oval(x,y-3,2,2,0x1c1227);box(x-2,y-1,6,1,0x1c1227)
 }
 booth(352,61,t,hot)
 catAt(318,213,t,0x100c1d,0xd87850)
 for(let x of [336,452,461,477]){
  for(let j=0;j<14;j++){
   let a=ri(-19,15),y=211-ri(10,45)
   line(x,218,x+a,y,0x0e0e20);poly(0x22132a,x+a,y+7,x+a+ri(-8,5),y,x+a+7,y+2)
   if(j%2)line(x+a,y,x+a+4,y+3,0x8c3639)
  }
 }
 // 左侧阴影与贴在玻璃上的标题
 for(let x=0;x<278;x++){
  let v=ramp(x,278,55)
  // 片头占全画幅。灯的椭圆止于第 95 行，其下直接使用同一列的底色浓度。
  for(let y=0,i=x;y<95;y++,i+=W)board[i]=mix(board[i],0x0e0c1e,v*(.97-.23*bloom(x,y,123,4,149,91)))
  for(let i=95*W+x;i<N;i+=W)board[i]=mix(board[i],0x0e0c1e,v*.97)
 }
 for(let i=0;i<130;i++){let x=ri(0,478),y=ri(1,260);glaze(x,y,0xffd090,.11)}
}
function titlePage(){
 const saved=autoGame,hot=inBox([345,54,104,169],ui.mx,ui.my)||ui.focus==='booth'
 coverArt(ui.dim?4:ui.t+2.6,hot)
 const play=()=>saved?loadRun(saved):begin('normal',null,false,true)
 hit('booth',345,54,104,169,'拿起听筒',play)
 if(!isSourceLang()&&gameLang!=='zh-Hant')internationalSeal()
 else{
  const logo=gameLang==='zh-Hant'?traditionalSeal:titleSeal
  logo(32,58,0x1d1129);logo(31,56,0x932e33);logo(30,54,0xffebc3)
  box(31,102,37,1,0xb35144);box(147,102,37,1,0xb35144)
  center(68,96,79,'雾港回声',0xffab6e,7)
 }
 languageButton(350,12,111,true)
 // 铜牌与接线柱
 micro(31,31,'19  /  86',0xcf8170);box(77,33,11,1,0x9e4542);micro(94,31,'NO.  04  -  08',0xcf8170)
 let menu=[['start',saved?(saved.end?'重听尾声':'继续接线'):'拿起听筒',play],['modes',saved?'重新开始':'选择玩法',()=>go('modes')],['vault','存档与回顾',()=>go('vault')],['settings','设置',()=>go('settings')]]
 let idx=menu.findIndex(([id],i)=>ui.focus===id||inBox([29,130+i*22,132,21],ui.mx,ui.my))
 menu.forEach(([id,label,run],i)=>{
  let y=130+i*22,hover=hit(id,29,y,132,21,label,run)
  const chosen=hover||(idx<0&&i===0)
  if(chosen){box(31,y+3,2,15,C.red);angle(42,y+10,-1,C.gold)}
  type(50,y+4,label,chosen?C.gold:0xe7cbbb,isSourceLang()?2:0,111)
 })
 let desc=saved?dayLine(saved):'那条停用的线，今晚又响了。'
 trainingTag(31,219)
 if(saved)key('retryFirst',152,219,125,22,'重玩首案·不存档',firstPractice,'charcoal')
 type(31,247,desc,0xceaaa1,0,290)
 vinylBadge()
 metalIcon('sound',421,238,19,18,ui.want?'speaker':'mute',()=>enableAudio(!ui.want),'声音')
 metalIcon('full',443,238,19,18,'full',full,'全屏')
}


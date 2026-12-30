// 屋子在白天、饭点与雨夜共用地板、窗、床和书桌的原格锚点。
const loftRoom=(()=>{
 const deep=0x140f23,low=0x27192a,mahogany=0x5c2d33,tan=0xc96e47,glint=0xffcd81
 const darkIron=0x28213b,metal=0x574059,steel=0xa492a2,linen=0xebaa7c,burg=0x9a3e31
 const warmPaper=0xffdfab
 let plane=null,cover='',historySeat,bulb,minHand
 function backwall(){
  seed=8791
  box(0,0,480,269,deep)
  for(let x=0;x<480;x+=23){
   const c=pick([0x715066,0x8a5659,0x765066,0x735168,0x755468])
   box(x,17,23,165,c);box(x,0,1,181,0x452d4b);box(x+1,1,1,182,0x97635e);box(x+21,0,2,182,0x573652)
   for(let i=0;i<18;i++){
    const j=ri(x+2,x+19)
    box(j,ri(16,158),1,ri(2,19),mix(c,rng()<.5?0xa67a6d:0x57314d,.43))
   }
  }
  for(let j=0;j<12;j++)box(0,119+5*j,480,5,mix(0x59384c,0x39233a,j/12))
  beam(0,119,480,7,low,mahogany,0x633343,tan)
  for(let j=0;j<480;j+=13){
   box(j,126,1,57,0x281b2d);box(j+1,127,1,54,0x98503c)
   p(j+3,128,0xbf6f4b)
  }
  beam(10,173,463,9,deep,mahogany,0x492231,0xaf523c)
  // 贴近屋顶的两道斜梁
  for(let v of [0,1]){
   const f=x=>v?479-x:x
   poly(0x25182b,f(0),0,f(87),0,f(0),89)
   for(let j=-96;j<96;j+=9){
    const x=max(0,j),y=max(0,-j),l=floor((84-abs(j))/2)
    if(l<2)continue
    line(f(x),y,f(x+l),y+l,0x170f22);line(f(x),y+1,f(x+l-1),y+l,0x492338)
   }
   poly(deep,f(0),99,f(95),0,f(71),0,f(0),76)
   poly(0x67333b,f(0),87,f(83),0,f(74),0,f(0),78)
   line(f(0),87,f(83),0,0xa05546);line(f(0),92,f(88),0,0x493247)
   for(let k=0;k<8;k++)box(f(9+k*9),73-k*9,2,2,k%3?low:tan)
   box(f(12),72,13,123,low);box(f(14),74,9,125,mahogany);box(f(15),74,2,127,0x974c42)
  }
  beam(0,0,480,15,deep,0x4c2937,mahogany,0x955340)
  box(66,13,354,1,0xa75642);box(62,14,361,5,0x382334)
  for(let x=81;x<430;x+=82){
   panel(x,0,10,18,deep,0x6c4857,0x382835,0x24142b);box(x+4,11,2,2,0xb26b53)
  }
  // 玻璃被单独的海景填满
  panel(124,16,229,127,deep,0xae5d44,mahogany,0x442537)
  box(128,18,222,119,0x382440)
  for(let a of [127,343]){
   panel(a,19,8,120,low,tan,0x863b32,mahogany)
   for(let j=23;j<135;j+=38)box(a+3,j,2,3,0xc6744d)
  }
  // 地面和织毯。木板与磨损遵守同一消失点。
  seed=7398
  const rows=[182,188,195,204,215,229,246,265]
  for(let k=0;k<rows.length-1;k++){
   let a=rows[k],b=rows[k+1]
   box(0,a,480,b-a,0x66303b);box(0,a,480,1,0x361c2b);box(0,a+1,480,1,0x9a513d)
   let x=-185+(k%2?0:73)
   while(x<547){
    let w=137+7*k+ri(-4,4),u=x+R((x-240)*(b-a)/233),v=x+w
    poly(pick([0x793944,0x78333d,0x924236,0x894039,0x95493b]),x,a+2,v,a+2,v+R((v-240)*(b-a)/233),b-1,u,b-1)
    line(x,a,u,b,low);line(x+1,a+2,u+1,b-1,0xc9704a)
    p(x+5,a+3,low);p(u+5,b-2,low)
    x=v
   }
   for(let n=0;n<84;n++){
    const x=ri(-8,477),y=ri(a+2,b-1)
    box(x,y,ri(1,24),1,mix(read(max(0,x),y),rng()>.55?0xffa95b:0x4f232f,.24))
   }
  }
  mat()
 }
 function mat(){
  const red=0x882f37,dye=0xbe5139,navy=0x383153,flame=0xf27c41
  poly(deep,90,197,388,197,430,251,47,251)
  for(let i=0;i<48;i++){
   let x=R(91-42*i/50),u=R(388+40*i/50)
   box(x,198+i,u-x,1,i%5===3?0xa24239:i%5===2?0x722331:red)
   for(let a of [x,u-8]){
    box(a,198+i,8,1,navy);box(a+2,198+i,3,1,i%7===1?glint:dye)
    if(i%2===0)box(a===x?a-6:a+8,198+i,ri(2,7),1,0xeb7848)
   }
  }
  for(let y of [199,236]){
   let x=y>230?66:94,u=478-x
   box(x,y,u-x,8,navy);box(x,y+1,u-x,1,0xe27139);box(x,y+7,u-x,1,flame)
   for(let i=x+2;i<u-3;i+=7){
    path(0xe29950,i,y+4,i+2,y+2,i+4,y+4,i+2,y+6,i,y+4);p(i+2,y+4,linen)
   }
  }
  for(let i=0;i<7;i++){
   let x=110+43*i,y=221
   for(let [w,h,c] of [[23,12,dye],[19,10,navy],[13,7,flame],[10,6,burg],[6,3,0xf8b260]])poly(c,x-w,y,x,y-h,x+w,y,x,y+h)
   for(let k of [-1,1])for(let a of [-1,1]){
    path(0xffb45b,x+k*7,y+a*4,x+k*11,y+a*2,x+k*11,y+a*5)
    box(x+k*14,y+a*8,4,1,dye)
   }
  }
  for(let j=0;j<108;j++){const x=ri(96,380),y=ri(200,241);glaze(x,y,j%3?0x412141:0xe6b666,.26)}
 }
 function pane(t,open){
  for(let a of [135,203,272,338]){
   box(a,20,5,116,0x2d2139);box(a+1,19,3,116,0xb95638);box(a+3,20,1,116,0xffab5e)
   box(a+1,78,2,33,0x794144)
  }
  for(let x of [135,203,272])if(x!==203||!open){
   box(x,49,70,4,mahogany);box(x,49,70,1,glint);box(x,51,70,1,tan)
   box(x,52,2,4,low);box(x+68,52,2,4,low)
   box(x,128,71,5,mahogany);box(x,128,71,1,glint);box(x,129,71,2,tan)
  }
  if(open){
   poly(low,203,22,218,13,218,143,203,134)
   poly(0x88505c,207,25,215,18,215,138,207,133)
   box(213,19,2,119,tan);box(210,22,2,114,0xc57251)
   box(214,97,7,3,0xffb84f)
  }else{
   panel(205,89,4,11,low,glint,tan,mahogany)
   box(207,94,8,3,low);box(208,93,6,2,glint)
  }
  beam(117,134,243,10,deep,mahogany,burg,tan);box(118,134,238,3,0xfda254);box(119,134,239,1,0xffdc8d)
  for(let x=159;x<333;x+=10){
   chamfer(x+1,149,10,28,3,0x2f1c2f)
   panel(x+2,150,8,23,0x612c38,0xda7652,0x873f3b,0x462832)
   box(x+5,151,2,19,0xac5541)
  }
  box(155,154,4,22,0x422538);box(330,155,6,6,low);box(334,152,4,6,tan)
  for(let a of [172,317])box(a,174,4,6,0x2f1c2f)
  // 百叶在卷轴上，有几条拉歪了。
  for(let i=0;i<4;i++){
   let y=21+i*4
   box(129,y,219,3,0x2c1e35);box(130,y,217,2,0xad5542);box(136,y,204,1,0xfe9152)
  }
  box(300,22,1,38,0xffcc8c);box(299,59,3,5,mahogany)
  box(149,21,1,16,0xffd294)
  for(let d of [1,-1]){
   let base=d===1?128:348
   for(let i=0;i<114;i++){
    let y=i+21,edge=R((open?5:1.5)*sin(i*.063-t*1.1+d)*ramp(i,10,114)),w=R(25-13*sin(i*.023)+3*cos(i*.04))
    if(d===1)w+=4
    let x=base+edge*d-4*d
    for(let j=0;j<w;j++){
     let h=sin(6*j*PI/w-i*.012)+cos(11*j*PI/w-i*.012)
     let c=gradient([[-2,0x88383a],[-.5,0xcd5140],[.4,0xf28b54],[1.5,0xffc068],[2.2,0xffe49b]],h)
     if(j<1)c=mahogany
     if(j>=w-1)c=warmPaper
     if(i===98||i===100)c=burg
     if(i>110+R(1.4*sin(j*.84)))continue
     if(i===84||i===86)c=0xffdf98
     p(x+d*j,y,c)
    }
   }
   box(base-3,103,10,4,mahogany);box(base-2,104,9,2,glint)
  }
  box(109,15,262,4,low);box(110,15,260,1,tan);box(110,16,260,1,0xae5d42)
  for(let i of [112,367]){
   oval(i,16,5,4,low);oval(i,15,4,3,tan);oval(i-1,14,2,1,glint)
  }
 }
 function books(x,y,n){
  const shade=[0xba5442,0x817ca0,0xd8a066,0x444370,0x394264,0x803048]
  while(n>3){
   let w=min(n,ri(3,7)),h=ri(13,24),u=pick(shade)
   box(x,y-h,w,h,deep);box(x+1,y-h+1,w-1,h-1,u);box(x+1,y-h+3,w-1,1,mix(glint,u,.35))
   if(w>=5)box(x+2,y-h+5,2,h-10,mix(u,glint,.45))
   else box(x+1,y-3,w-1,1,glint)
   n-=w;x+=w
  }
 }
 function leaf(x,y,len,d,h=1){
  for(let j=0;j<len;j++){
   let n=j/len,a=R(x+n*d*.78*len),b=R(y-h*sin(n*1.95)*len*.61+j*n*.28)
   let w=R(2*sin(n*PI))
   line(a,b-w,a+d*w,b+w,j<len*.6?0x263047:0x5f6363)
   p(a,b-w,0xd19152)
  }
 }
 function plant(x,y,v=0){
  oval(x,y+1,10,2,low)
  for(let i=0;i<14;i++)leaf(x+ri(-5,5),y-10,ri(6,17),i%2?-1:1,ri(4,19)/10)
  const pot=v?0x6e6890:0xb2402f
  poly(deep,x-9,y-10,x+9,y-10,x+6,y,x-6,y)
  poly(pot,x-8,y-10,x+8,y-10,x+5,y-1,x-5,y-1)
  box(x-9,y-12,19,4,mahogany);box(x-9,y-12,19,2,mix(glint,pot,.4))
  box(x+1,y-8,3,7,mix(glint,pot,.36))
  for(let j=-5;j<6;j+=4)path(0xffb273,x+j,y-5,x+j+1,y-4,x+j+2,y-5)
 }
 function radio(x,y){
  panel(x,y,38,22,deep,0xf2a166,0x532d42,low)
  box(x+3,y+3,18,15,0x20172b)
  for(let i=3;i<21;i+=3)box(x+i,y+3,1,16,0x764149)
  for(let i=4;i<19;i+=2)box(x+3,y+i,17,1,0x975048)
  box(x+22,y+3,14,6,low);box(x+23,y+4,12,4,0xf18b44)
  for(let i=0;i<10;i+=2)box(x+24+i,y+5,1,2,warmPaper)
  box(x+27,y+5,1,4,low)
  for(let j of [25,32]){
   oval(x+j,y+15,3,3,deep);oval(x+j,y+14,3,3,steel);box(x+j-2,y+13,3,2,warmPaper);p(x+j,y+14,low)
  }
  for(let a of [6,30])box(x+a,y+22,4,2,deep)
  line(x+31,y-1,x+44,y-29,0xeaa376);p(x+44,y-30,cream)
 }
 function shelf(t){
  seed=812
  // 书架、老挂钟、晾着的家书。
  panel(42,52,78,55,deep,0xda7446,mahogany,low)
  box(47,57,68,46,0x352038);box(50,60,65,41,low)
  books(48,80,47);books(82,102,28);radio(45,79)
  box(96,63,18,16,burg);box(97,63,15,14,0xc35446)
  box(96,66,18,3,linen);box(103,62,3,17,tan)
  beam(39,78,80,4,deep,mahogany,0x863b30,tan)
  beam(37,103,87,6,deep,mahogany,0x863b30,tan)
  for(let a of [47,104]){poly(low,a,109,a+10,109,a,119);box(a,109,2,10,0x813838)}
  // 几张夹在梁上的拍立得。
  wire(38,25,122,21,6,deep)
  for(let j=0;j<3;j++){
   const u=64+j*18,b=29+(j===2?-3:0)
   panel(u,b,16,20,mahogany,0xffeda7,linen,0x98473c)
   box(u+2,b+2,12,13,darkIron);oval(u+8,b+7,5,5,0xf9b45c)
   if(j===1){
    box(u+2,b+10,12,5,0x8a3450);box(u+7,b+4,3,9,warmPaper)
   }else for(let i=0;i<2;i++){
    let x=u+5+i*6,y=b+8+i
    oval(x,y,2,3,0x482535);box(x-1,y,3,3,0xffc876);box(x-2,y+3,5,4,j?0x9e4445:0x615377)
   }
   box(u+6,b-3,3,6,0xe48a48);p(u+7,b,0xffe797)
  }
  // 灯绳和铜制灯罩
  const a=76,y=117
  box(a,103,2,12,deep);box(a-3,y-5,8,6,low);box(a-2,y-4,5,4,tan)
  poly(deep,a-7,y-4,a+7,y-4,a+18,y+9,a-18,y+9)
  poly(0xba4230,a-6,y-3,a+6,y-3,a+16,y+8,a-16,y+8)
  poly(0xf4933f,a-3,y-3,a+2,y-3,a+1,y+7,a-10,y+7)
  line(a-6,y-3,a-15,y+8,linen)
  oval(a,y+8,18,3,0xc94721);oval(a,y+9,15,2,0xffbe59);oval(a,y+10,4,3,0xffefa6)
  line(a+10,y+10,a+10,y+24,tan);box(a+9,y+24,3,4,glint)
  // 盆花和茶杯
  plant(167,133)
  box(186,125,10,10,mahogany);box(187,125,8,8,0x967c9e)
  panel(194,126,4,5,low,linen,mahogany,tan)
  box(186,124,10,2,warmPaper);box(191,128,2,3,linen)
  plant(315,132,1)
 }
 function futon(worker,t){
  // 床单从枕头下拉出来，折在脚边的皮箱上。
  seed=6641
  poly(0x281527,0,183,145,179,173,208,11,220,0,216)
  for(let a of [12,130])panel(a,185,10,28,deep,tan,mahogany,0x422433)
  box(3,167,128,34,low)
  poly(0x522335,0,177,130,163,146,177,141,199,0,202)
  for(let i=0;i<2;i++){
   let x=i?27:9,y=i?141:135
   panel(x,y,6,50,deep,0x853e3a,mahogany,0x271729)
   oval(x+3,y-3,6,6,deep);oval(x+3,y-3,5,5,0x8d4241);oval(x+5,y-5,2,2,0xff9a53)
  }
  for(let x=14;x<138;x+=8)box(x,178,6,16,0x381e37)
  beam(10,192,135,9,deep,mahogany,0x723537,tan)
  for(let a of [22,34,118,134])box(a,195,2,2,0xca7449)
  poly(0x61324b,13,168,37,151,131,151,146,176,141,191,17,191)
  poly(0xd77651,14,169,37,153,128,153,144,175,140,187,17,187)
  poly(0xf6bc75,18,168,38,154,126,154,140,174,23,179)
  let pillow=[20,160,26,148,33,145,59,149,76,157,73,173,54,177,25,171]
  poly(0x793247,...pillow);path(0x3e2037,...pillow)
  poly(0xee9760,20,161,27,149,34,146,60,150,74,157,72,171,54,175,28,170)
  poly(0xffdb96,22,159,27,149,34,146,59,150,68,155,61,163,60,171,48,167,28,166)
  poly(0xbe5852,23,162,33,164,24,164,33,167,29,168)
  path(0xffeab8,27,151,33,146,51,149,60,151,70,155)
  path(0xab5554,28,152,33,158,24,159);line(32,150,36,153,0xd28662)
  if(worker!=null)fullPillow(t)
  // 被子的厚度、褶皱和顺着褶皱变化的经纬
  for(let x=41;x<144;x++){
   let f=x-41,y1=R(154+max(0,18-f)*.9+sin(f*.144)*2.2+max(0,f-88)*1.08)
   let y2=R(194+sin(f*.14)*3+cos(1+f*.32)*2-max(0,f-92))
   let a=sin(f*.31)+.66*cos(f*.116)
   for(let y=y1;y<=y2;y++){
    let v=y-y1,n=f+R((y-158)*.21+sin(y*.19)),u=y+R(a*3+sin(f*.11)*3)
    let c=gradient([[-1.66,0x282034],[-.77,0x443456],[.32,0x575284],[1,0x8a79a2],[1.7,0xc28f8a]],a)
    if(n%19<3&&n>0)c=mix(c,0xffad6e,.19)
    if(u%14<3)c=mix(c,0xd7695e,.38)
    if(n%19===2||u%14===2)c=mix(c,0xedac6e,.56)
    if(v<4)c=v?0x98809e:0xed9267
    if(y<174)c=mix(c,0xe8a176,.36)
    if(y>y2-3)c=y===y2?low:0x443754
    p(x,y,c)
   }
  }
  poly(0xb86a5b,37,166,56,150,75,150,64,165,57,181,56,192,46,190)
  poly(0xffca84,38,166,56,150,71,150,55,162,47,184,46,174)
  path(0xffdfa4,47,188,46,170,59,154,74,151)
  for(let i=0;i<4;i++)box(50+i,176-3*i,2,2,0xd04d3c)
  panel(137,164,6,37,low,0xd07347,mahogany,0x522036)
  beam(55,201,42,7,low,burg,mahogany,tan)
  // 拖鞋
  for(let i=0;i<2;i++){
   let x=34+i*19,y=219+4*i
   oval(x,y,10,4,low);oval(x,y-2,10,4,tan);oval(x-1,y-3,9,3,0xfdad62)
   oval(x-4,y-4,7,5,0xb43236);oval(x-4,y-5,5,4,0xed573c);box(x-3,y-7,2,4,0xffc282)
  }
 }
 function clock(x,y){
  oval(x+3,y+3,17,17,low)
  for(const [r,c] of [[17,0x24172a],[16,0xa3493b],[14,0xf39454],[13,mahogany],[12,0xffba78],[10,0xfdd08a]])oval(x,y,r,r,c)
  for(let i=0;i<12;i++)box(x+R(10*sin(i*PI/6)),y+R(10*cos(i*PI/6)),1,i%3?1:2,0x773933)
  line(x,y,x+sin(PI*minHand/360)*6,y-cos(PI*minHand/360)*6,low)
  line(x,y,x+sin(PI*minHand/30)*9,y-cos(PI*minHand/30)*9,mahogany);p(x,y,0xee3c22)
  path(linen,x-14,y-5,x-12,y-9,x-8,y-12)
 }
 function chart(t){
  clock(375,48)
  panel(396,55,46,42,deep,tan,mahogany,low)
  box(398,57,42,38,0x975143)
  for(let [x,y,w,h,c] of [[399,58,16,22,0xffe4aa],[413,59,25,20,0xe9b878],[410,79,24,15,linen]]){
   panel(x,y,w,h,mahogany,0xffdb89,c,0xce704d)
   for(let j=y+5;j<y+h-1;j+=2)box(x+2,j,ri(5,w-5),1,mix(c,0x5b2639,.49))
   box(x+7,y,2,3,0xba362b)
  }
  path(0xc62932,407,61,432,66,414,84,436,91)
  poly(0xffd794,397,72,406,70,410,85,401,87)
  poly(0x503754,398,74,405,72,408,81,400,83)
  p(405,72,0x73192f)
  for(let j=0;j<2;j++){
   const x=451+j*13,y=115+j*9
   oval(x,y-10,7,10,low);box(x-6,y-11,2,21,tan)
   box(x+6,y-11,2,21,tan);box(x-6,y-13,13,2,0xf3a562)
   for(let i=0;i<3;i++){
    let u=R(x-5+i*5+sin(t*.5+i))
    box(u,y-9,2,6,metal);box(u-1,y-9,4,2,0xffe9b2);box(u-1,y+1,2,3,honey)
   }
  }
 }
 function study(t,l,worker,grab=false){
  seed=652
  chart(t)
  // 坚实的抽屉和左侧堆满的书
  poly(0x25172b,289,189,445,173,479,186,479,208,322,212)
  panel(326,150,121,45,deep,0x542735,0x291b2c,0x251225)
  panel(316,149,46,52,deep,tan,0x642f38,0x29213a)
  for(let i=0;i<3;i++){
   const y=155+i*14
   panel(319,y,41,15,low,tan,0x854035,mahogany)
   box(332,y+4,12,3,low);box(334,y+5,8,3,0x341c2b);box(333,y+6,10,1,glint)
   box(321,y+10,32,1,0x723239)
   if(!i)poly(0xffc078,324,y+1,334,y+1,333,y+6,325,y+5)
  }
  for(let i=0;i<2;i++)panel(432+i*11,149,9,51,deep,tan,mahogany,0x392237)
  panel(402,164,25,35,deep,0xb56c5c,0x74505c,0x412941)
  for(let i=0;i<3;i++)box(405,168+i*5,19,3,0x291b2d)
  box(419,188,2,3,0xff7a3c);box(418,187,2,1,cream)
  for(let x=406;x<417;x+=2)box(x,185,1,8,low)
  // 纸篓与废稿
  oval(460,207,16,5,deep)
  poly(mahogany,445,183,475,183,470,207,450,207)
  oval(460,183,15,5,low)
  for(let j=0;j<11;j++){
   let x=ri(449,470),y=ri(177,185)
   oval(x,y,5,5,0x672d3d);oval(x,y-2,4,4,pick([0xe79d6b,0xfeb569,0xd47956]));path(0x7b3545,x-2,y-1,x+2,y-2,x+1,y-4)
  }
  for(let j=0;j<7;j++)line(445+j*5,184,450+j*3,204,0x995342)
  for(let j=0;j<3;j++)box(445+j*2,184+8*j,29-j*3,2,0x422036)
  // 桌面
  poly(deep,317,132,436,132,460,151,460,156,308,156,308,151)
  poly(tan,319,132,434,132,457,151,311,151)
  beam(309,150,151,6,deep,0x833a37,0x693338,0xf39151)
  for(let j=0;j<38;j++)box(321+ri(0,97),ri(134,149),ri(3,21),1,pick([0x994638,0xe3974f]))
  // 台灯可在桌前和房内切换
  oval(432,139,11,4,mahogany);oval(432,137,10,3,0xdc3824);oval(430,136,7,2,0xff7943)
  for(let i=0;i<3;i++)path([low,tan,glint][i],430+i,137,440+i,119,417+i,105)
  oval(441,119,3,3,burg);oval(441,118,1,1,glint)
  box(416,98,8,11,0x75212f)
  poly(low,416,100,424,102,422,119,397,112)
  poly(0xd93522,417,101,423,102,421,118,399,112)
  poly(0xff8542,417,101,419,103,414,115,404,112)
  line(399,112,421,118,0xffc169);line(398,113,421,119,bulb?cream:linen)
  oval(409,116,5,3,bulb?0xffffc3:0x9d797c)
  if(bulb)lampBloom(405,125,31,27,0xff7a1b,.47)
  // 玻璃、机身、键帽各画到落点。这里不缩印大监控。
  box(345,136,37,7,deep);box(350,133,24,8,0x473142);box(345,140,35,1,0xaf6463)
  chamfer(332,92,65,47,4,deep)
  chamfer(333,93,62,45,4,0x664559)
  chamfer(333,93,58,43,4,0xac7770)
  chamfer(334,94,56,42,3,0x71596c)
  box(334,96,1,36,0xe6845c)
  for(let j=0;j<5;j++)box(392,102+j*4,4,2,0x392535)
  chamfer(337,96,50,34,3,deep)
  chamfer(338,97,48,32,3,0x292944)
  const off=historySeat?.on!=null?!historySeat.on:ui.review||!ui.on||!!shutterAt(g.cam,g.day,g.m)
  const glow=bulb?0xede0e4:0xbbd7ff
  if(!off){
   for(let y=98;y<127;y++)box(340,y,32,1,gradient([[98,0x39345c],[108,0xc07473],[114,0xffb271],[125,0x3d324f]],y))
   box(342,99,3,27,0x593357);box(362,98,1,26,0x3a2a4b)
   box(345,114,28,2,0x6d384a);box(340,118,11,7,0x332047)
   oval(353,109,3,3,0xfff8bb)
   box(358,113,2,9,0x341d40);oval(359,112,1,1,0x291e37)
   for(let k=0;k<3;k++){
    const y=99+k*10
    box(374,y,9,8,[0x66528b,0xa26d79,0x436194][k])
    box(375,y+4,7,1,linen);box(375,y+6,4,1,glow)
   }
   for(let y=100;y<126;y+=3)shadeBox(339,y,45,1,deep,.2)
   box(340,125,33,2,0x343451);box(351,125,9,1,glow)
   box(374,131,3,2,0xff7233)
   lampBloom(351,116,43,28,0x829cec,.17)
  }else{
   box(348,117,27,1,0x614b64)
   path(0xb896a0,352,117,354,117,356,114,357,120,359,117,361,117)
  }
  for(let i=0;i<5;i++)box(339+2*i,131,1,3,0x392038)
  box(379,131,5,3,0x36233a);box(380,131,3,2,0xf89d61)
  poly(low,342,143,383,143,387,149,339,149)
  for(let y=0;y<3;y++)for(let i=0;i<14;i++)box(342+i*3+(i<5?-1:0),143+2*y,2,1,i===12?0xf57657:0xe5aca0)
  box(355,148,15,1,0xd2a4a5);oval(392,146,4,2,steel);p(392,145,linen)
  // 工作簿、听筒与茶碗
  poly(warmPaper,406,143,421,142,425,147,409,150);line(410,148,418,140,0x912032)
  for(let j=0;j<6;j++)box(406+j*2,143,1,1,mahogany)
  chamfer(398,131,21,12,2,low);chamfer(399,132,19,10,2,0xc12e22)
  oval(407,137,6,4,0xfd7741);oval(407,137,4,3,0x902623);oval(407,137,2,2,0xffbc7d)
  for(let j=0;j<9;j++)oval(419+R(2*sin(j*3)),138+j*2,2,1,deep)
  if(grab){box(399,130,2,3,0x741c23);box(415,130,2,3,0x741c23)}else{
  chamfer(397,126,22,6,2,0xc72924);box(399,126,16,1,0xff9b4b)
  for(let x of [398,414]){oval(x,130,4,4,0xa12625);oval(x,128,3,3,0xe53d28);box(x-1,126,3,1,0xffc678)}
  }
  oval(325,144,9,3,0x97443b)
  panel(321,134,9,10,mahogany,0xffc276,0xc8512f,0x8a3931)
  oval(325,134,4,1,0x492233);path(warmPaper,329,135,332,135,332,140,329,141)
  if(!(historySeat?.food??g.today.food))for(let j=0;j<12;j++)glaze(R(325+sin(t*2+j*.35)),132-j,warmPaper,(12-j)/24)
  if(worker!=null)deskCover(t,worker,grab)
  // 旧转椅和扔在扶手上的连帽外套
  oval(385,212,27,6,low)
  for(let v of [-1,1])for(let k of [-1,1]){
   let x=383+v*(16+3*k),y=208+5*k
   line(383,205,x,y,mahogany);line(383,204,x,y-1,steel);oval(x,y+1,3,2,deep)
  }
  panel(380,187,7,20,deep,0xba7b65,metal,0x382a40)
  chamfer(360,179,44,12,4,deep);chamfer(361,179,42,8,3,0x913332)
  box(364,180,33,2,0xd25531)
  for(let x of [369,398])panel(x,153,4,32,deep,0xdf8362,0x623143,low)
  chamfer(363,142,42,29,5,deep);chamfer(364,143,40,26,5,0x66283b);chamfer(366,144,37,21,3,0xa43a32)
  box(370,143,29,2,0xe07642);box(373,152,2,2,mahogany);box(391,152,2,2,mahogany)
  poly(darkIron,386,145,398,140,405,145,411,180,404,194,398,187,396,172,380,176)
  poly(0x6d6681,386,145,398,140,405,146,410,183,405,185,397,160,396,169,388,173,381,174)
  poly(0xa39eb0,386,145,398,140,405,146,395,145,390,165,386,160)
  path(0xe0b594,386,144,398,140,405,145,406,151);path(metal,404,184,402,163,398,151)
 }
 function drawer(t){
  // 木箱上的贴画对应取回的领物条数。纸缝里露出的边沿与箱内物件一致。
  let saved=DIST.filter(z=>historySeat?.boxes==null?chapterFound(z.id):historySeat.boxes&(1<<z.id)),n=saved.length
  oval(303,209,40,7,0x291929)
  poly(0x4d2533,267,164,326,164,330,191,269,191)
  poly(deep,267,165,326,164,329,188,269,188)
  panel(270,165,56,19,0x612e2c,tan,mahogany,0x3a202b)
  box(274,168,48,12,0x872c32)
  for(let i=0;i<16;i++)line(274+i*3,169,274+i*3,178,0x732235)
  box(293,166,9,3,0xfea446);box(296,167,3,4,0x512236)
  poly(deep,264,183,319,181,330,187,330,205,327,208,271,209,264,203)
  poly(0xaa4a33,266,184,317,182,328,187,275,191)
  poly(low,269,184,316,183,325,187,273,190)
  for(let j=0;j<12;j++){
   let x=272+j*4,m=j<n,v=m?ri(174,182):ri(183,185)
   let c=m?[0x84bfca,0xdf8457,0xe9cc88,0x8688ae][saved[j].id%4]:0x55323c
   poly(c,x,v,x+6,v-1,x+9,189,x+3,190)
   if(m){box(x+1,v+1,3,1,cream);box(x+2,v+3,3,1,mahogany)}
  }
  poly(mahogany,265,184,275,191,275,208,266,202)
  panel(272,188,58,21,deep,tan,0x5b3936,0x381e31)
  box(275,191,52,16,0x7a453d)
  for(let a of [277,320]){
   box(a,190,6,16,mahogany);box(a,193,6,5,0xeb863f);box(a+1,194,4,3,0x964332)
   p(a+2,195,glint);p(a+3,202,tan)
  }
  for(let x of [273,324])for(let y of [189,205])box(x,y,5,3,0xe0964d)
  box(295,190,11,6,low);box(296,191,9,4,tan);box(300,193,2,2,mahogany)
  panel(291,197,20,8,low,glint,0xe7ae70,0x9d5140)
  micro(296,199,zero(n),mahogany)
  for(let i=0;i<n;i++){
   let x=i%2?312:284,y=190+floor(i/4)*6
   box(x+(i%4>1?4:0),y,3,4,[0xf3d68b,0xd34d39,0x8ca0ba][i%3])
  }
  // 钢笔和没贴邮票的信封
  poly(low,277,218,306,214,312,225,281,230)
  poly(0xf0b678,277,216,305,213,311,224,280,228)
  path(0xb1674e,277,216,292,221,305,213)
  path(tan,282,227,288,221,297,220,309,223)
  oval(293,221,2,2,burg)
  line(308,232,321,214,deep);line(309,232,322,214,0x293348)
  line(319,218,323,212,glint);line(306,234,309,230,glint)
 }
 function foreground(t){
  // 贴镜头的是斜靠在墙根的雨伞、信件和一盆老常春藤
  seed=517
  for(let j=0;j<2;j++){
   let x=5+j*8
   box(x,139+j*13,3,87,deep)
   oval(x+4,133+j*13,6,7,low);oval(x+4,134+j*13,3,4,mahogany)
   box(x+5,134+j*13,7,5,ink)
   poly(j===1?0x862c32:0x32213c,x+1,228,x-3,160+j*12,x+5,158+j*12,x+6,190)
   box(x,169+j*9,7,2,j?0xd44b32:metal)
  }
  box(0,201,25,4,0x4b2d40);box(0,199,25,2,0x886058)
  poly(0x211429,0,205,24,205,19,231,0,231)
  for(let j=0;j<5;j++)box(j*5,205,2,26,0x412336)
  for(let i=0;i<2;i++){
   let x=7+59*i,y=236+2*i
   poly(0x462639,x,y,x+30,y-5,x+43,y+8,x,y+23)
   poly(0x995451,x,y-5,x+30,y-10,x+43,y+5,x,y+17)
   poly(0xb16c5d,x+2,y-4,x+28,y-8,x+39,y+6,x+5,y+13)
   for(let j=0;j<5;j++)line(x+6,y+3*j-2,x+ri(20,26),y+3*j-5,0x6c3841)
   line(x+26,y-8,x+30,y+12,low);line(x+27,y-8,x+31,y+13,tan)
  }
  for(let j=0;j<17;j++){
   const u=ri(413,484),v=ri(162,240),x=473,y=241
   line(x,y,u,v,low)
   poly([0x2a1d32,0x3b2940,0x281d35][j%3],x,y,u-6,v+13,u,v,u+8,v+18)
   if(j%2!==0)line(u,v,u-6,v+13,0x995052)
   if(j%3===1)line(u,v,x,y,0x4f3340)
  }
  oval(472,236,22,6,0x603434);oval(472,238,23,5,0x713646)
  for(let i=0;i<4;i++){
   let x=416+i*8,y=228+ri(-3,3)
   poly(0x291830,x,y,x+12,y-2,x+15,y+16,x-3,y+24)
   box(x+1,y,9,2,[0x683443,0xb45141,0x4f4055][i%3])
  }
 }
 // 屋里有三处主光。离窗越远，越能分辨出左边床头灯和右边台灯的颜色。
 let lights=null,lastLux=''
 function relight(l,t,open){
  const k=[l.h,bulb,open,l.d].join('|')
  if(!lights||lastLux!==k){
   const n=1-l.day,w=l.warm
   lastLux=k
   lights=new Float32Array(480*247*6)
   for(let y=0;y<247;y++)for(let x=0;x<480;x++){
    const i=(480*y+x)*6
    const wall=1-bloom(x,y,245,152,386,271)
    const inPane=x>=139&&x<=339&&y>36&&y<=129
    const fog=bloom(x,y,228,98,192,157)
    const gloom=max(.09,min(1,wall*1.05+.5*ramp(y,221,260)))
    const floor=y>175&&x>158-(y-175)*.81&&x<313+(y-175)*1.16
    const glass=ramp(x,129,159)*ramp(x,353,317)*ramp(y,29,45)*ramp(y,141,115)
    const fromLamp=bloom(x,y,405,119,88,104)*(bulb?1:.02)
    const left=bloom(x,y,76,139,90,98)
    const monitor=bloom(x,y,350,109,65,54)
    const room=.72-.61*glass
    const clear=max(0,1-n*.62-l.rain*.24)
    const crowd=bloom(x,y,215,174,105,91),local=bloom(x,y,165,167,69,94)
    let shade=gloom*(.17-.12*glass)+room*(n*.50+l.rain*.09)+.074*(1-l.warm)
    shade*=1-.74*max(left,fromLamp,crowd,local*.86)
    const amber=fromLamp*.69+left*(.58+.2*n)+fog*w*.4+n*local*.35
    const night=n*room*(1-max(left,fromLamp))*(.75+.22*gloom)
    const windowRay=floor?clear*(w*.21+.08):0
    let beam=1
    if(floor&&((x+y*.81)%69<6||(y-174)%43<3))beam=.13
    const sun=windowRay*beam*(1-crowd*.79)
    lights[i]=1-shade+amber*.30+sun+monitor*.1
    lights[i+1]=1-shade+amber*.08+sun*.74+monitor*.18
    lights[i+2]=1-shade+night*.19-amber*.19+sun*.18+monitor*.26
    lights[i+3]=shade*11+amber*14+sun*13
    lights[i+4]=shade*9+amber*4+night*3+sun*6
    lights[i+5]=shade*27+night*14+monitor*7
   }
  }
  for(let i=0,u=0;i<480*247;i++,u+=6){
   let c=frame[i]
   frame[i]=rgb((c>>16)*lights[u]+lights[u+3],(c>>8&255)*lights[u+1]+lights[u+4],(c&255)*lights[u+2]+lights[u+5])
  }
  if(l.warm>.1)lampBloom(239,91,103,98,0xff9c4f,.15*l.warm)
  if(bulb)lampBloom(408,121,38,32,0xfe6824,.13)
  lampBloom(75,125,25,18,0xff8a32,.12)
  seed=343
  for(let i=0;i<(open?109:49);i++){
   let a=ri(1,300),x=R(73+mod(ri(0,310)+8*sin(t*.46+i)-t*(open?6:.8),364)),y=R(52+mod(a+t*(.73+(i%3)*.52),187))
   let g=.25+.18*sin(t*.88+i*.48)
   glaze(x,y,0xffdaa1,g)
  }
 }

 function show(t,s){
  historySeat=s.kept;minHand=s.lightAt??g.m;bulb=historySeat?.light??ui.lamp
  let l=daylight(minHand/60,historySeat?.d??g.day)
  if(!plane){backwall();plane=frame.slice()}
  else frame.set(plane)
  loftHarbor(l,t,s.open,historySeat?.d)
  pane(t,s.open);shelf(t);futon(s.worker,t);study(t,l,s.worker,s.grab);drawer(t)
  if(s.worker!=null){tenant.cat(t,0,0,false);borrowedShoes(s.worker,t)}
  else tenant.pose(t,s)
  foreground(t)
  relight(l,t,s.open)
 }
 return {show}
})()

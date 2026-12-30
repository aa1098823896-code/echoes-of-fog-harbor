// 另一个岸边。窗外的船、灯、云和风雨使用镜头共用的演出时间。
const copper=0xd88146,amber=0xffbc57,putty=0xfadfa4,deepSea=0x19243b,spruce=0x25525a,carbon=0x111628
function horizon(x,y,w,h,m,t,kind){
 windowTo(x,y,w,h)
 const L=daylight(m/60),{rain,warm,day}=L,n=1-day
 const tonal=(lit,red,night)=>mix(mix(mix(lit,night,n),red,warm),0x6e8196,rain*.48)
 const upper=tonal(0x578fbd,0x9d4863,0x171d43),lower=tonal(0xd8e1b7,0xffb45b,0x7c5470)
 seed=43+kind
 let level=y+R(h*.65)
 for(let j=y;j<level;j++)box(x,j,w,1,mix(upper,lower,(j-y)/(level-y)))
 for(let i=0;i<44;i++){
  let a=x+mod(ri(0,w)+t*(.29+i%3*.15),w+27)-28,b=y+ri(2,max(3,R(h*.39))),span=ri(7,42)
  let c=mix(upper,lower,.5+rng()*.33)
  box(a,b,span,1,c);box(a+6,b-3,span*.54,3,mix(c,upper,.32));box(a+12,b-5,span*.27,2,c)
  if(n>.63)p(x+ri(0,w),b,mix(0xffe8bf,upper,.21+.26*sin(t*2+i)))
 }
 const sx=x+R(w*.63),sy=y+R(h*(.24+warm*.18))
 if(n>.45||warm>.1){
  oval(sx,sy,n>.5?6:9,n>.5?6:9,n>.5?0xfff3bd:0xffec99)
  if(n<.5)for(let i=1;i<7;i+=3)box(sx-10,sy+i,19,1,lower)
 }
 for(let a=x;a<x+w;a++){
  let p=level-9+R(3*sin(a*.09)+4*cos(a*.15))+ri(-1,0)
  box(a,p,1,level-p,tonal(0x65908e,0xb85a50,0x313452))
 }
 for(let j=0;j<17;j++){
  let a=x+ri(0,w),b=level-ri(3,15),ww=ri(4,12)
  box(a,b,ww,level-b,tonal(0x416779,0x774051,0x26233f))
  box(a+2,b-2,ww/2,2,tonal(0x62808a,0x965064,0x292843))
  for(let k=0;k<4;k++)if(b+k*3+2<level)box(a+1,b+k*3+1,2,1,n>.35||warm>.4?0xffbb67:0x2e404a)
 }
 const mast=tonal(0x345071,0x6d3747,0x292442)
 for(let j=0;j<3;j++){
  let a=x+j*28+8,b=level-11-j*4
  box(a,b,2,level-b,mast);line(a,b,a+13,b-9,mast);line(a-4,b,a+13,b-9,mast)
  line(a+12,b-8,a+12,b-3,mast);p(a+12,b-9,0xff7144)
 }
 const water=tonal(0x30818f,0xbb5360,0x172744)
 box(x,level,w,h,water)
 for(let j=0;j<w*.92;j++){
  let a=x+ri(0,w),b=R(mod(ri(0,h)+t*.9,h))+level
  let hue=abs(sx-a)<ri(7,19)?0xffdb85:0xb8f1de
  box(a+sin(t*2+j)*2,b,ri(1,12),1,mix(water,hue,.09+rng()*.45))
 }
 const ferry=x+mod(t*2.8+kind*27,w+72)-42
 const deck=level+R(h*.15)+R(.4*sin(t*.8))
 poly(0x211e37,ferry,deck,ferry+33,deck,ferry+29,deck+5,ferry+4,deck+5)
 box(ferry+4,deck-5,20,5,0xd58348);box(ferry+9,deck-9,7,4,0xb73e2f)
 for(let j=6;j<24;j+=4)box(ferry+j,deck-4,2,2,n>.4?0xffc951:0x35445f)
 box(ferry+2,deck,29,1,0xf7d590)
 if(day>.18)for(let m=0;m<3;m++){
  const xx=x+R(mod(t*5+m*14,w)),yy=y+R(h*.28)+m*4+R(3*sin(m+t))
  line(xx-3,yy+R(cos(t*4+m)*2),xx,yy,mast);line(xx+1,yy,xx+3,yy-1,mast)
 }
 if(rain>.1)for(let i=0;i<rain*w*1.36;i++){
  let a=x+ri(0,w),b=y+R(mod(t*ri(28,55)+ri(1,h),h))
  line(a,b,a-1,b+ri(2,6),mix(0x546d8a,0xb9e9fc,rng()*.74))
 }
 windowTo()
}
function floorboards(wall,planks,floorTone,t){
 seed=732
 box(0,0,W,H,wall)
 for(let i=1;i<250;i+=10){
  box(i,0,9,115,mix(wall,planks,rng()*.48))
  line(i,0,i,120,mix(wall,ink,.39))
  for(let j=0;j<16;j++)box(i+ri(1,8),ri(10,116),1,ri(1,8),mix(wall,planks,rng()))
 }
 box(0,111,250,10,mix(wall,ink,.43))
 beam(0,116,250,6,ink,plum,planks,mix(planks,amber,.22))
 for(let j=0;j<8;j++){
  let y=122+j*7
  box(0,y,W,7,mix(floorTone,ink,rng()*.33));box(0,y,W,1,ink)
  for(let k=0;k<12;k++)box(ri(0,248),ri(y+1,y+5),ri(4,28),1,mix(floorTone,planks,rng()*.51))
  for(let k=0;k<3;k++){let a=ri(0,88)+k*85;line(a,y,a+(a-118)/60,y+6,ink)}
 }
 for(let j=0;j<590;j++)p(ri(0,249),ri(2,116),mix(wall,planks,rng()))
}
function spotlight(x,y,w,h,color,strength){
 const x1=min(W-1,x+w),y1=min(H-1,y+h)
 for(let j=max(y-h,0);j<=y1;j++)for(let i=max(x-w,0);i<=x1;i++){
  let f=1-((i-x)/w)**2-((j-y)/h)**2
  if(f>0)glaze(i,j,color,f*f*strength)
 }
}

function windowFrame(x,y,w,h,m,t,n,cols=3){
 panel(x-5,y-6,w+10,h+12,ink,0x49303c,0x7d4940,0x332331)
 panel(x-2,y-3,w+4,h+6,0x352438,0xc3754e,0x5f3540,0x432333)
 horizon(x,y,w,h,m,t,n)
 for(let i=1;i<cols;i++){
  let a=x+R(i*w/cols)
  box(a-1,y,3,h,0x392638);box(a,y,1,h,0xba7353)
 }
 box(x,y+17,w,3,0x35273a);box(x,y+17,w,1,0xbd734f)
 beam(x-6,y+h,w+12,7,ink,0x693340,0x9f513c,0xf3ab61)
 for(let j=0;j<6;j++){
  let a=x+ri(0,w-22)
  for(let k=0;k<29;k++)glaze(a+R(k*.41),y+k,0xfffbc9,.09)
 }
}
function pipe(x,y,x1,y1,tone){
 let dx=y===y1?0:1,dy=dx?0:1
 for(let j=-3;j<=3;j++)line(x+dx*j,y+dy*j,x1+dx*j,y1+dy*j,[ink,plum,tone,mix(tone,cream,.54),tone,plum,ink][j+3])
 for(let p of [.06,.34,.9]){
  let u=R(lerp(x,x1,p)),v=R(lerp(y,y1,p))
  panel(u-2-2*dx,v-2-2*dy,5+4*dx,5+4*dy,ink,putty,tone,plum)
 }
}
function enamel(x,y,r,c){
 oval(x,y,r,r,ink);oval(x,y-1,r-1,r-1,c);oval(x,y-2,r-3,r-4,mix(c,cream,.3))
 box(x-r+3,y-3,2,3,putty)
}
function dialArt(x,y,r,angle,c){
 enamel(x,y,r,0x985846);oval(x,y,r-3,r-3,c)
 for(let j=0;j<12;j++){
  let a=j*PI/6,b=r-5
  line(x+cos(a)*b,y+sin(a)*b,x+cos(a)*(b-1),y+sin(a)*(b-1),ink)
 }
 line(x,y,x+cos(angle)*(r-6),y+sin(angle)*(r-6),ink)
 oval(x,y,1,1,0x4b2835)
}
function flashLight(x,y,lit){
 box(x-8,y-2,16,5,ink);box(x-7,y-2,13,3,copper)
 box(x-3,y-15,6,15,0x5b3431)
 box(x-5,y-14,10,11,ink);box(x-4,y-13,8,9,lit?0xffffa8:0xe98838)
 box(x-2,y-13,3,9,lit?0xfffbd4:0xffbd59)
 for(let j of [-4,2])box(x+j,y-14,1,11,0x73412e)
 box(x-6,y-15,12,2,ink);box(x-4,y-17,8,2,0x713636);box(x-1,y-18,2,2,amber)
 if(lit)spotlight(x,y-9,24,23,0xffd761,ui.dim?.25:.72)
}
function leafPot(x,y,rows=6){
 box(x-6,y-10,12,10,0x4c2532);box(x-5,y-8,10,7,0xb04732);box(x-3,y-7,2,5,0xf18a51)
 box(x-7,y-11,15,3,ink);box(x-6,y-11,13,2,0xd7794b)
 for(let j=0;j<rows;j++){
  let side=j%2?-1:1,l=ri(6,14),a=ri(4,13)
  line(x,y-12,x+side*a,y-12-l,0x194143)
  oval(x+side*a,y-12-l,ri(2,6),2,j%3?0x315944:0x649950)
  p(x+side*a,y-13-l,0x9ab557)
 }
}
function booksAt(x,y,n){
 for(let j=0;j<n;j++){
  let h=ri(9,15),c=pick([0x927050,0x9b4336,0x3a5c6c,0x629070,0xd68842])
  box(x+j*5,y-h,5,h,ink);box(x+j*5,y-h,4,h-1,c);box(x+j*5,y-h+2,4,1,putty)
  box(x+j*5+1,y-5,2,2,mix(c,putty,.34))
 }
}
function blueMap(x,y,w,h){
 panel(x,y,w,h,ink,0xd19561,0x42717c,wood)
 box(x+3,y+3,w-6,h-6,0x65898b)
 for(let j=0;j<h-6;j++){
  let n=R(w*.34+5*sin(j*.32)+4*cos(j*.18))
  box(x+3,y+j+3,n,1,0xd4b987);p(x+n+3,y+j+3,0x8c6e52)
 }
 for(let u=5;u<w-5;u+=9)for(let v=5;v<h-5;v+=9)box(x+u,y+v,1,1,0xf9ebb2)
 line(x+12,y+h-10,x+w-12,y+8,0xaa302c)
 line(x+w-12,y+8,x+w-8,y+28,0xb54435)
 oval(x+w-11,y+8,2,2,0xf2c35d);box(x+8,y+6,5,4,0xc7915e)
}
function lowCabinet(x,y,w,h,paint){
 box(x,y,w,h,ink)
 for(let v=y+3;v<y+h-9;v+=10){
  panel(x+2,v,w-4,10,ink,mix(paint,putty,.42),paint,mix(paint,ink,.45))
  box(x+floor(w*.5)-4,v+4,8,3,ink);box(x+floor(w*.5)-3,v+4,6,1,putty)
 }
}
function ceilingLight(x,len,tint,on){
 box(x-1,0,2,len,ink)
 oval(x,len,4,5,0x552637)
 poly(ink,x-5,len-1,x+5,len-1,x+14,len+7,x-14,len+7)
 poly(tint,x-4,len,x+4,len,x+11,len+5,x-11,len+5)
 box(x-7,len+2,6,1,mix(putty,tint,.54))
 oval(x,len+7,11,2,on?0xffca66:0xd2995b)
 oval(x,len+8,4,2,on?0xffffc9:0xf5cc90)
}


function tower(d,m,t){
 floorboards(0x17404e,0x38666a,0x60434a,t)
 pipe(6,5,6,116,0xb56733);pipe(0,9,245,9,0x8e4f39)
 windowFrame(148,16,90,73,m,t,1)
 for(let i=0;i<4;i++)box(144,15+i*5,98,4,i%2?0x412637:0x5b3541)
 box(233,19,1,42,0x473139);box(232,60,3,5,0xbc6937)
 // 黄铜开闸钟和机械计数窗
 panel(21,33,49,52,ink,0x975b44,0x4b2f39,0x341f31)
 const set=d>=3
 dialArt(46,58,19,set?PI*5/6:m*PI/30-PI/2,0xf0c18b)
 let hour=(set?21+40/60:m/60)*PI/6-PI/2
 for(let n=0;n<2;n++)line(46,58+n,46+10*cos(hour),58+10*sin(hour)+n,0xc02624)
 box(33,76,27,6,0x211e2a);micro(36,76,set?'21:40':hm(m),0xff9a50)
 blueMap(76,22,58,56)
 for(let j=0;j<9;j++)box(81+j*6,20,3,4,0x331c2e)
 // 电闸、陶瓷绝缘柱、白瓷短波机
 panel(8,67,20,39,ink,0x60837a,0x364455,plum)
 const blown=setDressing.switch(d,m)
 for(let j=0;j<3;j++){
  box(11+j*5,72,3,13,0x17192e)
  box(11+j*5,74,3,8,blown&&j===1?0x391e24:0xd6bc8a);box(11+j*5,77,3,2,0xb57942)
  box(12+j*5,88,1,5,0x997052)
 }
 box(11,95,13,6,0x1b2433);box(13,96,8,2,blown?0xff482a:0x85e997)
 if(blown&&m<850)for(let j=0;j<10;j++){let y=R(mod(t*10+j*3,27));glaze(19+R(3*sin(t+y*.24)),75-y,0x9692a0,.66-y/50)}
 lowCabinet(7,114,71,25,0x475357)
 panel(29,87,55,29,ink,0xd49063,0x64615d,0x352a39)
 panel(32,90,27,12,ink,0xb9905c,0xf3bc63,0x633d31)
 for(let j=0;j<11;j++)box(35+j*2,93,1,j%5?2:4,0x743b31)
 box(47,92,1,8,0xbf302b);box(46,91,3,2,0xfffed7);micro(63,92,'93.6',0xebdb90)
 for(let j of [37,51,71])enamel(j,108,5,0x2b2c34)
 for(let j=0;j<4;j++)box(59,104+j*2,5,1,ink)
 box(28,115,64,4,0x372138);box(29,115,63,1,0xec9946)
 // 观察台、望远镜、吊着的救生圈
 lowCabinet(178,101,66,30,0x834139)
 beam(141,100,109,6,ink,wood,0x9f593b,0xde8e51)
 line(152,106,152,135,ink);box(153,106,4,30,wood)
 booksAt(209,100,6)
 box(162,76,2,23,0x282035);box(156,98,17,2,0x241831)
 heavy(153,78,180,69,4,ink);heavy(154,77,178,69,3,0x9f6739)
 heavy(153,76,179,68,1,0xe7ac55);box(178,64,5,11,ink);box(179,65,3,9,0xb9814e)
 flashLight(195,98,setDressing.aboard(d,m,t))
 ceilingLight(110,18,0xa44f35,true)
 oval(213,119,17,17,ink);oval(213,118,15,15,0xb4372e)
 box(210,103,6,31,0xf0bd7e);box(198,115,30,6,0xfede9d)
 oval(213,118,10,10,ink);oval(213,118,8,8,0x733837)
 // 电缆、电机和地面明暗
 path(ink,54,137,54,144,91,146,101,150,149,149,153,145,150,142,125,142,118,146)
 for(let a=0;a<3;a++)box(64,148+a*4,61,1,0x3c3042)
 for(let j=0;j<16;j++)box(64+j*4,149,1,7,0x352d3c)
}
function towerFront(d,m,t){
 // 被截断的半个舵轮和成匝绳索
 box(0,158,68,15,0x241c2f)
 for(let j=0;j<6;j++){
  oval(34,162-j*2,25,5,0x251e32);oval(34,161-j*2,24,4,0xa26242);oval(34,161-j*2,19,3,0x583337)
 }
 box(24,146,8,21,0x49303c);box(26,146,4,19,0x825446)
 for(let x of [221,228,235,242])pipe(x,161,x,174,0x714236)
 box(203,150,47,13,ink);box(204,149,46,9,0x513448)
 dialArt(227,158,14,t*.05,0xd99e6a)
}


// 渡口。旧票厅的朝向刚好迎着日落，橙红与褪色海蓝是这里的两种工作色。
function vest(x,y,small=false){
 const high=small?0xffed6b:0xff9842,back=small?0xe89822:0xc43e27
 box(x+2,y-2,2,2,0xcb9261);box(x+1,y,5,10,ink)
 box(x,y+2,7,6,ink);box(x+1,y+1,5,8,back)
 box(x+1,y+1,2,6,high);box(x+4,y+1,2,7,high)
 box(x+3,y+1,1,5,ink);box(x+1,y+3,2,1,putty);box(x+4,y+3,2,1,putty)
 box(x+1,y+6,5,1,0x642334)
 if(!small){box(x,y+8,7,4,ink);box(x+1,y+8,5,3,back);box(x+1,y+8,2,3,high)}
}
function wharf(d,m,t){
 floorboards(0x367078,0x73907e,0x694746,t)
 windowFrame(71,13,127,68,m,t,2,4)
 // 海风吹起三角信号旗
 for(let i=0;i<8;i++){
  let x=68+i*17,y=12+R(sin(i*.41)*12),b=R(2*cos(i*.7+t*2))
  line(x-2,y,x+15,y+R(5*cos((i+.5)*.41)),ink)
  poly([0xe65838,0xffcd6a,0x2e728d][i%3],x,y+1,x+11,y+2,x+3+b,y+11)
  line(x+3,y+4,x+7,y+5,cream)
 }
 // 珐琅站名牌、钥匙钩和旧救生圈
 panel(5,16,56,22,ink,putty,0x20506a,0x232435)
 drawTag(9,21,'七号泊位',0xffe9b0)
 pipe(2,5,2,114,0x7a5046)
 for(let j=0;j<5;j++){box(22+8*j,43,6,3,ink);box(23+8*j,43,3,1,cream)
  if(j!==3){border(22+8*j,46,5,5,ink);box(23+8*j,50,2,7,ink);box(24+8*j,51,1,5,amber);p(25+8*j,54,amber)}
 }
 panel(20,61,43,19,ink,0xf8c782,0xe1b079,wood)
 micro(24,65,'PIER 07',0x40304b);box(24,72,31,2,0x9c4c40)
 for(let i=0;i<4;i++)box(24+i*8,75,5,1,wood)
 oval(224,31,22,22,ink);oval(224,31,21,21,0xeadbbb);oval(224,31,17,17,0xe57936)
 for(let k=0;k<4;k++)for(let i=-6;i<=6;i++){
  const a=k*PI/2+i*.046+.6
  line(224+11*sin(a),31+11*cos(a),224+20*sin(a),31+20*cos(a),0xc54026)
 }
 oval(224,31,12,12,0x7e3b34);oval(224,31,10,10,ink);oval(224,31,9,9,0x356268)
 path(putty,205,24,202,39,215,58,225,58,242,43,246,22)
 // 背心分两层上架；点数完毕收进舱里
 if(setDressing.clothes(d,m)){
  panel(117,37,70,45,ink,wood,0x553139,ink)
  for(let j=0;j<3;j++){
   box(118,39+j*14,67,2,honey)
   for(let i=0;i<(j===2?5:6);i++)vest(121+i*10,41+j*14,j===2)
  }
 }else{
  beam(146,62,46,4,ink,honey,wood,cream)
  for(let i=0;i<3;i++)vest(152+i*11,65)
 }
 // 信箱
 panel(204,60,32,38,ink,0x90c3bc,0x286082,0x1b3749)
 box(202,60,36,5,ink);box(203,60,34,3,0x5095a3)
 box(209,68,22,4,ink);box(211,68,18,1,0x7caebe)
 if(d===1&&anytime(m,clues.letter))paperPlane(210,69,0xffdc9f)
 else drawTag(214,75,'邮',0xd8efb9)
 p(232,87,putty);box(212,90,14,3,0x122f4d)
 lowCabinet(181,101,68,41,0x365558);leafPot(236,102,4)
 for(let j=0;j<4;j++){box(73+j*29,91,27,10,0x294753);box(75+j*29,93,23,4,0x936449)}
 beam(66,86,121,6,ink,wood,0xa66444,putty)
 ceilingLight(57,9,0xac452c,true)
}
function wharfFront(d,m,t){
 // 旧打孔机。压臂、手柄、滚轮与售票卷
 lowCabinet(0,110,72,41,0x36616b)
 beam(0,114,75,7,ink,wood,honey,0xffb960)
 panel(24,89,35,22,ink,0x5299ac,0x235a80,0x20304c)
 panel(20,106,44,9,ink,0x60a8ac,0x214967,0x1a253d)
 box(28,93,27,6,ink);micro(32,93,'0007',0xecc681)
 for(let i=0;i<3;i++){box(28+i*9,101,7,4,ink);box(29+i*9,101,5,2,i===1?0xcb3325:0xedc979)}
 box(28,109,24,3,ink)
 const fresh=d===1&&m>1089&&m<1153
 if(fresh){
  let s=R(8*ramp(m,1090,1092))
  box(32,110,15,4+s,0x9fe6dd);box(35,111+s,9,1,spruce);box(39,112+s,3,1,ink)
  for(let i of [0,2,3,6])p(33+i*2,113+s,ink)
 }
 let lever=d===1&&m>=1086&&m<1115?88+R(5*max(0,sin(t*3.4+2))):88
 heavy(59,104,65,lever,2,ink);line(59,102,64,lever+1,putty)
 enamel(65,lever,4,0xce4430);enamel(18,106,7,0xc5b48d)
 box(6,112,10,2,0xf9d183)
 // 护栏、绳索与油桶
 panel(187,128,63,33,ink,0xce7b40,0x915342,0x56333a)
 for(let i=0;i<4;i++)box(188,136+i*6,62,2,0x593038)
 for(let i=0;i<4;i++){oval(229,125-i*3,14,5,ink);oval(229,125-i*3,13,4,0xb87844);oval(229,125-i*3,9,2,0x4c3542);box(222,122-i*3,12,1,putty)}
 if(d===4||m<760){
  border(193,110,13,7,ink);border(194,111,11,6,0xa84a2e)
  panel(184,116,25,25,ink,0xffa455,0xca4929,0x7f352b)
  box(186,112,6,4,ink);box(186,113,6,1,amber)
  line(189,120,204,136,0x8d3029);line(204,120,189,136,0x8d3029)
  box(192,124,9,9,0x862933);micro(195,126,'9',0xffcf78)
 }else booksAt(189,128,5)
 if(d===3&&anytime(m,clues.coin)&&!visited('badge',d,m)){
  oval(96,139,7,3,ink);oval(96,138,6,3,0xeeba56);oval(96,138,4,2,0x9b542d)
  if(!ui.dim&&sin(t*4)>.52){box(91,133,1,7,cream);box(88,136,7,1,cream)}
 }
 pipe(2,154,247,154,0x683e3c)
 for(let x of [14,182,241])pipe(x,151,x,174,0x50303a)
 path(0xb77a4c,14,151,42,162,70,168,114,168,150,162,182,152,219,167,241,153)
 for(let i=0;i<4;i++)oval(34,152-i*2,19,2,i%2?0x925634:0xdf9e5d)
}


function paperStack(x,y,w,n){
 for(let j=0;j<n;j++){
  const a=x+ri(-2,2),b=y-3*j
  box(a,b-4,w,6,ink);box(a+1,b-3,w-2,4,0xaa806a);box(a+1,b-3,w-3,2,0xe6d4ad)
  box(a+ri(1,3),b-3,ri(4,w-7),1,0x786063)
  if(j===n-1){box(a+2,b-3,8,2,0x9b4841);box(a+11,b-3,w-14,1,0x56424a)}
 }
}
function pressroom(d,m,t,locked=false){
 floorboards(0x753e42,0x954b3d,0x473147,t)
 seed=49
 for(let i=0;i<17;i++)for(let j=0;j<17;j++){
  let x=j*16-(i%2)*8,y=i*7
  box(x,y,15,6,mix(0x513340,0xae5c44,rng()*.81));box(x+2,y,11,1,mix(wood,0xd17755,rng()*.6))
 }
 windowFrame(146,12,95,61,m,t,3)
 pipe(0,7,147,7,0xa24939);pipe(91,8,91,110,0x3b5761)
 // 排字柜与铅字格
 panel(6,13,75,64,ink,0xbc6a48,wood,plum)
 for(let j=0;j<7;j++)for(let i=0;i<7;i++){
  let a=10+i*10,b=16+j*8
  panel(a,b,10,8,ink,0xc26c48,0x81463e,0x54323b);box(a+3,b+3,5,3,0x532f30);box(a+3,b+3,4,1,0xe0ab69)
 }
 box(100,21,40,54,ink);box(101,22,38,52,0x552f31)
 poly(0xe4bb83,105,25,135,24,136,70,103,68)
 drawTag(108,29,'汛令',0x752e2c)
 for(let j=0;j<3;j++)box(108,44+j*3,ri(19,25),1,0x835745)
 if(d>=3){box(104,52,32,15,0xffe1a8);drawTag(105,53,'23:40',0xa42a2b);box(128,66,4,3,0x93352c)}
 else{box(107,53,26,9,0xab6e4e);box(110,55,9,5,0x643f41)}
 box(108,24,3,3,0xba4231);box(131,23,3,3,ink)
 // 冲洗间出来的湿样片
 path(ink,141,16,179,27,212,29,248,22)
 for(let i=0;i<4;i++){
  const x=159+i*20,y=[23,28,29,27][i],s=R(.92*sin(t*.73+i))
  poly(0xf6d6aa,x,y,x+15,y+1,x+15+s,y+24,x-1+s,y+23)
  box(x+1,y+2,13,17,d>=3?0x494952:0x674342)
  if(i%2){
   oval(x+7,y+10,3,5,0x9c8571);oval(x+6,y+17,6,3,0x9e6851)
   box(x+3,y+5,8,3,0x2a2a3d);box(x+4,y+10,4,1,0x523647)
  }else{
   box(x+3,y+6,4,10,0xb9a792);box(x+6,y+9,6,7,0xd99369)
   for(let j=0;j<3;j++)box(x+2,y+11+j*3,9,1,0x4b444b)
  }
  box(x+5,y-4,4,8,ink);box(x+6,y-4,2,7,0xcc864e)
 }
 if(setDressing.paper(d,m)){paperPlane(161,61,cream);box(162,64,7,2,0xa3312a)}
 booksAt(219,74,4)
 lowCabinet(177,83,74,49,0x464857)
 beam(137,83,112,5,ink,wood,honey,0xffb15c)
 ceilingLight(108,12,0x39786e,true)
 // 铸铁机、传动轮、印筒。封厂后停印
 const spin=locked?0:setDressing.press(d,m,t)
 panel(1,84,90,60,ink,0x426e70,0x264757,plum)
 panel(26,59,56,47,ink,0x6e9390,0x305b64,0x232943)
 for(let y of [69,82]){
  panel(34,y,53,12,ink,0xd6a074,0x825453,plum)
  box(36,y+3,47,2,0xeabb7f);box(37,y+mod(floor(spin*12),9)+1,47,1,0x65404b)
  for(let x of [34,83])enamel(x,y+6,6,0x28415a)
 }
 panel(13,49,69,12,ink,0x80aba0,0x367573,plum)
 micro(35,52,'P R E S S',cream)
 panel(71,85,15,16,ink,0xef7a3d,0xa53931,0x5f3242)
 box(74,88,9,4,spin?0xffbe5f:0xa34830)
 oval(20,95,23,23,ink);oval(20,95,21,21,0x975a44);oval(20,95,17,17,ink)
 for(let i=0;i<5;i++){const a=i*TAU/5+spin*1.8;heavy(20,95,20+R(17*cos(a)),95+R(17*sin(a)),1,0x98553c)}
 enamel(20,95,7,0xbd6c42)
 path(ink,6,112,45,136,74,137,83,125)
 panel(5,117,33,24,ink,0x7c9d89,spruce,plum)
 for(let i=0;i<5;i++)box(9,121+i*3,24,2,0x163145)
}
function pressFront(d,m,t){
 let ext=visited('sold',d,m)||m>1330?0:R(5+4*sin(t*3))
 paperStack(43,127,49,5)
 box(48,94,45,23+ext,ink);box(50,94,42,21+ext,d===2&&m>1152?0x98ccca:0xeace9a)
 for(let j=0;j<17;j++){box(53+j*2,96,1,9+(j%4),0x655867)}
 box(55,110+ext,32,1,0x403844);box(55,112+ext,24,1,0x403844)
 if(d===2&&m>1152){box(52,102,38,7,0x345f78);micro(68,103,'0',cream)}
 // 晾样桌，磁带和夹层白箱
 lowCabinet(176,116,71,34,wood)
 for(let x of [140,231])beam(x,116,8,37,ink,wood,honey,0xd69356)
 panel(132,106,119,16,ink,putty,0xad6944,0x492c39);box(133,114,117,4,0x764044)
 paperStack(218,109,31,4)
 if(setDressing.cooler(d,m)){cooler(159,94);box(149,91,15,3,0xc4d6b3)}
 else{paperStack(145,109,30,3);box(151,102,3,9,0x935142)}
 if(setDressing.tape(d,m)){
  panel(188,96,26,15,ink,0xf57044,0xc33828,0x662438)
  box(191,99,20,7,0xfddc97);box(192,101,18,3,0x352333)
  for(let x of [195,206]){oval(x,102,2,2,0x312038);p(x,102,putty)}
  box(192,107,13,1,ink)
 }else booksAt(187,108,4)
 for(let i=0;i<3;i++){paperStack(6+i*28,169,27,ri(6,12));paperStack(191+i*22,173,26,ri(3,7))}
 for(let j=0;j<16;j++){
  let x=ri(8,230),y=ri(142,175)
  line(x,y,x+ri(2,10),y-1,pick([0xfbe2a1,0xc3865d,0x623e3c]))
 }
}


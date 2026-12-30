// 雾港的清早。沿岸与内街的十二座建筑，一座占据一幅原格远景。
function morningPort(o){
 const {z,t,L,sky,flare,gilt,far,dark,red,orange,navy,pearl,hot}=o
 const clay=mix(dark,red,.56),wall=mix(dark,far,.57),shade=mix(navy,dark,.47),sunny=mix(far,orange,.45),ash=mix(far,sky,.55)
 seed=544+z
 function windows(x,y,n,h,dx=10,dy=13,w=6,v=8){
  for(let j=0;j<h;j++)for(let i=0;i<n;i++){
   let a=x+i*dx,b=y+dy*j
   box(a-1,b-1,w+2,v+2,shade);box(a,b,w,v,pick([far,sunny,ash,orange,hot,gilt]))
   box(a+floor(w*.5),b,1,v,shade);box(a,b+floor(v*.39),w,1,shade)
   box(a-1,b+v,w+3,1,wall)
  }
 }
 function tower(x,y,w,h,n=1,tone=wall){
  box(x,y,w,h,shade);box(x+2,y+2,w-10,h-2,tone);box(x+w-8,y+1,6,h-1,dark)
  box(x-2,y-2,w+4,5,dark);box(x-2,y-2,w+5,1,orange)
  box(x+w-3,y,1,h,sunny)
  if(n)windows(x+5,y+9,n,floor((h-8)/14),floor((w-11)/n),14)
 }
 function flag(x,y,r=13,c=red){
  box(x-1,y-2,2,r+14,dark);p(x-1,y-3,hot)
  const d=Math.sign(L.wind),f=abs(L.wind)*.21
  for(let i=0;i<r;i++){
   let b=y+R(i/r*(min(1,f)*sin(5*t-i*.42)*2)+(1-sat(f))*i*.4)
   box(x+i*d,b,1,1+floor((r-i)*.6),c);p(x+i*d,b,gilt)
  }
 }
 function stack(x,y,w=9){
  poly(shade,x,y,x+w,y,x+w+4,155,x-3,155)
  box(x,y,w-3,156-y,clay);box(x+w-4,y,1,155-y,orange)
  for(let j=y+4;j<135;j+=17){box(x-1,j,w+1,6,wall);box(x-1,j,w-3,1,orange)}
  box(x-1,y-3,w+2,4,shade)
  for(let j=0;j<11;j++){
   let f=mod(t*.09+j/11,1)
   let a=R(x+3+L.wind*f*8+2*sin(f*11)),b=y-3-R(47*f)
   let w=R(2+8*f)
   for(let i=-w;i<=w;i++)for(let k=-w;k<=w;k++)if(i*i+k*k<w*w)glaze(a+i,b+k,gilt,.35*(1-f))
  }
 }
 function clock(x,y,r){
  oval(x,y,r+2,r+2,shade);oval(x,y,r,r,orange);oval(x,y,r-1,r-1,pearl)
  for(let i=0;i<12;i++)p(x+(r-2)*sin(i*PI/6),y+(r-2)*cos(i*PI/6),dark)
  box(x,y-r+3,1,r-2,navy);line(x,y,x-r*.38,y+r*.46,navy);p(x,y,red)
 }
 function lamp(x,y,r=4,col=red){
  box(x-1,y-r-6,2,2*r+11,shade)
  oval(x,y,r,r+2,shade);oval(x,y,r-1,r+1,col);oval(x+1,y,1,r,hot)
  box(x-r+1,y-4,2*r-1,1,orange);p(x,y+r+7,hot)
  lampBloom(x,y,11,13,0xff7b21,.27)
 }
 function tree(x,y,n=18){
  path(shade,x,y-16,x-3,y+13,x+4,y+37,x+4,163)
  path(shade,x-2,y+11,x+6,y+4,x+13,y+1)
  for(let i=0;i<32;i++){
   const w=ri(3,9),a=x+ri(-n,n)+R(.61*sin(t*1.31+x+i)),b=y+ri(-n,9)+R((a-x)**2/(n*1.7))
   oval(a,b,w,w,shade);oval(a-1,b-2,w-1,w-1,pick([clay,dark,wall,dark]))
   for(let j=0;j<5;j++)box(a+ri(-w,w),b-ri(2,w),2,1,ri(0,2)?far:orange)
  }
 }
 function sign(x,y,label,w=54,c=red){
  box(x-2,y-2,w+4,21,shade);box(x-1,y-1,w+2,18,orange);box(x,y,w,16,c)
  center(x,y+2,w,label,pearl)
 }
 function lanterns(x,y,u,v,bow=8){
  wire(x,y,u,v,bow,shade)
  for(let a=x+11;a<u;a+=16){
   const k=(a-x)/(u-x),b=R(lerp(y,v,k)+4*k*(1-k)*bow)
   box(a,b,1,5,shade);lamp(a,b+8,4)
  }
 }
 if(z===0){
  // 海门防波堤。灯扫过闸口时会把船帆照亮。
  for(let i=0;i<5;i++){
   let x=59+i*19,y=142+R(6*sin(i*1.3))
   oval(x,y,23,9,shade);oval(x,y-2,17,6,wall)
  }
  tower(34,105,62,42,4)
  poly(shade,28,105,45,92,85,92,98,105);poly(red,29,103,45,92,85,92,75,103)
  path(orange,30,104,45,92,86,92)
  box(54,89,7,11,dark);windows(54,119,2,1)
  const x=103
  poly(shade,x-15,147,x-8,68,x+8,68,x+16,147)
  poly(sunny,x-12,144,x-7,67,x+6,67,x+10,144)
  poly(gilt,x,144,x+1,67,x+6,67,x+11,144)
  for(let y of [78,112]){
   let w=R(y*.102)
   box(x-w,y,w*2,13,clay);box(x,y,w+1,12,red);box(x-w,y,w*2+1,1,orange)
  }
  for(let y=75;y<142;y+=21){box(x-4,y,4,9,navy);box(x-3,y+1,2,6,orange)}
  box(x-14,65,29,5,shade);box(x-14,65,29,1,gilt)
  box(x-9,49,19,16,dark);box(x-7,50,15,12,hot);box(x-5,51,11,10,pearl)
  for(let i=-8;i<10;i+=5)box(x+i,49,1,15,wall)
  for(let i=-14;i<17;i+=4)box(x+i,60,1,7,shade)
  box(x-14,60,31,1,shade)
  poly(shade,x-12,49,x-3,41,x+3,41,x+12,49)
  path(orange,x-4,42,x+3,42,x+10,48);box(x,29,1,14,dark);box(x-3,35,7,1,dark);p(x,29,pearl)
  lampBloom(x,55,24,26,0xffde90,.72)
  let beam=cos(t*.81)
  for(let i=0;i<R(abs(beam)*128);i++)for(let j=-floor(.1*i);j<=floor(.1*i);j++)glaze(x+i*Math.sign(beam),55+j,0xffefa4,.33*(1-i/128))
  for(let a of [170,207]){
   box(a,114,1,41,dark);poly(a===170?pearl:orange,a-17,146,a-1,116,a-1,146)
   poly(wall,a+2,125,a+15,146,a+2,146);box(a-17,147,31,4,shade)
  }
  box(0,146,148,12,shade);box(0,145,161,2,far);flag(126,111,15)
 }else if(z===1){
  tower(39,94,112,66,9,clay);tower(56,78,82,76,0,red);tower(68,66,58,70,0)
  for(let i=0;i<3;i++){
   box(73,74+7*i,47,4,dark);box(73,74+7*i,47,1,orange)
  }
  for(let x of [77,110]){
   oval(x,54,17,17,shade);oval(x,54,15,15,sunny);oval(x,54,13,13,clay);oval(x,54,3,3,shade)
   p(x,54,gilt)
   for(let j=0;j<6;j++){
    const n=t*.26+j*PI/3,a=x+R(9*sin(n)),b=54+R(9*cos(n))
    oval(a,b,3,3,shade);box(a-1,b+2,3,1,orange)
   }
  }
  path(shade,92,47,110,66,140,70,144,73)
  for(let j=0;j<5;j++){let a=119+j*5;line(a,67+j,a+4,72+j,dark)}
  box(41,85,14,63,navy);box(138,85,14,63,navy)
  for(let x of [44,49,140,145])for(let j=0;j<14;j++)box(x,87+j*4,2,2,mod(floor(t*5)+j,4)?hot:clay)
  sign(57,94,'大光明影院',80,clay)
  poly(shade,35,119,149,119,162,129,23,129);box(25,122,135,8,red)
  for(let x=26;x<156;x+=5)oval(x,125,1,1,(x+floor(t*3))%3?pearl:orange)
  for(let j=0;j<4;j++)box(54+22*j,131,18,26,navy)
  tree(201,130)
 }else if(z===2){
  tower(14,96,57,58,3);tower(171,91,64,67,4,clay)
  for(let x of [36,111,161]){box(x,81,3,76,dark);box(x-2,86,7,4,shade)}
  const q=R(2*sin(t*2)),fish=101
  path(shade,70,83,70,57,133,57,133,86)
  poly(shade,62,68,72,58,86,52,104,52,124,61,140,51+q,138,83+q,123,74,98,83,69,78)
  poly(red,65,67,78,57,101,54,123,64,136,57+q,136,78+q,123,71,99,79,72,76)
  poly(orange,66,69,86,72,113,71,102,78,74,76)
  oval(77,64,4,4,pearl);oval(76,64,2,2,shade)
  path(orange,83,57,87,64,85,73)
  for(let j=0;j<4;j++)path(hot,94+6*j,60+j,96+6*j,64+j,94+6*j,67+j)
  poly(dark,85,53,94,46,110,51,104,54)
  box(48,82,111,72,shade)
  for(let j=0;j<3;j++){
   let x=30+48*j,b=105+5*(j%2)
   poly(shade,x-4,b,x+31,b-23,x+34,b-23,x+51,b,x+51,151,x-4,151)
   poly(clay,x-2,b-1,x+30,b-21,x+49,b-1)
   for(let i=0;i<6;i++)line(x+3+i*5,b-1,x+8+i*5,b-5-i*2,orange)
   box(x,b,47,2,orange);windows(x+6,b+6,3,2,12)
  }
  sign(63,90,'南市鱼行',67)
  lanterns(3,97,56,115,6);lanterns(132,106,226,93)
  for(let j=0;j<20;j++)box(18+j*10,133,10,6,j%2?red:gilt)
 }else if(z===3){
  for(let x of [55,193]){
   box(x-5,50,10,103,dark);box(x-3,50,3,103,far);box(x+3,51,1,102,orange)
   box(x-10,55,20,6,shade);box(x-8,56,15,1,red);box(x-7,120,15,28,dark);flag(x,32,13)
  }
  for(let i=0;i<2;i++){
   wire(-51,21+i*3,55,54+i*3,29,shade)
   wire(55,54+i*3,193,54+i*3,35,shade)
   wire(193,54+i*3,310,23+i*3,34,shade)
  }
  for(let a=64;a<191;a+=8){
   let f=(a-55)/138,y=R(54+140*f*(1-f))
   box(a,y,1,122-y,dark);p(a,y,gilt)
  }
  box(0,119,311,9,shade);box(0,118,311,2,orange)
  for(let i=0;i<30;i++)path(clay,i*11,126,i*11+5,121,i*11+10,126)
  const tram=R(331-mod(t*18+107,477))
  for(let j=0;j<3;j++){
   let x=tram+j*45
   box(x,101,44,17,navy);box(x+1,102,42,13,red);box(x+2,100,40,2,shade)
   box(x+2,103,40,7,hot);box(x+1,111,42,1,gilt)
   for(let i=0;i<7;i++){box(x+5+5*i,103,1,7,shade);if(i%3===1)box(x+7+5*i,106,2,4,wall)}
   if(!j)path(shade,x+24,99,x+18,94,x+26,91,x+31,94,x+25,99)
   box(x+32,105,6,10,shade);p(x+2,113,pearl)
  }
 }else if(z===4){
  tower(14,112,166,45,14);tower(30,91,134,40,12,sunny);tower(67,78,60,80,5,wall)
  oval(95,78,26,25,dark);oval(94,78,24,23,far);oval(90,78,17,23,wall)
  box(64,76,64,7,shade);box(62,76,68,1,orange)
  for(let x of [67,72,117,123])box(x,76,3,76,shade)
  box(94,39,3,18,shade);box(89,44,13,3,shade)
  box(79,85,34,32,shade);box(81,87,30,28,gilt);box(92,90,8,22,red);box(85,97,22,8,red)
  tree(21,132,12);tree(172,128,19)
  for(let j=0;j<4;j++){
   let x=153+13*j,k=R(4*sin(t*5+j)),y=82+4*j+R(sin(t+j))
   oval(x,y,4,2,pearl);path(pearl,x-8,y-k,x,y,x+6,y-k);p(x-4,y,orange)
  }
 }else if(z===5){
  tower(53,82,95,76,8,clay)
  for(let j=0;j<3;j++){
   const a=99,b=71+j*23,w=39+j*19
   poly(shade,a-w,b-18,a-w+6,b-13,a-12,b-20,a,b-31,a+12,b-20,a+w-5,b-13,a+w,b-18,a+w-6,b-6,a+w-15,b-1,a-w+15,b-1,a-w+6,b-6)
   path(orange,a-w,b-17,a-w+5,b-13,a-12,b-20,a,b-31,a+12,b-20,a+w-5,b-13,a+w,b-17)
   for(let k=-w+10;k<w-7;k+=4)line(a+k,b-13-R(11*(1-abs(k)/w)**4),a+k*1.08,b-4-R(6*(k/w)**4),wall)
   box(a-w+14,b-3,w*2-26,4,red);box(a-w+16,b-1,w*2-30,1,hot)
   for(let k of [-1,1]){
    let x=a+k*(w-7)
    oval(x,b-14,2,2,hot);lamp(x,b+3,5)
   }
  }
  sign(66,93,'小戏园',68,shade)
  for(let x of [56,74,125,143])box(x,116,5,42,red)
  lanterns(144,82,241,60,15)
 }else if(z===6){
  // 翻砂厂的两根排气筒和行车。
  stack(178,67,12);stack(206,86,11);stack(39,77,9)
  for(let j=0;j<3;j++){
   const a=105+j*39
   tower(a,125,41,33,3)
   poly(dark,a-3,125,a+33,104,a+35,125)
   poly(red,a+7,122,a+29,109,a+30,122)
   line(a-2,125,a+33,104,orange)
  }
  for(let a of [54,80]){
   box(a,62,8,92,shade);box(a+6,64,2,90,red)
   for(let b=71;b<147;b+=13)path(wall,a+1,b,a+6,b+5,a+1,b+11)
  }
  for(let i=0;i<7;i++){
   let a=77-i*4
   path(shade,56,a,69,a-1,85,a+5)
  }
  path(shade,38,66,55,33,61,33,85,58,143,48,158,60,157,68,35,68)
  path(clay,37,63,55,34,84,60,142,49,157,59)
  line(56,31,142,48,shade);box(55,26,1,8,navy);p(55,25,orange)
  box(26,59,132,8,dark);box(28,58,129,2,orange)
  for(let j=0;j<15;j++)path(red,25+9*j,66,29+9*j,60,34+9*j,66)
  box(31,60,18,13,shade);box(51,63,44,18,dark);box(54,66,37,4,red);windows(79,67,2,1,7,7,5,6)
  const b=98+R(sin(t*.83)*11)
  for(let u of [131,145])box(u,67,1,b-66,shade)
  box(122,b,32,18,shade);box(123,b+1,30,15,red);box(124,b+1,29,1,orange)
  for(let x=126;x<151;x+=4)box(x,b+3,1,11,clay)
  box(37,138,60,24,shade)
  for(let i=0;i<14;i++)box(30+i*5,138,2,12,far)
  box(0,149,265,9,shade);box(0,149,265,1,orange)
 }else if(z===7){
  tower(131,98,87,58,7);tower(141,72,33,72,2,clay)
  poly(shade,134,72,157,41,180,72);poly(wall,137,71,157,43,152,71)
  box(157,27,1,19,dark);box(153,35,8,1,dark);p(157,27,gilt)
  box(132,70,49,4,shade);box(133,70,47,1,orange)
  clock(157,88,12)
  for(let x of [129,178,195]){box(x,88,8,9,wall);poly(red,x-2,89,x+4,80,x+9,89)}
  tree(203,128,12)
  // 渡口石拱桥。牌坊下可以看见内河。
  for(let i=-8;i<157;i++){
   let v=R(sqrt(max(0,1-((i-68)/96)**2))*35)
   const b=R(150-v),n=R(sqrt(max(0,1-((i-68)/57)**2))*28)
   box(i,b,1,160-n-b,shade)
   box(i,b,1,3,sunny);box(i,b+3,1,2,clay)
   if(n>0)box(i,154-n,1,2,far)
   if(i%6===0)box(i,b-6,2,7,dark)
   p(i,b-6,dark)
  }
  for(let j=0;j<11;j++)line(68+57*sin(j*.31),158-28*cos(j*.31),68+64*sin(j*.31),156-33*cos(j*.31),wall)
  for(let x of [26,105])lamp(x,109,5)
  wire(11,74,137,68,17,navy)
  for(let j=0;j<9;j++){
   const f=j/9,a=16+R(f*114),b=R(75+65*f*(1-f)-5*f)
   box(a,b,8,5,j%2?orange:gilt);path(clay,a,b,a+4,b+3,a+7,b)
  }
 }else if(z===8){
  const a=79
  box(a-1,27,2,77,shade);p(a,26,pearl)
  if(sin(t*2)>0)lampBloom(a,26,13,14,hot,.85)
  for(let j=0;j<10;j++){
   const b=41+10*j,k=R(3+j*j*.32)
   box(a-k-1,b,k*2+3,2,j%3?shade:red)
   for(let d of [-1,1]){
    let m=R(3+(j+1)**2*.32)
    line(a+d*k,b,a+d*m,b+10,shade);line(a+d*(k+1),b,a+d*(m+1),b+10,dark)
    line(a+d*k,b,a-d*m,b+10,clay)
    if(j%3===0)box(a+d*k,b,2,8,orange)
   }
  }
  oval(a,74,18,6,shade);box(a-18,71,37,5,dark);box(a-17,74,36,1,red)
  for(let j=0;j<7;j++)box(a-13+j*4,72,3,2,orange)
  box(a-24,110,49,38,dark);tower(a-29,116,61,41,5)
  wire(0,110,a,47,21,wall);wire(a,48,204,125,15,dark);wire(a,59,194,127,17,dark)
  for(let x of [28,165]){
   box(x-1,116,3,39,shade);box(x-5,138,10,18,dark)
   poly(wall,x-19,97,x+14,121,x+6,125,x-5,124,x-14,116)
   path(orange,x-19,96,x+14,120,x+8,122)
   path(dark,x-19,97,x+9,99,x+14,121);line(x+9,99,x-4,110,shade);oval(x+10,99,2,2,shade)
  }
 }else if(z===9){
  tree(17,106);tree(71,119,23);tree(202,109)
  for(let k=0;k<2;k++){
   let a=103+k*27
   tower(a,113,28,46,2,sunny)
   poly(shade,a-5,112,a+13,90,a+33,112);poly(red,a-3,111,a+13,92,a+31,111)
   box(a+11,103,5,7,gilt)
  }
  tower(96,116,68,40,5);sign(109,109,'山校',37,clay);flag(170,76)
  for(let i=0;i<2;i++){
   const a=i?179:59,b=i?101:64,w=i?11:18
   for(let j of [-1,1]){
    box(a+j*(w-5),b+17,3,135-b,shade)
    for(let k=b+23;k<148;k+=21)line(a+j*(w-5),k,a-j*(w-5),k+16,shade)
   }
   box(a-w,b,2*w,26,shade);box(a-w+2,b+1,2*w-4,22,clay)
   box(a+w-7,b+1,3,23,orange)
   for(let j=3;j<25;j+=7)box(a-w,b+j,w*2,2,dark)
   poly(shade,a-w-4,b,a,b-w+3,a+w+4,b);line(a,b-w+4,a+w+3,b,orange)
  }
  box(41,90,42,3,shade);box(39,97,3,67,dark);box(38,92,3,70,orange)
  wire(37,70,175,82,25,shade)
 }else if(z===10){
  tower(15,91,180,62,16,wall);tower(37,75,121,78,10);tower(57,59,81,90,6,clay);tower(70,46,54,41,4,dark)
  box(81,39,36,8,shade);box(86,34,26,6,red)
  box(87,34,25,1,orange);flag(98,13)
  for(let j=0;j<7;j++){
   let x=47+j*16
   box(x,87,7,63,dark);box(x,87,3,60,far)
   box(x-1,89,9,4,shade);box(x+1,94,1,49,orange)
  }
  box(32,80,128,9,shade);box(32,80,128,2,gilt)
  poly(shade,45,81,97,55,152,81);path(orange,45,80,97,56,151,80)
  oval(97,70,8,8,red);oval(97,70,6,6,orange);box(92,69,11,2,shade);box(97,65,1,11,shade)
  for(let j=0;j<7;j++){box(38-j*2,136+j*3,119+j*4,3,dark);box(38-j*2,136+j*3,119+j*4,1,far)}
  tree(17,121);tree(184,128,15)
 }else{
  for(let i=0;i<8;i++){
   let a=i*30-4,b=R(117+sin(i*.75)*10)
   poly(sunny,a-43,154,a,b,a+43,154)
   poly(gilt,a-11,147,a,b,a+42,154,a+6,154)
   for(let j=0;j<27;j++){
    const v=ri(5,21)
    box(a+ri(-v,v),b+v,ri(1,4),1,ri(0,3)?sunny:pearl)
   }
  }
  const x=86,y=97
  path(shade,39,150,x,y-11,125,150);box(83,91,6,70,dark)
  for(let i=0;i<20;i++){
   const n=i*PI/10+t*.091,r=49,a=x+R(sin(n)*r),b=y+R(cos(n)*r)
   for(let j of [0,1]){
    line(x+j,y,a+j,b,shade);line(a+j,b,x+j+sin(n+PI/10)*r,y+cos(n+PI/10)*r,dark)
    line(x+sin(n)*37,y+cos(n)*37,x+sin(n+PI/10)*37,y+cos(n+PI/10)*37,red)
   }
   box(a-4,b-3,9,6,shade);box(a-3,b-2,7,4,red);box(a-3,b-3,7,1,orange)
  }
  oval(x,y,7,7,shade);oval(x,y,5,5,red);oval(x,y,2,2,orange)
  tower(0,133,44,29,3)
  poly(clay,0,131,23,113,50,132)
  box(0,146,153,8,shade);box(0,146,153,2,red)
 }
}

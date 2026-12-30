// 遮挡发生在现场画布内，所有下游照片、回看、侧窗都只能拿到遮挡后的内容。
// 留一角用贴到镜头上的物件近景。它单独画在六十格的纸孔里，不放大任何远景。
function pledgeObject(i,x,y,t){
 const brown=0x643145,lit=0xffdb83,white=0xffedbe,red=0xd33c32,navy=0x2e253b,blue=0x52618c,metal=0xbca4a0
 const b=(a,u,w,h,c)=>box(x+a,y+u,w,h,c),l=(a,u,w,h,c)=>line(x+a,y+u,x+w,y+h,c),o=(a,u,w,h,c)=>oval(x+a,y+u,w,h,c)
 const pan=(a,u,w,h,c)=>panel(x+a,y+u,w,h,ink,white,c,mix(ink,c,.57))
 const word=(a,u,w,c)=>micro(x+a,y+u,w,c)
 b(-30,-31,61,62,0x5f3542)
 for(let j=0;j<15;j++){b(-30,-29+j*4,61,1,0x75414a);b(-28+j*3,-29+j*4,9,1,0x975449)}
 if(i===0){
  pan(-28,-29,56,59,0xbd6d49);b(-24,-26,48,55,0xd69d66)
  for(let z=0;z<2;z++){
   let u=z?4:-23
   pan(u,-7,21,29,white);o(u+10,4,7,6,red);o(u+10,3,6,5,lit);b(u+5,14,9,1,navy)
   for(let j=0;j<3;j++)b(u+5+3*j,9,1,2,navy)
  }
  pan(-21,-21,36,16,0x819abb);word(-16,-15,'07:00',ink)
  b(-12,-23,13,5,red);l(-1,-22,-8,-22,lit);b(10,-6,7,2,red)
 }else if(i===1){
  b(-29,-29,59,60,blue);o(14,-14,8,8,lit)
  for(let j=0;j<3;j++){
   let u=-25+j*17,w=-15+mod(j*5,7)
   pan(u,w,16,31,j%2?0xed8862:white);b(u+2,w+2,12,4,red)
   word(u+3,w+10,'0'+(j+1),ink);for(let a=0;a<4;a++)b(u+2+a*3,w+20,1,2,brown)
   b(u+3,w+24,9,1,navy);o(u+5,w+27,2,1,brown)
  }
  for(let a=0;a<3;a++)b(-24+a*18,-17,10,4,lit)
 }else if(i===2){
  for(let d of [-1,1]){
   for(let j=-2;j<3;j++)l(15*d+j,-10,21*d+j,20,abs(j)===2?ink:0xc67b49)
   pan(d*18-5,20,11,5,0xcd8955)
  }
  pan(-25,-15,51,8,0xc56735);pan(-18,1,36,5,0x9d563a)
  pan(-23,17,14,5,lit);b(-20,18,8,1,red)
  o(-1,-22,11,4,ink);o(-1,-17,9,6,white);o(-1,-21,10,3,lit)
  l(2,-21,23,-29,navy);l(8,-20,23,-26,navy)
 }else if(i===3){
  pan(-30,-30,61,59,red);pan(-29,-24,59,40,blue);b(-26,-21,53,35,0x73607a)
  for(let j=0;j<3;j++){
   const u=-17+j*17,w=[-6,-10,-3][j]
   o(u,w,4,4,white);o(u,w,3,3,0x72607a);l(u,w+4,u,w+11,white)
   for(let d of [-1,1]){l(u,w+7,u+9*d,-1,white);l(u,w+11,u+d*4,10,white)}
  }
  for(let j=0;j<5;j++)l(16+j*3,-19,7+j*3,-8,0x9f8891)
  word(-4,20,'42',white)
 }else if(i===4){
  b(-28,-30,57,59,0x9ca6b6)
  for(let j=0;j<15;j++)b(-29+mod(j*13,49),-29+mod(j*19,51),8,6,0x898fa3)
  for(let v of [-1,0]){
   const s=v===0?0x4e4f63:white
   l(-2,-20,1,-16+v,s);l(-14,-13+v,15,-13+v,s);l(-14,-13,-15,-8,s);l(15,-13,13,-8,s)
   l(-11,-7+v,9,-7+v,s);l(-1,-7,-13,0+v,s);l(-3,-3,3,8+v,s);l(3,8,0,16+v,s);l(0,16,-6,14+v,s)
   l(-1,-2,-13,6+v,s);l(1,3,-12,13+v,s);l(3,3,13,-4+v,s);l(7,0,16,11+v,s)
  }
  for(let j=0;j<4;j++){let u=j*15-21,w=R(mod(t*3+31*j,57)-24);b(u,w,1,4,white);b(u+1,w+2,1,2,blue)}
  b(-30,23,60,7,0xe29f61)
 }else if(i===5){
  o(0,1,27,27,ink);o(0,0,26,26,red);o(0,-1,23,22,lit);o(0,-1,20,19,white)
  for(let a=0;a<16;a++)o(24*cos(a*PI/8),24*sin(a*PI/8),1,1,white)
  for(let j=0;j<6;j++){b(-13,-12+j*4,j===5?15:25,1,brown);b(-9,-13+j*4,1,1,brown)}
  b(-7,-14,2,23,0xb88a64);b(6,-14,2,23,0xb88a64)
  pan(1,4,10,9,red);b(4,7,4,1,white);l(-23,29,28,0,brown);l(-23,28,28,-1,lit)
 }else if(i===6){
  for(let j=0;j<5;j++){
   const v=j*14-28,u=R(j*.64*sin(t*.61))
   o(u,v,8,10,ink);o(u,v,7,9,metal);o(u,v,4,6,ink);o(u,v,3,5,brown)
   l(u-4,v-9,u-6,v-3,white);b(u-2,v-12,5,9,ink);b(u,v-10,2,6,metal)
  }
  for(let d of [-1,1]){o(10*d,-5,9,5,red);o(10*d,-5,6,2,brown);l(2*d,0,13*d,16,red);l(2*d,0,16*d,13,red)}
  b(-4,-4,8,6,0xff4835)
 }else if(i===7){
  for(let j=0;j<3;j++){
   let a=j*19-19
   pan(a-9,-11,19,21,metal);b(a-7,-8,14,16,[red,0x3853a2,white][j])
   b(a-5,-7,9,2,[0xf37663,blue,0xffd18b][j]);b(a-8,14,17,8,0xefd6a7);word(a-3,15,'0'+(j+1),brown)
  }
  o(4,-24,7,5,navy);b(0,-24,9,10,brown);pan(-6,-17,20,8,0xbc7758)
 }else if(i===8){
  o(0,0,28,28,ink);o(0,0,26,26,metal);o(0,0,24,24,navy)
  for(let j=-19;j<=20;j+=3){let w=R(sqrt(433-j*j));l(-w,j,w,j,brown);l(j,-w,j,w,brown)}
  l(-15,-7,-3,-7,lit);l(-15,-7,-15,0,lit);l(-15,0,-3,0,lit);l(-3,0,-3,-7,lit);l(-9,0,-15,9,lit);l(-11,4,-5,4,lit);l(-5,4,-6,9,lit);l(-1,-5,-1,5,lit);l(2,-8,2,9,lit)
  for(let u of [5,12]){l(u+1,-8,u-1,-4,lit);l(u,-6,u+4,-6,lit);l(u+2,-6,u+3,-4,lit)}
  l(5,-1,15,-2,lit);l(4,3,16,3,lit);l(11,-1,5,9,lit);l(11,3,16,9,lit)
  l(21,16,27,27,ink)
 }else if(i===9){
  poly(ink,x-28,y-23,x+28,y-23,x+21,y+22,x-21,y+22)
  poly(0xab683e,x-27,y-22,x+27,y-22,x+18,y+18,x-18,y+18)
  pan(-19,-14,39,26,0xda9655);word(-14,-4,'034-18',navy)
  for(let j=0;j<18;j++){let u=mod(j*13,34)-17,v=mod(j*41,9)+4;o(u,v,2,1,lit)}
  b(-19,16,39,3,0x60332c)
 }else if(i===10){
  for(let j=-1;j<=1;j++)for(let k=-1;k<=1;k++){
   let u=j*20,v=k*20,h=j===0&&k===0
   pan(u-9,v-9,19,19,h?white:0x573e46);o(u,v-1,7,6,h?lit:0x382334)
   if(h){o(-1,-1,2,3,navy);l(0,0,-3,5,navy);l(1,1,-2,5,navy)}
   else word(u-2,v-4,'FGHLKJXYA'[4+j+3*k],white)
  }
 }else{
  b(-30,-30,61,61,0x9d3c2e);o(0,1,27,27,lit);o(0,-1,25,25,0xffdf93)
  const gap=R(7+6*sin(t*.24))
  for(let d of [-1,1]){
   let u=(gap+5)*d
   o(u,-8,4,5,brown);b(u-4,-5,8,18,brown);l(u,1,d*(gap-5),-1,brown)
   l(u,-1,d*(gap-5),-2,brown);l(u,12,u-4,18,navy);l(u,12,u+5,17,navy)
  }
  l(0,-29,0,-24,ink)
 }
}
function shutterPicture(s){
 const {z,p:promise,pass}=s.shade
 if(pass)return
 const t=s.m*1.15
 seed=4901+z.i
 for(let i=0;i<250;i++){
  let v=cos(i*.25)*.16+sin(i*.052)*.13+sin(i*.33)*.09
  let col=mix(0x16162b,0x815768,.32+v)
  box(i,0,1,173,col)
  if(i%3===0)box(i,0,1,173,mix(col,0xd77569,.06))
 }
 for(let j=0;j<132;j++){
  let x=ri(0,245),y=ri(4,165)
  box(x,y,ri(1,5),1,mix(read(x,y),0xe7a073,.09))
 }
 for(let k=0;k<10;k++){
  let x=5+26*k
  box(x,0,6,9,0x1b1123);box(x+2,0,3,6,0xdf8b57);box(x,8,7,2,ink)
 }
 for(let q of [0,217]){
  box(q,0,34,173,ink);box(q+1,0,30,173,0x653441)
  for(let j=0;j<5;j++){let x=q+j*6;box(x,0,2,173,0x9e5255);box(x+2,0,2,173,0x54283f)}
  box(q,89,34,8,0xa65c3b);box(q,91,34,2,0xffb35f)
 }
 let x=125,y=67
 for(let i=0;i<4;i++)oval(x,y+3,47-i*4,47-i*4,[ink,0x694142,0x352331,ink][i])
 if(promise.pick===1){
  pledgeObject(z.i,x,y+3,t)
  for(let v=-31;v<=31;v++)for(let u=-31;u<=31;u++)if(u*u+v*v>29**2)p(x+u,y+3+v,ink)
 }
 for(let i=0;i<24;i++){
  let u=R(42*sin(i*PI/12)),v=R(42*cos(i*PI/12))
  oval(x+u,y+v+3,2,2,0x1a1222);box(x+u-1,y+v+2,2,1,0xe2a667)
 }
 if(promise.pick===0){
  for(let k=-4;k<=4;k++){let y0=y+3+k*6,w=R(sqrt(860-(k*6)**2))
   box(x-w,y0-3,w*2,6,0x241b2d);box(x-w,y0-3,w*2,1,0x50364b)}
  for(let d of [-1,1]){line(x-19,y+23*d,x+19,y-18*d,0xa46b56);line(x-18,y+24*d,x+20,y-17*d,0xe89d60)}
  oval(x,y+2,10,10,ink);oval(x,y,9,9,0xb83031);oval(x,y,6,6,0xe45536);box(x-2,y-2,5,5,0xb52a23)
  box(x-4,y-7,5,1,0xf89856)
 }
 s.cast=[];s.objects=[];s.facts=[];s.visitor=null;s.change=null;s.subject=null
}
function tinyShade(z,w,h){
 box(0,0,w,h,0x221829)
 for(let j=2;j<w;j+=7)box(j,0,3,h,0x3b273d)
 const x=floor(w/2),y=floor(h/2)
 for(let [r,c] of [[16,ink],[14,0xb47752],[12,0x451e26],[10,ink]])oval(x,y,r,r,c)
 if(z.window){
  oval(x,y,8,8,0x944331);oval(x,y,7,7,0xf4aa61)
  box(x-4,y-6,8,2,0xffe3b0)
 }else{
  line(x-7,y-6,x+7,y+6,0xff9f59);line(x-7,y+6,x+7,y-6,0xff9f59)
  oval(x,y,4,4,0xc03936)
 }
}


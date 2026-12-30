// 有人看进镜头。眼皮、瞳孔、口型、颈部、向前抵住玻璃的手都用近景格数重新画。
// 先落衣领与脸上的两块受光面，再按人叠加头饰、玻璃和留下的痕迹。
function xrayPortrait(z,t,elapsed,s){
 const i=z.i,c=z.c,idx=c<4?c:c+2
 const [coat,dim,shine,pants,accent,hair,skin]=studio.suits[idx]
 const st=i===0?{style:'髻',feature:'眉',cloth:'围',wide:7}:studio.profiles[idx],k=st.style,f=st.feature
 const old=i===9||i===11,male=[3,5,6,7].includes(i),soft=i===0||i===1||i===4||i===8
 const motion=!ui.dim,breath=R(1.2*sin(t*2.2+i)),listen=s.stage===1||s.stage===3
 const blink=motion&&mod(t+i*.26,3.61)<.14,look=ui.mx>0?clamp(-2,R((ui.mx-166)/65),2):0
 const speak=motion&&elapsed<(listen?1.36:3.6)&&sin(elapsed*12+i)>.03
 let side=R(sin(t*.8+i)*1.2),reach=motion&&s.stage===0?ease(elapsed*1.78):1
 let x=161+side-R((1-reach)*22)+[0,2,3,-1,-1,2,4,-2,1,3,-1,5][i]
 let y=93+breath+R(21*(1-reach))+[0,3,2,4,0,4,3,4,-1,3,-1,1][i]
 const B=(u,v,w,h,col)=>box(x+u,y+v,w,h,col)
 const O=(u,v,w,h,col)=>oval(x+u,y+v,w,h,col)
 const F=(col,...a)=>poly(col,...a.map((v,j)=>v+(!(j%2)?x:y)))
 const L=(col,...a)=>path(col,...a.map((v,j)=>v+(!(j%2)?x:y)))
 const dark=0x190f23,haze=mix(hair,0x985361,.39),rim=mix(hair,0xfbab67,.5),pale=0xffebbc,g=0xffc95a
 const light=mix(skin,0xffe4a3,.55),shade=mix(skin,0x9d3041,.62),deep=mix(skin,0x421d38,.78),blush=mix(skin,0xda4340,.39)
 const [w,chin,jaw,apart,brow,nose,lips]=[
  [30,14,42,13,1,7,10],[33,16,39,14,2,8,13],[36,21,43,14,-1,6,10],
  [34,18,46,15,-2,10,9],[29,11,41,13,-1,7,8],[34,14,43,16,3,7,9],
  [39,23,45,16,-2,11,11],[35,18,46,15,-1,10,12],[30,13,41,14,3,8,13],
  [35,22,39,15,-1,10,11],[29,12,45,13,2,8,8],[32,17,41,14,-1,7,10]
 ][i]
 const tense=s.wrong||s.stage===3&&agreement(z.i)?.pick===2,upset=tense||i===3||i===8&&s.stage===1
 // 脖子在呼吸时先于肩线。两侧袖口分别用暗部与暖色反光勾边。
 O(-4,-4,w+9,48,dark);O(-3,-5,w+7,47,hair)
 if(k==='髻'||k==='尾'){
  O(-29,-44,22,22,dark);O(-29,-46,19,18,hair);O(-24,-45,10,11,dark)
  L(rim,-45,-48,-43,-55,-32,-61,-25,-60,-21,-57)
  F(i===0?0xc73037:accent,-49,-43,-40,-44,-26,-34,-28,-29,-44,-31)
  L(0xff8a43,-52,-40,-44,-40,-35,-34)
  L(accent,-43,-37,-59,-29,-58,-13,-65,-4)
 }
 if(k==='耳'||k==='卷'||k==='尾'||k==='短'){
  F(dark,-39,-22,-31,-39,33,-24,36,46,45,66,-50,64,-43,40)
  for(let j=0;j<4;j++)L(haze,-35-j,-10,-36-j,12,-33-j,33,-38-j,50)
 }
 F(dark,-102,93,-89,59,-75,51,-31,38,-19,30,12,31,53,42,75,50,92,85)
 F(coat,-99,91,-86,61,-75,54,-27,40,6,39,41,42,71,52,89,84)
 F(dim,-91,93,-73,56,-46,53,-31,61,-12,95)
 F(dim,54,49,70,53,80,69,85,97,62,96,70,73)
 F(shine,11,43,48,44,68,54,73,61,55,54,33,56,25,69)
 L(mix(shine,pale,.49),37,43,57,48,70,54,75,60)
 F(deep,-13,22,16,21,24,41,13,56,0,75,-26,44)
 F(shade,-12,23,11,27,14,39,21,43,7,60,-12,50)
 F(skin,-10,41,4,50,14,46,6,57,-5,51)
 if(st.cloth==='围'||i===0||st.cloth==='裙'){
  const a=i===0?0xac2433:accent
  F(mix(a,dark,.4),-23,35,-1,50,21,37,32,45,10,58,18,92,-29,84,-16,53,-33,43)
  F(a,-32,39,-5,52,24,39,29,44,3,60,9,86,-20,84,-10,56,-29,44)
  L(mix(a,pale,.67),-24,43,-10,49,-2,53,22,41)
  L(dark,-12,74,-10,61,1,57,8,55)
 }else{
  F(0xffdda9,-22,38,4,56,22,36,32,44,4,89,-21,51)
  F(coat,-39,46,-22,38,-10,61,-24,54,-20,73,-43,54)
  F(pants,3,55,10,59,6,65,11,89,-2,89,2,65,-2,58)
  L(dim,26,41,38,53,27,55,33,61,15,80)
 }
 if(st.cloth==='带'){
  F(dark,-82,56,-68,50,-7,91,-15,105)
  F(accent,-79,56,-69,52,-9,92,-14,98);L(pale,-77,58,-64,66,-21,93)
 }
 // 耳、颧骨与下颌。左侧略偏背光，靠近台灯那边颜色更亮。
 O(-w-2,7,8,12,dark);O(-w-1,7,7,10,shade);O(-w-3,7,4,6,deep)
 L(light,-w-7,5,-w-5,0,-w-2,0,-w+1,5)
 O(w-2,5,6,10,deep);O(w-1,4,4,8,skin)
 F(dark,-w,-23,-23,-33,16,-41,w,-24,w+1,7,w-4,23,chin+3,jaw-7,9,jaw,-7,jaw,-chin,jaw-6,-w+2,20)
 F(shade,-w+2,-25,14,-36,w-1,-23,w-1,7,w-6,22,chin+2,jaw-9,8,jaw-2,-6,jaw-2,-chin+1,jaw-8,-w+4,19)
 F(skin,-w+8,-18,-3,-28,w-3,-23,w-1,6,w-7,21,chin,jaw-10,8,jaw-4,-2,jaw-4,-14,jaw-14,-17,19,-24,9,-23,-9)
 F(light,14,-27,w-6,-26,w-2,-13,w-1,3,w-6,11,20,9,23,3,18,-7,14,-13)
 F(blush,15,10,21,8,w-7,7,w-10,12,18,14)
 F(mix(shade,skin,.5),-21,9,-13,7,-5,10,-15,13,-20,12)
 L(deep,-w+3,-14,-w+4,4,-w+6,11,-w+10,18)
 if(i===0||f==='痣'){O(-w,19,3,4,0xce783b);O(-w,18,2,2,g);B(-w,22,1,6,pale);O(-w,29,2,3,pale)}
 if(f==='点')for(let j=0;j<8;j++)B(-16+mod(j*13,33),9+mod(j*7,4),1,1,deep)
 if(f==='疤')L(0x91433e,-20,-15,-17,-9,-20,3,-14,11)
 if(f==='妆'){
  F(0xcf3342,-w+2,-13,-22,-18,-6,-10,-1,-1,-10,9,-21,6)
  F(0xce3443,5,-5,15,-20,w-2,-14,20,7,8,5)
  F(0xf8c199,-4,-15,4,-16,9,1,4,16,-3,13)
 }
 // 目光跟向玻璃前的手，眨眼不改变头部高度。
 for(let d of [-1,1]){
  let u=2+d*apart,v=old?1:0
  let eye=f==='妆'?0x2f0f29:dark,by=listen&&!s.wrong?-11:-9
  let a0=old||i===3||i===6?7:i===0||i===5||i===8?9:8,start=u-a0,end=u+a0
  let turn=brow+(upset?-3:0),b0=u+d*(a0+1),b1=u-d*(a0-1),bh=old?0:2
  F(i===11?0x784e57:eye,b0,by+turn,u+d*2,by-bh,b1,by-turn,b1,by-turn+2,u,by,b0,by+turn+1)
  if(f==='眉'||male)L(dark,b0,by+turn-1,u+d*2,by-3,b1,by-turn-1)
  if(blink||s.stage===3&&tense)L(deep,start,-1,u-3,2,end,1)
  else{
   F(pale,start,0,u-4,-3,u+5,-3,end,0,u+5,old?2:4,u-4,old?2:4)
   L(deep,start,1,u-4,-3,u+5,-3,end,0)
   let a=u+look+1,ey=ui.my>113?1:0
   B(a-3,v-2,6,old?4:6,eye);B(a-2,v-2,4,4,0x48273a);B(a-1,ey-2,3,4,dark)
   B(a+1,v-2,2,2,0xfffae2);B(a-2,v+2,1,1,light)
   L(eye,start,0,u-5,-3,u+6,-3,end,-1)
   L(eye,start,-1,u-6,-4,u+5,-4,end,-2)
   if(soft)L(eye,u+7*d,-2,u+10*d,-5)
   if(i===2||i===6||i===3||i===9){B(start,old?0:-2,a0*2+1,1,dark);B(start+1,old?-2:-3,a0*2-1,1,skin);L(dark,start,0,u,old?0:-2,end,-1)}
   L(deep,u-4,old?3:5,u+3,old?3:5,u+6,old?2:4)
  }
  if(old||male)L(deep,u-5,7,u+4,8,u+9,6)
  if(old){L(shade,u-4,9,u+3,10,u+10,9);L(deep,u+6*d,2,u+11*d,4)}
  if(f==='镜'||k==='护'){
   const glass=i===6?0xb1774c:0x311c2d
   for(let r=0;r<2;r++)L(glass,u-11,-6-r,u+10,-6-r,u+10+r,6,u+7,10,u-7,10,u-11-r,7,u-11,-6-r)
   L(0xffedc8,u-9,-5,u-4,-5,u-9,0)
   L(mix(light,pale,.72),u+6,6,u+8,4)
   if(d>0)B(-1,-4,8,2,dark)
  }
 }
 if(old){L(shade,-12,-14,2,-16,10,-14);L(deep,-8,15,-15,20,-14,25);L(shade,16,14,19,18,20,24)}
 // 鼻与唇。应声、闭口、略笑三个表情，不将整张脸变形。
 F(mix(shade,skin,.47),1,1,nose-3,-2,nose+2,13,4,nose+8,0,14)
 L(deep,2,2,4,9,1,14,4,nose+7,nose,14)
 L(light,6,2,nose+1,12,6,13);B(-1,13,2,2,deep)
 if(i===3||i===7)L(shade,0,1,-1,9,-4,14,-2,16)
 if(i===4)O(20,13,1,1,deep)
 if(i===6){F(0x352132,-11,19,1,15,4,18,7,15,17,18,19,22,8,20,3,19,-2,20,-13,22);L(0x613534,-10,20,0,18,8,18,14,20)}
 if(male&&!([5,7].includes(i))){
  for(let j=0;j<17;j++)B(-17+mod(j*19,35),26+mod(7*j,10),1,2,mix(deep,skin,.33))
 }
 const lip=male?deep:0x9b3543,l=listen&&s.stage===3&&agreement(z.i)?.pick!==2
 const v=speak?4:1
 const endLip=l?20:upset?25:23
 F(lip,3-lips,endLip,-2,21,4,22,8,21,3+lips,endLip,9,24+v,1,25+v,-4,24+v)
 L(dark,3-lips,endLip,1,23,9,23,3+lips,endLip-(i%3===0?1:0))
 if(speak){B(-4,23,15,4,dark);B(-2,23,11,2,pale);B(1,26,7,1,0xdc5362)}
 else L(light,-2,26,6,26)
 L(shade,-4,32,3,31,10,31)
 // 头发与饰品。
 F(hair,-w-5,-7,-w-4,-32,-12,-45,12,-48,w-1,-30,w,-12,w-5,-17,12,-32,-1,-24,-14,-18,-22,-7,-w+5,6)
 L(haze,-w-1,-14,-w+3,-27,-11,-39,10,-43)
 L(rim,-w+2,-23,-15,-38,2,-42,13,-42)
 L(pale,w-4,-27,w,-19,w,-13)
 if(k==='髻'||k==='尾'||k==='短'||k==='耳'){
  F(hair,-22,-24,19,-39,8,-21,-2,-14,0,-23,-12,-12,-15,-19,-25,-9)
  L(haze,-13,-24,4,-33,13,-36,5,-26,-1,-22)
  L(haze,-21,-20,-13,-27,-6,-28)
  L(hair,22,-27,24,-19,26,-8,26,-2)
  L(haze,-w-1,3,-w+1,8,-w+4,19)
 }
 if(k==='卷'){
  for(let j=0;j<12;j++){
   const a=R(36*cos(j*.277)),b=R(-6-35*sin(j*.277))
   O(a,b,10,10,dark);O(a,b-1,9,9,hair);O(a,b-3,6,5,haze);O(a+2,b,4,5,hair)
   B(a-5,b-6,6,1,rim)
  }
  O(-36,20,5,7,hair);O(32,17,6,8,hair)
 }
 if(k==='工'||k==='护'||k==='军'||k==='白'||k==='巾'){
  let cap=k==='工'?0xf4ad46:k==='护'?0xd08a39:k==='白'?0xffedc6:k==='军'?coat:accent,sh=mix(cap,dark,.36)
  O(-2,-29,w+9,26,dark);O(-2,-30,w+8,24,sh)
  F(cap,-w-6,-28,-w+2,-46,-3,-53,w-11,-48,w+3,-36,w+5,-19,w-4,-23,-17,-19,-w-6,-15)
  F(mix(cap,pale,.4),3,-51,w-16,-48,w-4,-37,w-1,-28,w-9,-29,17,-44)
  L(light,-w+3,-45,-10,-51,3,-52,25,-46)
  if(k==='白'){F(0xf9e0be,-w-7,-13,-w-5,-37,w+6,-38,w+1,-14,1,-21);L(pale,-w-4,-36,w+3,-37);B(-4,-32,14,5,0xbc3340);B(1,-36,5,13,0xbc3340)}
  if(k==='工'||k==='护'||k==='军'){
   F(dark,-w-5,-16,-17,-22,30,-24,w+17,-18,w+21,-13,28,-11,8,-16,-12,-16,-w-6,-11)
   F(k==='军'?0x261d32:cap,-w-5,-18,20,-25,38,-23,w+16,-17,w+15,-15,16,-18,-w-5,-14)
   L(pale,-4,-21,29,-24,44,-20)
   if(k==='军'){O(1,-35,9,8,dark);B(-3,-40,8,10,g);B(-6,-37,14,3,g)}
   else{B(-10,-52,5,28,sh);B(-8,-51,2,23,g)}
  }
  if(k==='巾'){
   F(cap,-w-6,-29,-w-9,-15,-w-16,27,-w-23,19,-w-21,-3,-w-29,-17)
   for(let j=0;j<8;j++){const u=-29+j*8,v=-25-mod(j,2)*7;O(u,v,3,3,coat);B(u,v,2,2,cream)}
  }
 }else if(k==='冠'){
  for(let j=-3;j<4;j++){
   let a=j*11,b=-51+abs(j)*6
   B(a-2,b-4,4,21,g);O(a,b,8,9,deep);O(a,b-1,7,7,0xff5340);O(a-1,b-3,3,3,0xffea8e)
  }
  for(let a of [-42,42])for(let j=0;j<=9;j++)O(a+sin(j*.4+t)*3,-27+6*j,2,3,j%2?redAdornment:pale)
 }else if(k==='耳'){
  for(let d of [-1,1]){
   let gap=d<0?5+R(1.5*sin(t*1.9+i)):0
   O(d*(w+4+gap),4,10,19,dark);O(d*(w+5+gap),4,9,15,accent);O(d*(w+4+gap),4,6,12,0x392038)
   B(d*(w+4)-4,-25,7,18,dark);L(0xf39464,d*(w+3),-12,d*(w+2+gap),8)
  }
  L(dark,-w-3,16,-40,25,-32,32,-12,29);O(-12,28,7,5,dark);B(-17,26,8,1,0x92636b)
 }
 if(i===0||i===1)B(-w-3,18,2,5,pale)
 if(i===6){F(0x532d35,-19,14,-7,17,-13,19,-20,18);B(22,8,4,10,0x6a3b3e)}
 if(i===0||i===9)knockGlass(x-63,y+60,t,elapsed,i,skin)
 else closeGesture(i,x,y,t,elapsed,skin,coat,s)
}
const redAdornment=0xd5353e
function knockGlass(u,v,t,t0,i,skin){
 // 食指弯曲敲下，随后指腹靠住玻璃。沿三段指骨确定压痕。
 const k=ui.dim?.5:t0<1.35?max(0,cos(t0*11.4))**3:.05+.05*sin(t*1.2)
 const x=u+R(sin(t*1.3)*1.6),y=v+R(11*k)
 const a=mix(skin,0x661a38,.4),b=mix(skin,0x401631,.6),l=mix(skin,0xffdfa0,.5)
 const O=(i,j,w,h,c)=>oval(x+i,y+j,w,h,c)
 poly(ink,x-21,y+40,x-19,y-8,x-10,y-25,x+12,y-26,x+28,y+1,x+14,y+53)
 poly(a,x-18,y+40,x-16,y-9,x+11,y-21,x+25,y+4,x+9,y+52)
 for(let j=0;j<3;j++){
  let u=-14+8*j,h=-9-5*j
  O(u,h,6,9,b);O(u,h-1,5,7,skin);O(u+1,h-4,3,3,l)
  line(x+u-4,y+h+3,x+u+5,y+h+4,a)
 }
 const bx=19+R(3*k),tip=-39-R(9*k)
 for(let r of [8,7,5]){
  let col=r===8?ink:r===7?b:skin
  for(let j=0;j<24;j++){
   const w=j/23,xx=R(lerp(4,bx,w)-sin(w*PI)*6),yy=R(lerp(-6,tip,w))
   O(xx,yy,r,r,col)
  }
 }
 O(bx,tip,6,8,skin);O(bx,tip-1,4,5,l)
 line(x+bx-9,y+tip+4,x+bx-3,y+tip+10,a);line(x+5,y-19,x+13,y-16,a)
 O(15,-4,8,11,b);O(17,-5,7,11,skin);O(18,-8,4,5,l)
 if(i===0){
  path(0xc42538,x-19,y-8,x-13,y-6,x-9,y-7,x-5,y-4,x-6,y+7,x+4,y+16,x+12,y+22,x+7,y+39)
  path(0xec3636,x-19,y-11,x-14,y-8,x-8,y-10,x-5,y-8)
  line(x-15,y-11,x-8,y-11,0xff9c59)
 }else{
  for(let j=0;j<5;j++){box(x-8+4*j,y+9,2,7,0x504059);box(x-9+4*j,y+10,4,1,0x423a57)}
 }
 if(k>.56)lampBloom(x+bx,y+tip,11,15,0xffd9a7,.58)
}

// 他们在镜头前与平时做同一件小事。手腕和手持物共用落点，手指压在物件前缘。
function closeGesture(i,x,y,t,t0,skin,coat,s){
 const k=ui.dim?1:sat(t0*1.9),h=ui.dim?.8:.5+.5*sin(t*1.9+i)
 const yes=s.stage===3&&agreement(i)?.pick!==2
 const shift=R((1-k)*34+(s.stage===1?7:0)+(s.stage===3?12:0))
 const dir=[0,-1,1,1,-1,-1,1,1,-1,0,1,1][i]
 const [a,b]=[[0,0],[49,47],[54,58],[60,63],[63,56],[57,65],[56,60],[66,56],[54,43],[0,0],[61,60],[61,64]][i]
 const u=x+dir*R(a+h*2),v=y+b+R(3*h)+shift,hi=mix(skin,0xffdfa7,.48),shade=mix(skin,0x7d3142,.5),deep=mix(skin,ink,.55)
 const L=(c,...l)=>path(c,...l.map((z,j)=>z+(j%2?v:u)))
 const B=(a,b,w,h,c)=>box(a+u,b+v,w,h,c)
 const O=(a,b,w,h,c)=>oval(a+u,b+v,w,h,c)
 const F=(c,...l)=>poly(c,...l.map((z,j)=>z+(j%2?v:u)))
 const ivory=0xffe7af,navy=0x2b2137,orange=0xf36039,blue=0x597498,steel=0xa7a1af
 function finger(a,b,m,n,w){
  // 三节关节的外轮廓，指腹朝灯光。
  let ax=R((a+m)*.5+dir*1.2),ay=R((b+n)*.5-1)
  for(let r=w;r>=w-2;r--){
   const c=r===w?deep:r===w-1?shade:skin
   for(let j=0;j<=12;j++){
    let f=j/12
    O((1-f)**2*a+2*(1-f)*f*ax+f*f*m,(1-f)**2*b+2*(1-f)*f*ay+f*f*n,r,r,c)
   }
  }
  O(m-1,n-1,max(1,w-3),max(1,w-3),hi);L(shade,ax-3,ay-1,ax+2,ay)
 }
 F(navy,-18,55,-17,9,-10,-3,6,-6,20,5,24,55)
 F(shade,-16,55,-15,10,-9,-2,8,-4,17,5,21,55)
 F(skin,-10,47,-9,13,4,8,13,13,15,42)
 F(mix(coat,navy,.54),-20,56,-22,28,-10,18,5,22,21,18,28,45)
 L(mix(coat,ivory,.46),-21,31,-12,21,4,25,18,21)
 if(i===1||i===8){
  // 石榴捻耳垂上的螺丝，温晓把耳机掀离一边。
  const gap=i===1?12:14,down=(s.stage===3?11:0)+(s.stage===1?6:0)+(i===8?10:0)
  finger(8,7,gap,-24-down-R(2*h),5)
  finger(-5,4,4,-22-down,5)
  finger(-12,9,-7,-17,5)
  finger(-13,13,-17,-5,4)
  finger(9,12,15,-8,6)
  if(i===1){
   O(12,-23,3,3,navy);O(13,-24,2,2,0xcf9170)
   L(ivory,12,-23,14,-25)
  }
 }else{
  if(i===2){
   // 破搪瓷碗，少一小块蓝边。
   O(0,-11,30,18,0x1c1932);O(0,-12,28,17,0x526282);O(0,-15,28,16,0xf9dbac)
   O(0,-23,30,9,0x25203d);O(0,-24,28,7,0xffecc2);O(0,-22,26,5,0xb65c37)
   for(let j=0;j<5;j++)L(0xf3b548,-17+j*6,-21,-13+j*6,-25,-9+j*6,-23)
   F(navy,-23,-19,-14,-17,-21,-12);L(0xcf854f,-21,-14,-20,-9,-15,-8,-17,-4)
   L(0x53547e,-17,-8,-4,-6,10,-7,25,-10)
   riseSteam(u,v-26,t,7)
  }
  if(i===3){
   for(let j=0;j<4;j++){
    const a=-27+11*j,b=-29-R(10*sin(j+.3))
    F(navy,a-3,b+4,a+2,b,a+16,b+1,a+18,3,a-1,4)
    F(j%2?0xc24539:ivory,a-1,b+5,a+4,b+2,a+14,b+3,a+16,1,a,2)
    B(a+2,b+7,11,3,j%2?ivory:blue);B(a+1,b+19,12,1,0x844032)
    for(let k=0;k<3;k++)B(a+3+k*3,b+13,1,4,navy)
    O(a+12,b+4,2,2,navy)
   }
  }
  if(i===4){
   let spin=t*(s.stage===1?1.2:2.7)
   B(-2,-25,4,39,brownGesture);B(-1,-25,1,38,ivory)
   for(let j=0;j<4;j++){
    const a=spin+PI*j/2,pt=(r,d)=>[R(r*cos(a+d)),R(-25+r*sin(a+d))]
    F(navy,0,-25,...pt(28,0),...pt(20,.96),...pt(11,1.6))
    F(j%2?blue:orange,0,-25,...pt(26,.05),...pt(19,.95),...pt(10,1.5))
    F(j%2?ivory:0xffbc71,0,-25,...pt(17,.8),...pt(11,1.6))
   }
   O(0,-25,4,4,navy);O(0,-25,2,2,ivory)
  }
  if(i===5){
   const tip=16-R(8*h)
   for(let k=-2;k<=2;k++){
    L(abs(k)===2?ink:k<0?0xffba69:0xa53c2e,-9+k,2,tip+k,-42)
    L(abs(k)===2?ink:k<0?ivory:0xb5532b,3+k,9,24+k,-35)
   }
   O(tip,-41,5,6,ink);O(tip,-42,4,5,orange);O(tip-1,-44,2,1,ivory)
   O(24,-34,4,5,ink);O(24,-35,3,4,orange)
  }
  if(i===6){
   // 手里是孩子刚画的画。右边压痕随纸面起伏。
   F(navy,-21,-33,28,-39,31,5,-16,10)
   F(ivory,-19,-31,26,-37,29,3,-14,9)
   L(0xd79766,4,-33,7,4);L(0xd59c6c,-17,-12,25,-18)
   O(15,-29,4,4,orange)
   L(blue,-13,-2,-10,-24,11,-25,16,-5)
   L(orange,-7,-23,-6,-9,6,-10,5,-24)
   O(0,-18,3,3,brownGesture);L(brownGesture,0,-15,1,-10,-3,-6)
   L(brownGesture,-6,-16,5,-16)
  }
  if(i===7){
   F(navy,-24,-26,26,-25,26,7,-24,5)
   F(0xe4ab6d,-22,-24,22,-23,21,4,-23,2)
   F(ivory,-22,-24,22,-23,3,-5)
   for(let j=0;j<4;j++)B(-19+j*5,-21,4,3,orange)
   B(9,-21,9,12,ivory);B(10,-20,7,10,0x79628b);O(14,-14,3,3,0xfbb667)
   L(0x964036,-23,2,-7,-12,2,-5,9,-10,20,1)
  }
  if(i===10){
   let tip=22+R(6*sin(4*t)),v1=-47+R(3*h)
   for(let j=-2;j<3;j++)L(abs(j)===2?navy:j===1?0xdb9670:0x913435,-8+j,4,tip+j,v1)
   L(ivory,tip-2,v1+3,tip+2,v1+2);L(0xe69f59,-3,-3,2,-10)
   O(tip,v1,3,3,navy);O(tip,v1,2,2,0xd57950)
   B(-29,-9,36,16,ivory);B(-23,-6,4,4,ink);L(ink,-20,-5,-22,0,-24,1)
  }
  if(i===11){
   for(let j=0;j<2;j++){
    let a=-11+j*17,b=-27-j*9
    B(a-1,b-4,2,8,navy);O(a,b-9,3+R(h),6+R(sin(t*7)),0xff8433)
    O(a,b-8,2,4,0xffefa3)
    B(a-6,b,13,32,ink);B(a-5,b+1,11,32,orange);O(a,b+1,5,2,0xffbf77);B(a-3,b+4,1,23,ivory)
    lampBloom(u+a,v+b-10,25,22,0xffad36,.52)
   }
  }
  const pin=dir*R(1.5*h)
  for(let j=0;j<3;j++)finger(dir*(11+j),-3+j*6,dir*(-2+j*2)+pin,-1+j*6,5)
  finger(-dir*10,10,-dir*(8+R(4*h)),-6,6)
  if(yes)L(hi,-6,14,7,16,9,14)
 }
}
const brownGesture=0x642438

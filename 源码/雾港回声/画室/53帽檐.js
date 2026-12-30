function headPieces(q){
 const {idx:i,style:k,side,s,f,j,P,B,O,L,G,A,trim,coat,w,ear,t}=q
 const helmet=['工','盾','护目','盔'].includes(k),guard=['海','局','邮','军'].includes(k),beanie=['渔','绒','絮'].includes(k)
 const white=['药','护','厨'].includes(k),hood=['花巾','巾','水','结'].includes(k)
 const cap=i===2?0x294b71:i===27?0xffe7ba:i===46?0xc13c36:i===49?0xe8ad29:i===44?0x96433a:i===15?0x744036:i===26?0xe19737:
  k==='盾'?0xdb952f:helmet?0xf2ad38:white?0xffecd2:guard?coat:k==='花巾'?0xe9b86a:trim
 const paper=0xffe7b3,rim=0x241e32,shadow=mix(cap,0x3b1c35,.49),sun=mix(cap,0xffdf97,.56),shine=mix(cap,paper,.86),cold=mix(cap,0x8b94d7,.41)
 const peak=s?4:j?2:0,u=-w-1
 if(guard){
  G(rim,u,-6,u-2,-10,-3,-14,4,-14,w+2,-11,w+2,-8,w-1,-5)
  G(cap,u,-7,u-1,-10,-3,-13,4,-13,w+1,-10,w,-7)
  G(shadow,u,-10,u,-7,-1,-8,-2,-13)
  L(-5,-12,1,-13,cold)
  B(u+1,-7,2*w+1,3,rim)
  B(f?-w:-2,-5,f?2*w+1:13,2,rim)
  B(f?-5:1,-4,6,1,0x46405b)
  B(-w,-7,2*w,1,0xefa45c)
  const x=s?5:j?3:0
  O(x,-10,2,2,rim);O(x,-10,1,2,0xe59c37)
  if(k==='海'){B(x,-12,1,4,paper);B(x-1,-10,3,1,paper);P(x-1,-8,0xfcbf54)}
  else if(k==='邮'){B(x-1,-11,4,3,paper);P(x,-10,0xaa5231);P(x+1,-10,0xaa5231)}
  else if(k==='局'){O(x,-10,1,1,0xffc444);P(x,-11,paper)}
  else B(x-1,-11,3,2,0xffda6e)
  P(u+3,-6,paper)
 }else if(helmet){
  O(-1,-8,w+1,4,rim);O(-1,-9,w,4,shadow);O(0,-9,w-1,4,cap)
  A(sun,u+2,-7,-4,-12,-2,-13,2,-13,4,-12)
  B(peak-2,-13,4,5,shadow);B(peak-1,-13,3,5,sun);P(peak,-12,shine)
  B(u-1,-7,2*w+4+side,3,ink);B(u,-7,2*w+2+side,2,cap);B(u+1,-7,w+2,1,sun)
  if(i===25||i===49){B(peak-1,-10,4,2,i===25?0xcc4738:0xffce68);P(peak,-10,paper)}
  if(i===12){B(-4,-10,3,1,paper);P(-5,-9,shine)}
 }else if(beanie){
  O(-1,-9,w+2,5,ink);O(-1,-9,w+1,4,cap)
  L(-5,-11,-2,-13,sun);B(-2,-13,5,1,sun)
  B(u,-9,2*w+2,5,shadow);B(u+1,-8,2*w,4,cap)
  for(let x=u+2;x<w;x+=2)B(x,-8,1,3,(x+u)%4?shadow:sun)
  if(i===1||i===36){B(peak,-9,4,3,paper);B(peak+1,-8,2,1,0xcc5432)}
  if(i===51){O(-5,-13,3,3,ink);O(-5,-13,2,2,trim)}
 }else if(white){
  if(k==='护'){
   G(rim,-7,-4,-10,-12,0,-14,9,-12,7,-4)
   G(cap,-6,-5,-9,-11,0,-13,8,-11,6,-5)
   L(-6,-6,6,-6,sun)
   B(peak-2,-9,5,1,trim);B(peak,-11,1,4,trim);P(peak,-11,0xd47456)
  }else if(k==='药'){
   B(-7,-12,15,6,rim);B(-6,-13,13,8,cap);B(u,-7,2*w+2,2,sun)
   B(-2+peak,-10,5,1,0x4b6ca3);B(peak,-12,1,5,0x4b6ca3)
  }else{
   for(let c of [-6,5,0]){O(c,-12,5,4,ink);O(c,c===0?-13:-12,4,4,cap)}
   B(-8,-12,16,5,cap);B(-7,-8,15,3,0xf9e6c9);B(-7,-9,15,1,shadow)
   L(-5,-13,-4,-10,shadow);P(2,-13,shadow);P(2,-12,shadow)
  }
 }else if(hood){
  O(-1,-8,w+1,5,ink);O(-1,-8,w,4,cap)
  B(u,-8,2*w+1,2,cap);B(u,-6,2*w+1,1,shadow)
  O(u,-5,2,3,shadow);O(u,-6,2,2,cap)
  const c=R(.59*sin(2.3*t)),e=i===37?10:i===9?6:4
  G(shadow,u,-6,u+1,-1,u+c-3,e,u+c-6,e+2)
  G(cap,u,-6,u,-1,u+c-4,e,u+c-5,e)
  if(k==='花巾')for(let j=0;j<4;j++){let a=-6+4*j,v=-8-j%2;P(a,v,0xdd4437);P(a-1,v-1,shine);P(a+1,v-1,0x91313a)}
  else for(let j=0;j<4;j++)B(-6+4*j,-8-2*(j%2),k==='巾'?1:2,1,shine)
  P(u,-7,shine)
 }else if(['礼','帽','鸭'].includes(k)){
  if(k==='礼'){
   G(rim,u,-5,u+1,-15,w-1,-14,w+1,-5)
   G(cap,u+1,-6,u+2,-14,w-2,-13,w,-6)
   B(u+1,-9,2*w,2,0x481e2b);B(u-3,-6,2*w+8,3,rim);B(u-3,-6,2*w+7,1,cap)
   L(u+1,-13,3,-13,sun)
  }else{
   O(-1,-8,w+1,5,rim);O(-1,-8,w,4,cap);B(u+1,-8,2*w,3,cap)
   A(shadow,u+1,-5,-2,-8,4,-8,w,-6)
   B(f?-w:-3,-5,f?2*w+2:15,2,rim)
   B(f?u:-2,-6,f?2*w+2:14,2,cap)
   B(-5,-10,3,1,sun);B(s?5:-4,-6,5,1,sun)
  }
 }else if(k==='冠'){
  const gold=0xffc053,red=0xd82539
  B(-w,-7,2*w+1,3,0xb8373a);B(-w,-6,2*w,1,paper)
  for(let z=-2;z<3;z++){
   const x=4*z+peak/2,y=-14+z*z
   O(x,y,2,3,ink);O(x,y,2,2,gold);O(x,y,1,1,red);P(x-1,y-1,paper)
   if(abs(z)<2)B(x,y+3,1,3,gold)
  }
  for(let z of f?[-1,1]:[-1]){
   B((w+1)*z,-6,1,10,0xfcce76);O((w+1)*z,4,1,2,red);P((w+1)*z,3,paper)
   B((w+3)*z,-7,1,7,0xeb9037)
  }
  B(peak-2,-8,5,2,0xfbdf7e);P(peak,-8,0x5796c9)
 }else if(k==='耳'){
  A(ink,-w-1,-2,-5,-11,2,-13,7,-8)
  A(0x6a5463,-w,-3,-5,-10,2,-12,7,-7)
  for(let z of f?[-1,1]:[-1]){
   let x=z<0?ear:-ear
   L(-4*z,-10,x,-2,ink);O(x,0,3,5,ink);O(x,0,2,4,0xe59142);O(x,0,2,3,trim)
   B(x-1,-2,1,3,paper)
  }
 }
}
function atWorkFrames(q,near,far){
 const {style:k,idx:i,mark,s,L,B,P,A,ear,brow,chin}=q
 const lenses=k==='护目'||k==='盾'
 if(lenses||mark==='镜'){
  const dark=i===50?0xab1b3c:i===11||i===38?0x343144:0x362739,edge=i===50?0xed4152:lenses?ink:0x86464a
  L(ear,brow-1,near,brow-1,dark)
  for(let x of s?[near]:[near,far]){
   let r=s&&!([13,19,41].includes(i))?3:2,v=brow
   let round=[13,19,41].includes(i)
   if(round)A(dark,x-2,v-1,x-1,v-2,x+1,v-2,x+2,v-1,x+2,v+1,x+1,v+2,x-1,v+2,x-2,v+1,x-2,v-1)
   else{
    B(x-r,v-2,r*2+1,1,dark);B(x-r,v+2,r*2+1,1,edge)
    B(x-r,v-1,1,3,dark);B(x+r,v-1,1,3,dark)
   }
   if(lenses){
    B(x-r+1,v-1,r*2-1,3,0x243046);B(x-r+1,v-1,r*2-1,1,0x749eb4)
    P(x-r+2,v,0xb5d3d1);P(x+r-1,v-1,0xffdd92)
   }else {P(x-r+1,v-1,0xffefc5);P(x-r+1,v+1,0xe6ae85);P(x+r-1,v+1,edge)}
  }
  if(!s)L(near+2,brow-1,far-2,brow-1,dark)
  if(i===13){L(ear-1,brow,ear-2,chin+1,0xc98549);P(ear-2,chin+1,0xffd581)}
 }
}

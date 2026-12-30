// 近眼留一点窗户反光。远眼收窄。眉骨、眼袋、眼神、嘴角分别落笔。
const emotions={
 // 眼裂高度、眉头偏移、外眉偏移、嘴角偏移、张口、嘴宽
 浅笑:[3,0,-1,-1,0,5],眯笑:[1,0,1,-1,1,5],坚决:[3,1,-1,0,0,5],
 谨慎:[4,-1,1,1,0,4],质问:[3,1,-1,-1,0,5],挑眉:[4,0,-1,-2,0,5],
 自得:[2,0,0,-2,0,6],微忧:[3,-2,1,1,0,4],倦:[2,-1,1,1,0,5],
 笑:[2,-1,0,-2,1,6],讶:[4,-2,-1,1,2,3],思索:[3,-1,0,1,0,4],
 爽朗:[3,0,0,-2,2,6],专心:[3,1,-1,0,0,4],平静:[3,0,0,0,0,5],
 皱眉:[2,2,-1,2,0,5]
}
function eyes(q){
 const {i,mark,r,z,age,female,whites,gaze,emotion,sh,deep,mid,top,lit,hi,skin,lips,blush,hair,hairS,lip,L,F,B,P,A,O}=q
 const [open,inner,outer]=emotions[emotion],tilt=['质问','挑眉','自得'].includes(emotion)
 const gleam=i===20||i===21,heavy=['眉','胡','须'].includes(mark)&&i!==0
 const dark=whites?mix(hairS,0x332336,.5):mix(hair,night,.45)
 for(let near of [0,1]){
  const x=near?4:-10,y=i%5===2?-1:0,l=near?x-4:x-3,w=near?(female||r>17?8:7):6,m=l+w-1
  const h=age===3?min(2,open):open,tilted=near&&tilt?-2:0
  F(near?mid:mix(sh,skin,.56),l-1,y-4,m+1,y-5,m+3,y-1,m,y+2,l,y+3)
  if(gleam){
   const qc=i===21?0xaf1f35:0xc6364c
   F(qc,l-1,y-4,m+3,y-7,m,y,l,y+3)
   A(0xf65155,l-2,y-5,m+3,y-8,m+1,y-4)
   L(l+2,y-3,m,y-5,0xee7655)
  }else{
   L(l+1,y-3,m-1,y-4,lit)
   if(age>=1&&h<4)L(l+2,y-2,m-1,y-3,sh)
  }
  const by=-5+(age===3?1:0),q0=by+(near?inner:outer)+(near?floor(tilted*.35):0),q2=by+(near?outer:inner)+tilted
  const q1=min(q0,q2)-(female||emotion==='讶'?1:0),u=x+(near?1:-1),brow=near?l:l-1
  A(heavy?dark:top,brow,q0,u,q1,m+1,q2)
  if(heavy||!female||age>1){
   A(dark,brow+1,q0+1,u,q1+1,m,q2+1)
   if(whites)L(u,q1,m,q2,hair)
  }
  if(['皱眉','质问'].includes(emotion))L(near?l:l+w,by+2,near?l-1:l+w+1,by-1,sh)
  if(h<=1){
   A(top,l,y+1,x,y,m,y+1)
   L(l+1,y+1,m-1,y+1,night)
   L(l+1,y+2,m-1,y+3,lit)
  }else{
   const iris=x+gaze-(near&&gaze>=0?1:0),eyewhite=gleam?milk:i===8||i===24||age===3?0xeec294:0xffe5b9
   B(l+1,y,w-1,h,eyewhite)
   B(l,y+1,w,h-1,eyewhite)
   A(sh,l,y+h-1,l+2,y+h,m-1,y+h,m+1,y+h-2)
   B(iris-1,y,3,h,night)
   if(h>2){P(iris,y+h-1,gleam?0x723a44:0x60363e);P(iris+1,y+h-1,hairS)}
   P(iris-1,y,milk)
   if(h===4)P(iris,y+1,0xdbac82)
   A(top,l-1,y+1,l+1,y-1,m-1,y-1,m+1,y)
   L(l+1,y-1,m-1,y-1,night)
   if(female||gleam){
    const a=near?m:l,b=near?1:-1
    L(a-b*3,y-1,a+b,y-1,night);P(a+b*2,y-2,night)
    P(a,y,night);L(a,y+h-1,a-b,y+h,lip)
   }
   if(gaze<0&&h>2)P(l,y+h-1,sh)
   if(i===29||i===12){L(l+1,y-2,m-1,y-2,skin);P(m,y+1,top)}
  }
  if(age>=2||['倦','谨慎'].includes(emotion)){
   A(sh,l,y+h+1,x,y+h+2,m,y+h+1)
   L(l+1,y+h+2,x-1,y+h+3,lit)
   if(age===3){
    L(m,y+h+1,m+2,y+h+3,deep)
    L(m+1,y+1,m+3,y,sh);P(m+2,y+3,deep)
   }
  }
 }
}
function mouth(q){
 const {i,r,z,age,female,emotion,lips,mark,skin,lit,lip,sh,mid,deep,hi,top,blush,hairM,hair,hairS,hairH,A,B,F,L,O,P}=q
 const [,,,curl,gap,w]=emotions[emotion]
 const v=z-(z>=21?8:7),x=-4+(i===19||i===15?1:0),a=x-w+1,b=x+w
 const rouge=i===21||[5,14,20,32,46,47].includes(i)
 const upper=rouge?0xa31e39:lips?lip:top
 const other=['质问','挑眉','自得'].includes(emotion)?1:curl<0?curl+1:curl
 if(mark==='胡'){
  F(hairS,-r+1,6,-9,12,x,16,8,12,r-3,5,r-5,13,6,z,-1,z+4,-10,z+2,-r+3,13)
  F(hair,-r+1,7,-8,13,-4,16,4,13,r-4,7,r-7,15,2,z,-5,z+3,-11,z,-r+3,13)
  F(hairM,-r+1,7,-9,14,1,14,-5,19,-7,22,-12,19)
  F(hairS,6,15,r-6,10,10,15,2,21,-2,23)
  for(let j=0;j<6;j++){
   let x1=j*4-13,y1=15+min(4,3-Math.abs(j-3))*2
   L(x1,y1,x1+(x1<0?2:-1),y1+3,j%3?hairH:hairM)
  }
  O(x,v,w+1,2,deep)
 }
 if(mark==='须'||mark==='胡'){
  F(hairS,x,8,2,9,9,v+2,1,v-1,x,10,x-8,v+1,x-6,10)
  F(hair,x,8,0,8,7,v,x,v-3,x-9,v+1,x-6,10)
  L(x-3,9,x-6,10,hairH);L(x,9,0,10,hairM)
 }
 if(lips)F(rouge?0xd73543:blush,a,v,x-2,v-1,x,v,x+2,v-1,b,v+curl,x+1,v+2,x-2,v+2)
 if(gap){
  F(top,a,v+other,x-1,v-1,b,v+curl,b-2,v+1,x+1,v+gap+1,x-2,v+gap+1)
  if(emotion!=='讶'){
   if(i===1){L(a,v,x+w-1,v,hairM);L(a+1,v+1,b-1,v+1,deep);L(x-2,v+1,x+2,v+1,top);A(hairH,a-1,v-1,x-2,v-2,x+4,v-1)}
   else {L(a+1,v,b-2,v,milk);P(a,v-1,top);P(b-1,v-1,top);if(gap===2)L(x-2,v+2,x+1,v+2,blush)}
  }else {B(x-1,v,3,2,deep);P(b-1,v+1,blush);P(x+1,v+2,blush);P(a,v,mid)}
  if(i!==1)L(x-2,v+gap+1,x+1,v+gap+1,rouge?blush:sh)
 }else{
  A(upper,a,v+other,x-1,v,x+2,v,b,v+curl)
  if(!lips||age===3)L(x-2,v+2,x+2,v+2,mid)
  if(lips)B(x-2,v+1,3,1,rouge?0xf86450:blush)
 }
 P(b,v+curl,top)
 if(!['胡'].includes(mark)){
  L(x-2,v+3+gap,x+1,v+3+gap,lit)
  if(age>1||!female)L(x-2,v+2+gap,x+1,v+2+gap,sh)
 }
 if(age>1&&curl<0&&i!==1){A(sh,b+1,v-3,b+2,v-1,b+2,v+1);P(a-1,v-1,deep)}
 if(i===21){P(-4,-9,0xbc162d);P(-3,-10,0xeb3d38);P(-4,-11,0xbc162d)}
}

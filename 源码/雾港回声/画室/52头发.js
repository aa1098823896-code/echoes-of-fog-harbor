// 看人先认外轮廓。头绳和短发卡与脸一起前后转，发尾慢半步。
function nape(q){
 const {a,O,P,L,A,G,B,style:k,w,hair,hairS,hairH,hairM,trim,side,s,f,t}=q
 const back=-w+(!s?1:0)
 const swing=a.walk?R(2.4*sin(t*5.1+.3)+1):R(.55*sin(t*1.75))
 if(['高尾','飘','散尾','扎','白尾','簪','偏髻','严髻','盘','低盘','烫','浪','卷'].includes(k)){
  const u=back+(s?-1:1)
  if(['飘','高尾','散尾','白尾','扎'].includes(k)){
   let top=['高尾','飘'].includes(k)?-7:k==='白尾'?-2:1
   let tip=k==='高尾'?6:k==='飘'?11:k==='扎'?8:14
   for(let dx of [1,0]){
    const h=dx?ink:hair
    O(u,top+1,4+dx,5+dx,h)
    G(h,u-3-dx,top,u+dx,top,u+dx,tip-2,u-2+swing,tip,u-6+swing-dx,tip-1,u-4-dx,tip-4)
   }
   L(u-3,top,u-5+swing,tip-4,hairM)
   L(u-1,top+3,u-3+swing,tip-1,hairS)
   B(u-3,top-1,5,2,trim);P(u-4,top-1,hairH)
   if(k==='散尾')L(u-4,top+1,u-7+swing,tip-1,hairS)
   if(k==='高尾'){P(u-5,top-2,0xffe18a);O(u-3,top,1,1,0xec783d)}
  }else if(['簪','偏髻','严髻','盘','低盘'].includes(k)){
   let v=k==='低盘'?1:-9,b=k==='低盘'?u:k==='偏髻'?u+1:u+2
   O(b,v,5,5,ink);O(b,v-1,4,4,hair);O(b-1,v,3,2,hairM)
   A(hairH,b-3,v-1,b-1,v-3,b+2,v-3)
   if(k==='偏髻'||k==='盘')L(b-4,v+2,b+5,v-1,trim)
   if(k==='簪'){O(b-3,v-1,2,2,0xe74238);L(b-3,v+1,b-5,v+6,0xe74238)}
   if(k==='严髻')L(b-4,v,b+5,v-2,0x391f38)
  }else{
   for(let z=0;z<(k==='浪'?2:4);z++){
    let x=u+z%2-1+R(z*.3),y=3+4*z
    O(x,y,4,4,ink);O(x,y-1,3,3,hair);L(x-2,y,x-1,y+1,hairM)
    if(!s){
     let e=-x-2*side
     O(e,y,3,4,ink);O(e,y-1,2,3,hair)
    }
   }
  }
 }
 if(k==='刘'||k==='短'||k==='夹'||k==='背'||k==='耳'||k==='冠'){
  let height=k==='耳'?11:k==='夹'?6:k==='冠'?7:k==='短'?5:8
  for(let dir of f?[-1,1]:[-1]){
   let u=dir*(w-2)
   G(ink,u+dir*3,-5,u+dir*4,height,u-dir*2,height+1,u-dir*4,0)
   G(hair,u+dir*2,-3,u+dir*3,height-1,u-dir*2,height,u-dir*3,0)
   L(u+dir,0,u+dir*2,height-3,hairM)
  }
 }
}
function hairline(q){
 const {idx,P,B,O,G,L,A,w,turn,s,j,f,ear,style:k,hair,hairM,hairH,hairS,trim}=q
 const bald=['稀','秃','疏'].includes(k)
 if(bald){
  for(let a of f?[-1,1]:[-1]){
   O((w-2)*a,-3,2,3,hairS);B((w-2)*a-1,-3,2,2,hair)
   P((w-2)*a,-4,hairH)
   if(s){B(-6,-6,4,6,hair);P(-4,-5,hairH)}
  }
  if(k==='稀'){A(hairS,-w+2,-6,-2,-9,3,-8,w-2,-5);L(-3,-8,4,-7,hair)}
  if(k==='疏'){L(-4,-8,0,-9,hair);L(-3,-6,2,-7,hairS)}
  return
 }
 let right=w-1,left=-w+1,temple=s?-1:j?-4:left
 // 后脑勺、鬓角，顶光打在分缝外的一层。
 O(-1,-8,w,4,hairS);O(-1,-7,w-1,3,hair)
 G(hairS,left-1,-6,temple+1,-6,temple,-1,left,-2)
 B(left,-6,temple-left+1,3,hair)
 if(s){L(-w+1,-2,-5,3,hairM);B(-4,-4,2,3,hairS)}
 if(f){B(right-1,-6,2,5,hair);P(right-1,-1,hairS)}
 if(['烫','浪','卷'].includes(k)){
  let peak=k==='烫'?1:k==='卷'?0:2
  for(let z=0;z<4;z++){
   let x=-6+4*z+(z===3?-1:0),v=-7-((z+peak)%4===1?3:(z+peak)%3)
   O(x,v,4,4,ink);O(x,v,3,3,hair);L(x-2,v,x-1,v-2,hairM);P(x,v-2,hairH)
   if(z===0){O(temple-1,-3,2,3,hairS);P(temple-1,-4,hairM)}
  }
  if(k!=='卷'){
   B(temple,-7,7,2,hair);A(hairM,temple,-9,temple+3,-7,temple+5,-8)
   if(k==='浪'){P(temple-2,-3,0xfc7e67);P(temple-2,-4,0xffbe59)}
  }
 }else if(k==='蓬'||k==='翘'){
  let u=k==='翘'?4:-4
  G(hair,u-4,-6,u+4,-11,u+3,-14,u-1,-12,u-5,-7)
  A(hairM,u-4,-10,u,-13,u+4,-12)
  L(u+1,-12,u+1,-14,hairH)
  for(let z=0;z<4;z++){
   let x=temple+z*3
   if(x>w-2)continue
   G(hair,x-2,-8,x+3,-9,x+1,-4,x-2,-3)
   L(x+2,-9,x,-6,z%2?hairM:hairS)
  }
  if(idx===4){L(3,-9,6,-13,hairM);L(6,-13,9,-12,hairH);P(-6,-10,trim)}
  if(idx===29){B(1,-5,3,2,hair);L(6,-10,8,-12,hairM)}
 }else if(k==='短'||k==='刘'||k==='夹'){
  const end=right
  B(temple-1,-8,end-temple+1,3,hair)
  if(k==='短'){
   for(let x=temple+1;x<right-1;x+=4){
    G(hair,x,-8,min(w-1,x+4),-7,x,-3,x-2,-3)
    L(x,-5,x+1,-7,hairM)
   }
   if(idx===41)L(temple+1,-8,1,-10,hairH)
  }else{
   G(hair,temple,-5,right-1,-9,right,-6,right-3,-5,temple+1,-2)
   L(temple,-3,right-2,-8,hairM);P(temple+1,-4,hairH)
   if(k==='夹'){L(ear-2,-6,ear+1,-5,0xffca5a);P(ear+1,-4,0xffe69d)}
   if(k==='刘'){L(temple+2,-6,temple+1,-1,hair);B(right-1,-6,1,3,hairS)}
  }
 }else if(['低盘','偏髻','严髻','盘','白尾'].includes(k)){
  const p=turn-1
  A(hairH,-w,-4,-4,-8,p,-9,right-2,-8,right,-5)
  A(hairM,-w+1,-3,-4,-6,p,-7,right-2,-6)
  L(-w+1,-2,temple+2,-5,hairS)
  if(k==='白尾')L(temple+4,-7,temple+1,-3,hairM)
  if(k==='严髻')B(ear-1,-7,5,1,hairH)
 }else if(k==='分'||k==='侧'||k==='背'){
  let peak=k==='分'?2:0
  A(hairM,left,-5,left+3,-7,peak,-9,right,-6)
  A(hairM,left,-3,left+3,-5,peak+1,-7,right-1,-5)
  L(peak+1,-7,peak+3,-9,hairS);P(peak+1,-10,hairH)
  if(k==='背'){
   B(-w,-6,3,4,hair);L(-5,-5,4,-9,hairH);P(ear+1,-1,hairS)
  }
  if(idx===34)G(hair,2,-7,6,-11,5,-4,4,-2)
 }else{
  A(hairM,-w+1,-4,-4,-8,turn,-9,5,-7)
  B(-4,-9,3,1,hairH)
  if(['飘','高尾','散尾','扎','簪'].includes(k)){
   L(-w,-3,turn,-6,hairS);L(-w+1,-4,turn-1,-7,hair)
   if(k==='扎')L(temple+2,-6,temple-1,0,hair)
   if(k==='散尾')L(temple+2,-5,temple-1,2,hairM)
   if(k==='飘')P(ear-1,-4,0xffb862)
  }
 }
}

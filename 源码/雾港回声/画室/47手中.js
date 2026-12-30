// 所有短动作的道具从两只手的实际落点画起。朝向、捏合、衣袖和动作的抬落共用同一帧。
function personalThings(a,cx,cy){
 const {c,u,k,f,z,s,j}=a.habit
 if(k<=0)return
 const {i,dir:d}=a,[coat,shade,hi,pants,accent,hair,skin]=suits[i]
 const [fx,fy]=a.joints.arms[0].slice(4),[x,y]=a.joints.arms[1].slice(4)
 const X=(v=0)=>x+d*v,Y=(v=0)=>y+v
 const snow=0xfff2cf,red=0xdf412d,clay=0x9c3625,brass=0xffb237,copper=0xb15e34,teal=0x74ccd2,denim=0x36588d,shadow=0x462638
 const b=(l,t,w,h,q)=>box(X(l)-(d<0?w-1:0),Y(t),w,h,q)
 const l=(x1,y1,x2,y2,q)=>line(X(x1),Y(y1),X(x2),Y(y2),q)
 const o=(u,v,w,h,q)=>oval(X(u),Y(v),w,h,q)
 const pin=(u,v,q)=>p(X(u),Y(v),q)
 const thumb=()=>{o(-1,0,2,2,skin);pin(0,-1,0xffdd9c);pin(1,1,0xc2775a)}
 const phase=(a,b)=>ramp(u,a,b),pulse=(a,b,w=.6)=>phase(a,a+w)*phase(b,b-w)
 const paper=(x,y,w,h,q=snow)=>{
  box(x,y,w,h,ink);box(x+1,y+1,w-2,h-2,mix(q,copper,.3));box(x+1,y+1,w-3,h-3,q)
 }
 const bead=(a,b,q=red)=>{oval(a,b,2,2,ink);oval(a,b,1,1,q);p(a,b-1,snow)}
 const sparkle=(a,b,v=u)=>{
  let n=mod(v,2)
  if(n>.51||ui.dim)return
  const r=1+R(2*sin(n*6))
  box(a,b-r,1,2*r+1,snow);box(a-r,b,2*r+1,1,snow)
 }
 const drop=(a,b,q)=>{box(a,b-1,1,2,q);box(a-1,b,3,2,q);p(a,b,snow)}
 const bird=(a,b,t,side=d,wing=false,color=0xf7e4c5)=>{
  oval(a,b,7,4,ink);oval(a,b-1,6,3,color);oval(a+side*5,b-3,3,3,ink);oval(a+side*5,b-3,2,2,color)
  p(a+side*6,b-4,ink);line(a+side*8,b-3,a+side*10,b-2,brass)
  let up=wing?R(sin(9*t)*6)-2:-1
  poly(0x908999,a-side*5,b,a-side*10,b+up-2,a-side*3,b+1)
  poly(denim,a+side*3,b-1,a-side*8,b-2+up,a-side*4,b+2,a,b+2)
  line(a-side*2,b-1,a-side*7,b-2+up,0xc2c6cd)
  box(a-2,b+3,1,2,brass);box(a+1,b+3,1,2,brass)
 }
 const steam=(a,b)=>{
  for(let h=0;h<2;h++){let n=(u*7+5*h)%10,m=a+3*h+R(sin(n*.6));line(m,b-n,m+1,b-n-2,mix(snow,shade,n*.059))}
 }
 const tool=(a,b,v,w,q)=>{heavy(a,b,v,w,1,ink);line(a,b,v,w,q)}
 switch(c){
  case 1:{ // 手秤垂下，海鸟扑翅。秤砣来回两次才停。
   let ex=X(3),ey=y+13,r=R(4*s*(1-phase(4,8)))
   tool(ex-9,ey-9,ex+13,ey-9,brass)
   line(x,y,ex,ey-9,ink);line(ex-5,ey-8,ex-5,ey-2,copper)
   oval(ex-5,ey,2,4,ink);oval(ex-5,ey,1,3,brass)
   line(ex+10,ey-8,ex+r+4,ey+8,putty);line(ex+10,ey-8,ex+r+16,ey+8,putty)
   bird(ex+r+10,ey+3,u,d,u<3||u>7)
   box(ex+r+1,ey+8,19,2,ink);box(ex+r+2,ey+8,16,1,red)
   break
  }
  case 2:{
   let gap=R(2+2*sin(u*4))
   tool(fx-d*5,fy+3,fx+d*9,fy-6-gap,0xe3d9ae);tool(fx-d*4,fy-2,fx+d*10,fy-4+gap,0xc2b9aa)
   bead(fx+2*d,fy-3,brass);b(-3,-3,8,6,teal);l(-3,1,6,2,denim)
   if(u>5)sparkle(fx+d*8,fy-5,2.1*u)
   thumb();break
  }
  case 3:{
   let tall=u<3.6||u>4.7
   paper(x-10,y-(tall?13:6),19,tall?17:9)
   if(tall){
    let base=u<4?-11:-1
    box(x-8,y+base,15,2,clay)
    box(x-7,y+(u<4?-8:-10),5,5,denim)
    for(let i=0;i<4;i++)box(x-1,y+(u<4?-8:-10)+2*i,7-(i%2),1,0x806264)
    if(u>4)sparkle(x,y-1)
   }else box(x-7,y-4,11,2,shadow)
   thumb();break
  }
  case 4:{
   l(-1,0,7,-3,putty);l(0,1,7,-2,brass)
   paper(X(7)-5,y-3,11,14)
   box(X(7)-3,y-1,7,8,denim);oval(X(7),y+2,2,2,0xffb177)
   box(X(7)-2,y+4,5,2,shadow);pin(7,-3,red)
   if(u<6)drop(X(7),y+11+R(mod(14*u,15)),teal)
   b(-3,-1,3,2,snow)
   break
  }
  case 5:{
   oval(fx,fy,7,7,ink);oval(fx,fy,6,6,putty);oval(fx,fy,2,2,brass)
   for(let n=0;n<5;n++)oval(fx+R(4*cos(n*TAU/5+u)),fy+R(4*sin(n*TAU/5+u)),1,1,shadow)
   if(u>3&&u<8.7){
    const e=cx-2*d
    bead(e,cy-8,brass);sparkle(e,cy-9,u-.5)
    l(0,1,2,1,skin)
   }
   break
  }
  case 6:{
   line(X(2),y,fx+d*6,fy+12,ink);line(fx+d*6,fy+12,fx,fy,brass)
   o(2,-2,4,5,ink);o(2,-2,3,4,0x63516c);o(2,-2,1,2,brass)
   box(fx-2,fy-3,7,5,denim);box(fx-1,fy-3,4,2,teal)
   thumb();break
  }
  case 7:{
   const v=fy-4
   poly(ink,fx-6,v,fx+5,v-1,fx+9,v+20,fx-4,v+22)
   poly(0xc2454b,fx-5,v+1,fx+4,v,fx+7,v+19,fx-3,v+20)
   for(let i=1;i<=3;i++)line(fx-3,v+i*5,fx+5,v-1+i*5,brass)
   tool(x,y,fx-1,v+5,snow);l(0,0,3,-5,teal);thumb();break
  }
  case 8:{
   const len=R((a.y-y-1)*k)
   b(0,-1,5,len,ink);b(1,-1,3,len-1,red)
   for(let i=0;i<len-3;i+=3)b(3,i,i%9===0?1:2,1,snow)
   if(z>.4)for(let i=-2;i<3;i++)b(i*5,Math.max(2,len-2+R(2*j)),4,1,teal)
   thumb();break
  }
  case 9:{
   oval(fx,fy-2,7,4,ink);oval(fx,fy-3,7,3,putty);oval(fx,fy-5,7,2,copper);box(fx-4,fy-6,3,3,ink)
   line(fx-2,fy-5,fx-1,fy-2,shadow);steam(fx+2,fy-7)
   l(-4,0,4,0,putty);o(-4,0,3,1,snow);pin(-4,0,red);thumb()
   break
  }
  case 10:{
   const t=pulse(.86,9.24,2.35),a=X(9),b=y+5
   oval(a,b,9,3,ink);oval(a,b-1,8,2,snow);oval(a,b-2,4,1,0x7392bd);p(a+3,b-2,ink)
   poly(denim,a-3,b-2,a-7,b-4,a-7,b)
   if(t>0){
    const ex=a-d*(13-R((1-t)*58)),ey=132+R((1-t)*3+sin(u*4))
    oval(ex,ey,6,5,ink)
    poly(ink,ex-5,ey-2,ex-5,ey-9,ex,ey-3,ex+5,ey-8,ex+6,ey-1)
    oval(ex-3*d,ey+5,6,5,ink);box(ex-4,ey-2,3,1,brass);box(ex+2,ey-2,3,1,brass);p(ex,ey+1,0xe77669)
    path(ink,ex-6*d,ey+6,ex-13*d,ey+5,ex-15*d,ey+R(3*s))
    box(ex-3,ey+7,2,4+R(s),ink);box(ex+5,ey+7,2,4-R(s),ink)
   }
   thumb();break
  }
  case 11:{
   panel(fx-11,fy-14,22,16,ink,brass,shadow,copper)
   for(let i=0;i<6;i++){
    let a=fx-8+3*i,v=u>i+2?1:R(abs(3*sin(u*4+i)))
    box(a,fy-12,1,12,copper);box(a-1,fy-11,3,1,putty)
    box(a-1,fy-8+v,3,2,brass);box(a-1,fy-5+v,3,2,red)
   }
   thumb();break
  }
  case 12:{
   const t=phase(1.5,4.6)*phase(8.9,7.3)
   for(let i=3;i>=0;i--){
    const a=X(R(i*5*t))-4,b=y-8+R(i*1.4)
    paper(a,b,9,14,[0x9dd9dc,0xfda35b,0xfef1b7,0xe98278][i])
    box(a+1,b+3,7,1,shadow);box(a+2,b+8,4,2,clay)
    box(a+6,b,3,2,ink)
   }
   thumb();break
  }
  case 13:{
   const a=X(2),t=u*4
   line(fx,fy,a,y,brass)
   o(2,-1,6,7,ink);o(2,-1,5,6,brass);o(2,-1,4,4,snow)
   l(2,-1,2+cos(t)*3,-1+sin(t)*3,ink);l(2,-1,3,1,red);b(1,-9,3,3,brass)
   sparkle(a+3,y-4);thumb();break
  }
  case 14:{
   const a=R(lerp(fx,x,.6)),lip=fy+1
   tool(x,y-4,x,y+3,red);o(0,-5,3,2,clay);o(0,-6,2,1,red)
   l(-4,3,4,3,ink);b(-3,2,7,1,copper)
   if(u>4.2){oval(a,lip,4,3,clay);oval(a,lip,3,2,red);oval(a,lip,2,1,hi)}
   thumb();break
  }
  case 15:break // 扳道杆与手一同画在机台前沿。
  case 16:{
   let radius=R(10*k),a=X(9),b=y-13
   if(u<4.2){
    let h=R(5*phase(1.5,4))
    paper(a-9+h,y-9+h,17-h,14-h)
    for(let i=0;i<3;i++)box(a-7+h,y-6+h+2*i,7-i,1,i?denim:red)
    poly(0xf68563,a+6,y+2,a-6+h,y+2,a+6,y-8+h)
   }else{
    tool(x,y+4,a,b,copper)
    for(let i=0;i<4;i++){
     let ang=PI*.5*i+(u-4)*phase(4,5)*4.2,w=phase(4.1,4.9)*radius
     poly(i%2?denim:red,a,b,a+cos(ang)*w,b+sin(ang)*w,a+cos(ang+1.1)*w*.6,b+sin(ang+1.1)*w*.6)
     line(a,b,a+cos(ang)*w,b+sin(ang)*w,i%2?0xffc993:clay)
    }
    bead(a,b,brass)
   }
   thumb();break
  }
  case 17:{
   const a=X(4),b=y-2,r=R(s*2)
   poly(ink,a-7,b+1,a+8,b-3,a+10+r,b+17,a-6+r,b+23)
   poly(snow,a-6,b+1,a+7,b-2,a+9+r,b+16,a-5+r,b+22)
   for(let i=-4;i<8;i+=4)line(a+i,b+1,a+i+2+r,b+16,0xc7b5b2)
   line(a-4+r,b+18,a+7+r,b+13,denim)
   thumb();break
  }
  case 18:{
   let t=phase(5.15,9.4)
   l(-2,0,4,-1,skin);l(0,-1,5,-2,skin)
   bird(X(5+R(t*184)),y-5-R(t*117+sin(PI*t)*22),u,d,u>4.1)
   if(u>5.5)for(let i=0;i<3;i++){
    let h=R((u-5.5)*(3+i)),t=R(sin(u*3+i)*5)
    box(cx+d*(29+3*i)+t,80+h*2,3,1,snow)
   }
   break
  }
  case 19:{
   const u=fx-10,v=fy-8
   panel(u,v,22,12,ink,snow,0x758aa2,denim)
   oval(u+10,v+5,3,3,shadow);box(u+10,v+3,1,5,putty)
   for(let i=0;i<2;i++){
    let a=u+1+R((1+3*i)+(i?-2:2)*phase(i*3+1,i*3+3)+6*i)
    panel(a,v+2,7,8,ink,snow,i?0xfeb39f:0xf6d99d,copper)
   }
   l(1,0,4,-6,snow);thumb();break
  }
  case 20:{
   const a=X(2),b=y+8
   o(2,8,8,11,ink);o(2,8,7,10,brass);o(2,8,6,9,0x5876a0)
   l(2,2,-2,8,snow);l(4,3,-3,12,0x9cbbd6)
   for(let i=0;i<2;i++){
    let h=b+1+i*4
    box(a-3,h,6,2,i?red:ink);box(a-2,h+2,5,1,putty)
   }
   thumb();break
  }
  case 21:{
   const a=cx-11*d,b=cy+14
   tool(a,b,cx+4*d,cy+3,brass)
   oval(a,b,10,12,ink);oval(a,b,9,11,clay);oval(a-3*d,b-1,8,10,red);oval(a-4*d,b-1,7,9,brass);oval(a-4*d,b-1,6,8,0xe7a76c)
   for(let i=0;i<8;i++)p(a-4*d+cos(i*PI*.25)*6,b-1+sin(i*PI*.25)*8,shadow)
   tool(x,y,X(5),y-8,brass);bead(X(5),y-8);thumb();break
  }
  case 22:{
   const m=X(7),v=y+14
   tool(x-7,y,x+7,y,putty)
   for(let i of [-1,1]){
    let ex=m+i*7,ey=v+4+R(4*s*i)
    line(x+i*6,y,ex,ey,snow);tool(m,v+5,ex,ey,red)
    tool(m,v+10,m+i*4,v+15+R(j*i*2),denim)
    box(m+i*4-1,v+15+R(j*i*2),3,3,0xffc697)
   }
   oval(m,v,4,5,ink);oval(m,v+1,3,3,snow)
   box(m-2,v,1,2,ink);box(m+2,v,1,2,ink);box(m-4,v-4,9,2,brass)
   box(m-2,v+4,5,6,red);box(m-2,v+8,5,1,brass)
   thumb();break
  }
  case 23:{
   let a=fx-11+3*d,b=fy-14
   paper(a,b,22,17,0xf7c494)
   poly(shadow,a+2,b+13,a+9,b+5,a+14,b+9,a+17,b+6,a+20,b+14)
   let h=R(11*phase(2.8,6.9))
   if(h){
    box(a+1,b+15-h,19,h,0x536ca1)
    for(let i=1;i<h;i+=3)box(a+1+R(3+2*sin(i*2+u)),b+14-i,7+i%4,1,teal)
   }
   l(-3,-3,4,1,brass);o(5,2,2,1,denim)
   thumb();break
  }
  case 24:{
   const a=X(6)-9,v=y-7
   paper(a,v,19,17)
   // 女儿画了三个人，站在画框边缘的那个刚好比拇指高一点。
   box(a+2,v+13,15,1,denim);oval(a+13,v+4,2,2,0xff953e)
   for(let i=0;i<3;i++){
    const l=a+4+4*i,t=v+7+3*(i%2),q=[denim,red,copper][i]
    oval(l,t-1,1,1,q);line(l,t,l,v+11,q);line(l,v+11,l-1,v+13,q);line(l,v+11,l+1,v+13,q)
    line(l-1,t+1,l+2,t+1,q)
   }
   p(a+3,v+2,clay);thumb();break
  }
  case 25:{
   const a=fx-9,v=fy-3
   panel(a,v,20,12,ink,brass,copper,clay)
   for(let n=0;n<3;n++)box(a+4*n+1,v+2+n*3,8,1,0xd88c46)
   if(u>4.65){oval(fx,v+5,3,4,ink);line(fx-2,v+3,fx+1,v+6,shade)}
   thumb();b(0,-2,3,4,ink);break
  }
  case 26:{
   const a=cx+d*14,v=cy+8
   paper(a-11,v-10,23,21,0xeec88a)
   for(let n=0;n<60;n++){
    if(n>floor((u-1.6)*60/PI)&&u<5)break
    let alpha=PI+n*TAU/60
    p(a+d*6*cos(alpha),v+6*sin(alpha),denim)
   }
   box(a-2,v-1,6,4,shadow);box(a-1,v,4,2,putty)
   l(0,-4,2,1,putty);l(2,1,2,3,shadow);pin(1,3,ink)
   thumb();break
  }
  case 27:{
   let up=R(4*cos(u*1.4))
   tool(X(-6),y-up,X(8),y+up,putty)
   o(-7,-up,4,2,ink);o(-7,-up-1,3,1,snow)
   o(9,up,6,4,ink);o(9,up,5,3,0xa6acb2);o(9,up-2,5,2,putty)
   if(u>4.7)for(let a=0;a<4;a++)o(8+a%2*2,up-2-floor(a/2)*2,3,1,snow)
   o(2,13,9,4,ink);o(2,12,8,3,red);o(2,11,8,2,copper)
   thumb();break
  }
  case 28:{
   let a=fx-8,v=fy-7
   paper(a,v,19,12)
   path(copper,a+1,v+2,a+9,v+7,a+17,v+2)
   let m=phase(3.7,5),px=R(lerp(x,a+12,m)),py=R(lerp(y-2,v+1,m))
   box(px,py,5,5,clay);box(px+1,py+1,3,3,red);p(px+1,py+1,snow)
   if(u>1.6&&u<4)drop(x+1,y+R((u*9)%8),teal)
   thumb();break
  }
  case 29:{
   const a=x-7+4*d,t=y-6
   panel(a,t,17,14,ink,brass,copper,clay)
   box(a+7,t,2,13,putty);box(a+1,t+5,15,1,snow)
   box(a+10,t+2,4,3,snow);p(a+11,t+3,denim)
   path(putty,a+7,t+1,a+5,t-2,a+9,t-2,a+9,t)
   thumb();break
  }
  case 30:{
   const a=fx,v=fy+4
   oval(a,v,7,6,ink);oval(a,v,6,5,0xe9494e)
   for(let i=-2;i<=2;i++)line(a+i-2,v-3,a+2*i+1,v+3,i%2?clay:0xfe9871)
   const len=R(2+4*(1-z))
   path(0xffffba,a+5*d,v,x+6*d,y+len,x,y)
   if(z>.2){o(0,-1,3,4,skin);l(2,-2,1,-5,skin);l(3,-2,3,-4,skin)}
   thumb();break
  }
  case 31:{
   const a=X(5)-12,v=y-8
   paper(a,v,23,16,0xf7e3b5)
   box(a+11,v+1,1,14,copper)
   for(let i=0;i<2;i++){
    const w=a+2+i*11
    path(0x76a3bc,w+3,v+2,w,v+6,w+4,v+10,w+3,v+13)
    path(i?denim:red,w,v+10,w+6,v+4,w+8,v+5)
    box(w+5,v+9,3,3,i?red:copper)
   }
   if(u>4&&u<6){
    let w=R(10*cos(PI*(u-4)/2))
    poly(0xf7c283,a+11,v+1,a+11+w,v-1,a+11+w,v+13,a+11,v+14)
    line(a+11+w,v-1,a+11+w,v+13,shadow)
   }
   thumb();break
  }
  case 32:{
   const a=X(6),b=y-3
   tool(x,y+4,a,b,shadow);oval(a,b-2,4,5,ink);oval(a,b-3,3,4,0x937880)
   for(let n=0;n<3;n++)box(a-2,b-5+2*n,6,1,shadow)
   line(a,b+2,fx,fy+12,ink);line(fx,fy+12,x,y+4,shadow)
   if(u<5){box(cx+4*d-1,cy-7,4,1,shadow);p(cx+3*d,cy-8,shadow)}
   if(u>6.4){box(cx+5*d,cy-6,3,1,shadow);p(cx+3*d,cy-5,skin)}
   thumb();break
  }
  case 33:{
   const t=1-pulse(.55,9.4,2.34)
   const a=X(1+R(t*99)),b=y-6-R(t*98)
   const f=fx-d*7
   panel(f-5,fy-1,14,14,ink,brass,copper,clay)
   box(f-2,fy+3,6,5,clay);box(f,fy+3,2,2,brass)
   line(fx,fy-3,f,fy-1,brass)
   bird(a,b,u,-d,t>.03,0xc7c1cd)
   thumb();break
  }
  case 34:{
   const a=X(6)-9,t=y-6
   panel(a,t,19,14,ink,putty,clay,copper)
   oval(a+6,t+7,4,4,ink);oval(a+6,t+7,3,3,0x5a4151)
   for(let n=-1;n<2;n++)box(a+4,t+7+n*2,5,1,ink)
   box(a+11,t+3,5,3,brass);p(a+12,t+4,red);oval(a+13,t+9,2,2,putty)
   line(a+14,t,a+16,t-9,ink);line(a+15,t,a+17,t-9,putty)
   if(u>5.7&&u<8.3){oval(fx,fy,3,3,ink);oval(fx,fy,2,2,skin)}
   thumb();break
  }
  case 35:{
   const a=fx-9,v=fy-10
   paper(a,v,18,15)
   for(let n=0;n<4;n++){
    const r=n%2?1:2
    if(u<2+n*1.3)continue
    let h=a+4+n%2*8,t=v+4+floor(n/2)*6
    box(h-r-1,t,2*r+3,r+1,red);oval(h,t,r+1,1,denim);box(h-1,t,3,1,putty)
   }
   if(u>4){l(-3,-5,2,2,brass);pin(2,3,ink)}
   thumb();break
  }
  case 36:{
   let v=R((u*9)%14)
   o(0,-3,4,5,ink);o(0,-3,3,4,0xa6a8b4);l(0,-4,7,-4,putty);l(7,-4,7,0,denim)
   o(0,-7,5,1,clay);l(0,-8,0,-5,red)
   drop(X(7),y+1+v,teal)
   o(7,16,6,2,denim);o(7,15,6,1,teal)
   if(v<4)o(7,15,v+1,1,snow)
   thumb();break
  }
  case 37:{
   const [,,e,h,l,v]=a.joints.arms[0]
   line(e,h,l,v,skin)
   heavy(e,h,l,v,2,skin)
   for(let i=0;i<5;i++){const px=lerp(e,l,.1+.13*i),py=lerp(h,v,.1+.13*i);box(px,py-1,1,2,denim);p(px+1,py+1,0x25499b)}
   oval(e,h,3,3,hi);box(e-1,h-3,2,7,putty)
   thumb();break
  }
  case 38:{
   b(1,0,5,2,snow);o(6,0,1,1,putty)
   const a=cx+d*18,v=cy-4
   panel(a-11,v-4,23,19,ink,brass,0x38475c,copper)
   const origin=a-6
   for(let i=0;i<2;i++){
    const px=origin+i*7
    if(u>1.5+2*i){
     line(px,v,px+4*d,v,putty);line(px+4*d,v,px+4*d,v+5,putty)
     line(px,v+5,px+4*d,v+5,snow);line(px,v+5,px,v+9,snow)
     if(i){line(px,v,px,v+5,putty);line(px+4*d,v+5,px+4*d,v+9,putty)}
     line(px,v+9,px+4*d,v+9,snow)
    }
   }
   if(u<9)for(let i=0;i<3;i++)pin(5+i,2+mod(7*u+i*4,13),snow)
   thumb();break
  }
  case 39:{
   const a=X(5),b=y-4
   poly(ink,a-7,b-1,a+7,b-1,a+4,b+9,a-4,b+9)
   poly(clay,a-6,b,a+6,b,a+3,b+8,a-3,b+8)
   box(a-7,b,15,3,red);box(a-6,b,13,1,brass)
   for(let i=-1;i<2;i++){
    let px=a+5*i+R(s),py=b-10+3*abs(i)
    line(a,b,px,py,0x686942);oval(px-1,py+4,3,2,0x788657)
    oval(px,py,4,3,0x9e302c);oval(px,py-1,3,3,0xe96b47);oval(px,py-2,1,1,brass)
   }
   paper(a+4,b-9,7,9);box(a+6,b-7,3,2,denim);p(a+7,b-4,red)
   thumb();break
  }
  case 40:{
   const v=a.y-18
   if(u>1.5&&u<8.3){
    const w=cx-d*6
    box(w-11,v,22,4,ink);box(w-10,v,20,2,red)
    box(w-8,v+4,3,14,shadow);box(w+6,v+4,3,14,shadow)
    box(w-11*d,v-17,3,17,ink)
   }
   tool(fx,fy,fx+8*d,fy-15,putty);oval(fx+8*d,fy-16,3,4,ink)
   box(fx+8*d-2,fy-17,4,1,snow);box(fx+8*d-2,fy-15,4,1,putty)
   thumb();break
  }
  case 41:{
   const a=fx-8,b=fy-8
   paper(a,b,17,13)
   for(let i=0;i<4;i++)for(let n=0;n<4;n++)if(u*4>i*4+n)line(a+2+n*3,b+1+i*2,a+3+n*3,b+2+i*2,denim)
   if(u<4.45||u>8.1)tool(X(-3),y-6,X(3),y+3,brass)
   else{l(-2,1,4,1,skin);l(0,-1,4,0,skin)}
   thumb();break
  }
  case 42:{
   if(u>1&&u<4.5||u>5.1&&u<8.7){
    const dy=u<5?-1:2
    l(-4,dy,3,-1,skin);l(-5,dy+1,3,0,skin);l(-3,dy,2,-2,0xffdfa3)
   }
   break
  }
  case 43:{
   const a=fx-10,b=fy-12
   panel(a,b,23,16,ink,putty,shadow,copper)
   for(let n=0;n<6;n++){
    let on=u>2+n*.56&&u<7.7+n*.12,px=a+5+(n%3)*6,py=b+5+floor(n/3)*5
    oval(px,py,2,2,on?red:ink)
    if(on){box(px-1,py-1,3,2,brass);p(px,py-1,snow)}
   }
   l(-1,0,2,1,skin);thumb();break
  }
  case 44:{
   let a=cx+2*d,b=cy-18-R(2*z*abs(s))
   line(a-9,b,cx,cy-3,copper);line(a+9,b,cx,cy-3,brass)
   oval(a,b-4,8,5,ink);oval(a,b-5,7,4,0x693931)
   box(a-9,b-5,18,3,red);box(a-11,b-2,22,3,ink);box(a-11,b-2,22,1,brass)
   if(u>2&&u<7.6){line(a+9*d,b-3,a+d*(14+8*j),b+4*s,red);line(a+9*d,b-2,a+d*(14+8*j),b+4*s+2,red)}
   thumb();break
  }
  case 45:{
   const a=X(5),v=y-11
   box(a-2,v,5,16,clay);box(a-1,v,3,16,red);box(a,v+1,1,13,0xff9575)
   box(a,v-2,1,3,ink)
   if(u<6.6){
    spotlight(a,v-4,14,17,0xffad62,.45)
    poly(0xff7334,a-3,v-3,a+R(2*j),v-9,a+3,v-3,a,v-1)
    oval(a,v-4,1,2,snow)
   }else{
    for(let i=0;i<3;i++){
     let n=mod(u*7+i*6,16)
     line(a+R(2*sin(n)),v-n-2,a+R(3*sin(n+2)),v-n-5,putty)
    }
   }
   thumb();break
  }
  case 46:{
   let a=fx-10,b=fy-1
   oval(a+10,b,8,5,ink);oval(a+10,b-2,7,4,putty);oval(a+10,b-3,7,2,snow)
   oval(a+10,b-4,4,2,copper)
   for(let i=0;i<2;i++){
    let u=7+i*2
    tool(X(-5),y-6+i*3,X(u),y+6,brass)
    line(a-1,b+i*2,a+13,b+i*2-4,clay)
   }
   if(u>2.5&&u<7.3){o(9,6,4,2,red);o(9,5,3,1,0xffc075)}
   thumb();break
  }
  case 47:{
   const v=cy+7
   const bar=(a,b,h,side)=>{
    tool(a,b-5,a+side*2,b+6,0x332036);oval(a,b-4,3,3,ink);oval(a+side*2,b+6,3,3,ink)
    box(a-1,b-5,3,1,putty);box(a-1+side*2,b+5,3,1,h)
    path(shadow,a+side*2,b+8,a+side*8,b+19,a+side*4,v+23,cx,v+25)
   }
   bar(x,y,red,d);bar(fx,fy,brass,-d)
   thumb();break
  }
 }
}

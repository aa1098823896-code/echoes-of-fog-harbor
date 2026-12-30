// 海堤上的天际线。主要地标占 25 到 46 格，背后屋顶与影子由各镜头自行画。
// 不把交班插画当作缩略图，狭窄的气窗只露出地标的中心。
function harborLandmark(z,x,y,t,L,palette,nightLine=0){
 const [edge,lit,red,lamp,wall]=palette
 const wire=(a,b,u,v,h=3)=>{
  for(let j=0;j<u-a;j++){
   const f=j/(u-a)
   p(x+a+j,y+lerp(b,v,f)+f*(1-f)*4*h,edge)
  }
 }
 const flag=(u,v,c)=>{
  const a=x+u,b=y+v,d=Math.sign(L.wind||1)
  box(a,b,1,9,edge)
  for(let i=1;i<8;i++)box(a+d*i,b+R((i*i*.86/24)*sin(t*3-i*.71)*min(1,abs(L.wind)/4)),1,max(1,4-floor(i/2)),c)
 }
 const light=(a,b,c)=>{p(a,b,c);if((L.day<.88||nightLine)&&sin(t*2.1)>.65){box(a-1,b,3,1,c);box(a,b-1,1,3,c)}}
 const house=(s,w,h,g=wall)=>{
  box(x+s,y-h,w,h,edge);box(x+s+1,y-h+1,w-3,h-1,g)
  box(x+s-1,y-h-1,w+2,2,edge);box(x+s-1,y-h-1,w,1,lit)
  for(let j=3;j<h-2;j+=5)for(let i=2;i<w-3;i+=4){
   const on=(i*227+j*337+z*41+s)%13>6||nightLine&&i===2
   box(x+s+i,y-h+j,2,3,edge)
   if(on)box(x+s+i,y-h+j,1,2,lamp)
  }
 }
 const fin=(s,h,k=1)=>{
  const a=x+s
  path(edge,a-4*k,y,a-1,y-h,a+1,y-h,a+4*k,y);box(a,y-h-7,1,7,edge)
  for(let j=0;j<h-3;j+=3){
   const w=R((h-j)*3*k/h)+1
   line(a-w,y-j,a+w-1,y-j-3,edge);line(a-w+1,y-j-3,a+w,y-j,edge)
   if(j%6===0)box(a-w-1,y-j,2*w+3,1,edge)
  }
  box(a-3,y-h-1,7,2,red);box(a-2,y-h,5,1,edge);light(a,y-h-7,lamp)
 }
 if(z===0){ // 进港引灯
  house(-14,11,7);poly(edge,x-15,y-7,x-8,y-12,x-1,y-7)
  poly(edge,x-5,y,x-2,y-22,x+3,y-22,x+6,y)
  poly(lit,x-4,y-2,x-2,y-21,x+2,y-21,x+2,y-2)
  box(x-3,y-12,6,4,red);box(x-2,y-19,5,3,red)
  box(x-5,y-22,11,2,edge);box(x-3,y-27,7,6,edge);box(x-2,y-26,5,3,lamp)
  box(x,y-26,1,3,edge);path(edge,x-4,y-27,x,y-30,x+4,y-27);box(x,y-32,1,5,edge)
  if(L.day<.8||L.fog>.1||L.rain>.1){
   const a=cos(t*1.18),dx=R(30*a)
   for(let i=1;i<=abs(dx);i++)for(let j=-floor(i*.1);j<=floor(i*.1);j++){
    const k=x+Math.sign(a)*i,b=y-25+j
    p(k,b,mix(board[k+b*W],lamp,(1-i/abs(dx))*.47))
   }
   if(sin(t*1.18)>.9)oval(x,y-25,1,1,0xfff4b8)
  }
 }else if(z===1){ // 大光明电影院，楼顶悬一对胶片轮
  house(-16,33,12);house(-6,13,23,red);box(x-2,y-18,5,18,edge)
  for(let j=16;j>=2;j-=4)box(x-1,y-j,3,2,lamp)
  for(let a of [-5,5]){
   oval(x+a,y-27,5,5,edge);oval(x+a,y-27,4,4,lit);p(x+a,y-27,edge)
   for(let j=0;j<5;j++){
    const v=t*.25+j*TAU/5
    oval(x+a+R(3*cos(v)),y-27+R(3*sin(v)),1,1,edge)
   }
  }
  box(x-13,y-5,27,3,red)
  for(let u=-12;u<13;u+=3)p(x+u,y-4,mod(floor(t*3)+u,4)?lamp:wall)
 }else if(z===2){ // 鱼市，风向鱼和锯齿形房顶
  for(let a of [-20,-7,6]){
   house(a,13,6)
   poly(edge,x+a-1,y-6,x+a+9,y-14,x+a+10,y-14,x+a+10,y-6)
   line(x+a,y-6,x+a+9,y-13,lit);box(x+a+6,y-9,3,3,lamp)
  }
  box(x-1,y-30,1,20,edge)
  const d=L.wind<0?1:-1,b=y-24
  poly(red,x-9*d,b,x-4*d,b-4,x+4*d,b-3,x+8*d,b,x+2*d,b+3,x-3*d,b+3)
  poly(red,x+7*d,b,x+12*d,b-3,x+12*d,b+3);p(x-5*d,b-1,lamp);box(x-8,b,16,1,lit)
  wire(-19,-16,0,-22,5);wire(0,-22,19,-17,5)
  for(let j=-16;j<=16;j+=8)box(x+j,y-16,2,3,lamp)
 }else if(z===3){ // 环线桥上只有两节车厢
  for(let a of [-15,14]){
   box(x+a,y-29,3,29,edge);box(x+a,y-27,1,25,lit);box(x+a-1,y-26,5,2,edge)
   box(x+a+1,y-33,1,5,edge);light(x+a+1,y-33,red)
  }
  wire(-28,-17,-14,-27,2);wire(-14,-27,15,-27,9);wire(15,-27,28,-17,2)
  box(x-32,y-10,65,3,edge);box(x-32,y-10,65,1,lit)
  for(let a=-10;a<14;a+=4)box(x+a,y-18-R(a*a*.034),1,8+R(a*a*.034),edge)
  for(let a=0;a<2;a++){
   const u=x+R(mod(t*4+16,87))-42+a*12
   if(u<x-32||u>x+20)continue
   box(u,y-16,11,6,edge);box(u+1,y-15,10,4,red);box(u+1,y-15,9,2,lamp)
   for(let j=3;j<9;j+=3)box(u+j,y-15,1,2,edge)
  }
 }else if(z===4){ // 病院，穹顶灯
  house(-20,40,10);house(-10,20,20)
  oval(x,y-21,8,7,edge);oval(x-1,y-22,6,5,wall);box(x-10,y-19,21,2,edge)
  box(x,y-33,1,8,edge);box(x-2,y-31,5,1,edge)
  box(x-3,y-14,7,2,lamp);box(x,y-17,1,8,lamp)
  box(x+11,y-16,1,7,edge);path(edge,x+10,y-16,x+12,y-18,x+14,y-16)
  for(let j=0;j<2;j++)path(lit,x+11+j*5,y-21+j,x+12+j*5,y-20+j,x+14+j*5,y-21+j)
 }else if(z===5){ // 戏台双重檐口
  house(-14,28,10)
  for(let j=0;j<2;j++){
   const n=19-6*j,b=y-10-8*j
   poly(edge,x-n,b-5,x-n+3,b-3,x-5,b-6,x,b-11,x+6,b-5,x+n-3,b-3,x+n,b-5,x+n-3,b,x-n+3,b)
   path(red,x-n+1,b-3,x-8,b-4,x,b-9,x+8,b-4,x+n-1,b-3)
   box(x-n+4,b-1,n*2-7,1,lit)
   for(let k of [-1,1]){box(x+k*(n-3),b,1,7,edge);oval(x+k*(n-3),b+3,1,2,red);p(x+k*(n-3),b+3,lamp)}
  }
  box(x,y-33,1,6,edge);flag(6,-32,red)
 }else if(z===6){ // 码头的吊钩与高炉
  for(let i=0;i<2;i++){
   const a=x-17+i*5,b=y-24+i*4
   box(a,b,4,y-b,edge);box(a+1,b,2,6,red)
   for(let k=0;k<5;k++){
    const f=mod(t*.71+k*.2,1)
    oval(a+1+R(f*L.wind*2),b-2-R(f*10),1+R(3*f),1,mix(wall,lit,f*.6))
   }
  }
  house(-17,17,9);box(x+3,y-29,4,29,edge)
  for(let i=0;i<5;i++)line(x+3,y-i*5,x+7,y-i*5-4,lit)
  box(x-5,y-26,26,3,edge);box(x-5,y-26,26,1,red)
  path(edge,x-6,y-25,x+4,y-31,x+21,y-25)
  const b=R(y-16+sin(t)*4)
  box(x+18,y-25,1,b-y+26,edge);box(x+13,b,11,5,edge);box(x+14,b+1,9,3,red)
 }else if(z===7){ // 老邮局
  house(-19,38,9);house(-6,13,23);poly(edge,x-8,y-23,x+1,y-31,x+8,y-23)
  box(x,y-35,1,6,edge);box(x-2,y-32,5,1,edge)
  oval(x,y-17,4,4,edge);oval(x,y-17,3,3,lamp)
  line(x,y-17,x+2*sin(L.h*.524),y-17-2*cos(L.h*.524),edge)
  line(x,y-17,x+3*sin(L.h*TAU),y-17-3*cos(L.h*TAU),edge)
  wire(-18,-13,-6,-19);wire(6,-19,18,-13)
 }else if(z===8){
  house(-9,16,6);fin(-13,20);fin(3,33,2);wire(-13,-20,3,-27,4);wire(3,-29,20,-11,4)
  path(edge,x+6,y-13,x+12,y-11,x+18,y-16)
  line(x+12,y-12,x+12,y-2,edge)
 }else if(z===9){ // 山校旁的水塔
  house(-16,19,7)
  poly(edge,x-19,y-7,x-8,y-15,x+5,y-7);box(x-11,y-11,6,3,lit)
  for(let a of [7,18])box(x+a,y-21,1,20,edge)
  path(edge,x+7,y,x+18,y-16,x+7,y-16,x+18,y)
  box(x+5,y-27,16,11,edge);box(x+6,y-27,12,9,red)
  poly(edge,x+4,y-27,x+12,y-33,x+22,y-27);box(x+5,y-23,16,1,wall)
  flag(-2,-23,red)
 }else if(z===10){ // 总局，竖排窗
  house(-18,37,13);house(-11,23,21);house(-7,14,28,red);house(-3,6,32)
  for(let i=-8;i<=8;i+=4)box(x+i,y-21,2,21,edge)
  box(x,y-39,1,9,edge);light(x,y-39,lamp)
  for(let u of [-17,17])box(x+u,y-17,1,6,edge)
 }else{ // 盐田水车
  house(-19,14,8)
  path(edge,x-23,y-9,x-13,y-16,x-3,y-9)
  const a=x+9,b=y-13
  path(edge,a-4,y,a,b-2,a+5,y);box(a-1,b,2,14,edge)
  oval(a,b,2,2,red)
  for(let j=0;j<12;j++){
   const f=j*TAU/12+t*.2,s=R(a+12*sin(f)),e=R(b+12*cos(f))
   line(a,b,s,e,edge);box(s-1,e-1,3,3,wall)
   line(s,e,a+12*sin(f+TAU/12),b+12*cos(f+TAU/12),edge)
  }
  p(a,b,lamp)
 }
}

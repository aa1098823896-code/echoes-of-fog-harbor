function spectacles(q){
 const {i,r,mark,style:k,skin,sh,top,cold,F,O,B,A,P,L}=q
 if(mark==='镜'){
  const wire=i===50?0xd51031:i===13||i===41?0x764033:i===19?0x835142:0x241b2d
  const glint=i===50?0xff8141:i===13||i===19?0xffda89:0x94859d
  const circle=[4,13,19,38,41].includes(i)
  const lower=i===13||i===19?2:0
  for(let j=0;j<2;j++){
   const a=j?4:-10,x=a-(j?6:5),v=lower+((i===3||i===41)?0:-1)
   const w=j?12:10,u=circle?3:1,h=(i===53||i===3?4:5)+(i===4?1:0),y=v-h
   for(let yy=0;yy<=h*2;yy++){
    const l=circle?max(0,abs(yy-h)-h+3):0
    for(let xx=l;xx<w-l;xx++){
     if(xx+yy<(j?4:3)||xx+yy>7&&xx+yy<12&&yy>h+1){
      const n=(q.y+y+yy)*W+q.x+q.d*(x+xx)
      frame[n]=mix(frame[n],milk,xx+yy<3?.4:.12)
     }
    }
   }
   A(wire,x+u,y,x+w-u,y,x+w,y+u,x+w,y+2*h-u,x+w-u,y+2*h,x+u,y+2*h,x,y+2*h-u,x,y+u,x+u,y)
   if(![13,19,41].includes(i)){
    L(x+1,y,x+w-1,y,wire)
    L(x+1,y+1,x+w-1,y+1,wire)
   }
   L(x+1,y+u+1,x+u+1,y+1,lemon);P(x+u+1,y+1,milk)
   L(x+u+1,y+2*h,x+u+4,y+2*h,glint)
   B(x+w-1,v-2,2,2,wire)
  }
  L(-5,lower-2,-2,lower-2,wire);P(-4,lower-3,glint)
  L(10,lower-2,r+1,-3,wire);L(12,lower-3,r-1,-4,glint)
  if(i===50){B(-15,4,11,1,0xe01d34);B(-2,4,12,1,0xe01d34);L(11,-3,17,-4,0xd52032)}
  if(i===13){A(0xae6738,r,-2,r+3,6,r+1,15,r+3,25);L(r+3,25,r+6,31,lemon)}
 }
 if(k==='盾'||k==='护目'){
  const red=i===24?0xec8a2e:0x618fab
  B(-r-1,-4,r*2+3,5,night);B(-r-1,-3,r*2+3,2,red)
  for(let j=0;j<2;j++){
   const a=j?5:-11,sz=i===24?8:7
   for(let x=-sz;x<=sz;x++)for(let y=-6;y<7;y++){
    const u=abs(x),v=abs(y)
    if(u+v>sz+4||u===sz&&v>=4)continue
    const n=(q.y+y)*W+q.x+q.d*(a+x)
    const c=u===sz||v===6||u+v>sz+2?night:v===5||u===sz-1?y<0?red:0x534455:mix(frame[n],0x6486a3,v>3||x+y< -1?.31:.09)
    frame[n]=c
   }
   L(a-4,-3,a-2,-4,milk);L(a,-3,a+3,-3,0xffe098)
   L(a+1,5,a+4,5,0xf19746)
  }
  B(-4,-2,3,3,night);B(r-2,-2,2,2,lemon)
 }
}
// 只有证件照这个尺度看得到的随身物。照片上的痕迹不能替玩家证明哪一天发生的事。
function signature(q){
 const {i,r,y,z,mark,style:k,age,collar,O,P,A,B,L,F,coat,coatS,trim,trimH,hairS,hairM,hairH,skin,sh,lit,blush,lip}=q
 if(i===0){
  A(0xde3833,11,-18,18,-15,21,-12,21,-4,25,0)
  F(0xc4202a,14,-16,18,-19,21,-18,19,-14,21,-11,15,-13)
  L(16,-16,20,-18,0xff7950);P(17,-16,lemon)
  A(0x6c3440,-11,-16,-6,-19,2,-18,9,-16)
  L(-12,-14,-9,-16,0xa74839)
  A(0x5e2835,9,-11,12,-7,11,-1,13,5);L(12,-4,12,-1,0x984737)
  L(2,5,5,5,0xf67c54);B(-6,14,3,1,0xff885b)
  O(12,32,2,2,0x95332f);B(11,31,2,2,lemon);L(12,34,14,39,0xffd567)
 }else if(i===1){
  A(0x764743,-14,0,-12,-2,-9,-2,-7,-1);L(-13,0,-8,0,0x322032)
  A(0x764743,0,0,2,-2,6,-1,8,0)
  A(0x362132,0,0,2,-1,5,-1,7,0)
  L(-13,2,-10,3,lit);L(1,2,5,2,skin)
  L(-17,6,-16,10,hairH)
  A(hairH,-14,12,-12,15,-10,14)
  A(hairS,8,12,11,11,15,8)
  L(-25,30,-20,31,0xb38958);B(-24,29,2,2,lemon)
 }else if(i===3){
  L(9,-13,17,-17,0xa83732);L(10,-13,18,-17,0xffd56c)
  B(12,34,3,3,0x561f32);P(13,34,0xffa13b)
  P(-11,7,0x752b34)
 }else if(i===4){
  A(0x542740,7,-24,11,-28,14,-26,16,-21)
  A(0xbd795d,-11,-21,-8,-24,-5,-22)
  F(night,-20,25,-17,24,-7,45,-12,45)
  L(-19,26,-13,40,0x8b4c3f);L(14,24,8,41,night);L(15,24,10,42,0x54283b)
  B(-14,35,5,3,honey);B(-13,36,2,1,night)
 }else if(i===5){
  B(r-3,5,4,3,0x725260);B(r-3,5,3,2,0xffd568);P(r-2,6,0x8b3435);P(r-3,5,milk)
 }else if(i===7){
  A(0xffe8b7,-16,38,-15,34,-13,33,-13,35,-16,38)
  L(-14,35,-16,25,milk);P(-16,25,night)
 }else if(i===9){
  B(14,30,3,2,0xa25530);B(13,30,3,1,lemon)
 }else if(i===11){
  L(9,38,18,38,0x423247)
  L(16,-8,17,-2,0x72382d)
 }else if(i===18){
  A(0xf7d688,-15,36,-18,28,-21,26,-22,28,-15,36)
  L(-21,27,-15,37,milk)
  L(1,5,4,5,blush);L(-8,11,-5,11,skin)
 }else if(i===19){
  A(0xc78051,15,5,17,12,17,20,9,33,4,35)
  L(17,13,17,17,lemon);P(12,29,milk)
 }else if(i===23){
  for(const [a,b,c] of [[12,37,0xfbb452],[-16,29,0x99bec6],[16,35,0xdb3f34],[10,38,0x90aeca],[-13,35,0xffb876]]){
   B(a,b,2,2,c);P(a-1,b+2,c)
  }
  L(8,5,10,5,0x7296a6);P(9,6,0x92aebe)
 }else if(i===25){
  B(-15,27,3,1,0xd88751);L(7,7,11,6,0x73413b);P(5,8,sh)
 }else if(i===27){
  L(14,34,22,30,night);B(16,32,2,2,lemon)
 }else if(i===29){
  B(-7,12,2,1,lip);P(-5,12,lip)
 }else if(i===32){
  B(-11,-11,3,1,0xfa9040);L(7,-23,13,-18,hairM)
 }else if(i===35){
  A(milk,10,34,12,32,15,33,18,32,21,34)
  A(lemon,12,34,16,36,18,34)
 }else if(i===38){
  P(2,9,0x532a31);L(13,37,20,37,0xa2bbc0);L(14,34,14,38,milk)
 }else if(i===39){
  for(let a=0;a<9;a++)O(a*2-7,25+R(4*sin(a*.36)),1,1,milk)
 }else if(i===43){
  L(12,-13,14,-8,0xc7a39c);A(0x967181,15,-11,14,-7,16,-4)
  L(-12,-17,-9,-20,0xbc806b)
 }else if(i===44){
  A(0xebad59,-3,-14,6,-14,20,-17)
  A(0xc1824d,r+1,5,12,23,10,36)
  L(12,25,10,34,0xffc762)
 }else if(i===48){
  B(19,-20,4,4,0x5e394d);B(19,-20,3,3,0x8a4e77);P(19,-20,milk)
 }else if(i===54){
  L(13,33,15,41,night);O(13,33,2,2,0xc37839);P(12,32,lemon)
 }
 // 轮廓受相馆窗光影响。额发一侧为黄铜暖边，另一侧为冷色反光。保留整格。
 const raw=frame.slice(),background=q.paper
 for(let j=0;j<raw.length;j++){
  const x=j%W,y=floor(j/W),u=q.d
  if(raw[j]===background[j]||x<1||x>=W-1||!y)continue
  const far=raw[j-u]===background[j-u],near=raw[j+u]===background[j+u],above=raw[j-W]===background[j-W]
  if(far||above)frame[j]=mix(raw[j],0xffac62,above&&far?.82:above?.58:.38)
  else if(near)frame[j]=mix(raw[j],0x967ccb,.32)
 }
}
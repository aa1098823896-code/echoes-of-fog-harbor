// 没有摄像机的地方。小满坐在坐垫上，手里是当天收到的信。
// 关键姿势按这个镜头的骨长画。四肢各自连接关节，手指、发夹、毛衣袖口跟随自己的锚点。
const tenant=(()=>{
 const out=0x150f23,night=0x211b34,navy=0x36314e,blue=0x374671,lit=0x7986b3,blueLight=0xaab2bf,soft=0xe1b786
 const skin=0xffb576,light=0xffdfa0,shadow=0xbe5b46,deep=0x7c343a,red=0xc5322c,orange=0xff7035
 const hair=0x231329,h1=0x432038,h2=0x854046,rim=0xff9852
 function disc(x,y,w,h,c){oval(R(x),R(y),w,h,c)}
 function stroke(x,y,a,b,r,f){
  if(abs(x-a)>abs(y-b))for(let i=-r;i<=r;i++)line(x,y+i,a,b+i,f)
  else for(let i=-r;i<=r;i++)line(x+i,y,a+i,b,f)
  disc(x,y,r,r,f);disc(a,b,r,r,f)
 }
 function face(t,x,y,lean,look,smile,shut){
  const B=(u,v,w,h,c)=>box(x+u,y+v,w,h,c),F=(c,...a)=>poly(c,...a.map((v,j)=>v+(j%2?y:x))),D=(u,v,w,h,c)=>disc(x+u,y+v,w,h,c)
  const L=(c,...a)=>path(c,...a.map((v,j)=>v+(j%2?y:x)))
  const wink=shut||mod(t,4.33)<.14||mod(t,13.3)<.076
  const loose=R(sin(t*1.9)+lean*1.4)
  D(2,0,17,17,out)
  F(out,3,4,15,-6,18,3,17,11,21+loose,13,15,13,19,17,14,16,11,14,7,18,-8,15)
  F(h1,0,2,15,-5,17,4,15,10,18+loose,12,13,12,17,16,11,13,7,16,-6,14)
  // 颊骨、耳朵和下颌
  F(out,-13,-7,2,-13,11,0,4,11,-2,16,-9,16,-13,11,-14,9,-17,7,-14,4)
  F(skin,-12,-7,0,-9,8,-3,6,7,2,12,-3,15,-9,15,-12,11,-12,8,-16,7,-13,4)
  F(light,-12,-4,-3,-6,-4,2,-11,4,-13,6)
  L(light,-15,7,-12,8,-12,10,-9,14,-6,14)
  F(shadow,-12,-5,-1,-12,7,-4,6,5,0,8,0,2,-5,-2,-5,-5)
  D(4,6,4,4,deep);D(4,6,3,3,skin);L(shadow,3,7,4,5,6,5)
  B(4,10,2,2,0xffe883);B(4,11,1,2,0xfffbbe)
  let v=R(look*1.4)
  L(hair,-13,-1+v,-10,-2+v,-6,-1+v)
  if(wink)L(out,-12,5+v,-9,6+v,-6,5+v)
  else{
   B(-12,3+v,6,3,0xfff3bd);B(-11,3+v,3,4,out);B(-10,3+v,1,1,0xffd784)
   B(-13,2+v,6,1,out);B(-12,3+v,1,1,out);B(-8,3+v,3,1,deep)
   B(-11,6+v,1,1,0x92413b)
  }
  B(-9,8,5,1,0xf78455);B(-7,9,4,1,0xf59960)
  B(-12,11,3,1,deep);B(-9,smile?10:11,1,1,deep)
  if(smile)B(-11,12,2,1,light)
  // 剪短的发尾和后脑勺上的两枚发卡
  F(hair,-15,-10,-8,-16,3,-17,10,-15,16,-10,18,-3,18,4,15,9,12,12,10,9,8,15,7,11,7,1,3,2,0,10,-2,7,-2,2,-5,-4,-4,2,-9,-6,-11,-3,-17,0,-14,-7,-19,-4)
  F(h1,-13,-9,-7,-14,2,-16,11,-13,16,-8,17,-1,13,-4,15,1,10,-2,7,2,7,-3,3,1,2,-6,0,-2,-4,-9,-7,-10,-13,-5)
  F(h2,-12,-10,-6,-14,0,-15,9,-13,13,-10,8,-12,8,-9,3,-11,4,-8,0,-11,-2,-10,-6,-12)
  L(light,-16,-9,-13,-13,-9,-15,-5,-16,-1,-17,5,-17,10,-15,13,-13)
  L(rim,13,-14,17,-10,18,-7,19,-1)
  L(0xb85a3c,17,2,16,7,13,10,14,6)
  L(0x8e3b3f,-16,-6,-11,-10,-8,-10)
  L(rim,-10,-9,-8,-11,-5,-11);L(h2,-4,-14,-4,-12,-1,-8)
  L(out,-5,-15,-9,-20,-14,-20,-17,-17)
  L(0xffa453,-8,-16,-10,-19,-14,-19)
  L(out,-8,-6,-13,-4,-17+loose,4,-18+loose,6)
  L(h1,-2,1,-2,6,0,11,1,8)
  L(red,1,-6,6,-3);L(0xffbb53,1,-7,6,-4)
  L(orange,4,-8,9,-5);B(9,-6,2,1,light)
 }
 function bottom(t){
  disc(210,218,56,10,0x4f1e2b);disc(224,216,37,9,0x26182d)
  disc(225,212,32,8,out);disc(225,210,32,9,0x7b2735)
  disc(225,207,31,9,0xb3382e);disc(226,205,29,7,0xec5731)
  path(0xff8444,201,214,221,216,241,214,253,210)
  // 远腿盘在下面，露出脚尖
  poly(out,222,194,191,173,180,174,177,182,184,201,214,219,236,215)
  poly(navy,222,194,191,175,181,175,178,182,186,200,214,216,228,214)
  path(lit,180,178,184,175,191,175,201,181)
  poly(out,206,210,214,208,226,215,244,210,250,212,251,215,238,222,224,222)
  poly(0xf2bd82,213,211,225,216,244,211,249,213,240,219,226,221)
  line(237,213,240,219,red);line(240,213,243,217,red)
  // 近腿屈膝，下端裤脚压出两道褶子
  poly(out,230,188,208,181,192,168,185,169,181,175,183,189,190,202,197,211,203,213,215,214,235,205)
  poly(0x32263e,230,189,208,182,192,170,186,170,183,175,185,189,193,202,202,211,212,212,235,204)
  poly(0x534967,187,171,191,171,214,190,229,194,225,205,214,209,204,198,194,189,197,204,188,193,184,178)
  poly(0x77718e,184,177,187,171,191,171,207,184,197,182,191,178,187,180,191,192,186,187)
  path(lit,183,177,187,170,191,170,205,181,212,184)
  path(night,193,184,202,198,201,192,212,201)
  line(191,188,197,199,0x837693);line(195,197,199,204,0x272038)
  poly(0x241b30,207,205,195,207,185,202,170,207,166,211,171,217,199,217,211,213)
  poly(soft,196,208,184,204,170,208,168,211,172,215,194,215)
  poly(0xffe9b7,186,204,172,208,169,211,181,210,194,212)
  poly(0x847080,199,203,190,207,196,216,206,214)
  line(191,207,196,215,0xf0a67b);line(187,207,190,215,red)
 }
 function sleeve(x,y,u,v,away=false){
  const c=away?navy:blue
  stroke(x,y,u,v,9,out)
  stroke(x,y,u,v,8,c)
  stroke(x+3,y-1,u+2,v,4,away?0x494465:0x4c6791)
  line(x+8,y-2,u+7,v-5,lit);line(x+7,y-3,u+6,v-4,lit)
  const w=R((u-x)*.3)
  path(0x27243d,u+4,v-13,u-1,v-10,u-5,v-11)
  poly(night,u-9-w,v-6,u+8-w,v-8,u+9,v-3,u+8,v+1,u-8,v+4)
  poly(blueLight,u-9-w,v-6,u+7-w,v-7,u+8,v-1,u-7,v+3)
  line(u-8-w,v-5,u+7-w,v-6,0xffc27c)
  line(u-6,v+1,u+5,v-2,lit)
 }
 function forearm(x,y,u,v,away=false){
  stroke(x,y,u,v,5,out);stroke(x,y,u,v,4,away?shadow:skin)
  line(x,y-4,u,v-4,away?skin:light)
  line(x+1,y+4,u+1,v+4,deep);line(x+1,y+3,u,v+3,shadow)
 }
 function hand(x,y,strokeCat=false){
  disc(x,y,5,4,deep);disc(x,y,5,3,skin)
  if(strokeCat){
   poly(skin,x,y-3,x-8,y-2,x-13,y+1,x-12,y+3,x-6,y+2,x+1,y+1)
   path(light,x,y-3,x-9,y-2,x-12,y)
   for(let k=0;k<3;k++)box(x-9+k*2,y+2,1,1,deep)
  }else{
   box(x-3,y-4,3,2,skin);box(x-3,y-4,2,1,light)
   box(x-5,y-2,4,1,light);box(x-5,y+1,3,1,shadow)
  }
 }
 function cat(t,v,pet,hover){
  const x=148,y=213,j=R(sin(t*1.9)),alert=pet>.13||hover
  let hx=x+16+R(3*pet),hy=y-21-R(6*pet)-Number(alert)+j
  disc(x-1,y+1,25,5,0x411d30)
  // 尾巴绕着垫边儿，左耳先动。
  let a=x-10,b=y-3
  for(let i=1;i<=26;i++){
   let u=x-10-i,v=y-3+R(2*sin(t*1.8+i*.11)-ramp(i,8,26)*(8+6*sin(t*1.1)))
   stroke(a,b,u,v,i<19?2:1,out);p(u,v-2,i%6?0x692937:0xc9513e);a=u;b=v
  }
  disc(x,y-8,18,9,out);disc(x+2,y-10+j,16,8,0x22182e)
  disc(x-8,y-9,9,8,night);path(0xa8524f,x-16,y-12,x-11,y-16,x-3,y-18+j,x+7,y-17+j)
  path(0x663247,x-17,y-7,x-16,y-12,x-12,y-15);disc(x+11,y-11,8,11,out);disc(x+12,y-11,7,10,night)
  poly(out,hx-8,hy-3,hx-9,hy-10,hx-3,hy-7,hx+2,hy-6,hx+8,hy-10,hx+7,hy-2,hx+8,hy+2,hx+3,hy+8,hx-7,hy+8,hx-9,hy+1)
  disc(hx,hy,8,7,0x221831)
  path(0xe8784b,hx-8,hy-5,hx-9,hy-10,hx-4,hy-7,hx,hy-6,hx+3,hy-7,hx+7,hy-10,hx+7,hy-3)
  line(hx-8,hy-7,hx-6,hy-5,h2);path(0xa74c43,hx-8,hy-5,hx-9,hy,hx-8,hy+2)
  let blink=pet>.42||mod(t,4.49)<.15
  for(let dx of [-3,4]){
   let x1=hx+dx+(alert?1:0)
   if(blink)path(glowCat,x1-1,hy+1,x1,hy,x1+1,hy+1)
   else{disc(x1,hy,2,1,glowCat);box(x1,hy-1,1,3,hair);p(x1+1,hy-1,0xfff3b0)}
   line(x1,hy+3,x1+Math.sign(dx)*7,hy+2,0x9c665f)
  }
  box(hx+1,hy+2,2,1,0xf37055);box(hx-5,hy+7,10,2,0xbf2a2e)
  disc(hx+4,hy+8,1,1,0xffcc57);disc(x+7,y-1,6,2,0x140e22);disc(x+13,y-1,4,2,0xefd0a4)
  line(x+2,y-2,x+8,y-3,0x3f2a47)
  return [hx,hy]
 }
 const glowCat=0xffcb5f
 function pose(t,s){
  const phase=t-(s.actionTime??-100),lick=phase<4.6&&s.act==='cat',sipping=phase<5.2&&s.act==='sip'
  const pet=lick?ramp(phase,0,.9)*ramp(phase,4.6,3.6):0,tea=sipping?ramp(phase,.73,1.93)*ramp(phase,4.52,3.27):0
  const glance=mod(t,14.8),up=ramp(glance,8.1,9)*ramp(glance,13.2,12)
  const pull=sipping?ramp(phase,0,.73)*ramp(phase,5.2,4.52):0
  let lean=pet*.84+sin(t*.67)*.12-.42*up-.19*tea+.27*pull*(1-tea)
  let b=R(1.04*sin(t*1.92)),x=224-R(lean*12),y=158+R(lean*6)+b
  let hx=x-6-R(lean*9),hy=y-23+R(lean*5)-R(tea*2)
  let [cx,cy]=cat(t,0,pet,ui.hover==='kitten')
  bottom(t)
  // 远侧的胳膊压着写信纸。
  const put=max(pet,pull),dx=R(-6*pet+3*pull),dy=R(9*put)
  sleeve(x-9,y+3,202,179,true)
  forearm(202,179,184+dx,164+dy,true)
  poly(out,x-8,y-7,x+9,y-8,x+19,y+4,245,181,243,199,247,206,218,210,205,201,210,188,x-16,y+17)
  poly(blue,x-7,y-6,x+8,y-6,x+17,y+4,243,183,240,197,245,205,218,208,207,200,211,185,x-14,y+17)
  poly(0x536896,x-3,y-2,x+10,y-3,x+17,y+9,241,187,232,184,239,192,226,188,223,199,x-1,y+18)
  path(lit,x+10,y-3,x+17,y+5,240,175,242,187,239,194)
  path(navy,214,195,231,197,239,194,229,201,206,200)
  line(212,201,243,202,blueLight)
  poly(0xf7c28e,x-14,y-3,x-4,y-5,216,170,212,186,x-14,y+17)
  // 颈窝和翻领
  poly(deep,hx-3,hy+10,hx+10,hy+6,x+7,y-4,x-6,y+4,x-11,y-3)
  poly(skin,hx,hy+10,hx+7,hy+13,x+2,y-4,x-5,y+1,x-10,y-5)
  poly(orange,x-14,y-6,x-7,y-2,x+5,y-8,x+12,y-6,x+7,y+1,x-9,y+5,x-16,y-1)
  path(light,x-15,y-6,x-10,y-4,x+6,y-9,x+10,y-7)
  poly(0xbc362d,x-14,y-4,x-10,y+2,x-11,y+19,x-18,y+25,x-14,y+4)
  line(x-14,y+5,x-16,y+19,0xff8945)
  face(t,hx,hy,lean,pet>.1?1:.61-up,pet>.24,tea>.55)
  let ex=222-R(pet*28)-R(tea*4)+R(23*pull*(1-tea)),ey=181+b+R(4*pet)-R(4*tea)+R(2*pull*(1-tea))
  let u=199-R(3*up),v=166+R(5*up)+b
  // 信纸翻边，手指捏住下角
  const b1=160+dy+R(sin(t*.91)),tilt=R(2*sin(t*.68))
  {
   let a1=174+tilt+dx
   poly(deep,a1-1,b1-10,a1+18,b1-13,199+dx,b1+6,179+dx,b1+10)
   poly(0xf5bb7c,a1,b1-10,a1+17,b1-12,198+dx,b1+5,180+dx,b1+9)
   poly(0xffdc98,a1,b1-10,a1+15,b1-11,191+dx,b1+6,180+dx,b1+8)
   for(let j=0;j<4;j++)line(a1+3+j,b1-6+3*j,a1+12+j,b1-7+3*j,0xb7715f)
   box(a1+5,b1+5,3,2,red)
   hand(181+dx,b1+7)
  }
  if(pet>0){
   u=R(lerp(u,cx+5+sin(t*6)*3,pet));v=R(lerp(v,cy-8+sin(t*6),pet))
  }
  if(sipping){
   let k=R(15*sin(PI*tea))
   u=R(lerp(u,lerp(256,hx-12,tea)-k*.48,pull))
   v=R(lerp(v,lerp(206,hy+18,tea)-k,pull))
  }
  {
   let x1=tea>0?u-7:249,y1=tea>0?v:206
   if(tea<.03)disc(249,213,9,2,0x4d1a32)
   panel(x1+5,y1-4,9,10,out,light,deep,shadow)
   panel(x1-3,y1-7,13,14,out,light,0xc0482a,0x823245)
   box(x1,y1-4,4,7,orange);box(x1-2,y1-7,10,1,light)
   line(x1+2,y1+1,x1+4,y1+1,0xffdc92)
   for(let k=1;k<15;k++)glaze(x1+R(2*sin(k*.39+t*3)),y1-7-k,0xffdfb3,(15-k)*.017)
  }
  forearm(ex-2,ey+2,u,v)
  sleeve(x+3,y+4,ex,ey)
  // 铜扣普蓝袖章
  disc(x+5,y+4,3,3,navy);disc(x+5,y+4,2,2,rim)
  box(x+5,y+3,1,3,blue);p(x+4,y+3,light)
  hand(u,v,pet>.25)
  if(lick&&phase>1&&phase<2.75){
   let a=cx-13,b=cy-14-R((phase-1)*6)
   poly(red,a-3,b,a-1,b-2,a,b,a+2,b-2,a+4,b,a,b+4);p(a-1,b,light)
  }
 }
 return {pose,cat}

})()

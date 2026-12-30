// 早一点下班。卧具中小满的呼吸、值班椅上的街坊和两双鞋直接在阁楼格子上绘制。
function fullPillow(t){
 const b=R(.73*sin(t*1.84)),night=0x181127,hair=0x2d192e,fair=0xffc286,soft=0xb65e48
 oval(47,161,21,8,0xbd6346)
 poly(night,32,155,24,150,34,149,38,144,54,145,61,158,45,164,24,164)
 oval(44,153+b,12,11,night)
 oval(45,152+b,12,11,hair)
 oval(51,155+b,10,8,soft)
 oval(50,154+b,9,7,fair)
 poly(0x412033,32,153,37,144,48,141,56,144,48,148,54,147,45,152,47,155,36,157)
 poly(0x763142,31,159,42,154,40,161,29,164)
 path(0xbf6052,34,147,40,143,48,142)
 path(0x222036,51,154+b,54,155+b,55,154+b)
 box(51,157+b,3,1,0xee8863);box(54,158+b,3,1,soft)
 path(0xffd595,41,148,38,150);path(0xffb869,41,150,38,151)
 poly(0x8e2736,57,162,62,150,77,154,64,165)
 path(0xff632f,59,159,62,153,72,154)
}
function deskCover(t,c,grab=false){
 let i=c<4?c:c+2
 const [top,shade,halo,pants,trim,hair,skin]=studio.suits[i]
 const card=studio.profiles[i]||{style:['髻','稀','军','短'][c],wide:c===1?9:7,feature:c===3?'镜':'痣'}
 const dark=0x180f22,cool=mix(top,0x542b4e,.3),sh=mix(shade,dark,.52),back=mix(hair,dark,.4)
 const h=studio.heights[i],f=card.style,w=card.wide+6
 let tm=t+c*.22,watch=mod(tm,11.3),reach=ramp(watch,5.2,6.8)*ramp(watch,10,8.9)
 const turn=grab?.8:ramp(watch,1.7,2.2)*ramp(watch,4.2,3.5)
 const typeIn=1-reach
 const near=mix(halo,0xffb972,.39)
 let x=383+R(2*sin(tm*.71))-R(3*reach),y=132-R((h-66)*.4)+R(1.16*sin(t*1.6))
 // 左腿屈到抽屉下。鞋底与地板接触，手指在键盘上换位。
 poly(dark,361,172,384,166,396,177,380,186,364,181,360,204,346,204,349,176)
 poly(pants,363,172,381,169,394,177,381,183,361,178,358,201,348,201,350,177)
 poly(sh,352,185,361,176,357,200,350,200)
 poly(dark,359,198,360,207,336,207,338,203,349,199)
 box(341,203,16,2,0x3a2e43);box(336,207,23,1,0x9e6458)
 poly(sh,x-w,y,x+7,y-4,399,164,396,175,367,172,367,y+15)
 poly(cool,x-w,y-3,x+5,y-8,x+w,y-2,400,163,373,158,366,145)
 poly(near,x-w+1,y-4,x,y-8,x+9,y-6,x+13,y-2,x+1,y-3,x-w,y+2)
 poly(sh,x-w,y+2,365,y+15,368,y+19,372,y+13,374,y+4)
 let elbow=360-R(3*reach)
 poly(sh,x-w-2,y-3,elbow-5,146,elbow+3,151,x-w+8,y+9)
 poly(top,x-w-2,y-2,elbow-3,145,elbow+1,147,x-w+7,y+6)
 let px=344+R(6*sin(tm*3.2)-8*reach),py=145-R(max(0,2*sin(tm*17))*typeIn)-R(reach*7)
 poly(dark,elbow+2,144,px+1,py-4,px-4,py+2,elbow,150)
 poly(top,elbow,145,px+6,py-2,px+5,py+3,elbow,149)
 line(elbow,145,px+6,py-2,halo)
 oval(px,py,5,3,skin);box(px-3,py,4,1,0xffc389)
 if(c%3===1){box(x-7,y+5,14,3,trim);box(x-4,y+8,8,1,trim)}
 // 后脑勺、侧面的轮廓和耳朵。每次瞥一眼床，手上还在敲字。
 let u=x-4-R(4*turn),v=y-15-R(turn)
 box(u-7,v+4,13,14,0x934033)
 oval(u,v,13,15,dark)
 oval(u,v-1,12,14,back)
 poly(trim,u-10,v+10,u+6,v+11,u+11,v+17,u-8,v+15)
 poly(sh,u-8,v+15,u+11,v+17,u+12,v+19,u-8,v+18)
 const n=R(4*turn)
 poly(0x6c3640,u-11,v-6,u-3,v-1,u-4,v+11,u-11,v+10,u-12,v+7,u-14-n,v+4,u-12,v+1)
 poly(skin,u-10,v-7,u-5+n,v-2,u-5+n,v+9,u-11,v+9,u-12,v+4,u-14-n,v+3,u-12,v)
 line(u-11,v-6,u-11,v+2,0xffdfaf)
 if(turn>.33){
  box(u-12,v-2,n+1,1,back);box(u-11,v,2,2,dark)
  box(u-12,v+6,3,1,0x9b4443)
 }
 oval(u-5+n,v+2,3,4,skin);oval(u-4+n,v+2,2,3,mix(skin,0x572438,.44))
 if(card.feature==='镜'||c===1){line(u-13,v+1,u-4+n,v,0x483854);line(u-14,v-1,u-14,v+4,0xffc29a)}
 poly(hair,u-12,v-5,u-10,v-11,u-2,v-16,u+8,v-13,u+11,v-8,u+11,v+4,u+6,v+9,u+3,v+8,u,v+10,u-4,v+7,u-5,v-2)
 path(mix(hair,0xfc9f70,.6),u-10,v-9,u-3,v-14,u+5,v-13,u+9,v-10)
 path(back,u+1,v-10,u+6,v-3,u+5,v+2)
 if(f==='尾'||f==='髻'||c===0){
  oval(u+9,v-8,7,6,back);oval(u+10,v-9,6,5,hair)
  line(u+5,v-11,u+7,v-3,trim);box(u+7,v-6,3,2,trim)
  if(f==='尾')poly(hair,u+8,v-4,u+13,v-6,u+17,v+10,u+13,v+20,u+10,v+9)
 }
 if(f==='卷')for(let j=0;j<9;j++){let p=j*.44;oval(u+R(11*cos(p)),v-5-R(10*sin(p)),4,4,hair)}
 if(f==='稀'){oval(u+2,v-8,8,7,mix(skin,hair,.3));path(hair,u-6,v-10,u,v-11,u+5,v-9)}
 if(card.hat||c===2){
  let dye=['护','工'].includes(f)?0xf5a037:f==='白'?0xe4c7ac:c===2?0xffcf69:trim
  oval(u,v-7,14,10,dark);oval(u,v-8,13,9,dye)
  box(u-17,v-6,30,4,sh);box(u-17,v-6,27,2,dye)
  line(u+6,v-13,u+9,v-7,shade);line(u-8,v-14,u+1,v-15,0xffde96)
 }
 if(c===0){box(u+5,v-6,7,2,0xd3382e);path(0xfc6a3d,u+11,v-6,u+16,v+1,u+13,v+6)}
 if(grab){
  // 听筒贴着近耳，线绕过袖口接到话机底下。
  const i=u-4+n,j=v+3
  let prev=[419,139]
  for(let p=1;p<49;p++){
   let a=p/48,k=a*(1-a)
   const b=[R(lerp(419,i-10,a)+k*28),R(lerp(139,j+16,a)+150*k+.81*sin(3*p))]
   line(...prev,...b,dark);if(p%3===0)box(...b,2,1,0xa6544b)
   prev=b
  }
  poly(dark,x-w+4,y-4,i-21,y+9,i-15,j+6,i-8,j+6,i-10,y+4,x+2,y+4)
  poly(sh,x-w+2,y-2,i-20,y+6,i-14,j+8,i-9,j+7,i-12,y+6,x,y+3)
  poly(top,x-w+1,y-2,i-18,y+5,i-13,j+7,i-9,j+6,i-10,y+4,x-5,y+1)
  line(i-19,y+5,i-14,j+7,halo)
  poly(0x7f1f25,i-2,j-4,i+3,j+1,i-12,j+15,i-16,j+11)
  line(i-3,j-1,i-13,j+10,0xff4835)
  for(const [hx,hy] of [[i,j],[i-14,j+12]]){
   oval(hx,hy,5,5,0x7e222b);oval(hx-1,hy-1,4,4,0xe2332a)
   path(0xffaa68,hx-4,hy-1,hx-2,hy-4,hx,hy-4)
  }
  oval(i-9,j+5,6,5,0x753335);oval(i-10,j+5,5,4,skin)
  for(let q=0;q<3;q++)line(i-10+q*2,j+q*2,i-6+q*2,j+1+q*2,0xffbe88)
 }

}
function borrowedShoes(c,t){
 const i=c<4?c:c+2,cloth=studio.suits[i][0]
 for(let j=0;j<2;j++){
  const x=124+j*16,y=230+j*2
  oval(x,y+2,13,4,0x301324)
  poly(0x180f21,x-10,y,x-4,y-6,x-1,y-12,x+7,y-13,x+7,y+2,x-10,y+2)
  poly(mix(cloth,0x261629,.66),x-9,y,x-3,y-5,x,y-11,x+5,y-11,x+6,y+1,x-9,y+1)
  line(x-4,y-4,x+1,y-4,0xec9765)
 }
}

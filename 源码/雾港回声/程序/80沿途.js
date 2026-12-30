// 两种使人认站的细节独立绘制。最后四站直接画出车灯的长短，也允许打开文字描述。
function tramSymbol(x,y,i,f,t=0){
 const ivory=0xffe4aa,orange=0xff7434,red=0xcc3533,black=0x24162a,gold=0xffb442,lilac=0xb4a3c4,clay=0x834551
 const b=(a,j,w,h,c)=>box(x+a,y+j,w,h,c),e=(a,j,w,h,c)=>oval(x+a,y+j,w,h,c)
 const l=(a,j,m,n,c)=>line(x+a,y+j,x+m,y+n,c)
 const disk=(a,j,r,c,inside)=>{e(a,j,r,r,c);e(a,j,r-3,r-3,inside)}
 const stroke=(c,...xy)=>path(c,...xy.map((n,j)=>n+(j%2?y:x)))
 const fill=(c,...xy)=>poly(c,...xy.map((n,j)=>n+(j%2?y:x)))
 switch(i*2+f){
  case 0:
   disk(0,0,16,black,ivory);e(0,0,14,14,ivory);e(0,0,8,8,black)
   for(let a of [-1,1])for(let w of [-1,1]){fill(red,a*3,w*14,a*7,w*13,a*13,w*7,a*14,w*3,a*7,w*4,a*4,w*7);l(a*5,w*11,a*10,w*6,orange)}
   break
  case 1:
   disk(0,-11,5,gold,black);b(-2,-8,5,22,gold);b(-10,-6,21,3,orange);b(-10,-6,21,1,ivory)
   for(let a of [-1,1]){fill(gold,0,12,a*10,6,a*9,3,a*15,1,a*14,10,a*12,8,0,16);l(0,10,a*10,5,ivory)}
   b(-1,-6,1,18,ivory);break
  case 2:case 3:
   if(!f){disk(0,0,15,ivory,black);e(0,0,9,9,red);e(0,-1,7,7,orange);e(-3,-4,2,2,ivory)}
   else{fill(ivory,0,-17,16,0,0,17,-16,0);fill(red,0,-12,11,0,0,12,-11,0);fill(gold,0,-8,6,0,0,8,-6,0)}
   break
  case 4:
   b(-2,-14,4,26,gold);b(-10,11,21,4,orange);b(-14,-10,28,3,ivory);e(0,-12,3,3,orange)
   for(let a of [-10,10]){
    stroke(0xffdb97,a-6,4,a,-8,a+6,4);fill(gold,a-6,4,a-4,8,a+3,8,a+6,4);b(a-6,3,13,2,ivory)
   }break
  case 5:
   e(0,1,14,11,ivory);b(-6,10,12,3,lilac);b(-16,-2,33,3,ivory);e(0,0,14,3,clay)
   for(let j=-1;j<=1;j++){let a=R(sin(3*t+j));stroke(ivory,7*j,-5,7*j-2+a,-9,7*j+1,-14);b(7*j-1,5,3,3,clay)}
   break
  case 6:
   disk(0,0,16,gold,black)
   for(let j=0;j<8;j++){
    let a=j*PI/4;l(0,0,R(13*sin(a)),R(13*cos(a)),ivory);l(-1,0,R(13*sin(a))-1,R(13*cos(a)),ivory)
   }
   disk(0,0,5,orange,black);break
  case 7:
   for(let a of [-8,5]){fill(lilac,a,-11,a+5,-11,a+5,8,a+1,14,a,6);b(a-2,-14,9,5,ivory);b(a+3,-9,2,17,clay);b(a,-8,1,17,ivory)}
   break
  case 8:
   b(-4,-16,8,3,orange);b(-5,-13,10,8,ivory);e(0,-3,9,6,ivory);b(-9,-4,19,17,ivory);e(0,12,9,2,gold);b(-8,0,17,7,0x485173);b(-6,-4,2,14,0xe6c8a0);e(1,3,2,2,ivory);break
  case 9:
   b(0,-15,2,28,gold);stroke(ivory,1,12,1,15,6,15,8,13,8,10)
   e(0,0,15,12,orange);b(-16,1,33,12,black);b(-15,0,31,2,ivory);b(0,0,2,13,gold)
   for(let d of [-1,1])fill(red,1,-12,8*d,1,3*d,1)
   break
  case 10:
   fill(ivory,-13,-12,0,-9,13,-12,11,4,6,12,0,16,-8,10,-12,3)
   for(let d of [-1,1]){
    fill(black,2*d,1,11*d,-4,8*d,1,4*d,2);fill(red,9*d,-10,4*d,-2,1*d,-5,2*d,-9)
   }
   b(-4,8,9,2,red);b(-1,-3,3,9,gold);break
  case 11:
   for(let d of [-1,1]){
    let u=9*d
    fill(d<0?gold:red,u-8,-8,u-3,-12,u+4,-12,u+8,-8,1*d,10)
    for(let a=-1;a<=1;a++)l(d,11,u+a*6,-9,ivory)
   }
   b(-3,10,7,3,orange);break
  case 12:
   b(-11,-8,23,17,orange);e(0,9,11,5,orange);b(-9,-7,5,17,gold);b(5,-7,4,17,clay)
   e(0,-8,11,6,ivory);e(0,-8,7,4,black);b(-7,8,9,2,ivory);break
  case 13:
   fill(lilac,-14,9,-1,-4,-1,-10,5,-15,7,-15,4,-8,8,-5,15,-10,14,-3,9,2,4,2,-9,15,-14,14)
   l(-11,11,1,-1,ivory);e(-10,11,2,2,black);break
  case 14:
   b(-16,-11,32,23,ivory);stroke(red,-16,-10,0,3,15,-10);stroke(clay,-16,11,-5,1);l(4,1,15,11,clay);e(0,4,3,3,red);break
  case 15:
   b(-3,7,6,9,lilac);b(-12,-9,24,20,red);e(0,-9,12,6,red);b(-14,-10,28,3,orange)
   b(-8,-5,16,3,black);b(-5,2,10,4,ivory);break
  case 16:
   for(let d of [-1,1]){l(d*5,13,0,-11,ivory);l(d*6,13,0,-11,gold);l(0,-7,d*13,-14,ivory);e(d*13,-14,2,2,red)}
   for(let j=0;j<4;j++)b(-2-j,-1+j*4,5+2*j,1,orange);break
  case 17:
   fill(gold,-15,-4,-4,-4,12,-14,12,11,-4,5,-15,5);b(-9,4,5,10,orange);b(9,-14,4,26,ivory);b(-13,-3,8,6,red);break
  case 18:{
   b(-2,-2,4,18,clay)
   for(let j=0;j<4;j++){
    let a=j*PI/2+t*.9,c=R(14*cos(a)),d=R(14*sin(a))
    fill(j%2?ivory:orange,0,0,c,d,c-R(.45*d),d+R(.45*c))
   }
   e(0,0,3,3,red);break
  }
  case 19:
   fill(ivory,-13,8,-6,-4,-12,-15,4,-4,12,-8,16,-4,11,-4,4,6,-1,6,-10,12,-6,7)
   fill(lilac,-5,3,2,-2,-9,-11);b(10,-6,2,2,black);break
  case 20:
   for(let a of [-8,7]){
    b(a-5,-13,10,14,orange);b(a-6,1,13,4,gold);b(a-5,5,2,9,ivory);b(a+3,5,2,9,ivory);b(a-3,-10,6,6,black)
   }break
  case 21:
   b(-10,11,20,4,ivory);b(-2,-6,4,19,gold)
   fill(orange,-14,2,-7,-13,7,-13,14,2);b(-14,1,29,3,ivory);break
  case 22:
   for(let d of [-1,1]){
    let a=7*d,y=2*d
    e(a,y-4,5,8,gold);b(a-4,y+6,9,5,ivory)
   }break
  case 23:
   b(-2,-16,2,27,gold);fill(ivory,1,-14,1,6,14,6);fill(orange,-4,-9,-4,6,-12,6)
   fill(gold,-15,9,15,9,10,14,-9,14);break
 }
}
function railFlag(x,y,i,h,t){
 const a=0xf43528,b=0xffc76f,c=0xffe7a9,d=0x291c32,cyan=0x8886b1
 box(x-29,y-24,60,3,d);box(x-26,y-23,56,1,0xffa34e)
 if(i>7){
  const sig=tramTales[i].side[h].split(''),n=ui.dim?3:floor(mod(t,3)/.8)
  const l=R(mod(t,.8)*10)
  for(let j=0;j<3;j++){
   let v=x+18*j-18,u=y-9,k=sig[j]==='长'?27:10
   box(v-3,u-11,6,13,d);chamfer(v-6,u-3,13,k+6,3,d)
   let bright=n===j&&l<(k===27?7:3)
   chamfer(v-4,u,9,k,2,bright?0xfff8c5:0xff982e)
   box(v-3,u+1,2,k-3,bright?0xfffcdd:0xffd38b)
   if(bright)lampBloom(v,u+5,19,34,0xffa442,.53)
  }
  return
 }
 switch(i*2+h){
 case 0:case 1:
  for(let j of h?[0]:[-12,12]){
   let r=x+j,w=h?15:10
   let dx=R(1.8*sin(t*6))
   if(h){poly(a,r-w,y-20,r+w,y-20,r+w+dx,y+10,r-w+dx,y+10);box(r-8,y-8,16,3,c)}
   else poly(j>0?c:a,r-w,y-20,r+w,y-20,r+dx,y+9)
  }break
 case 2:
  for(let j of [-1,0,1]){
   let u=x+j*18,v=y+j*j*5
   line(u,y-21,u,v,d)
   poly(b,u-8,v-3,u-2,v-3,u,v-9,u+3,v-3,u+9,v-3,u+4,v+1,u+5,v+7,u,v+4,u-5,v+7,u-3,v+1)
  }break
 case 3:
  line(x,y-21,x,y,d);oval(x,y,16,16,c);oval(x+6,y-5,13,13,0x43263b);break
 case 4:
  for(let j of [-12,12]){
   let u=x+j
   line(u,y-22,u,y+15,b)
   for(let k=0;k<5;k++){
    let v=y-15+k*6,d=k%2?1:-1
    poly(k%2?0xc11123:a,u-3,v,u+4,v-2,u+6*d,v+6,u+12*d,v+8,u+2*d,v+6)
    box(u-1,v,4,2,0xff9141)
   }
  }break
 case 5:
  line(x,y-22,x,y-9,b)
  poly(c,x,y-7,x-8,y-17,x+8,y-17)
  oval(x,y+4,8,15,0xd99353);oval(x-2,y+4,6,14,0xffdfa2);box(x+4,y+10,2,2,d)
  for(let j=0;j<3;j++)line(x-4,y-5+j*5,x+2,y+j*5,0xb06142);break
 case 6:case 7:case 10:
  for(let j of h?[-1,0,1]:[-1,1]){
   let u=x+(h?17:12)*j,v=y+3
   box(u-1,y-21,3,22,d)
   if(i===5){
    for(let k of [-1,1]){let w=v+k*10;oval(u,w,10,8,d);oval(u,w,9,7,a);box(u-4,w-5,2,10,0xff9b4d);box(u-6,w+7,12,2,b)}
    box(u,v+18,1,5,b)
   }else{
    let col=h?b:j<0?a:c
    oval(u,v,9,9,d);oval(u,v,7,7,col);lampBloom(u,v,14,15,col,.56);box(u-4,v-4,3,3,c)
   }
  }break
 case 8:case 9:
  if(h){oval(x,y-2,20,20,0x96514a);oval(x,y-2,16,16,0x17152b);oval(x+4,y-1,11,12,0x27192e)}
  else{box(x-18,y-19,36,36,b);box(x-16,y-17,32,32,0xfe7c30);box(x-1,y-17,3,32,d);box(x-18,y-3,36,3,d)}
  break
 case 11:
  for(let j=-2;j<3;j++){box(x-26+(j+2)*11,y-21,11,39,0x911c32);box(x-26+(j+2)*11,y-21,6,39,0xd63836);box(x-26+(j+2)*11,y+16,11,2,b)}
  break
 case 12:case 13:
  for(let j of h?[-13,13]:[0]){
   let u=x+j
   box(u-9,y-15,19,37,d);box(u-7,y-15,15,36,cyan);box(u-4,y-15,3,35,c)
   box(u-11,y-16,23,5,d);box(u-10,y-15,20,2,c)
   box(u-8,y+4,16,5,a)
  }break
 case 14:case 15:
  for(let j=0;j<6;j++){
   for(let k=0;k<4;k++){
    const u=x-26+9*j,v=y-18+k*8
    if(h)box(u,v,9,8,(j+k)%2?c:0xae2734)
    else for(let m=0;m<8;m++)box(u+((m+k*8)%9)-4,v+m,9,1,a)
   }
  }
  if(!h)for(let n=0;n<32;n++)for(let j=0;j<54;j++)p(x-26+j,y-18+n,((n+j)%15<7)?c:a)
  break
 }
}
function railStop(i,x,v,t,ox=0){
 const z=tramTales[i],[a,h]=tramSign(i,x,v),shadow=0x2c1930,j=R(311+ox)
 if(j<92||j>558)return
 const paint=[0x883139,0x3f3952,0x93463b,0x623044][(v+i)%4]
 const edge=[0xffbb70,0xdea166,0xffac77][v]
 // 站棚。招牌和人家挂出来的东西都在玻璃后，线路上的黄铜铃绳始终在玻璃前。
 box(j-92,59,192,108,0x502639)
 for(let k=-87;k<=92;k+=8){box(j+k,62,6,105,0x6b3241);box(j+k,62,1,100,0x934542)}
 box(j-88,84,177,83,shadow)
 for(let k=-82;k<91;k+=11){
  box(j+k,88,9,75,k%3?0x372238:0x442637)
 }
 box(j-98,51,198,8,shadow);box(j-96,52,194,2,edge)
 for(let k=-94;k<=94;k+=12){
  box(j+k,46,11,6,paint);box(j+k,47,11,1,0xa14843)
 }
 for(let k of [-89,14,85]){
  box(j+k-3,58,7,105,shadow);box(j+k-2,58,4,105,paint);box(j+k-2,61,1,101,edge)
 }
 const extra=langBook?11:0
 chamfer(j-61-extra,47,123+extra*2,34,3,0x201526)
 chamfer(j-60-extra,48,120+extra*2,30,2,edge)
 box(j-58-extra,50,116+extra*2,26,paint)
 center(j-56,57,112,z.stops[v],C.white,3)
 for(let q of [-50-extra,51+extra])screwAt(j+q,63)
 let u=j-36
 for(let q of [-1,1]){box(u+q*13,81,2,17,shadow);box(u+q*13,83,1,16,edge)}
 panel(u-31,93,63,55,shadow,edge,0xb66d48,0x603347);box(u-28,96,56,49,0x291b32)
 for(let n=0;n<10;n++){box(u-25+n*5,97,2,1,edge);box(u-25+n*5,142,2,1,edge)}
 tramSymbol(u,119,i,a,t)
 railFlag(j+48,119,i,h,t)
 for(let q of [-76,74]){box(j+q-2,63,4,41,shadow);oval(j+q,71,3,4,0xffe48e);lampBloom(j+q,71,18,21,0xff9227,.4)}
 box(j-95,153,190,6,shadow);box(j-95,154,190,1,edge)
}

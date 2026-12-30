// 来电、侧耳、抬头。重新画每个角度的下颌、额发、眉眼与鼻梁。耳朵和听筒跟着下颌。
function sitting(q,k){
 const slouch=q.pick===2?2:0
 const x=[116,121,125][k]+(q.id%3-1),y=[59,57,54][k]+slouch
 return {x,y,k,eyeX:x+[-10,-6,0][k],eyeY:y+[8,4,2][k],earX:x+32,earY:y+[9,5,5][k],soft:q.pick===0}
}
function stray(h){
 let {x,y,k}=h
 const u=x-k*3
 // 后脑与短发，剪翘的几撮。最远一层在肩膀后面。
 oval(x+2,y-5,40,40,da);oval(x+2,y-8,38,37,h2)
 poly(da,x-38,y-16,x-42,y+10,x-46,y+16,x-42,y+15,x-42,y+24,x-47,y+29,x-38,y+26,x-41,y+33,x-32,y+28,x-30,y+35,x-4,y+33,x+16,y+40,x+24,y+36,x+22,y+42,x+31,y+34,x+42,y+34,x+39,y+30,x+49,y+31,x+45,y+24,x+50,y+25,x+43,y+14,x+40,y-10)
 poly(h3,x+27,y+30,x+34,y+7,x+37,y+6,x+44,y+24,x+39,y+22,x+40,y+29,x+36,y+25,x+32,y+32,x+33,y+26)
 path(fly,x-38,y-9,x-41,y+14,x-46,y+16);path(fly,x-42,y+12,x-40,y+20,x-44,y+27,x-37,y+24)
 path(h4,x-34,y+6,x-35,y+17,x-39,y+24);path(h4,x-28,y+9,x-32,y+24,x-34,y+27)
 // 一只比人先回过头的鬓角
 path(h4,x+37,y-6,x+43,y+16,x+49,y+23);path(rim,x+39,y-5,x+43,y+8,x+47,y+13)
}
function faceAt(h){
 let {x,y,k,eyeX:u,eyeY:v,earX:ax,earY:ay}=h
 const cheek=0xd4634a,chin=u+[-1,-1,0][k]
 // 颈部在衣领之间。侧面的耳珠被听筒压住。
 poly(da,x-16,y+17,x+19,y+15,144,100,121,121,98,105,x-12,y+32)
 poly(shadow,x-14,y+21,x+15,y+17,141,100,122,118,100,105,x-10,y+38)
 poly(skin,x+7,y+32,x+15,y+22,x+16,y+34,133,99,113,111,106,104)
 path(nose,x+11,y+34,131,98,119,105,113,106)
 oval(ax-1,ay,8,11,da);oval(ax-1,ay,7,10,s2);oval(ax,ay,4,7,rose)
 path(nose,ax-4,ay-5,ax+2,ay-8,ax+4,ay-6)
 oval(ax-3,ay+10,3,3,0x7c3a3a);oval(ax-3,ay+9,2,2,lemon);p(ax-4,ay+8,white)
 sittingNeck(h)
 // 三枚独立的下颌。
 const l=x-31,r=x+29
 if(k===0){
  poly(da,l-3,y-20,x+11,y-24,r,y+6,r-7,y+21,x+5,y+35,chin+6,y+40,chin-3,y+40,l+10,y+34,l+2,y+23,l-3,y+13)
  poly(skin,l-2,y-19,x+9,y-22,r-2,y+5,r-8,y+20,x+4,y+33,chin+6,y+38,chin-2,y+38,l+11,y+32,l+4,y+22,l-1,y+13)
  poly(s2,x+4,y-17,r-2,y+3,r-7,y+19,x+7,y+31,chin+4,y+37,x+4,y+24,x+2,y+17,x+6,y+8)
  poly(nose,l+3,y+4,l+10,y+15,l+8,y+23,chin-4,y+35,l+12,y+32,l+4,y+22,l,y+13)
  path(white,l,y+13,l+4,y+22,l+11,y+32,chin-4,y+36)
 }else if(k===1){
  poly(da,l-2,y-20,x+11,y-27,r,y+3,r-4,y+18,x+9,y+32,chin+5,y+38,chin-6,y+38,l+3,y+21,l-2,y+10)
  poly(skin,l,y-19,x+10,y-26,r-1,y+4,r-5,y+17,x+8,y+31,chin+4,y+36,chin-5,y+36,l+4,y+20,l,y+10)
  poly(s2,x+5,y-18,r-1,y+3,r-6,y+18,x+12,y+26,x+8,y+30,chin+6,y+35,x+6,y+20,x+11,y+16)
  poly(nose,l+4,y+2,l+11,y+12,l+12,y+21,chin-6,y+33,l+5,y+20,l+1,y+10)
  path(white,l,y+11,l+4,y+20,chin-6,y+35)
 }else{
  poly(da,l,y-20,x+10,y-29,r+2,y-11,r+1,y+12,r-3,y+21,chin+8,y+35,chin+4,y+37,chin-5,y+37,l+6,y+21,l+1,y+11)
  poly(skin,l+2,y-18,x+9,y-27,r,y-10,r-1,y+12,r-5,y+20,chin+7,y+34,chin+4,y+35,chin-4,y+35,l+7,y+20,l+3,y+11)
  poly(s2,x+19,y-16,r,y-10,r-1,y+13,r-5,y+20,chin+7,y+34,chin+5,y+34,x+17,y+20,x+18,y+14,x+15,y+3)
  poly(nose,l+6,y+3,l+15,y+11,l+12,y+18,u-9,y+29,l+8,y+19,l+4,y+11)
  path(white,l+3,y+13,l+7,y+20,u-5,y+34)
 }
 poly(s2,u-18,v-12,u-11,v-8,u-10,v-5,u-6,v-8,u-1,v-2,u+3,v-7,u+10,v-7,u+17,v-4,u+21,v-16,u-3,v-24)
 // 鼻子和上唇随着正侧面改变，不移动整张脸。
 if(k===2){
  box(u-1,v+8,2,5,0xe07953);line(u-2,v+14,u+2,v+14,shadow);p(u-3,v+13,white)
  box(u-2,v+8,1,3,nose)
 }else{
  line(u-1,v+3,u-5,v+12,nose);line(u-5,v+12,u-1,v+14,shadow)
  box(u-6,v+11,2,2,lemon);line(u+1,v+11,u+2,v+13,s2)
 }
 const m=chin+1,n=y+24+(k===0?3:0)
 const smile=h.soft&&k!==0
 path(cheek,m-6,n,m-2,n-1,m+4,n,m+5,n-1)
 line(m-5,n,m+4,n,0x6b2a35)
 if(smile){line(m+4,n,m+6,n-2,0x6b2a35);p(m-6,n-1,0x6b2a35)}
 else if(k===2){box(m-3,n,6,2,0x7d2a35);p(m-5,n-1,cheek)}
 else p(m+5,n+1,0x782535)
 line(m-3,n+1,m+3,n+1,smile?0xffe38f:0xe46248)
 line(m-2,n+3,m+2,n+3,nose)
 for(let side of [-1,1])eyeAt(h,side)
}
function eyeAt(h,d){
 const {eyeX:u,eyeY:v,k,x,y,soft}=h
 const far=d<0&&k<2
 const a=u+(far?-10:d*13),b=v+(k===0?(d<0?0:-1):0)
 const w=far&&k===0?5:7
 const r=a-w,f=a+w
 const down=k===0
 const brow=soft?-7:-8
 // 外角略挑，发梢下的阴影、眼睑与小小的两点反光。
 let at=b+brow
 poly(pink,r-2,b-2,r+2,b-5,f-1,b-4,f+1,b+2,a,b+7,r,b+5)
 const pad=down?2:0
 const z=b+pad
 poly(0xffe6b1,r,z+3,r+2,z,f-2,z-1,f,z+2,f-2,b+7,r+2,b+7)
 let centerX=a+[1,-2,-d][k],centerY=b+[5,3,3][k]
 const rad=down?3:4
 oval(centerX,centerY,rad,rad,0x592633)
 oval(centerX,centerY-1,rad-1,rad-1,ink)
 box(centerX-2,centerY+2,3,1,0xbe6143)
 if(!down){box(centerX-2,centerY-2,2,2,white);p(centerX+2,centerY+1,lemon);line(centerX-1,centerY+3,centerX+1,centerY+3,0x953833)}
 else p(centerX-1,centerY-1,lemon)
 path(da,r,z+2,r+2,z,f-2,z-1,f,z+1)
 line(r+2,z-1,f-2,z-2,da);line(a+d*w,z,a+d*(w+2),z-2,hair)
 line(a+2*d,b+8,a+(w-2)*d,b+7,shadow)
 if(!far)line(a+d*4,b+10,a+d*8,b+10,0xfa7352)
 p(a+d*5,b+11,s2)
 path(h2,a-6*d,at+(k===0?2:0),a+2*d,at-1,a+7*d,at)
 line(a-6*d,at+(k===0?3:1),a+1*d,at,h2)
 if(k===2)line(a-6*d,at-1,a-3*d,at-2,h3)
}
function fringe(h){
 const {x,y,k,eyeX:u,eyeY:v}=h
 poly(hair,x-40,y-9,x-36,y-26,x-23,y-39,x-9,y-45,x+8,y-45,x+24,y-39,x+35,y-27,x+41,y-10,x+39,y+11,x+34,y+7,x+32,y+18,x+27,y+9,x+25,y+20,x+21,y+3,x+19,y-10,u+16,v-14,u+20,v-9,u+10,v-13,u+4,v-20,u+4,v-11,u-3,v-15,u-9,v-20,u-7,v-12,u-12,v-15,u-18,v-10,u-16,v-18,x-27,y-9,x-30,y+1,x-33,y-2,x-33,y+14,x-36,y+7,x-40,y+15)
 poly(h2,x-38,y-18,x-29,y-32,x-14,y-41,x+6,y-43,x+19,y-39,x+31,y-28,x+39,y-8,x+33,y-11,x+35,y-3,x+24,y-9,x+19,y-16,u+17,v-18,u+13,v-18,u+6,v-23,u+1,v-17,u-10,v-25,u-9,v-17,x-25,y-16,x-33,y-5,x-31,y-13,x-38,y-8)
 poly(h3,x-32,y-26,x-24,y-35,x-13,y-39,x+2,y-40,x+17,y-35,x+23,y-31,x+8,y-33,x+11,y-27,x+4,y-30,x-6,y-30,x-2,y-24,x-14,y-29,x-15,y-25,x-23,y-26,x-30,y-19)
 poly(h4,x-27,y-30,x-20,y-36,x-5,y-38,x-12,y-34,x-8,y-33,x-20,y-32,x-19,y-29)
 path(red,x-35,y-26,x-28,y-33,x-19,y-39,x-10,y-43)
 path(nose,x-36,y-21,x-32,y-30,x-21,y-39,x-8,y-44,x+6,y-44,x+15,y-41)
 path(h4,x+6,y-38,x+15,y-33,x+21,y-23,x+22,y-19)
 path(rim,x+12,y-43,x+24,y-38,x+33,y-28,x+39,y-15)
 path(fly,x-37,y-21,x-39,y-3,x-38,y+9)
 path(h3,u-11,v-27,u-3,v-19,u+2,v-12)
 path(hair,u-14,v-29,u-22,v-18,u-26,v-8,u-25,v+3)
 path(hair,x-35,y+1,x-33,y+12,x-39,y+21,x-32,y+19,x-35,y+24,x-26,y+19)
 poly(hair,x-34,y,x-32,y+10,x-38,y+21,x-34,y+20,x-39,y+29,x-29,y+26,x-32,y+31,x-25,y+29,x-17,y+32,x-24,y+20)
 path(h3,x-32,y+9,x-33,y+19,x-36,y+23,x-31,y+22,x-33,y+27)
 path(h4,x-31,y+21,x-27,y+26,x-22,y+26)
 path(fly,x-38,y+16,x-41,y+23,x-38,y+21,x-40,y+26)
 path(h2,x-27,y+7,x-26,y+16,x-23,y+19)
 path(hair,x-7,y-39,x-14,y-48,x-21,y-49,x-25,y-44)
 path(fly,x-7,y-40,x-14,y-47,x-18,y-48)
 path(hair,x-15,y-41,x-20,y-47,x-26,y-46,x-29,y-41)
 // 两枚橘红的发夹。
 for(let a of [0,6]){
  let t=x+17+a/2,b=y-23+a
  line(t,b-1,t+13,b+5,da);line(t,b+2,t+13,b+8,da)
  line(t,b,t+13,b+6,red);line(t,b+1,t+13,b+7,cloth)
  line(t+7,b+3,t+12,b+5,lemon);p(t+1,b,white)
 }
}

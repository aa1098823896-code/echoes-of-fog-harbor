// 远处楼顶也属于窗外。先画在天色和水面之间，再由窗框、雾、雨和走到窗前的人遮挡。
function clothesAcross(t,L,rock,shadow,light,red){
 const top=57,hue=mix(shadow,rock,.42)
 box(128,top,27,8,hue);box(127,top-1,28,2,rock);box(146,54,10,11,rock)
 box(130,58,1,7,rock);box(128,65,29,1,mix(rock,light,.28))
 for(let j=0;j<4;j++)box(133+j*5,60,3,3,j===2&&L.day<.35?0xffb05a:rock)
 box(130,47,1,11,rock);box(152,45,1,12,rock)
 const f=mod(L.h*60+5,32),raise=ramp(f,7,8)-ramp(f,9.8,11.7)
 line(130,48,152,49,hue)
 for(let j=0;j<3;j++){
  if(j===2&&f>=9&&f<27)continue
  let u=132+j*5,h=R(sin(f*PI/2+j)),col=[light,red,light][j]
  box(u,49,4,j===1?3:5,col);box(u+h,53,3,1,col);p(u+1,48,rock)
 }
 const x=147-R(2*raise)
 box(x,48,2,2,rock);box(x,50,2,6,rock);line(x+1,53,x+2,56,hue)
 line(x,51,144,52-R(4*raise),rock);p(144,52-R(4*raise),light)
 if(f>=9&&f<14)box(143,53-R(4*raise),2,3,light)
}
function notesOnIce(S){
 if(S.cold>.01)return
 box(234,96,11,8,0xf4dca0);box(235,97,9,2,0xb85c45)
 for(let i=0;i<3;i++)box(235,100+i,6+i%2*2,1,i%2?0xf7cd90:0x754957)
 box(240,101,8,6,0xf2dfaa);box(241,102,6,1,0x5183a3);p(244,100,0xdda646)
 for(let n of [242,245]){box(n,104,2,1,0x6c4953);box(n,106,2,1,0x6c4953)}
 box(234,94,3,3,0xb74939);p(234,94,0xff995e)
}

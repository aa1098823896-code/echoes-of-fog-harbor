// 三块原格画板各自画月面与近地的雾；入参全为当天本地时刻，回看时不接触玩家时钟。
function paintMoon(x,y,r,L,c,a=1){
 const f=L.phase??.49,edge=cos(TAU*f),v=f<.5?1:-1
 x=R(x);y=R(y);r=R(r)
 const muted=a*(1-.61*(L.clouds||0))*(1-.82*(L.rain||0))
 if(muted<.06||edge>.984)return
 for(let j=-r;j<=r;j++){
  const e=sqrt((r+.29)**2-j*j)
  for(let i=-floor(e);i<=floor(e);i++){
   if(v*i<e*edge)continue
   const tone=mix(c,0xbcabd0,(((i+1)**2+(j-2)**2<r*.51||((i-r*.5)**2+(j+2)**2<r*.33))&&r>4)?.18:0)
   p(x+i,y+j,mix(board[x+i+(y+j)*W],tone,muted))
  }
 }
}
function seaFog(x,y,w,h,L,t,soft=.94){
 if(!L.fog||h<2)return
 const c=mix(0x777698,0xe5e1d4,L.day),nx=L.wind*t*.39
 for(let j=max(clip[1],y);j<min(y+h,clip[3]);j++){
  const d=(j-y)/h,b=sin(d*PI),a=L.fog*(.12+.56*b*b)*soft
  for(let i=max(clip[0],x);i<min(x+w,clip[2]);i++){
   let n=j*W+i
   board[n]=mix(board[n],c,a)
  }
 }
 for(let k=0;k<31;k++){
  const a=x+mod(R(87.75*k+nx*(.8+.15*(k%3))),w+57)-49,b=y+R(mod(k*31.6,h*.64)+.18*h),m=13+((17*k)%38)
  if(b<clip[1]||b>=clip[3])continue
  for(let i=max(x,a,clip[0]);i<min(clip[2],x+w,a+m);i++){
   const n=i+b*W
   board[n]=mix(board[n],c,.31*soft*L.fog*sin((i-a)*PI/m))
  }
 }
}

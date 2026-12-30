'use strict';
// 画笔仅向原生格子写 RGB 色，不经过路径光栅器。
const W=250,H=173,N=W*H,frame=new Uint32Array(N),out=new Uint32Array(N);
let board=frame,clip=[0,0,W,H],seed=35;
const {sin,cos,PI,abs,floor,round:R,max,min,sqrt,atan2,hypot,pow}=Math,TAU=PI*2;
const sat=v=>max(0,min(1,v)),lerp=(a,b,t)=>a+(b-a)*t,ease=x=>(x=sat(x),x*x*(3-2*x)),ramp=(x,a,b)=>ease((x-a)/(b-a)),mod=(n,d)=>(n%d+d)%d;
function rng(){return ((seed=Math.imul(1664525,seed)+1013904223)>>>0)/4294967296}
function ri(a,b){return a+floor(rng()*(b-a+1))}
function pick(a){return a[floor(rng()*a.length)]}
function rgb(r,g,b){return (min(255,max(0,r))<<16)|(min(255,max(0,g))<<8)|min(255,max(0,b))}
function mix(a,b,f){f=sat(f);return (lerp(a>>16,b>>16,f)<<16)|(lerp(a>>8&255,b>>8&255,f)<<8)|lerp(a&255,b&255,f)}
function windowTo(x=0,y=0,w=W,h=H){clip=[x,y,x+w,y+h]}
function p(x,y,c){x=R(x);y=R(y);if(x>=clip[0]&&x<clip[2]&&y>=clip[1]&&y<clip[3])board[x+y*W]=c}
function box(x,y,w,h,c){
 const x0=R(x),y0=R(y),l=max(clip[0],x0),r=min(clip[2],x0+R(w)),t=max(clip[1],y0),b=min(clip[3],y0+R(h))
 if(l>=r||t>=b)return
 // 背景一次铺完。文字和小物件的短横线直接落格，省掉对每一行的填充调用。
 const span=r-l,stop=b*W+l
 if(span===W&&l===0&&Number.isInteger(b)){board.fill(c,t*W,b*W);return}
 if(span<=12&&l>=0&&Number.isInteger(l)&&Number.isInteger(t)&&Number.isInteger(r)){
  for(let i=t*W+l;i<stop;i+=W)for(let k=i;k<i+span;k++)board[k]=c
 }else for(let i=t*W+l;i<stop;i+=W)board.fill(c,i,i+span)
}
function line(x,y,u,v,c){x=R(x);y=R(y);u=R(u);v=R(v);let n=max(1,abs(u-x),abs(v-y));for(let i=0;i<=n;i++)p(x+(u-x)*i/n,y+(v-y)*i/n,c)}
function path(c,...a){for(let i=2;i<a.length;i+=2)line(a[i-2],a[i-1],a[i],a[i+1],c)}
function oval(x,y,w,h,c){x=R(x);y=R(y);w=R(w);h=R(h);for(let j=-h;j<=h;j++){let a=R(w*sqrt(1-(j/(h+.3))**2));box(x-a,y+j,2*a+1,1,c)}}
function poly(c,...xy){let n=xy.length,t=H,b=0;for(let i=0;i<n;i++){xy[i]=R(xy[i]);if(i%2){t=min(t,xy[i]);b=max(b,xy[i])}}
 for(let y=max(0,t);y<=min(H-1,b);y++){let v=[];for(let i=0;i<n;i+=2){let j=(i+2)%n,a=xy[i+1],d=xy[j+1];if((a<=y&&d>y)||(a>y&&d<=y))v.push(R(xy[i]+(xy[j]-xy[i])*(y-a)/(d-a)))}
 v.sort((a,b)=>a-b);for(let k=0;k<v.length;k+=2)box(v[k],y,v[k+1]-v[k]+1,1,c)}
 for(let i=0;i<n;i+=2)line(xy[i],xy[i+1],xy[(i+2)%n],xy[(i+3)%n],c)
}
function stamp(x,y,data,pal,dir=1){for(let j=0;j<data.length;j++)for(let i=0;i<data[j].length;i++){const k=data[j][i];if(k!=='.')p(x+i*dir,y+j,pal[k])}}
function panel(x,y,w,h,edge,lit,fill,shade){box(x,y,w,h,edge);box(x+1,y+1,w-2,h-2,shade);box(x+1,y+1,w-3,h-3,lit);box(x+2,y+2,w-4,h-4,fill)}
function beam(x,y,w,h,shade,a,b,c){box(x,y,w,h,shade);box(x,y,w,h-1,a);box(x,y,w,1,c);for(let i=0;i<w*.45;i++){let m=ri(0,w-3);box(x+m,y+ri(1,h-2),min(w-m,ri(1,9)),1,b)}}
const ink=0x191929,nightInk=0x131629,plum=0x392538,wood=0x744039,honey=0xba6743,gold=0xedac61,cream=0xffe4a0,sea=0x23505a;
function gradient(keys,t){for(let i=1;i<keys.length;i++){if(t<=keys[i][0])return mix(keys[i-1][1],keys[i][1],(t-keys[i-1][0])/(keys[i][0]-keys[i-1][0]))}return keys[keys.length-1][1]}

// 四窗和侧窗各用自己的点阵，复用主镜头的动作节拍。
function tinyThing(h,x,y,face,head,feet,d,q){
 const {L,light,ivory,red,big,plank}=q
 const {c,u,z,s}=h,k=L(4,2),n=L(2,1),navy=0x2b1e3b,blue=0x5993b3
 const paper=(v=ivory,w=k,mark=red)=>{
  box(x-w+1,y-k,w*2+1,k+3,navy);box(x-w+2,y-k+1,w*2-1,k+1,v)
  box(x-w+3,y-k+2,w,1,mark)
 }
 const twig=(col)=>line(x,y,x+k*d,y-k,col)
 const dial=(col=light)=>{oval(x,y-1,k,k,navy);oval(x,y-1,k-1,k-1,col);p(x,y-1,ivory)}
 const gull=(a,b,w=d)=>{
  oval(a,b,k,n,ivory);oval(a+w*(k-1),b-1,n,n,ivory)
  line(a,b,a-w*k,b-1-R(n*sin(u*9)),blue);p(a+w*k,b-1,navy)
 }
 switch(c){
  case 1:line(x,y,x+3*d,y+k,plank);gull(x+4*d,y+k);break
  case 2:twig(ivory);box(x-1,y,4,n,blue);break
  case 3:paper(ivory,k+1);box(x-2,y+k-3,k,1,red);break
  case 4:paper(ivory,k,blue);break
  case 5:dial(light);break
  case 6:line(x,y,x+d*k,y+2*k,navy);dial(navy);break
  case 7:paper(red,k,light);break
  case 8:box(x,y,n,Math.max(2,feet-y),red);for(let i=y;i<feet;i+=3)p(x,i,ivory);break
  case 9:case 27:oval(x,y,k,n,ivory);twig(plank);break
  case 10:oval(x,y+2,k,1,ivory);if(u>2&&u<8){oval(x+d*2,feet-2,k,n+1,navy);box(x+d*2-1,feet-3,2,1,light)}break
  case 11:paper(plank,k+1,light);for(let i=-2;i<3;i+=2)box(x+i,y-k+1,1,k,light);break
  case 12:for(let i=0;i<4;i++)box(x+i*d*n,y-k+i%2,n,k+2,[blue,ivory,red,light][i]);break
  case 13:dial(ivory);line(x,y,x+n,y-n,navy);break
  case 14:box(x-1,y-k,n+1,k,red);box(x-n,y,k,1,navy);break
  case 15:line(x,y,x-k*d,feet-n,navy);box(x-1,y-1,k,n,red);break
  case 16:{
   if(u<4.2){paper(ivory);break}
   let a=x+d*k,b=y-k-1
   line(x,y,a,b,plank)
   for(let i=0;i<4;i++){let t=u*4+i*PI/2;line(a,b,a+cos(t)*k,b+sin(t)*k,i%2?red:blue)}p(a,b,light);break
  }
  case 17:box(x-n,y-1,k+1,k+3,ivory);box(x-n,y+k,k+1,1,blue);break
  case 18:{let t=ramp(u,5.15,9.4);gull(x+R(d*t*q.w*.71),y-n-R(t*q.h*.63));break}
  case 19:paper(blue,k,ivory);box(x+1,y-n,n,n,red);break
  case 20:oval(x,y+n,k,k+1,light);oval(x,y+n,k-1,k,blue);break
  case 21:oval(face-d*k,head+L(11,6),k+1,k+2,red);oval(face-d*k,head+L(11,6),k,k+1,light);twig(light);break
  case 22:line(x,y,x,y+k,ivory);box(x-1,y+k,3,4,red);box(x-1,y+k-1,3,n,ivory);break
  case 23:case 26:case 31:case 38:paper(c===38?blue:ivory,k+1,c===38?ivory:blue);break
  case 24:paper(ivory,k+1);box(x-n,y-n,1,n+1,blue);p(x+n,y,red);break
  case 25:paper(plank,k,navy);break
  case 28:case 35:case 41:paper();break
  case 29:paper(plank,k,ivory);box(x,y-k,1,k+1,ivory);break
  case 30:line(x,y,x+d*k,y+k,ivory);oval(x+d*k,y+k,n+1,n,red);break
  case 32:case 40:twig(navy);oval(x+d*k,y-k,n+1,n+1,navy);p(x+d*k,y-k,ivory);break
  case 33:if(u>1.7&&u<8.4)gull(x,y-n,-d);break
  case 34:paper(red,k+1,navy);line(x+k,y-k,x+k,y-k*2,ivory);break
  case 36:twig(blue);p(x+k*d,y+R(mod(u*4,6)),ivory);break
  case 37:box(x,y,k,1,blue);break
  case 39:box(x-n,y-1,k,k,red);line(x,y,x,y-k,plank);oval(x,y-k,n,n,light);break
  case 42:line(face,head,x+d*n,y,0xffbd86);break
  case 43:paper(navy,k+1,light);for(let i=-n;i<=n;i+=n)p(x+i,y,red);break
  case 44:box(face-k-1,head-k,k*2+3,n,red);break
  case 45:box(x,y-k,n,k,red);if(u<6.6)oval(x,y-k-2,1,2,light);break
  case 46:twig(light);line(x,y+2,x+k*d,y-k+1,ivory);break
  case 47:box(x-1,y-n,3,k+1,navy);p(x,y-n,ivory);break
 }
}

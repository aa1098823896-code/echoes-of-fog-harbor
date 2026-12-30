// 每次转接会真的在现场留下一样东西。近景在焦点道具前绘制，墙上物件先于演员绘制。
// 可回访的两帧共用演员姿势和同一时刻的光照，只切换这位委托人的后果。
const remnants=[]
function residue(c,r,words,draw,behind=true){
 const notes=words.split('|')
 const rects=Array.isArray(r[0])?r:[r,r,r]
 if(remnants[c]||notes.length!==3||rects.length!==3||rects.some(([x,y,w,h])=>x<0||y<0||x+w>250||y+h>173))throw Error('回访位置 '+c)
 remnants[c]={rects,notes,draw,behind}
}
function leaveTrace(s){
 if(s.response<0||!s.change)return
 const old=seed
 seed=5442+s.c*290+s.response
 s.change.draw(s,s.response)
 seed=old
}
const sunsetRed=0xd3352b,letterIvory=0xffdfb8,postBlue=0x3f658e
function ribbonFlag(x,y,w,text,outer=0x722635,col=cream){
 panel(x,y,w,20,ink,mix(outer,putty,.5),outer,plum)
 signage(x+R((w-twZH(text))/2),y+4,text,col)
 for(let u of [x+3,x+w-4]){p(u,y+3,copper);p(u,y+16,copper)}
}
function docketAt(x,y,w,h,n=0,c=letterIvory){
 box(x+1,y+2,w,h,0x4c2c35);box(x,y,w,h,c);box(x+1,y+1,w-2,1,0xfff1cf)
 if(n===2)box(x+1,y+3,w-2,2,postBlue)
 else box(x+3,y+3,w-6,2,n?wood:sunsetRed)
 for(let i=0;i<h-8;i+=3){
  let a=y+i+7
  box(x+3,a,ri(3,w-6),1,i===6?0xc26a51:0x85514d)
  if(n===1)box(x+w-5,a,2,1,sunsetRed)
 }
 if(n===0){box(x+w-8,y+h-7,6,6,sunsetRed);box(x+w-7,y+h-6,4,4,c);p(x+w-5,y+h-5,wood)}
 if(n===3)for(let i=2;i<w-3;i+=2)box(x+i,y+h-8,ri(1,2),6,ink)
 box(x+R(w/2),y-1,2,3,0xae3526)
}
function keepsake(k,x,y){drawThing({sprite:k,x,y},1,0,0)}
function notchesAt(x,y,n,c=cream){
 for(let i=0;i<n;i++){
  let a=x+floor(i/5)*11
  if(i%5===4)line(a-1,y+6,a+7,y,c)
  else line(a+i%5*2,y,a+i%5*2,y+6,c)
 }
}
function coinsAt(x,y,n,authentic=1){
 for(let j=0;j<n;j++){
  let a=x+(j%4)*9+floor(j/4)*3,b=y-floor(j/4)*4
  oval(a,b+1,5,2,ink);oval(a,b,5,2,j===authentic?gold:0xa69995)
  box(a-3,b-1,6,1,j===authentic?cream:0xd4c8bb);box(a,b,2,1,plum)
 }
}
function handAt(x,y,c,d=1){
 oval(x,y,5,5,c);box(x-2,y+3,5,4,c)
 for(let j=0;j<4;j++){let a=[4,7,8,6][j];box(x-4+j*3,y-3-a,2,a+3,c)}
 path(c,x-3*d,y,x-7*d,y-5,x-8*d,y-5,x-5*d,y+1,x-4*d,y+1)
}
function littleKey(x,y){
 oval(x,y,4,4,ink);oval(x,y,3,3,gold);oval(x,y,1,1,plum)
 box(x-2,y+3,4,12,ink);box(x-1,y+3,2,12,gold)
 for(let a of [10,13])box(x+1,y+a,3,2,cream)
 box(x-2,y-3,3,1,cream);box(x-1,y+6,1,7,0xffdd86)
}
function footgear(x,y,c,d=1){
 oval(x+4*d,y+1,10,2,ink)
 poly(ink,x-5*d,y-9,x+3*d,y-8,x+5*d,y-5,x+12*d,y-4,x+14*d,y-2,x+13*d,y+1,x-5*d,y+1)
 poly(c,x-4*d,y-8,x+2*d,y-7,x+4*d,y-4,x+11*d,y-3,x+13*d,y-1,x-4*d,y-1)
 box(x-4,y-9,7,2,ink);box(x-2,y-9,4,1,putty)
 for(let j=0;j<2;j++)box(x+(3+j*2)*d,y-6+j,1,3,cream)
 box(x+4*d-8,y,18,1,0xefbc89)
}
function littleBall(x,y,r,c=letterIvory){
 oval(x,y+1,r+1,r,plum);oval(x,y,r,r,c);oval(x,y,2,2,ink)
 for(let i=0;i<5;i++){
  let a=i*TAU/5-.33
  line(x,y,x+(r-1)*cos(a),y+(r-1)*sin(a),wood);oval(x+r*.93*cos(a),y+r*.93*sin(a),2,1,plum)
 }
}
function swayingLamp(x,y,t,l){
 box(x,0,2,y,ink)
 flashLight(x,y,l)
 if(l)spotlight(x,y-8,32,32,0xffaa44,ui.dim?.28:.3+.1*sin(t))
}
function seastarAt(x,y,c,r=8){
 let a=[]
 for(let j=0;j<10;j++){let k=TAU*j/10-1.57,l=(j%2?.46:1)*r;a.push(x+cos(k)*l,y+sin(k)*l)}
 poly(c,...a);oval(x,y,2,2,cream)
}
function telephoneAt(x,y,c,d=0){
 panel(x-11,y-9,23,11,ink,putty,c,plum)
 oval(x,y-4,4,4,plum);oval(x,y-5,3,3,cream);oval(x,y-5,1,1,wood)
 let a=y-13-d
 box(x-10,a,21,3,ink);box(x-9,a,19,2,c)
 for(let v of [-11,6]){
  box(x+v,a,6,5,ink);box(x+v+1,a+1,4,3,c);box(x+v+1,a,4,1,putty)
 }
 path(ink,x-9,a+3,x-14,a+6,x-15,y-1,x-14,y+2,x-9,y+2)
}
function paperBoatAt(x,y,c){
 poly(ink,x-15,y-8,x+15,y-9,x+9,y+1,x-9,y+1)
 poly(c,x-14,y-7,x+14,y-8,x+9,y,x-9,y)
 poly(mix(c,ink,.26),x-7,y-7,x+1,y-14,x+8,y-6)
 poly(c,x-6,y-7,x+1,y-14,x,y-5)
 path(0x965241,x-13,y-7,x,y-4,x+13,y-8)
}
function dishOfRice(x,y,t){
 kitchenBowl(x,y);oval(x,y-9,7,3,putty)
 for(let n=0;n<14;n++)box(x+ri(-5,4),y+ri(-11,-8),2,1,pick([0xe8ab6e,cream,0xfff1db]))
 steamAt(x-4,y-10,t,2)
}
function paperGears(x,y,n){
 for(let j=0;j<n;j++){
  let u=x+(j%4)*10,v=y-floor(j/4)*9
  oval(u,v,5,5,plum);oval(u,v,4,4,copper);oval(u,v,3,3,wood);oval(u,v,2,2,gold);p(u,v,ink)
  path(cream,u-3,v,u-2,v-3,u,v-4,u+2,v-3)
 }
}
function handsetWire(x,y,u,v,c){
 shortCord(x,y,u,v,7,ink);shortCord(x,y-1,u,v-1,7,c)
}


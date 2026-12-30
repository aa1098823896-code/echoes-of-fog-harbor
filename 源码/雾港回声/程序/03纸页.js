// 纸张、灯影和机械零件。重用纸张材质，不重用整页布局。
function deskWood(){
 seed=45
 for(let i=-41;i<H;i+=39){
  let u=pick([0x5f3431,0x613834,0x674136,0x663834,0x683e33])
  box(0,i,W,39,0x2b1821);box(0,i+1,W,37,u);box(0,i+2,W,1,mix(u,0xff9161,.23))
  for(let j=0;j<290;j++){
   let x=ri(-38,475),y=ri(i+2,i+36)
   let c=mix(u,pick([0x321728,0xff9961]),rng()*.15)
   box(x,y,ri(2,48),1,c);p(x-1,y-1,c)
  }
  let x=ri(13,451)
  for(let a=0;a<8;a++)oval(x,i+10,17-2*a,7-a,a%2?u:mix(u,ink,.18))
 }
 for(let i=0;i<H;i++)for(let j=0;j<W;j++){
  let q=i*W+j
  let dark=.16+.52*(1-bloom(j,i,375,106,376,286))
  frame[q]=mix(frame[q],0x0a0918,dark)
 }
}
function sheetOf(x,y,w,h,col=P.paper,k=0){
 seed=x*1459+y*441+k*31
 box(x+4,y+5,w,h,0x231620);box(x-1,y,w+2,h+1,0x86523e)
 box(x,y,w,h,col);box(x,y,w,1,mix(col,0xfffee0,.61))
 box(x+w-1,y,1,h,mix(col,P.faint,.4))
 for(let a=0;a<floor(w*h/108);a++){
  let u=ri(x+1,x+w-3),v=ri(y+1,y+h-2)
  box(u,v,ri(1,2),1,mix(col,0x935234,.035+rng()*.09))
 }
 for(let i=0;i<h;i+=6){p(x,y+i,mix(col,P.faint,rng()*.52));p(x+w-2,y+i,mix(col,P.ink,rng()*.21))}
}
function tapeOn(x,y,w=33,c=0xeec683){
 for(let j=0;j<w;j++){
  let dy=R(j*.102),h=abs(j-w/2)>w/2-2?(j%2?7:5):8
  for(let k=0;k<h;k++)glaze(j+x,y+dy+k,c,.58)
  p(j+x,y+dy+1,mix(read(j+x,y+dy+1),0xffe3b8,.39))
 }
}
function stampMark(x,y,label,col=P.mark){
 const w=tw(label)+12
 outline(x,y,w,20,col);outline(x+2,y+2,w-4,16,col)
 type(x+6,y+4,label,col)
 for(let i=0;i<7;i++)glaze(x+mod(x+12*i,w),y+mod(i*9,19),P.paper,.66)
}
function photoClip(x,y,c,d,m,w=81,h=48,focus=null,bounded=false){
 const shot=studio.drawCamera(c,d,m)
 let r=focus===null?null:shot.objects.find(o=>o.q.id===focus)?.r
 let a=clamp(0,r?R(r[0]+r[2]/2-w/2):R((shot.cast.find(a=>(a.person??a.i)===c)?.x??125)-w/2),250-w)
 let b=clamp(0,r?R(r[1]+r[3]/2-h/2):R((shot.shade&&!shot.shade.pass?70:100)-h/2),173-h)
 box(x-2,y-2,w+4,h+4,0x291c2a);blit(shot.image,250,x,y,w,h,a,b)
 if(r){
  const left=r[0]-a-1,top=r[1]-b-1
  if(!bounded)corners(x+left,y+top,r[2]+2,r[3]+2,0xffca6b,3)
  else{
   const u=max(0,left),v=max(0,top)
   corners(x+u,y+v,min(w,left+r[2]+2)-u,min(h,top+r[3]+2)-v,0xffca6b,3)
  }
 }
}
function mugShot(i,x,y){
 blit(studio.face(i),66,x,y,66,76)
}
function tag(x,y,s,col=P.coffee){
 let w=tw(s)+9
 box(x,y,w,15,col);type(x+4,y+1,s,0xffe6bc)
}
function leaveX(x=431,y=10,color=0xa6312a,id='back',fn=back){
 let hot=hit(id,x,y,24,22,'合上　Esc',fn)
 box(x+1,y+1,22,20,hot?0x24182b:color)
 for(let i=-1;i<1;i++){
  line(x+8+i,y+7,x+16+i,y+15,P.light)
  line(x+16+i,y+7,x+8+i,y+15,P.light)
 }
}
function toWatch(){
 if(!g||ui.inMenu)return go('title')
 if(g.end)return go('ending')
 if(g.report)return go(g.report.critical&&!g.report.saved?'notice':'report',{},true)
 if(g.final)return go('last',{stage:0},true)
 ui.review=null;ui.playing=false;go('watch')
}
function watchCorner(){
 const hot=hit('home',1,85,24,82,'回到现场',toWatch)
 box(3,91,21,70,hot?C.gold:0x171222)
 let c=hot?C.black:C.light
 icon('eye',7,99,c);type(7,117,'返',c);type(7,133,'回',c)
}
function slip(title,number='',dark=false){
 deskWood()
 const paper=dark?0xd6bc94:0xf3dbb1
 sheetOf(35,11,411,242,0xb98155);sheetOf(31,15,415,241,paper)
 box(36,16,2,238,0xde9e7f);box(39,16,1,238,0xecab82)
 for(let j of [43,114,213]){
  oval(38,j,3,3,0xf9e2c1);oval(38,j-1,3,3,0x47242e)
 }
 type(52,28,title,P.ink,1,number?350-tw(cut(number,204)):351)
 if(number)right(410,28,cut(number,204),P.coffee)
 box(51,45,379,2,P.ink);box(51,48,379,1,P.coffee)
 leaveX(425,14)
 if(g&&!ui.inMenu)watchCorner()
}
function ledgerBook(){
 deskWood()
 chamfer(24,21,433,234,6,0x180f1d);chamfer(23,19,433,233,6,0x542331)
 outline(28,23,422,224,0xb65c3b);outline(30,25,418,220,0x351c25)
 for(let i=0;i<3;i++){
  let y=15+i*3
  box(36-i*2,y,409+i*4,224,mix(0xc08962,0x603630,.32*i))
  box(36-i*2,y,407+i*4,223,0xe3c291)
 }
 sheetOf(32,22,206,220,P.paper,1)
 sheetOf(239,22,207,220,P.light,2)
 for(let x=221;x<251;x++){
  let a=.14*bloom(x,117,237,117,23,350)+.25*bloom(x,110,237,110,7,400)
  if(x<239)a+=.04
  shadeBox(x,23,1,219,P.coffee,a)
 }
 for(let j=0;j<10;j++){
  let y=34+j*21
  for(let x of [231,246]){oval(x,y,3,3,0xcca27a);oval(x,y-1,2,2,0x391e2e)}
  box(230,y-2,18,5,0x431e26);box(230,y-2,18,4,0x966044);box(231,y-2,14,1,0xffddb4)
  box(231,y,14,1,0xd5b07e)
 }
 box(418,231,13,21,0x702337);box(420,231,9,19,0xc44127)
 poly(0x672333,421,249,425,245,428,249)
}
function paperTabs(items,id,on,x=34){
 let j=x
 const widths=items.map(([,s])=>tw(s)+18),space=427-x
 if(langBook&&sum(widths)>space){
  for(let i=0;i<items.length;i++)widths[i]=locWidth(lineString(items[i][1]),true)+5
  while(sum(widths)>space)widths[widths.indexOf(max(...widths))]--
  for(let i=0;sum(widths)+1<=space;i++)widths[i%widths.length]++
 }
 for(let [n,s] of items){
  const w=widths.shift(),h=hit('tab-'+n,j,3,w-2,18,s,()=>on(n))
  let c=id===n?P.paper:h?C.gold:0x9d6a51
  box(j,6,w-2,16,c);box(j+2,4,w-6,4,c);center(j,7,w-2,s,id===n||h?P.ink:0xffe5ba)
  if(id===n)box(j+8,20,w-18,2,P.mark)
  j+=w
 }
}
function pencil(x,y,w,label,tail,run,id,highlight=false,c=P.ink,h=20){
 let hot=hit(id,x,y,w,h,label+(tail?'　'+tail:''),run)
 if(hot||highlight)box(x,y,w,h,hot?0xeab576:0xefd09c)
 if(langBook&&tail)langPair(x+3,y+floor((h-12)/2),w-7,label,tail,hot?P.mark:c,hot?P.ink:P.coffee)
 else{
 let left=w-(tail?tw(tail)+12:5)
 type(x+3,y+floor((h-12)/2),cut(label,left),hot?P.mark:c)
 if(tail)right(x+w-4,y+floor((h-12)/2),tail,hot?P.ink:P.coffee)
 }
 dotted(x+1,y+h-1,w-2,0xba906f)
 return hot
}
function turnPages(n,per,x,y,s=ui.s,fg=P.coffee){
 let pages=max(1,Math.ceil(n/per))
 s.pg=clamp(0,s.pg||0,pages-1)
 if(pages>1){
  key('prev',x,y,24,18,'<',s.pg?()=>s.pg--:null,'paper','上一页')
  center(x+26,y+3,42,(s.pg+1)+'/'+pages,fg)
  key('next',x+70,y,24,18,'>',s.pg<pages-1?()=>s.pg++:null,'paper','下一页')
 }
 return s.pg*per
}
function lined(x,y,w,n,step=16,color=0xd8b685){
 for(let i=0;i<n;i++)box(x,y+i*step,w,1,color)
}
function spiralAt(x,y,h){
 for(let i=0;i<h;i+=12){box(x,y+i,4,4,0x69403b);box(x-5,y+i,10,2,ink);box(x-5,y+i,9,1,0xffedbc)}
}


// 原通风孔位改为放大镜拨键。细看和三扇副窗共用一块玻璃，底片只裁剪。尊重停录、回看与访客顺序。
function sightButton(){
 const [x,y,w,h]=layout.桌面.细看
 const hot=ui.on&&(ui.focus==='scan'||!ui.focus&&inBox([x,y,w,h],ui.mx,ui.my))
 const lit=ui.on&&ui.inspect
 const key=lit?0xe79f50:hot?0xe5b790:0x80616a
 const fg=hot||lit?0x472335:0xffdc98
 panel(x+1,y+1,w-2,h-1,0x241428,lit?0x563132:0xc48c68,lit?0xe9b75c:key,lit?0xffd988:0x392135)
 oval(x+9,y+6,4,4,fg);oval(x+9,y+6,3,3,lit?0xf0b95e:0x37263b)
 line(x+11,y+9,x+14,y+12,fg);line(x+12,y+9,x+15,y+12,fg)
 p(x+8,y+5,hot||lit?0xffeecc:0xa58f91)
}
function switchInspect(){
 ui.inspect=!ui.inspect
 ui.focus='';ui.note=''
 if(ui.inspect){ui.quad=false;ui.side=null;ui.playing=false;ui.intro=null}
 fx('tick',.045)
}
function detailStrip(s){
 const [x,y,w,h]=layout.矩形.线路
 const {c,d,m}=s,base=areaBase(d)
 const linen=0xffdda1,sepia=0xd7a974,shade=0x231725,red=0x8b2721
 box(x,y,w,h,shade);box(x,y,w,17,0x582d35)
 type(x+4,y+2,'细看',linen)
 const seal=s.shade&&!s.shade.pass
 if(!seal){
  let seen=detailsOf(c).filter((_,i)=>inspectedAt(c,i)).length
  type(x+35,y+2,seen+' / 3',C.white)
 }
 if(hit('closeScan',x+72,y,21,17,'收起细看',switchInspect))box(x+72,y,21,17,0xb33f2a)
 for(let k of [0,1]){
  line(x+79+k,y+5,x+86+k,y+12,linen);line(x+86+k,y+5,x+79+k,y+12,linen)
 }
 if(!seal){
  const [cx,cy]=cameraBox
  for(let [i,[a,b,r,l,label]] of detailsOf(c).entries()){
   let top=y+18+i*43
   let u=clamp(0,floor(a+r/2)-42,165),v=clamp(0,floor(b+l/2)-12,149)
   const seen=inspectedAt(c,i)
   let hot=hit('detail'+i,x,top,w,42,'细看　'+label,()=>inspectCorner(c,i,d,m),'object')
   let source=targetAt()?.id==='look'+i||ui.focus==='look'+i
   const on=hot||source
   box(x,top,w,42,on?linen:0x3c2d3c)
   box(x,top+1,w,26,shade);blit(s.image,250,x+4,top+2,85,24,u,v)
   for(let j=0;j<5;j++)for(let a of [1,90])box(x+a,top+3+j*5,2,3,on?sepia:0x926064)
   if(on){corners(cx+a,cy+b,r,l,0xffcf61,6);corners(x+3,top+1,87,26,C.gold,4)}
   if(seen)path(on?red:0xf1a855,x+3,top+35,x+5,top+37,x+8,top+32)
   let wd=seen&&tw(label)<82?8:0
   center(x+wd,top+28,w-wd,label,on?red:seen?sepia:C.white)
  }
 }else{
  box(x+6,y+23,w-12,115,0x3b2732)
  for(let i=0;i<6;i++){box(x+9,y+30+i*18,2,8,shade);box(x+w-11,y+30+i*18,2,8,shade)}
  center(x,y+59,w,'按约停录',linen)
  center(x,y+78,w,'没有底片',0xca9781)
 }
 for(let j=0;j<4;j++){
  const a=x+j*23,b=y+148,q=base+j
  const hot=hit('cam'+j,a,b,23,24,feedName(q)+'　细看房间',()=>switchFeed(j),'button',{right:()=>recordClip(q)})
  box(a+1,b+1,22,21,q===c?linen:hot?0x92513b:0x423143)
  center(a,b+4,23,idFor(q),q===c?shade:C.white)
  if(g.mode!=='hard'&&available(d,m,q))box(a+4,b+18,15,2,q===c?red:C.red)
 }
}

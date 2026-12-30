// 同步对照回访。两帧保持相同光照、姿势和镜头，拖动拨杆只是改变显示的列数。
function seeChange(d){
 if(!normal()||!g.decisions[d])return
 ui.intro=null;ui.playing=false
 go('compareVisit',{d,cut:0,confirm:false})
}
function markChange(s,x,y){
 if(!s.change||!normal())return
 const [u,v,w,h]=s.change.rects[s.response]
 let hot=hit('impact',x+u,y+v,w,h,'回访　'+RNAME(s.c)+'的变化',()=>seeChange(s.c+1),'object')
 if(hot||ui.inspect)corners(x+u,y+v,w,h,C.red,3)
}
function compareTime(c,v){
 let day=clamp(c.base+1,v.d,c.base+4),m=clamp(startAt(day),v.m,endAt(day)-.1)
 // 补接旧案可能刚好碰到留白。拿最后一张仍有画面的底片做对照。
 let z=shutterAt(c.lead,day,m)
 if(z&&!z.pass)return {day:day-1,m:endAt(day-1)-1,prior:true}
 return {day,m,prior:false}
}
function afterPhoto(s,d,c,v){
 const {day,m}=compareTime(c,v)
 // 一份回访只在入场时冲洗两次。留在内存中的片子不会混入存档。
 const x=33,y=54,w=250,h=173,n=s.cut||0
 const change=studio.remnants[c.lead],r=change.rects[v.pick]
 if(!s.shots){
  s.shots=[-1,v.pick].map(k=>studio.drawCamera(c.lead,day,m,k).image.slice())
 }
 panel(x-4,y-4,w+8,h+8,ink,0x1e1420,C.black,0x87614d)
 const on=hit('compare',x,y,w,h+16,'横向拖动，对照接线前后',()=>{s.cut=clamp(0,ui.mx-x,w);s.confirm=false},'slider')
 if(n>0)blit(s.shots[0],250,x,y,n,h)
 if(n<w)blit(s.shots[1],250,x+n,y,w-n,h,n,0)
 if(n>0&&n<w){box(x+n-1,y,2,h,C.black);box(x+n,y,1,h,0xffd194)}
 if(s.confirm)corners(x+r[0]-2,y+r[1]-2,r[2]+4,r[3]+4,0xffffbe,6)
 box(x,235,w,4,C.black);box(x+n,236,w-n,2,0xc58c5d)
 for(let i=0;i<=25;i++)box(x+i*10,232,1,i%5?2:4,C.light)
 let pin=clamp(x+4,x+n,x+246)
 panel(pin-5,229,11,13,C.black,0xffce96,on?C.gold:0xd4442d,0x5a2638)
 for(let j=-1;j<=1;j++)box(pin+j*2,232,1,6,0x743531)
}
panels.compareVisit=s=>{
 const d=s.d,c=caseOf(d),v=g.decisions[d],change=studio.remnants[c.lead]
 const imprint=compareTime(c,v)
 deck(imprint.prior?'用昨夜底片对照':'现场回访',ROOM[c.lead].spot+'　/　'+date(imprint.day)+'　'+hm(imprint.m))
 afterPhoto(s,d,c,v)
 const front=s.cut===250,after=!s.cut
 sheetOf(301,53,147,129,0xffe6ba,c.lead)
 tapeOn(351,49)
 type(311,66,RNAME(c.lead),P.ink,1)
 right(439,66,front?'接线前':after?'接线后':'左右对照',P.mark)
 dotted(311,84,128,P.faint)
 text(311,91,front?'同一处地方。接线以后，试着找找有什么变了。':change.notes[v.pick],126,P.ink,4,15)
 key('find',310,153,129,20,s.confirm?'隐藏标记':'变化在哪里',()=>{s.confirm=!s.confirm;if(s.confirm)s.cut=0},'blue')
 deckKey('prev',300,190,72,'接线前',()=>{s.cut=250;s.confirm=false},front)
 deckKey('next',375,190,73,'接线后',()=>{s.cut=0;s.confirm=false},after)
 deckKey('match',300,216,72,'对照',()=>{s.cut=125;s.confirm=false},!front&&!after)
 deckKey('go',375,216,73,'返回',back)
}

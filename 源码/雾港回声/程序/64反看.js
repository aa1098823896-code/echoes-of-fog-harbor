// 反向接通时，只有自己选中的一角会给对面的那个人看。
panels.reveal=s=>{
 const t=ui.dim?2:ui.t,r=borrowed[s.i],c=s.c
 loftRoom.show(t,{open:!!upstairs()?.open})
 let name=''
 const pick=s.pick??s.wrong
 const dims=[]
 for(let [i,[n,[x,y,w,h]]] of borrowed.entries()){
  let hot=hit('here'+i,x,y,w,h,'选取　'+n,()=>{s.pick=i;s.wrong=null;fx('tick')},'object')
  if(hot)name=n
  if(s.pick===i){
   dims.push([0,0,480,y],[0,y,x,h],[x+w,y,480-x-w,h],[0,y+h,480,218-y-h])
   for(let d of dims)if(d[3]>0)shadeBox(...d,C.black,.46)
  }
  if(hot||s.pick===i||s.pick==null&&(s.help||s.wrong!=null||g.mode!=='hard'))corners(x,y,w,h,s.pick===i||hot?C.gold:i===s.wrong?C.red:0xffefd3,hot?6:3)
 }
 box(0,0,480,22,0x170f1d)
 type(12,5,RNAME(c)+'　在听',C.gold)
 right(427,5,s.pick==null?'先选一样东西，画面还没送出':'取景　'+borrowed[s.pick][0],C.text)
 leaveX(451,0)
 box(0,218,480,52,0x16111e);box(0,218,480,1,C.rust)
 const phrase=s.wrong!=null?'“'+borrowed[s.wrong][0]+'？不对。'+r[2]+'”':s.help?'找找'+r[0]+'。只让对方看这件东西。':'“'+r[2]+'”'
 text(12,230,phrase,257,C.text,2)
 key('hint',275,224,68,18,s.help?'原话':'提示',()=>s.help=!s.help,'charcoal')
 right(467,228,name||borrowed[pick]?.[0]||'小满的阁楼',C.gold)
 key('cancel',276,245,67,21,'不接',back,'flat')
 key('go',347,245,122,21,s.pick==null?'选好再传':'只看这一样',()=>letLook(s),s.pick==null?'charcoal':'lit')
}
panels.relief=s=>{
 ledgerBook();leaveX(435,9,P.mark,'leave')
 const off=turnPages(12,6,42,210,s)
 type(42,34,'换班簿',P.mark,2)
 right(218,35,joinedCount()+' / 12',P.coffee)
 let n=s.n
 if(n==null||n<off||n>=off+6)n=off
 for(let i=off;i<off+6;i++){
  const ok=joinedBy(i),we=helpAt(i),v=peopleOn(i).length
  const tag=ok?ok.used?'来过':'愿来':we?'动手中':v?'认出来了':DIST[i].base<g.day?'去借眼':'未接线'
  pencil(42,55+24*(i-off),173,idFor(i)+'  '+DIST[i].area,tag,()=>s.n=i,'district'+i,n===i,ok?P.mark:P.ink,23)
 }
 right(218,214,'到访 '+lineCount()+' 次',P.coffee)
 const p=peopleOn(n),z=joinedBy(n),title=z?borrowed[n][0]:'借一双眼'
 type(260,34,title,P.mark,2)
 right(425,35,DIST[n].area,P.coffee)
 dotted(261,53,165,P.coffee)
 const t=z?RNAME(z.c)+(z.used?'来过。翻到这一页，能看见那天的屋子。':'认得它。可以请来帮忙守七十分钟。'):p.length?'回线已经接好。选一位继续。':'通话时先答对问题，再点「借一双眼」。找一人即可。'
 text(260,60,t,167,P.blue,3,14)
 const cast=Array.from({length:4},(_,k)=>DIST[n].base+k)
 for(let c of cast){
  const known=reachable(c),on=p.includes(c)
  let tag=on?'回线':known?ROOM[c].number:c+1<=g.day?'去查号':date(c+1)
  let name=c>=g.day?'待接入':RNAME(c)
  pencil(259,106+(c%4)*23,168,name,tag,()=>{
   if(g.end||g.final)return z?openShiftPage(n):tell('这一页没有留下姓名。')
   if(c>=g.day)return tell(date(c+1)+'才能接入这一户。')
   if(on&&z)return openShiftPage(n)
   if(on)return openReturn(c)
   if(known)return talkTo(c+1)
   go('journal',{d:c+1})
  },'caller'+c,!!z&&c===z.c,on?P.mark:c<g.day?P.ink:P.coffee,22)
 }
 key('back',258,207,65,22,'合上',back)
 key('go',327,207,100,22,z?'翻到这页':g.end?'合上':p.length?'接着看':'回现场',()=>z?openShiftPage(n):g.end||g.final?back():p.length?openReturn(helpAt(n)?.c??p[0]):toWatch(),'red')
}
panels.reliefPage=({i})=>{
 const v=joinedBy(i),a=borrowed[i]
 ledgerBook();leaveX(437,9,P.mark,'leave')
 type(44,35,'轮到谁了',P.mark,2);right(216,35,idFor(i)+' / 12',P.coffee)
 sheetOf(54,57,84,90,0xffeac2,i);mugShot(v.c,63,64);tapeOn(75,51)
 type(147,72,RNAME(v.c),P.ink,1)
 type(147,91,DIST[i].area,P.coffee)
 stampMark(144,111,v.used?'来过':'答应')
 text(45,158,v.used?date(v.used.d)+'　'+hm(v.used.m)+'\n'+a[7]:'可以帮我一回。\n我把钥匙藏在门垫底下。',169,P.blue,4,14)
 type(260,34,a[0],P.ink,2)
 right(425,35,joinedCount()+' 件认领',P.mark)
 lined(260,74,167,9,15,P.line)
 text(260,60,a[5],168,P.blue,9)
 key('all',42,217,78,19,'换班簿',reliefBook,'ghost')
 key('back',126,217,92,19,'回上一页',back)
 if(v.used||!(g.end||g.final))key('visit',258,210,172,23,v.used?'看那天的阁楼':'请来代班　70 分钟',()=>v.used?go('covering',{i,old:true}):requestRest(i),'red')
 if(v.used)key('tape',258,185,83,20,v.used.sign!=null?'查存根':'代接来电',()=>openSeat(i),'blue')
 key('go',v.used?346:265,185,v.used?84:152,20,g.end?'合上':'回到现场',g.end?back:toWatch)
}
panels.covering=s=>{
 const v=joinedBy(s.i),a=borrowed[s.i],t=ui.dim?2:ui.t
 loftRoom.show(t,{open:false,lightAt:v.used.m-35,worker:v.c,kept:v.used})
 box(0,219,480,52,0x171321);box(0,219,480,1,C.rust)
 type(11,226,date(v.used.d)+'　'+hm(v.used.m-35)+'　'+RNAME(v.c)+'替你值班',C.gold)
 type(11,246,s.old?a[7]:a[6],C.text)
 key('tape',277,222,84,20,v.used.sign!=null?'查存根':'代接来电',()=>openSeat(s.i),'blue')
 key('go',365,222,100,20,s.old?'合上':'回到桌前',s.old?back:toWatch,'lit')
}
const handCraft={}
const brass=0xffbd58,oxide=0xb74833
function workNail(x,y,r=3){
 oval(x,y+1,r,r,0x3c1921);oval(x,y,r,r,0xc26e3e);oval(x,y-1,r-1,r-1,0xffcd79)
 line(x-1,y+1,x+1,y-1,0x854134)
}
function handOp(id,x,y,w,h,s,tip,fn,kind='button',data=null){
 return hit(id,x,y,w,h,tip,()=>{s.readout='';fn()},kind,data)
}
function handKey(id,x,y,w,name,s,fn,style='charcoal'){
 return key(id,x,y,w,22,name,()=>{s.readout='';fn()},style)
}
panels.borrow=s=>{
 const {i,c}=s,a=borrowed[i],p=helpAt(i)
 deskWood()
 panel(7,18,267,210,0x19101f,0xffbf70,0x60333a,0x1e1620)
 box(11,22,259,202,0x271b2a)
 for(let x of [14,266])for(let y of [25,221])workNail(x,y,2)
 handCraft[i](p.a,s)
 sheetOf(288,20,181,225,0xc27e51,i)
 sheetOf(284,14,182,227,0xffe6b6,i+2)
 tapeOn(306,7)
 type(297,30,a[0],P.mark,2)
 right(450,31,idFor(i)+' / 12',P.coffee)
 dotted(298,52,151,P.mark)
 type(297,61,RNAME(c)+'说',P.coffee)
 text(297,80,a[3],155,P.ink,6,14)
 dotted(298,167,151,P.line)
 text(297,175,s.readout||(p.hint?a[4]:'接通中的画面只对这位街坊开放。'),155,s.readout?P.mark:P.blue,4,14)
 key('back',9,234,57,24,'放下',back,'charcoal')
 key('reset',69,234,54,24,'重来',()=>undoHand(s),'charcoal')
 key('hint',126,234,69,24,p.hint?'收起':'帮帮我',()=>{s.readout='';p.hint=!p.hint},'charcoal')
 key('go',198,234,78,24,'试一下',()=>checkHand(s),'lit')
 leaveX(448,5,P.mark,'leave',back)
}

// 四条磁轨各自保留物件出现、取走和录下的时刻。浅色是现场，深色是未发生的时间。
function deck(name,sub,plate=0x382d3a){
 deskWood()
 chamfer(14,12,458,250,9,0x160f1a)
 chamfer(11,8,458,249,8,0x241823)
 chamfer(12,9,456,247,7,0x997565)
 chamfer(13,10,454,245,6,0x594351)
 chamfer(15,12,450,241,5,plate)
 box(20,13,438,1,0x775759)
 for(let x of [22,457])for(let y of [20,244])screwAt(x,y)
 if(langBook)langPair(33,21,392,name,sub,C.text,C.gold)
 else{type(33,21,name,C.text,1);right(425,21,sub,C.gold)}
 box(30,40,420,1,C.black);box(30,41,420,1,0x805958)
 leaveX(430,15)
}
function screwAt(x,y){
 oval(x+1,y+1,3,3,0x1f1824);oval(x,y,3,3,0x98776c);oval(x,y,2,2,0x5b4147)
 line(x-2,y+1,x+2,y-1,C.black)
}
function roller(x,y,r,a,lit=0xdbad7c){
 oval(x,y,r+2,r+2,C.black);oval(x,y,r,r,0x735158);oval(x,y,r-1,r-1,lit);oval(x,y,r-3,r-3,0x422d37)
 for(let i=0;i<6;i++){
  let m=TAU*i/6+a,s=cos(m),t=sin(m)
  oval(x+s*r*.62,y+t*r*.62,floor(r/6),floor(r/6),C.black)
  line(x+2*s,y+2*t,x+r*.32*s,y+r*.32*t,lit)
 }
 oval(x,y,r*.23,r*.23,lit);oval(x,y,1,1,C.black)
}
function tapeBody(x,y,a=0,tint=0xb45d39){
 chamfer(x+1,y+2,95,55,4,0x1b1321)
 chamfer(x,y,95,54,4,0x774344);outline(x+2,y+2,91,50,0xf2a465)
 box(x+4,y+4,87,28,0xeec895);box(x+4,y+32,87,9,tint)
 for(let i=0;i<4;i++)box(x+5,y+32+2*i,85,1,mix(0xffb365,tint,.25*i))
 box(x+8,y+6,79,1,0x694545);box(x+17,y+11,61,18,0x402935)
 box(x+33,y+13,29,14,C.black);box(x+38,y+15,18,10,0x6d4350)
 for(let j=0;j<6;j++)box(x+38+j*3,y+19,1,3,0xb5816e)
 roller(x+22,y+20,9,a);roller(x+73,y+20,9,a)
 poly(0x452735,x+12,y+53,x+16,y+43,x+80,y+43,x+84,y+53)
 for(let i of [19,32,64,77])oval(x+i,y+48,2,2,0x140f19)
 micro(x+43,y+46,'90',C.light)
}
function deckKey(id,x,y,w,label,run,lit=false,tip=label){
 const hot=hit(id,x,y,w,22,tip,run),v=y+(hot&&ui.down===id?2:0)
 let a=!run?0x352736:hot?0xf7ca78:lit?0xcf472c:0x685462
 panel(x,v,w,22,0x160f1d,mix(a,0xffd7a5,.45),a,mix(a,0x1e0e23,.6))
 box(x+3,v+18,w-6,1,mix(a,0x1e0e23,.4))
 center(x,v+4,w,cut(label,w-6),!run?C.dim:hot?C.base:C.white)
}
function rewindFor(q){go('replay',{d:q.day,cam:q.cam,findId:q.id})}
function goReel(s,k){
 const d=clamp(1,k,freeView()?CASES.length:g.day)
 s.d=d;s.cam=caseOf(d).lead;s.m=null;s.pg=0;s.n=null;s.findId=null
}
function trackStamp(s,q){s.cam=q.cam;s.m=g.seen[q.id]?.m??q.m;s.n=q.id}
panels.replay=s=>{
 const ep=episode(),d=s.d??ep.day,cap=freeView()?CASES.length:g.day,first=startAt(d),end=endAt(d)
 const nowM=noClock()||d<g.day?end:g.m
 const evs=FACTS.filter(a=>a.day===d).sort((a,b)=>a.m-b.m)
 const fine=g.mode!=='hard'||g.hints[d]||g.gear.guide
 const src=s.cam??(d===ep.day?ep.cam:caseOf(d).lead)
 if(!s.ready||s.m==null){
  const ask=evs.find(q=>q.id===s.findId&&!g.seen[q.id])||evs.find(q=>!g.seen[q.id]&&q.cam===s.cam)||evs.find(q=>!g.seen[q.id])
  s.ready=true;s.d=d
  if(fine&&ask)trackStamp(s,ask)
  else{s.cam=src;s.m=ep.day===d?ep.m:first}
 }
 const {m,cam}=s,gap=nowM<m
 reelTop(d,m,nowM)
 reelBars(s,evs,fine,nowM)
 reelStudy(s,evs,gap,fine)
 const a=fine?evs:evs.filter(q=>g.seen[q.id])
 motorKey('prevEvt',296,185,73,'上段',a.length?()=>replayStep(s,a,-1):null)
 motorKey('nextEvt',371,185,73,'下段',a.length?()=>replayStep(s,a,1):null)
 box(29,213,420,1,0x0b0a14);box(29,214,420,1,0x574755)
 motorKey('prev',31,218,54,'前日',d>1?()=>goReel(s,d-1):null)
 motorKey('next',86,218,54,'次日',d<cap?()=>goReel(s,d+1):null)
 motorKey('clips',145,218,86,'录下的带',()=>go('clips'),1)
 motorKey('live',233,218,83,'回现场',toWatch,1)
 motorKey('go',321,218,124,gap?'等到 '+hm(m):'看这段',()=>moment(d,m,cam),2)
}
panels.clips=s=>{
 slip('我的录像带',g.clips.length+' / '+tapeLimit())
 if(!g.clips.length){
  tapeBody(190,85,0)
  center(45,157,386,'在现场右击物件或小窗，就能标记一段录像。',P.coffee)
 }else{
  const off=turnPages(g.clips.length,6,49,220,s)
  g.clips.slice(off,off+6).forEach((a,i)=>{
   const y=57+i*26
   pencil(51,y,325,date(a.day)+'  '+hm(a.m)+'  '+ROOM[a.cam].spot,cut(a.text,123),()=>moment(a.day,a.m,a.cam),'clip'+i)
   key('drop'+i,381,y,46,19,'抹去',()=>ask('抹去这段？','只会去掉标记，已经留底的证物还在。',()=>g.clips.splice(off+i,1),'抹去'),'ghost')
  })
 }
 key('go',331,218,95,20,'回放',()=>go('replay'),'red')
}


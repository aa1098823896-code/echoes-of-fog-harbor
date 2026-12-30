panels.errands=s=>{
 journalStrip('jobs')
 const list=ERRANDS.filter(j=>j.day<=g.day).reverse()
 if(s.id!=null&&s.pg==null)s.pg=floor(list.findIndex(x=>x.id===s.id)/6)
 const off=turnPages(list.length,6,42,209,s)
 const id=list.slice(off,off+6).some(x=>x.id===s.id)?s.id:list[off]?.id
 const a=ERRANDS[id],v=g.errands[id]
 if(langBook)langPair(43,36,173,'街坊私事',sideCount()+' 件办成',P.mark,P.coffee)
 else{type(43,36,'街坊私事',P.mark,1);right(216,36,sideCount()+' 件办成',P.coffee)}
 box(43,53,173,1,P.ink)
 list.slice(off,off+6).forEach((j,k)=>{
  let y=57+k*24,b=g.errands[j.id]
  pencil(42,y,176,j.title,b?b.good?'办成':b.late?'过期':'错送':j.due===g.day?'今晚截止':RNAME(j.lead),()=>s.id=j.id,'task'+k,j.id===id,P.ink,23)
 })
 if(!a)return
 type(262,37,a.title,P.ink,1,170)
 type(262,59,RNAME(a.lead)+'　/　'+a.task,P.blue,0,170)
 text(262,82,a.request,168,P.ink,5)
 dotted(262,160,168,P.faint)
 text(262,168,v?v.good?a.good:a.bad:'交班截止　'+date(a.due)+'\n'+(g.seen[a.itemId]?'已经留底。':'还没找到委托物。'),170,v?P.coffee:P.mark,3,14)
 key('go',330,213,96,19,v?'看回执':g.seen[a.itemId]?'去帮忙':'看看细节',()=>go('errand',{id}),'red')
}
function miniEnvelope(x,y,w,h){
 poly(0xe5a978,x,y,x+w,y,x+w,y+h,x,y+h)
 poly(0xe8b381,x,y,x+w/2,y+h*.6,x+w,y)
 poly(0xf8d4a4,x,y+h,x+w/2,y+h*.45,x+w,y+h)
 poly(0x985539,x,y,x+w/2,y+h*.67,x+w,y)
 poly(0xffeac0,x,y,x+w/2,y+h*.6,x+w,y)
 oval(x+w/2,y+h*.59,6,6,P.mark);oval(x+w/2,y+h*.56,4,4,0xca5a38)
}
panels.errand=s=>{
 const id=s.id??g.day-1,j=ERRANDS[id],v=g.errands[id],a=F(j.itemId),e=g.seen[j.itemId],task=jobParts(j)
 slip('私事　/　'+j.title,'截止 '+date(j.due)+' 交班')
 type(54,61,RNAME(j.lead)+'托你的事',P.mark)
 text(54,81,j.request,171,P.ink,5)
 if(e){
  photoClip(56,154,a.cam,a.day,e.m,79,48,a.id)
  type(145,160,cut(a.name,84),P.ink)
  type(145,179,hm(e.m),P.coffee)
  key('proof',52,216,88,20,'看原件',()=>inspectFact(j.itemId))
 }else{
  miniEnvelope(65,157,107,48)
  tapeOn(128,151,26)
 }
 key('list',148,216,80,20,'其他私事',()=>go('errands',{id}))
 dotted(236,59,173,P.faint,true)
 if(v){
  stampMark(251,63,v.good?'办妥':v.late?'过期':'送错')
  text(251,95,v.good?j.good:j.bad,170,P.blue,6)
  if(v.good)type(251,187,['退回六元','收到两包饼干','身体恢复了','两份人情'][id%4],P.mark)
  key('go',322,214,105,23,'回到现场',toWatch,'red')
 }else if(!e){
  type(251,63,'先把东西找到',P.coffee)
  text(251,88,ROOM[a.cam].spot+'　'+date(a.day)+'\n'+(g.mode==='hard'?'找找有没有人提到这件事。':hm(a.m)+' 前后留意桌面。')+'\n\n要在现场留底，才好往下办。',166,P.blue,7)
  key('go',322,214,105,23,'去看看',()=>jumpEvent(a),'red')
 }else{
  text(250,59,a.say?'“'+a.say+'”':a.text,173,P.blue,4)
  type(251,117,task.verb,P.mark)
  task.options.forEach((name,k)=>pencil(247,134+k*22,178,errandOption(j,name),s.selected===name?'已选':'',()=>s.selected=name,'order'+k,s.selected===name))
  type(248,215,task.tm+'分 '+task.money+'元',P.coffee)
  key('go',328,211,98,23,'托人送去',()=>tryErrand(j,s),'red')
 }
}
const matchHints=[
 '老人从来不肯报自己的名字。只说，“看最高那盏灯。”'
]
function districtArrows(s,i,x=42,y=207){
 key('prev',x,y,42,21,'上区',i>0?()=>{s.i=i-1;s.choice=undefined}:null)
 center(x+42,y+4,90,DIST[i].area,P.coffee)
 key('next',x+132,y,42,21,'下区',i<district(g.day)?()=>{s.i=i+1;s.choice=undefined}:null)
}
panels.relay=s=>{
 journalStrip('link')
 const i=s.i??district(g.day),a=CROSS[i],b=g.cross[i],r=ROOM[a.from],t=ROOM[a.to],ready=pairReady(i)
 type(44,35,'没人拨过的电话',P.ink,1)
 type(44,57,'来电　'+r.name,P.mark)
 text(44,77,'“'+a.sender+'”',173,P.blue,4)
 dotted(44,139,171,P.faint)
 text(44,148,'背面写着「'+a.word+'」。'+(matchHints[i]||('对方曾在'+DIST[t.district].area+'做'+t.job+'。')),171,P.coffee,4,14)
 districtArrows(s,i)
 if(b){
  type(261,36,b.good?r.name+' → '+t.name:b.late?'无人应答':'接错了人',P.mark)
  if(b.good)text(261,60,'“'+a.other+'”',167,P.blue,4)
  text(261,b.good?125:77,b.good?a.answer:a.otherEnd,168,P.ink,5)
  key('go',335,209,95,20,'回到现场',toWatch,'red')
  return
 }
 if(!ready){
  text(261,44,'杂音太重。先替附近的人办件私事，或者明天再听。\n\n街区最后一班交接之前，把这句话送到对的人耳边。',167,P.ink,10)
  key('go',324,208,107,21,'找街坊',()=>go('errands'),'red')
  return
 }
 type(261,37,'谁在等这句话？',P.mark)
 type(261,56,'仅此一次　18 分钟',P.coffee)
 pairPeople(i).forEach((n,k)=>{
  let y=79+27*k
  pencil(259,y,171,RNAME(n),ROOM[n].spot,()=>s.choice=n,'pair'+k,n===s.choice,P.ink,24)
 })
 key('read',258,205,70,21,'看资料',s.choice!=null?()=>openPerson(s.choice):null)
 key('go',332,205,99,21,'转接',()=>connectPair(s,i),'red')
}


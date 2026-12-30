panels.album=s=>{
 const i=s.i??district(g.day),d=s.day??(i===district(g.day)?g.day:i*4+1)
 const z=DIST[i]
 slip('自由观察',z.area+'　'+date(d))
 for(let j=0;j<4;j++){
  const x=52+95*j,y=67,n=z.base+j,m=clamp(startAt(d),g.m,endAt(d)-1)
  photoClip(x,y,n,d,m,85,77)
  const hot=hit('cam'+j,x-3,y-3,91,111,ROOM[n].spot,()=>moment(d,m,n,true))
  if(hot)corners(x-3,y-3,91,86,P.mark)
  center(x,y+87,85,ROOM[n].spot,hot?P.mark:P.ink)
  key('day'+j,x,181,86,21,date(z.base+j+1),()=>s.day=z.base+1+j,d===z.base+j+1?'blue':'paper')
 }
 let shift=n=>{s.i=mod(i+n,DIST.length);s.day=4*s.i+1}
 key('prev',50,215,68,22,'上区',()=>shift(-1))
 key('next',126,215,68,22,'下区',()=>shift(1))
 key('menu',200,215,83,22,'标题页',()=>go('title'))
 key('go',291,215,134,22,'选时刻看 '+hm(g.m),()=>go('replay',{d}),'red')
}
panels.airdesk=s=>{
 const a=g.plan,ed=g.mode==='editor',done=a.list.every((r,i)=>a.answers[i]),score=Object.values(a.answers).filter(n=>n.good).length
 if(ed&&!a.list.length)return panels.editor(s)
 slip(ed?'试玩留言':'夜班电台',ed?'自由出题':'第 '+a.round+' 轮　连续 '+a.streak+' 题')
 let k=a.list.findIndex((v,n)=>!a.answers[n])
 a.list.forEach((q,i)=>{
  const label=ROOM[q.cam].spot+'　'+hm(q.start)+'　'+itemSet[q.art][1]
  pencil(49,57+i*24,224,label,a.answers[i]?a.answers[i].good?'答对':'答错':'去找',()=>openTask(i),'track'+i,k===i,P.ink,23)
 })
 dotted(282,62,141,P.faint,true)
 type(296,65,'答对 '+score+' / '+a.list.length,P.mark,1)
 text(296,93,done?ed?'放回桌上，修改再试，或者另写几条。':'累计 '+a.hit+' 题。\n最高连续 '+(restore('best')||0)+' 题。': '点左边一条去找。看到物件后点一下，按现场细节答题。',129,P.blue,6)
 key('menu',49,214,89,23,'回标题页',()=>go('title'))
 key('vault',144,214,66,23,'存档',()=>go('vault'))
 if(ed)key('edit',213,214,82,23,'回编辑',()=>{a.test=false;go('editor')})
 key('go',300,214,123,23,done?ed?'再来一遍':'换一批':'去找下一件',()=>{
  if(done){if(!ed)return extraRound();a.answers={};a.streak=0;k=0}
  openTask(k)
 },'red')
}
panels.quiz=s=>{
 const a=g.plan,r=a.list[s.k],answer=a.answers[s.k]
 slip('听众提问',date(r.day)+'　'+hm(r.start))
 type(52,66,ROOM[r.cam].spot,P.mark)
 text(52,91,r.text,173,P.blue,5)
 dotted(232,60,137,P.faint,true)
 r.options.forEach((v,i)=>pencil(245,76+i*35,183,v,answer?i===r.answer?'对':i===answer.idx?'错':'':'',answer?null:()=>giveAnswer(s.k,i),'answer'+i,answer?.idx===i,P.ink,28))
 if(answer)type(52,175,answer.good?'答对了。':'错过一分。',P.mark)
 key('look',49,214,96,23,'再看一眼',()=>moment(r.day,r.start,r.cam))
 key('go',315,212,113,24,'回到委托',()=>go('airdesk'),'red')
}
function startEdit(i){
 const r=i!=null?copy(g.plan.list[i]):defaultPrompt(g.day,g.cam)
 go('compose',{i,r})
}
panels.editor=s=>{
 slip('自编留言',g.plan.list.length+' / 6')
 let a=g.plan
 if(!a.list.length)text(53,78,'写给朋友一张委托。先在房间里放一件东西，再写下一个问题和三个答案。按「试玩」可以亲自去现场找。',350,P.coffee,6)
 a.list.forEach((r,i)=>{
  pencil(50,56+i*24,310,ROOM[r.cam].spot+' '+hm(r.start)+'　'+r.text,'修改',()=>startEdit(i),'prompt'+i,false,P.ink,23)
  key('del'+i,369,57+i*24,55,21,'撕掉',()=>ask('删除留言？','只会移除这一条。',()=>{a.list.splice(i,1);a.answers={};a.selected=0},'移除'),'ghost')
 })
 key('menu',49,214,59,22,'标题',()=>go('title'))
 key('import',115,214,55,22,'导入',loadPostcard)
 key('export',174,214,60,22,'导出',a.list.length?()=>writeTape('雾港留言',{type:'雾港回声留言',list:a.list}):null)
 key('new',241,214,88,22,'添一条',a.list.length<6?()=>startEdit():null,'blue')
 key('go',335,214,93,22,'试玩',a.list.length?()=>{a.answers={};a.test=true;go('airdesk')}:null,'red')
}
panels.compose=s=>{
 const r=s.r
 deck('放好东西','在画面上点一下放置')
 let shot=studio.drawCamera(r.cam,r.day,r.start)
 blit(shot.image,250,31,52,250,173)
 const mark=studio.propPreview(itemSet[r.art][0],r.x,r.y)
 blit(mark,250,31,52,250,173)
 hit('place',31,52,250,173,'放置',()=>{r.x=clamp(13,ui.mx-31,236);r.y=clamp(25,ui.my-52,164)})
 corners(31+r.x-12,52+r.y-21,25,25,C.gold)
 const adjustDay=n=>{
  r.day=mod(r.day+n-1,CASES.length)+1;r.cam=areaBase(r.day)+mod(r.cam,4)
  r.start=clamp(startAt(r.day),r.start,endAt(r.day)-1)
 }
 let x=294
 const list=[['日',date(r.day),adjustDay],['房',ROOM[r.cam].spot,n=>r.cam=mod(r.cam+n,ROOM.length)],['时',hm(r.start),n=>r.start=clamp(startAt(r.day),r.start+n*10,endAt(r.day)-1)],['物',itemSet[r.art][1],n=>{
  r.art=mod(r.art+n,itemSet.length)
  let q=defaultPrompt(r.day,r.cam,r.art)
  r.text=q.text;r.options=q.options;r.answer=q.answer
 }]]
 for(let [j,[tag,name,f]] of list.entries()){
  let y=57+j*33
  const act=n=>{
   f(n)
   if(j===1){r.day=areaBase(r.cam+1)+homeDay(r.day);r.start=clamp(startAt(r.day),r.start,endAt(r.day)-1)}
  }
  deckKey('minus'+j,x,y,32,'<',()=>act(-1))
  deckKey('plus'+j,x+119,y,32,'>',()=>act(1))
  center(x+32,y+5,87,name,C.text)
 }
 const a=startAt(r.day),b=endAt(r.day)-1
 horizontal('minute',x,190,146,R(100*(r.start-a)/(b-a)),n=>r.start=R(a+(b-a)*n/100))
 deckKey('go',x,215,152,'下一页　写问题',()=>go('prompt',s),true)
}
panels.prompt=s=>{
 const r=s.r
 slip('写问题',itemSet[r.art][1]+'　'+ROOM[r.cam].spot+' '+hm(r.start))
 const finish=()=>{
  if(!r.text.trim()||r.options.some(x=>!x.trim())||new Set(r.options.map(x=>x.trim())).size<3)return tell('写完问题，填上三个不同的答案。')
  if(s.i==null)g.plan.list.push(copy(r))
  else g.plan.list[s.i]=copy(r)
  g.plan.answers={};go('watch');go('editor')
 }
 field('question',49,58,378,21,'写下问题',r.text,v=>r.text=v,null,48)
 text(52,84,r.text,375,P.coffee,2)
 r.options.forEach((v,i)=>{
  const y=122+28*i
  field('answer'+i,49,y,250,21,'答案 '+(i+1),v,val=>r.options[i]=val,null,12)
  key('correct'+i,312,y,115,21,i===r.answer?'正确答案':'设为正确',()=>r.answer=i,i===r.answer?'blue':'paper')
 })
 key('prev',49,215,110,22,'返回放置',back)
 key('go',309,215,118,22,'存下留言',finish,'red')
}


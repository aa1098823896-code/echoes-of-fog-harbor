const radioMemory=()=>g.network.mix||936
function localNews(){
 const id=district(g.day),z=DIST[id],a=g.press[0],title=hereCase().title
 return [
  [936,'港区新闻',a?date(a.d)+'  来稿\n'+a.title+'\n'+a.body:'失物认领　/　'+z.area+'\n'+z.chapter],
  [983,'生活台',g.day%4===0?'街区今晚交接。答应了人的事别忘记了。新线路开通后，私人转接就要停用。':'找线索时，点现场的对白字幕就能录下原话。想靠自己的眼睛找，去设置里关掉提示。'],
  [1055,'海灯台',observedSignal(id)],
  [902,'唱片','《七点二十四分》\n\n送给在海的两头，一早起来吃饭的人。']
 ]
}
function observedSignal(i){
 const a=hiddenWord(i)
 return a.found||a.read?'收到'+ROOM[a.c].spot+'的留言。请转至 '+dialNum(a.freq)+'。':'这个街区有一段没有署名的口信。去'+ROOM[a.c].spot+'看看「'+a.thing+'」，有人把台号写在上面。'
}
panels.radio=s=>{
 let a=s.n??radioMemory(),news=localNews(),maxId=district(g.day)
 s.n=a
 let i=offshore.findIndex(([,,n],j)=>j<=maxId&&n===a)
 const freq=[...news.map(e=>e[0]),...offshore.slice(0,maxId+1).map(e=>e[2])]
 let target=freq.reduce((r,n)=>abs(n-a)<abs(r-a)?n:r,936)
 const channel=news.find(n=>n[0]===a)
 deck('收音机','雾港 · 调频　'+dialNum(a))
 tunerPanel(s,target,880,1080);g.network.mix=a
 toolPage(294,51,155,187)
 type(303,59,i>=0?'有个人在喊你':channel?.[1]||'没有台标',P.mark)
 if(i!==-1){
  const record=hiddenWord(i).read
  text(303,83,record?'这里是'+DIST[i].area+'。这段话已经录过了。':'杂音里接连传出两个字。\n\n“小满。”',137,P.ink,6)
  key('go',303,179,136,21,record?'再听这段':'录下这段',()=>readBroadcast(i),'red')
 }else{
  const body=channel?.[2]||(abs(target-a)<=4?'快到了。看灯有几颗亮起，试着上下微调。':'调动面板上的白针接收信号。三盏灯全亮时可以听清。海灯台知道没人标记的频率。')
  text(303,82,body,137,P.blue,8,14)
  if(a===902)key('needle',304,181,135,23,!ui.audio||!ui.music||s.stopSong?'放下唱针':'抬起唱针',()=>flipRecord(s),'blue')
  if(a===1055)key('seek',304,185,135,21,'去找这个物件',()=>jumpToHidden(maxId),'blue')
 }
 key('log',304,211,135,21,'私台手册　'+logsAt().length+'/12',()=>go('offshore',{i:maxId}),'ghost')
 for(let [j,item] of news.entries())deckKey('channel'+j,34+j*61,216,59,item[1],()=>{s.n=item[0];s.stopSong=false;fx('tune')},a===item[0])
}
panels.offshore=s=>{
 let i=s.i??district(g.day),a=hiddenWord(i),z=offshore[i],done=logsAt()
 ledgerBook();leaveX(433,14);watchCorner()
 type(45,32,'没有台标的信',P.mark,1)
 if(isSourceLang())type(45,55,callSign(),P.blue)
 else radioStrip(44,55,171,P.blue,done)
 dotted(45,73,170,P.faint)
 for(let j=0;j<=min(district(g.day),11);j++){
  const x=j<6?44:132,y=81+j%6*24,r=hiddenWord(j)
  pencil(x,y,84,idFor(j)+' '+DIST[j].area,r.read?'·':'',()=>s.i=j,'freq'+j,i===j,P.ink,22)
 }
 type(257,34,DIST[i].area,P.ink,2)
 right(427,35,a.found||a.read?dialNum(z[2]):'无台号',P.mark)
 dotted(257,53,171,P.faint)
 if(a.read){
  text(258,62,'“'+z[4]+'”',166,P.blue,9,15)
  key('go',259,210,165,22,'回到收音机',()=>go('radio',{n:z[2]}),'red')
 }else{
  text(257,64,observedSignal(i),168,P.ink,7)
  key('look',258,181,166,21,'细看'+a.thing,()=>jumpToHidden(i))
  key('go',258,208,166,22,a.found?'转到 '+dialNum(z[2]):'手动调台',()=>go('radio',{n:a.found?z[2]:radioMemory()}),'red')
 }
}


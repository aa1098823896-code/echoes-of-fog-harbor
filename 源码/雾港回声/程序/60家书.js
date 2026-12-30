// 飞短留长的句子尽量在标点处分成两行，避免句尾孤字。
function evenLetter(s,w){
 if(langBook)return s
 if(tw(s)<=w||s.includes('\n'))return s
 const t=Array.from(s)
 let best=Infinity,result=s
 for(let n=1;n<t.length;n++){
  const a=t.slice(0,n).join(''),b=t.slice(n).join(''),u=tw(a),v=tw(b)
  if(max(u,v)>w||/^[，。！？；：、）》”’,.!?]/.test(b))continue
  const score=abs(u-v)-(/[，。！？；：、 ,.!?]$/.test(a)?120:0)
  if(score<best){best=score;result=a.trimEnd()+'\n'+b.trimStart()}
 }
 return result
}
panels.cedarItem=s=>{
 const i=s.i,[name,verb,front,reply,options]=cedar[i],v=keeps(i)
 const h=upstairs(),held=homeMail()?.ids.includes(i)
 deskWood()
 cedarVelvet(18,28,228,177)
 let hot=hit('turn',32,43,200,145,s.face?'翻回正面':verb,()=>turnRelic(s),'object')
 cedarFigure(i,132,114,s.face)
 if(hot)corners(32,43,200,145,C.gold,5)
 sheetOf(252,20,207,227,0xffebb6,i)
 tapeOn(293,14)
 micro(269,36,'NO. '+idFor(i),P.mark)
 type(307,33,name,P.ink,1)
 right(442,33,DIST[i].area,P.coffee)
 dotted(267,54,175,P.mark)
 text(268,64,s.face?reply:front,174,P.blue,4,15)
 if(!s.face){
  redLetter(300,136,held)
  center(260,207,191,h.turned.includes(i)?'翻过去写一行':'点物件，或按左下角的键。',P.mark)
 }else if(held){
  stampMark(270,124,'已封',P.mark)
  text(268,159,evenLetter(homeLine(i),171),171,P.blue,2)
  key('mail',266,202,178,23,'打开家书',()=>openHomeMail(),'red')
 }else if(s.hand){
  type(267,132,'想写什么？',P.coffee)
  field('words',267,151,175,23,'不超过 20 个字',s.draft,v=>s.draft=v,()=>copyLine(s,s.draft),20)
  key('cancel',265,192,61,22,'取消',()=>s.hand=false)
  key('pencil',330,192,113,22,'就写这句',()=>copyLine(s,s.draft),'red')
 }else{
  type(267,116,v==null?'留下一句':'已经写下，可以换',v==null?P.coffee:P.mark)
  for(let j=0;j<2;j++){
   const y=132+j*36
   const hot=hit('word'+j,266,y,178,34,options[j],()=>copyLine(s,j))
   if(v===j||hot)box(266,y,178,34,hot?0xffc577:0xf3cc88)
   if(v===j)tickMark(268,y+12,P.mark,6)
   text(278,y+2,evenLetter(options[j],164),164,j===v||hot?P.mark:P.ink,2,14)
   dotted(266,y+34,178,P.faint)
  }
  key('hand',264,207,82,22,typeof v==='string'?'自己的话':'自己写',()=>{s.hand=true;s.draft=typeof v==='string'?v:''},typeof v==='string'?'red':'ghost')
  if(v!=null)key('mail',353,207,91,22,'拼家书',()=>openHomeMail(),'blue')
  else right(440,212,'可写一行',P.coffee)
 }
 key('go',21,216,98,24,'放回去',back,'charcoal')
 key('inspect',124,216,119,24,s.face?'看原样':verb,()=>turnRelic(s),'lit')
 leaveX(443,6)
}
function letterName(k){return k?'一年后的我':'林鹭'}
function letterLines(s,read){
 const h=homeMail()
 const list=Object.keys(upstairs().answers).map(Number)
 const off=turnPages(list.length,4,42,211,s)
 if(!list.length){
  redLetter(77,64,false)
  text(44,132,'木箱还没有纸签。先去找一件旧物，翻过来看看，再写一句话。',169,P.coffee,5)
 }
 list.slice(off,off+4).forEach((i,k)=>{
  const y=54+k*38,n=s.ids.indexOf(i)
  const hot=hit('row'+i,39,y,181,37,homeLine(i),()=>read?tell(DIST[i].area+'　'+cedar[i][0]):attachLine(s,i))
  if(hot||n>=0)box(39,y,181,35,hot?0xedbd81:0xf6d699)
  if(n>=0){oval(49,y+16,8,8,P.mark);center(40,y+10,18,String(n+1),P.light)}
  else if(!read)outline(45,y+11,8,8,P.faint)
  text(61,y+4,evenLetter(homeLine(i),156),156,hot||n>=0?P.mark:P.ink,2,14)
  dotted(42,y+36,174,P.line)
 })
 if(h&&!s.read)key('postcard',140,211,78,20,'留作纪念',()=>go('souvenir'),'blue')
 if(!read&&s.ids.length)key('clear',141,211,76,20,'取下重排',()=>s.ids=[],'ghost')
 if(!h&&list.length<3)type(45,189,'还差 '+(3-list.length)+' 张纸签。',P.mark)
}
panels.postbag=s=>{
 ledgerBook();leaveX(435,10)
 const sealed=!!homeMail(),read=sealed||s.read,delivery=s.call&&g.final&&!g.end
 type(44,33,delivery?'最后一封':sealed?'寄信存根':'选三行写进信',P.mark,1)
 right(217,34,'共 '+writtenBack()+' 行',P.coffee)
 if(delivery){
  redLetter(77,59,true)
  let question=s.to?'把这封信寄给一年后的自己。':'把这三行念给她听。'
  text(45,130,question+'\n这通电话就到这里。',166,P.blue,5,16)
  key('cancel',43,210,171,23,'先收回去',back)
 }else letterLines(s,read)
 const top=34
 type(260,top+2,'给',P.coffee)
 if(!read){
  key('to0',279,top-2,62,21,'林鹭',()=>s.to=0,s.to===0?'blue':'paper')
  key('to1',344,top-2,87,21,'一年后的我',()=>s.to=1,s.to===1?'blue':'paper')
 }else type(280,top+2,letterName(s.to),P.ink,1)
 for(let j=0;j<3;j++){
  const y=60+39*j,i=s.ids[j]
  if(i!=null&&!read&&hit('take'+j,258,y,172,37,'取下这张纸签',()=>attachLine(s,i)))box(258,y,172,37,0xf5c87d)
  lined(261,y+16,167,2,15,P.line)
  if(i!=null)text(262,y+2,evenLetter(homeLine(i),162),162,P.blue,2,15)
  else micro(263,y+6,'- '+idFor(j),0xab7860)
 }
 if(delivery){
  right(427,185,'小满　十月二十日',P.coffee)
  key('go',258,211,173,23,s.to?'投进邮筒':'念给她听',()=>endStory(closingFor('home',2),'home',s.to?'寄给明年':'把家书念给她听'),'red')
 }else{
  type(260,182,s.read?'原件　留在小满的木箱里':sealed?readyHome()?'末班电话，接到家里。':'需满两段街区留音。':s.ids.length===3?'可以封好了。':'按选的顺序贴进来。',P.mark)
  if(sealed&&s.read)key('postcard',256,211,85,22,'留作纪念',()=>go('souvenir'),'red')
  if(!s.read)key('seal',256,211,85,22,sealed?'拆封重写':'封起来',()=>sealHomeMail(s),sealed?'ghost':'red')
  key('go',346,211,83,22,'合上',back,'blue')
 }
}

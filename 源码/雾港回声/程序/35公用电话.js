// 桌边响铃、检修簿、十二个外出现场。街景使用整张底画，亭子、谜物和行人都用原格画。
const roads=[]
const payPhone=(i,q)=>q?.pick==null?'回拨 '+handsetNo(i):streetNames[q.pick]
function streetCard(i,q,x,y,w,h){
 windowTo(x,y,w,h);seed=i*97+51
 const a=roadPal[i]
 for(let j=0;j<h;j++)box(x,y+j,w,1,mix(a[0],a[1],j/h))
 oval(x+45,y+57,18,18,a[2])
 for(let j=0;j<46;j++){
  let u=x+ri(-23,w-3),v=y+ri(4,98)
  box(u,v,ri(7,26),ri(1,3),mix(a[1],0xffbc96,.4))
 }
 for(let k=0;k<14;k++){
  let u=x-7+k*15,v=y+ri(77,106)
  box(u,v,17,137-v+y,a[3])
  for(let j=0;j<9;j++)box(u+ri(1,14),v+ri(2,19),3,2,ri(0,3)?0x864b5e:a[2])
 }
 box(x,y+91,w,41,a[4])
 for(let k=0;k<123;k++)box(x+ri(-12,w-2),y+ri(93,114),ri(2,12),1,mix(a[3],a[2],rng()*.52))
 gantry(x+27,y+81,40,y+96)
 wire(x-4,y+13,x+w+7,y+25,25,ink,2)
 box(x+12,y+15,4,123,plum);box(x+4,y+19,26,3,plum)
 if(q?.pick==null||q.pick===0)booth(x+w-96,y+6,ui.t,true)
 else abandonedBase(x+w-97,y+99,q.pick)
 catAt(x+32,y+102,ui.dim?4:ui.t,0x23182a,0xff9960)
 windowTo()
}
function streetEntry(i,q){
 const a=streetSeries[i],sub=q?.pick!=null?streetNames[q.pick]:q?.fix?'已查清':q?.walked?'在修':'来电'
 slip('公话检修班',date(streetDate(i))+'　'+hm(a[1])+' / '+handsetNo(i))
 sheetOf(50,57,159,148,0xfff5d2,19+i)
 streetCard(i,q,56,62,146,113)
 tapeOn(95,52)
 center(55,182,150,DIST[i].area+'　'+sub,P.ink)
 type(223,59,a[0],P.mark,1)
 dotted(223,79,203,P.faint)
}
panels.kiosk=s=>{
 const i=s.i,q=kioskData(i),a=streetSeries[i]
 if(!q)return panels.boothbook({})
 streetEntry(i,q)
 const over=q.pick!=null||!kioskOpen(i)
 if(over){
  let body=s.result&&q.fix?a[4]:streetReport(i)
  text(222,90,body,205,P.ink,5,15)
  if(q.fix)key('read',221,171,108,23,s.result?'后来呢':'当时的发现',()=>s.result=!s.result,'blue')
  if(q.walked)key('scene',332,171,94,23,'看街景',()=>go('road',{i,recall:true}))
  key('book',50,217,94,21,'公话簿',()=>go('boothbook',{i}))
  key('go',328,215,101,23,g.end?'回尾声':'回房间',()=>{if(g.end){ui.history=[];go('ending',{page:1},true)}else toWatch()},'red')
  return
 }
 if(q.fix){
  text(222,89,a[4],204,P.ink,5,15)
  type(222,170,'留亭能掩护一次公开转述。',P.blue)
  type(222,187,'上山得 12 元，拆除得 24 元。',P.blue)
  key('book',49,216,72,22,'公话簿',()=>go('boothbook',{i}))
  for(let j=0;j<3;j++)key('place'+j,131+100*j,216,95,22,streetNames[j],()=>dischargeStreet(i,j),['red','blue','paper'][j])
 }else{
  text(222,88,'柯枣　“'+a[3]+'”',205,P.ink,6,15)
  type(222,183,date(streetLast(i))+' 交班前有效',P.blue)
  key('book',49,216,73,22,'公话簿',()=>go('boothbook',{i}))
  key('later',125,216,78,22,'稍后回拨',toWatch)
  key('sell',210,216,93,22,'照单拆除',()=>dischargeStreet(i,2),'ghost')
  key('go',307,214,123,24,q.walked?'回检修现场':'去现场 '+tripFare(i)+' 分',()=>visitStreet(i),'red')
 }
}
panels.boothbook=s=>{
 const known=streetSeries.filter((_,i)=>streetAt(i)<=now()).length
 let sel=s.i??(known?known-1:0)
 if(s.pg!=null&&floor(sel/6)!==s.pg)sel=s.i=min(max(known-1,0),s.pg*6)
 const a=streetSeries[sel],q=kioskData(sel)
 ledgerBook();leaveX(430,11)
 type(43,35,'公话检修簿',P.mark,2)
 right(214,35,kioskDone()+' / 12',P.coffee)
 box(43,53,172,1,P.ink)
 if(!known)text(44,64,'第二班清早会有公用电话打进来。检修员姓柯。',170,P.coffee,6)
 if(s.pg==null)s.pg=floor(sel/6)
 const off=turnPages(known,6,43,213,s)
 for(let i=off;i<min(known,off+6);i++){
  const s0=kioskData(i)
  pencil(42,56+(i-off)*25,175,DIST[i].area,payPhone(i,s0),()=>s.i=i,'kiosk'+i,sel===i,P.ink,24)
 }
 type(259,35,'两分钱一通',P.ink,2)
 right(430,35,kioskCoins()+' 枚',P.mark)
 text(258,59,'保住六处，最后一通可以回拨公话。留亭得公话币，下一次公开转述免暴露。',172,P.blue,4,14)
 dotted(258,118,172,P.faint)
 if(known){
  type(259,126,a[0],P.mark)
  let next=q?.pick==null?date(streetLast(sel))+' 交班前赴约。拆除以后无法再进场检修。':streetReport(sel)
  text(258,147,next,173,P.ink,4,14)
  key('go',317,210,114,21,q?.pick!=null?'看记录':'回拨 '+handsetNo(sel),()=>returnStreet(sel),'red')
 }
 key('backHere',144,213,72,20,'合上',back,'ghost')
}
function roadPart(s,id,r,label,run){
 const book=kioskData(s.i)
 if(s.recall||book.fix)return
 let hot=hit('field-'+id,...r,label,()=>{
  s.words='';s.help=false;book.moves++
  const sound=id==='coin'||id==='booth'||id.startsWith('token')?'coin':id.startsWith('dove')?'doves':id.startsWith('mirror')?'metal':id.startsWith('spot')?'fuse':id.startsWith('ink')?'chalk':id.startsWith('bucket')&&book.action.pick!=null?'pour':id==='ferry'?'wave':null
  if(sound)foley(sound,(r[0]-240)/330,0,true,.75)
  run()
 },'object')
 if(hot)s.tool=label
 if(hot||s.help||ui.inspect)corners(...r,hot?0xfff4b9:0xffb54a,4)
}
function explain(s,desc,hint){s.question=desc;s.clue=hint}
function roadNo(s,t){s.words=t;fx('fail')}
function roadYes(s,t){s.words=t;fx('press')}
function roadReset(s,q){
 q.action={};for(let k of ['jumped','ride','toss','carry','sail','passenger','pour','spark'])delete s[k]
 s.words='';s.help=false;s.tool='';fx('press')
}
function pickScene(s){
 const i=s.i,q=kioskData(i),t=ui.dim?3:ui.t
 seed=5003+i*821
 s.tool='';s.question='';s.clue=''
 windowTo(0,0,480,194)
 roads[i](q.action,s,t,q)
 windowTo()
}
panels.road=s=>{
 const i=s.i,q=kioskData(i),a=streetSeries[i],done=q.fix||s.recall
 pickScene(s)
 box(0,194,480,76,0x19131f);box(0,194,480,1,0xaa654a)
 for(let k=0;k<2;k++)box(0,195+k*72,480,1,C.low)
 const msg=s.recall?streetReport(i):done?s.reprise?a[3]:a[4]:s.help?s.clue:s.words||s.question
 let label=s.tool|| (s.recall?'旧景　/　'+streetNames[q.pick]:done?'柯枣　/　'+a[0]:s.help?'柯枣的提示':DIST[i].area+'　/　'+a[0])
 type(15,201,cut(label,217),C.gold)
 if(!done){
  key('reset',241,197,53,19,'重来',()=>roadReset(s,q),'flat')
  key('hint',296,197,54,19,s.help?'收起':'提示',()=>{s.help=!s.help;s.words=''},'flat')
 }
 text(15,218,msg,336,C.text,3,15)
 if(done){
  if(!s.recall)key('inspect',364,203,101,21,s.reprise?'看发现':'重听来电',()=>s.reprise=!s.reprise,'charcoal')
  key('go',363,230,102,25,s.recall?'返回':'决定去处',()=>{if(s.recall)back();else go('kiosk',{i},true)},'lit')
 }else{
  key('goal',363,203,103,22,'重听要求',()=>{s.words='';s.help=false},'charcoal')
  key('go',363,230,103,24,'暂时离开',back,'flat')
 }
}

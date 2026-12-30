// 收件架只记下玩家手里已经有的东西。限时夹看约定本身，读信与否不等于履约。
const cubbies=['全部','未读','已夹','限时','案卷','街坊','家里','回信']
function timeToPost(a){
 if(g.report||g.end||g.final)return 0
 const {route:r,ref:k}=a
 if(r==='errand'&&!g.errands[k]&&ERRANDS[k]?.due>=g.day)return ERRANDS[k].due
 if(r==='tram'&&tramLive(k))return carLast(k)
 if(r==='kiosk'&&kioskOpen(k))return streetLast(k)
 if(r==='relay'&&district(g.day)===k&&!g.cross[k])return k*4+4
 return 0
}
function binsFor(a){
 const r=a.route,i=a.ref,b=[0]
 if(!a.read)b.push(1)
 if(a.pin)b.push(2)
 if(timeToPost(a))b.push(3)
 if(['directory','journal','census','district','consequence','chase','relay'].includes(r))b.push(4)
 if(['errand','kiosk','relay','consequence','pledges','relief','tram'].includes(r)||!r||r==='district'&&ROOM.some(q=>q.name===a.from))b.push(5)
 if(a.from==='房东'||a.from.startsWith('林鹭')||r==='life')b.push(6)
 if(r==='tram'&&a.from!=='环线售票处'||r==='consequence'||r==='errand'&&!!g.errands[i]&&a.body!==ERRANDS[i]?.request||a.title.includes('回信')||a.title.includes('后日谈')||a.title.startsWith('七点二十四分')||r==='kiosk'&&a.from==='柯枣'||!r||a.from.startsWith('暗房')||r==='relief'&&a.from!=='房东')b.push(7)
 return b
}
function postDate(d){
 const raw=date(d)
 if(langLatin()){
  const local=gameText(raw).replace(/\s+/g,'').replace(/\.$/,'')
  if(/^\d{1,2}[./-]\d{1,2}$/.test(local))return local
 }
 return raw.replace('月','/').replace('日','')
}
function searchPost(s){
 const words=langBook?bookTerms(s.q):String(s.q||'').trim().toLowerCase().split(/\s+/).filter(Boolean)
 const sets=cubbies.map(()=>[])
 for(const a of g.letters){
  if(s.day&&a.d!==s.day)continue
  if(words.length){
   const who=ROOM.find(q=>q.name===a.from)
   const fields=[a.title,a.from,a.body,date(a.d),postDate(a.d),who?DIST[who.district].area:DIST[district(a.d)].area,who?.spot||'',boxLabels[a.route]||'']
   const str=langBook?searchFold(fields.concat(fields.map(gameText)).join(' ')):fields.join(' ').toLowerCase()
   if(!words.every(k=>str.includes(k)))continue
  }
  for(const i of binsFor(a))sets[i].push(a)
 }
 sets[3].sort((a,b)=>timeToPost(a)-timeToPost(b)||a.d-b.d)
 return sets
}
// 把刚挑出来的信按原次序拿在手里，读完未读夹中的第一封时，下一封不会跳过去。
function readMail(a,list=null){
 if(!a)return
 const bundle=list||g.letters.slice(),k=bundle.indexOf(a)
 a.read=true
 go('letter',{bundle,k,match:a,serial:g.letters.indexOf(a)})
}
function leafPost(s,n){
 if(!s.bundle||!s.bundle[s.k+n])return
 const a=s.bundle[s.k+=n]
 s.match=a;s.serial=g.letters.indexOf(a);a.read=true;s.leaf=0
 fx('mail')
}
function slideMail(s,i){s.filter=i;s.pg=0;fx('press')}
function brassTray(i,n,sel,hint){
 let x=14,y=39+i*27,w=89,h=26
 const hot=hit('pick'+i,x,y,w,h,hint,()=>slideMail(ui.s,i))
 const col=sel?0x7b3027:hot?0x965043:0x603730
 box(x+1,y,w-2,h,0x231524)
 box(x+2,y+1,w-4,23,col);box(x+3,y+2,w-6,1,0xac6f46)
 box(x+6,y+3,w-12,8,0x24141d)
 if(n)for(let j=0;j<min(3,n);j++){
  let m=x+8+j*4
  box(m,y+5+j*2,52-j*2,5,[0xa1674a,0xcc8960,0xefbd80][j])
  box(m+2,y+4+j*2,45-j*4,1,0xffe6ab)
  if(!j&&[1,3].includes(i))box(m+34,y+4,5,5,P.mark)
 }
 box(x+3,y+10,w-6,14,col)
 let c=sel?0xffca65:hot?0xfce4bb:0xe4b77e
 box(x+6,y+8,w-12,16,0x3d1e27)
 box(x+7,y+9,w-14,14,sel?0xcf802e:0x986044)
 box(x+8,y+9,w-16,13,c)
 for(let dx of [10,78]){box(x+dx,y+14,2,2,0x6b4037);p(x+dx,y+14,0xffe5b2)}
 type(x+15,y+10,cubbies[i],sel?0x811c17:P.ink,2,56-tw(n))
 right(x+74,y+10,''+n,sel||i===3&&n?0x96211b:P.ink)
 if(sel||hot)poly(sel?0xffbd53:P.light,x+86,y+9,x+92,y+15,x+86,y+21)
}
function envelopeSign(x,y,a,hot){
 const ink=hot?0x621822:a.read?0x846354:0x9a2927
 const flap=a.read?0xefd6ab:0xffebbf
 if(a.read)poly(ink,x,y+2,x+7,y-3,x+14,y+2)
 box(x,y+2,15,10,ink);box(x+1,y+3,13,8,flap)
 if(a.read){box(x+2,y,11,7,0xffeccf);box(x+4,y+2,7,1,0xb28c67);box(x+4,y+4,5,1,0xb28c67)}
 else {line(x+1,y+3,x+7,y+7,ink);line(x+7,y+7,x+13,y+3,ink)}
 line(x+1,y+10,x+6,y+6,ink);line(x+8,y+6,x+13,y+10,ink)
 if(!a.read)box(x+6,y+6,3,3,P.mark)
 if(a.pin){box(x+11,y-3,2,10,0x5a4747);outline(x+10,y-4,5,9,P.blue);box(x+11,y-3,1,8,C.blue)}
}
function inkedDay(s,d){
 s.day=d;s.pg=0;fx('press')
}
function postSetup(s){
 const wood=0x5b2e2c
 deskWood()
 chamfer(12,12,99,249,4,0x211527);chamfer(9,9,99,248,4,0x996445)
 chamfer(11,11,95,244,2,wood)
 box(13,14,91,23,ink);box(14,15,89,20,0xb97c45);box(15,16,87,18,0x593036)
 type(31,19,'收信架',0xffdda6,6)
 screwAt(21,24);screwAt(96,24)
 sheetOf(123,15,341,239,0xb4764f)
 sheetOf(119,12,343,240,0xf9e1ba)
 for(let i=0;i<32;i++){
  let x=123+10*i
  for(let j=0;j<4;j++)box(x+3-j,15+j,5,1,i%2?0x9e3025:P.blue)
 }
 leaveX(446,8)
 const d=s.day||0
 field('postQuery',128,25,135,20,'人名、地名或字句',s.q||'',v=>{s.q=v;s.pg=0},()=>ime.blur(),22)
 key('clear',266,25,34,20,'清空',s.q||s.day?()=>{s.q='';inkedDay(s,0)}:null,'ghost','清除日期和字句')
 key('yesterday',306,25,22,20,'<',d!==1?()=>inkedDay(s,d?d-1:g.day):null,'paper','上一班来信')
 key('when',330,25,78,20,d?date(d):'按日翻',()=>go('postDays',{source:s}),'blue','按日历查看来信')
 key('tomorrow',409,25,23,20,'>',d?()=>inkedDay(s,d===g.day?0:d+1):null,'paper',d===g.day?'全部日期':'下一班来信')
}
function foldEmpty(i,s){
 miniEnvelope(237,91,109,53);litStamp(304,94,0)
 if(s.q||s.day){
  center(124,165,331,'这里没有相符的信。',P.coffee)
  key('showAll',227,187,140,20,'翻到所有来信',()=>{s.q='';s.filter=0;inkedDay(s,0)},'blue')
 }else center(124,167,331,['还没有信。','都拆过了。','拆开来信，点一下「夹起来」。','已经收到的信里，没有快到期的事。','还没有案卷来信。','还没有街坊的信。','没有家里寄来的信。','有人收到你的消息，会写信来。'][i],P.coffee)
}
panels.mail=s=>{
 postSetup(s)
 const i=s.filter||0,sets=searchPost(s),list=sets[i],unread=list.filter(a=>!a.read)
 for(let k=0;k<cubbies.length;k++)brassTray(k,sets[k].length,k===i,cubbies[k]+'　'+sets[k].length+' 封')
 box(127,52,326,22,0x553242)
 type(153,57,'来信人',P.light,0,81)
 type(240,57,i===3?'有期限的事':'信件',P.light,0,132)
 right(447,57,i===3?'截止':'收到',P.light,69)
 const off=turnPages(list.length,6,128,224,s)
 if(!list.length)foldEmpty(i,s)
 list.slice(off,off+6).forEach((a,j)=>{
  const y=75+j*24,u=timeToPost(a)
  const tail=u===g.day?'今天':i===3?postDate(u):a.d===g.day?hm(a.t):postDate(a.d)
  const hot=hit('letter'+j,127,y,326,24,a.from+'　'+a.title+'　'+date(a.d)+(u?'　'+date(u)+'截止':''),()=>readMail(a,list))
  if(hot||j%2)box(127,y,326,24,hot?0xeab175:0xf1d2a4)
  envelopeSign(131,y+6,a,hot)
  const sender=a.from.replace('照相馆 · ','').replace('暗房 · ',''),ink=hot?P.mark:a.read?P.coffee:P.blue
  if(!langBook||!twoLineKey(153,y,81,24,sender,ink,true))type(153,y+6,cut(sender,80),ink)
  dotted(235,y+1,21,0xc39373,true)
  const title=a.title.replace('没拨出去的话　','捎话　'),letterColor=a.read?P.coffee:P.ink
  if(!langBook||!twoLineKey(240,y,158,24,title,letterColor,true))type(240,y+6,cut(title,157),letterColor)
  if(u===g.day)box(404,y+3,46,18,P.mark)
  right(445,y+6,tail,u===g.day?P.light:i===3?P.mark:P.coffee,44)
  dotted(127,y+23,325,P.faint)
 })
 if(list.length<=6)type(131,228,list.length+' 封　'+(i===3?'按期限':'按新旧'),P.coffee,0,99)
 const scoped=!!(i||s.q||s.day)
 key('read',234,223,100,21,scoped?'这组已读':'全部已读',unread.length?()=>ask('给来信盖章？','把'+(scoped?'筛出的':'全部')+unread.length+' 封新信标成已读。到期的事还留在限时夹里。',()=>{for(const a of unread)a.read=true;fx('snap')},'盖章'):null,'ghost')
 key('go',343,223,109,21,unread.length?'拆新信 '+unread.length:list.length&&i===3?'先看最急的':'回现场',()=>unread.length?readMail(unread[0],unread):list.length&&i===3?readMail(list[0],list):toWatch(),'red')
}
panels.postDays=s=>{
 const source=s.source
 deskWood()
 sheetOf(26,16,422,236,P.paper)
 for(let j=0;j<18;j++){let x=45+j*22;oval(x,26,3,3,P.ink);line(x-1,16,x-1,26,C.light);line(x,16,x,26,P.light);line(x+1,16,x+1,26,ink)}
 leaveX(431,11)
 type(40,37,'雾港邮历',P.mark,2,102)
 right(429,37,'红点有新信　点日期看当天来信',P.coffee,281)
 function select(d){
  source.filter=0;source.q='';inkedDay(source,d)
  back()
 }
 let n=0
 for(const [mo,first,last] of [[9,3,30],[10,1,20]]){
  let y=mo===9?58:144
  boxPlate(38,y,39,mo===9?80:59,mo)
  for(let d=first;d<=last;d++){
   n++
   const x=83+floor((d-first)%7)*50,a=y+floor((d-first)/7)*20
   const t=n,mails=g.letters.filter(q=>q.d===t),active=n<=g.day
   const hot=hit('stamp'+t,x,a,48,19,date(t)+'　'+mails.length+' 封',active?()=>select(t):null)
   const focus=t===source.day||(t===g.day&&!source.day)
   boxFill(x,a,hot,focus,t,d,active,mails)
  }
 }
 key('all',40,216,86,21,'全部日期',()=>select(0))
 const when=source.day||g.day
 center(138,220,178,date(when)+'　'+DIST[district(when)].area,P.coffee)
 key('go',335,216,97,21,'今天的信',()=>select(g.day),'red')
 function boxFill(x,y,h,f,t,d,active,mails){
  if(active)box(x,y,48,19,h?P.mark:f?P.blue:0xefd1a4)
  const c=h||f?P.light:active?P.ink:0xb79373
  center(x+4,y+3,40,zero(d),c)
  if(mails.some(q=>!q.read))oval(x+38,y+7,2,2,h||f?C.gold:P.mark)
  if(t===g.day)line(x+17,y+16,x+31,y+16,c)
 }
}
function boxPlate(x,y,w,h,mo){
 box(x,y,w,h,P.mark);center(x,y+floor(h/2)-6,w,mo+'月',P.light)
}
function openLetterhead(a){
 deskWood()
 miniEnvelope(11,78,431,158)
 sheetOf(48,17,386,238,0xc68d5f)
 sheetOf(43,13,387,240,0xfbe4bf,a.d)
 const n=mod(a.d+(a.from.codePointAt(0)||0),4)
 litStamp(383,26,n);pressDate(380,46,16,0x603f4c,postDate(a.d))
 for(let j=0;j<4;j++){
  let y=38+j*3
  for(let i=0;i<23;i++)p(392+i,y+R(sin(i*.3)),0x603f4c)
 }
 const sender=ROOM.findIndex(z=>z.name===a.from)
 if(sender!==-1){
  sheetOf(12,25,72,83,0xffedca,a.d);mugShot(sender,15,28);tapeOn(29,21,31)
 }else{
  box(50,26,8,43,0xf0cb9d)
  for(let i=0;i<4;i++)box(50,26+11*i,8,5,i%2?P.blue:P.mark)
 }
 let x=sender!==-1?95:70
 type(x,29,cut(a.title,257),P.ink)
 if(langBook)langPair(x,49,354-x,a.from,date(a.d)+'　'+hm(a.t),P.blue,P.coffee)
 else{type(x,49,cut(a.from,130),P.blue);right(354,49,date(a.d)+'　'+hm(a.t),P.coffee)}
 box(x,68,407-x,1,0xb27b5e);box(x,71,407-x,1,0xd9a97c)
 leaveX(433,13)
}
panels.letter=s=>{
 const a=g.letters.includes(s.match)?s.match:g.letters[s.serial]
 if(!a)return panels.mail(s)
 openLetterhead(a)
 const rows=textRows(a.body,315,150),pages=Math.ceil(rows.length/7),u=timeToPost(a)
 if(s.leaf>=pages)s.leaf=max(0,pages-1)
 let off=7*(s.leaf||0)
 lined(95,96,313,7,16,0xe1bf95)
 for(let j=0;j<7&&off+j<rows.length;j++)type(95,82+j*16,rows[off+j],P.blue)
 if(pages>1){
  key('front',95,195,44,18,'上页',off?()=>s.leaf--:null)
  center(139,198,44,((s.leaf||0)+1)+'/'+pages,P.coffee)
  key('more',183,195,44,18,'下页',off+7<rows.length?()=>s.leaf=(s.leaf||0)+1:null)
 }else if(u)type(95,198,date(u)+' 交班前　'+(u===g.day?'就剩今晚':'还来得及'),P.mark,0,s.bundle?186:311)
 else if(a.pin)type(95,198,'已经夹好',P.mark,0,186)
 else type(95,198,'收信人　小满',P.coffee,0,186)
 if(s.bundle)right(406,198,'第 '+(s.k+1)+' / '+s.bundle.length+' 封',P.coffee,118)
 if(a.pin){
  // 纸边两侧绕过来的一枚黄铜针。
  for(let j of [2,1,0]){
   let c=j===0?0xd69849:j===1?0x613631:0xb68c65
   path(c,48+j,138,48+j,164,46+j,166,40+j,166,38+j,164,38+j,128,40+j,126,51+j,126,53+j,128,53+j,158,51+j,160,44+j,160)
  }
  box(48,143,1,18,0xffdd89);box(53,130,1,21,0xffeb99)
 }
 key('pin',58,221,70,22,a.pin?'取下夹子':'夹起来',()=>{a.pin=!a.pin;fx('snap')},'ghost')
 key('list',131,221,56,22,'信箱',()=>ui.history.at(-1)?.[0]==='mail'?back():go('mail',{},true))
 key('prev',189,221,61,22,'上一封',s.k>0?()=>leafPost(s,-1):null)
 key('next',252,221,61,22,'下一封',s.k<s.bundle?.length-1?()=>leafPost(s,1):null)
 key('go',317,221,94,22,tapeLetter(a)?'放磁带':boxLabels[a.route]||'合上',()=>tapeLetter(a)?recallTape(a.ref):routeLetter(a),'red')
}

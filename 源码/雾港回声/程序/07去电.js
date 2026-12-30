// 胶木电话：真实号码、重拨、转接和线路忙音。听筒保留手动拨号方式。
function coil(a,b,u,v,s,c=0x170e19){
 let ox=a,oy=b
 for(let k=0;k<=95;k++){
  let f=k/95
  let x=lerp(a,u,f)+5*cos(k*.99),y=lerp(b,v,f)+s*sin(PI*f)+4*sin(k*.99)
  for(let i=2;i>=-1;i--)line(ox,oy+i,x,y+i,i===-1?mix(c,0xe6a877,.35):c)
  ox=x;oy=y
 }
}
function rotaryDesk(s,x=116,y=139){
 const v=0x581e25,l=0xf15a34,a=0xb63228,b=0x87202a,d=0x391929,o=0x211223
 const cream=0xffda90,base=0xb28058
 oval(x,y+56,92,16,0x1a101b)
 coil(x-73,y-54,-11,y+58,28)
 coil(x+70,y+5,x+9,y+142,34,d)
 poly(o,x-61,y-60,x+60,y-60,x+83,y+36,x+80,y+62,x-79,y+62,x-83,y+36)
 chamfer(x-80,y+18,161,43,8,v)
 chamfer(x-80,y+20,161,34,7,b)
 box(x-71,y+52,143,3,0x69182b)
 box(x-62,y+56,116,1,0xd7452a)
 for(let j=0;j<110;j++){
  let w=58+floor(.205*j)
  let c=gradient([[0,0x7c1f29],[.22,0xf64829],[.6,0xb02b27],[.97,0xe44b2a],[1,0xff9960]],j/109)
  box(x-w,y-62+j,w*2,1,c);box(x-w,y-62+j,4,1,mix(c,o,.3))
  box(x+w-9,y-62+j,8,1,mix(c,d,.35));p(x-w+4,y-62+j,mix(c,cream,.4))
 }
 for(let j=0;j<3;j++)box(x+54,y+32+j*4,15,2,v)
 for(let s1 of [-1,1]){
  let r=x+54*s1
  chamfer(r-14,y-74,28,30,5,d);chamfer(r-13,y-73,26,28,4,a)
  box(r-9,y-72,18,5,0x45152a);box(r-8,y-71,16,2,cream)
  box(r-12,y-51,22,1,0xff7038)
 }
 let up=s.line!=null||s.tone
 let u=up?y-101:y-80
 if(!up){
  chamfer(x-78,u-4,158,21,6,o);chamfer(x-76,u-5,154,20,7,d)
  chamfer(x-70,u-6,143,17,6,0x85202a)
  box(x-63,u-6,124,4,l);box(x-52,u-5,89,1,0xffbc64)
  for(let s1 of [-1,1]){
   let q=x+s1*64
   chamfer(q-19,u-7,40,36,10,o)
   chamfer(q-18,u-9,38,34,10,b);chamfer(q-16,u-9,34,29,9,a)
   box(q-11,u-8,24,4,l);box(q-10,u-8,14,2,0xffcc80)
   box(q-15,u+17,34,4,0x591c26);box(q-12,u+22,28,1,l)
   for(let j=0;j<4;j++)box(q-8+j*5,u+12,2,5,b)
  }
 }else{
  coil(x-65,y-50,-8,-3,2)
  chamfer(x-68,12,136,26,4,0x170f20)
  center(x-68,19,136,'通话中　'+s.no,C.gold)
  for(let i=0;i<6;i++){let dy=2+R(abs(sin(i*5+(ui.dim?0:ui.t*6)))*6);box(x-61+i*3,25-floor(dy/2),1,dy,C.red)}
 }
 const jx=x,jy=y-1
 oval(jx,jy,54,49,d);oval(jx,jy-2,53,48,0xf78848)
 oval(jx,jy,51,47,0x6a3832);oval(jx,jy,50,46,0x161426)
 oval(jx,jy,47,43,0x342131)
 for(let j=0;j<10;j++){
  let angle=-.17*PI-.153*PI*j,u=jx+R(cos(angle)*37),v=jy+R(sin(angle)*33)
  const n=String((j+1)%10)
  let hot=hit('dial'+n,u-9,v-8,19,17,'拨 '+n,()=>{
   if(s.line!=null||s.tone){s.no='';s.line=null;s.tone='';s.bad=false}
   s.no=s.no.length>=4?n:s.no+n;fx('tick');fx('key',.05)
  })
  oval(u,v,10,9,base);oval(u,v,9,8,hot?0xf07639:cream);oval(u,v-1,8,7,hot?0xffda7c:0xffe8bb)
  center(u-8,v-6,17,n,0x4b2930)
 }
 poly(0xc69665,x+27,y+12,x+57,y+16,x+54,y+27,x+31,y+17)
 line(x+28,y+13,x+55,y+17,0xffeb91)
 oval(x,jy,25,22,0x1a1224);oval(x,jy,23,20,0xb78053);oval(x,jy,21,18,0xfee2a9)
 micro(x-8,jy-11,'H-P 6',P.coffee)
 center(x-21,jy-3,42,s.no.padEnd(4,'-'),P.mark,1)
 key('erase',28,219,49,22,'退格',()=>{s.no=s.no.slice(0,-1);s.line=null;s.tone=''},'charcoal')
 key('hang',80,219,53,22,'挂断',()=>{s.line=null;s.no='';s.tone='';s.bad=false;s.chat=null;fx('press')},'charcoal')
 key('call',137,219,66,22,'拨号',()=>dial(s),'lit')
}
function dial(s){
 if(!/^\d{4}$/.test(s.no)){tell('这座城的号码是四位数');return}
 if(s.line!=null||s.tone){s.line=null;s.tone=''}
 const i=ROOM.findIndex(r=>r.number===s.no)
 g.network.last=s.no;s.bad=false;s.chat=null
 if(normal()&&/^10(0[1-9]|1[0-2])$/.test(s.no))return returnStreet(Number(s.no.slice(2))-1)
 if(s.no==='0000'){
  s.tone='值班员，请说。两件相互印证的东西，或一件加一位引路人。核完登记再去找接电话的人。';fx('ring');return
 }
 if(i<0||i+1>daysSeen()||(!g.rooms[i]&&!g.contacts[i]&&!freeView())){
  fx('fail');s.tone='嘟。嘟。线路没开。查号台的号码是 0000。';return
 }
 s.line=i;remember(i);g.job=i+1;playRinger();startAnswer(s)
}
function talkTo(d){
 const r=ROOM[caseOf(d).lead]
 const s={no:r.number}
 if(!g.contacts[r.id]&&!g.folders[d])return go('directory',{d})
 go('phone',s)
 dial(s)
}
function testify(s,d,id){
 const c=caseOf(d)
 if(!g.seen[id])return rewindFor(F(id))
 if(id!==needed(d)){
  fx('fail');s.bad=id+1
  g.critics[d]=(g.critics[d]||0)+1
  if(g.critics[d]===2&&g.mode==='hard'){g.heat=min(10,g.heat+1);tell('电话局起了疑心，暴露上升')}
  return
 }
 fx('clue')
 if(!g.listened[d]){
  g.listened[d]={at:now(),id}
  log('通话　'+RNAME(c.lead)+'讲了实情',2)
  g.favor[c.lead]=(g.favor[c.lead]||0)+1
 }
 s.bad=false
}
panels.phone=s=>{
 deskWood()
 s.no??=''
 if(s.line!=null&&normal())return inCall(s)
 rotaryDesk(s)
 if(normal()){
  key('relief',30,12,169,22,'换班簿　'+joinedCount()+' / 12',reliefBook,'charcoal','问一位街坊愿不愿意过来代班')
  const live=kioskOpen()
  key('booths',43,244,145,20,live?bellTime()?'接听公话 '+handsetNo(district(g.day)):'回拨 '+handsetNo(district(g.day)):'公话簿　'+kioskDone()+' / 12',live?()=>returnStreet(district(g.day)):()=>go('boothbook'),live?'lit':'charcoal')
 }
 const i=s.line,r=ROOM[i],d=i!=null?i+1:g.job,q=caseOf(d)
 sheetOf(220,20,230,238,0xbf8961)
 sheetOf(216,15,230,240,0xf7dfb4)
 spiralAt(218,26,209)
 leaveX(427,10)
 if(i==null){
  type(235,28,'常用号码',P.ink,2);box(235,46,191,1,P.ink)
  if(s.tone){
   text(235,61,s.tone,186,P.blue,7)
   key('redial',235,185,83,19,'再拨',()=>dial(s))
   key('list',328,185,83,19,'通讯录',()=>{s.line=null;s.tone='';s.no=''})
  }else{
   const people=listKnown()
   if(!people.length){
    type(235,61,'0000　查号台',P.mark)
    text(235,89,'号码还没记上。找两件相互印证的东西，或带一件原件，请旧相识引路。',186,P.ink,5)
    text(235,157,'点左边的转盘也能拨号。',185,P.coffee,3)
   }
   let off=turnPages(people.length,6,232,191,s)
   people.slice(off,off+6).forEach((n,j)=>{
    let a=ROOM[n]
    pencil(232,52+j*22,196,a.name+'　'+a.spot,a.number,()=>{s.no=a.number;dial(s)},'number'+n,false,P.ink,22)
   })
  }
  key('last',231,218,82,21,'上次号码',()=>{s.no=g.network.last||'0000';s.tone=''})
  key('go',320,218,107,21,'去查号',()=>go('directory'),'red')
  return
 }
 mugShot(i,232,31)
 tapeOn(247,24)
 type(310,34,r.name,P.mark,3)
 type(310,53,r.job,P.coffee)
 type(310,72,r.spot,P.ink)
 key('bio',307,88,82,18,'住户资料',()=>openPerson(i))
 dotted(232,112,195,P.faint)
 if(!normal()||g.decisions[d]||s.chat){
  const msg=s.chat||g.decisions[d]&&q.ways[g.decisions[d].pick][g.day>d?'later':'reply']||r.recall
  text(232,121,msg,197,P.blue,6)
  key('aside',230,219,88,20,s.chat?'回到正题':'聊聊过去',()=>s.chat=s.chat?null:r.recall)
  key('go',324,219,105,20,normal()?currentVerb(d):'挂断',()=>normal()?stepInto(d):back(),'red')
 }else if(!g.folders[d]){
  text(232,122,'“先去查号台核对底账。有认识的人，也能请人带个话。”',192,P.ink,5)
  key('go',324,219,105,20,'查登记',()=>go('directory',{d}),'red')
 }else if(g.listened[d]){
  text(232,121,'“'+q.reply+'”',197,P.blue,6,15)
  key('aside',231,217,86,21,'多问一句',()=>s.chat=r.recall)
  key('go',324,217,105,21,currentVerb(d),()=>stepInto(d),'red')
 }else{
  text(231,120,'“'+q.ask[0]+'”',199,P.ink,3,14)
  if(s.bad)type(233,163,'“不是这个。再想想。”',P.mark)
  else type(233,163,'把一件东西念给对方听',P.coffee)
  q.ids.forEach((n,k)=>{
   const f=F(n),yes=g.seen[n]
   pencil(230,179+k*21,200,yes?f.name:'回放寻找',yes?'出示':ROOM[f.cam].spot,()=>testify(s,d,n),'show'+k,s.bad===n+1,yes?P.blue:P.coffee)
  })
 }
}


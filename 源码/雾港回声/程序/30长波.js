// 两秒钟的旧录音。三段波形与试听走同一组相移、反相，静音也可以凭合成轨完成操作。
const phaseBand=t=>sin(t)*.5+cos(2*t+.25)*.3+sin(t*3-.39)*.2
function phaseLevel(v,q,i,t){
 const a=phaseBand(t),b=(v.flip===q[2]?-1:1)*phaseBand(t+TAU*(q[1]-v.x)/12)
 return i===0?a:i===1?b:(a+b)*.6
}
let oldSignal=null
function audition(v,q){
 let ok=v.flip===q[2]&&v.x===q[1]
 if(!ui.audio||!ui.foley||!ac)return tell(ok?'底噪静了，能听到两下敲碗声。':'底噪盖住了敲碗的声音。')
 if(oldSignal){try{oldSignal.stop()}catch(e){}}
 const n=ac.sampleRate,s=ac.createBufferSource(),b=ac.createBuffer(1,2*n,n),a=b.getChannelData(0)
 let seed=913001
 const click=t=>t<0?0:(.077*sin(TAU*1631*t)*Math.exp(-22*t)+.049*sin(TAU*2190*t)*Math.exp(-33*t)+.055*sin(TAU*439*t)*Math.exp(-60*t)+.21*(seed/4294967296-.5)*Math.exp(-70*t))
 const missing=!ok
 for(let i=0;i<n*2;i++){
  seed=(Math.imul(1664525,seed)+1013904223)>>>0
  let t=i/n
  let hum=phaseLevel(v,q,2,TAU*120*t+sin(t*13)*.13)
  a[i]=(.055*hum+(missing?.024:.002)*(seed/4294967296-.5)+click(t-.6)+click(t-.925)*.77)*min(1,40*t,40*(2-t))
 }
 oldSignal=s;s.buffer=b;s.connect(fxBus);s.start()
 if(ui.sub!==false)tell(ok?'沙沙声退了。碗沿，嗒、嗒。':'底噪很重，碗沿响了两下。')
}
machine('phase','双轨消噪',()=>({x:0,flip:0}),(v,q)=>{
 panel(34,52,243,110,C.black,0x9c5a45,0x271729,0x704146)
 for(let i=0;i<3;i++){
  let y=71+i*35,col=[0xffad48,0xff5f53,0xaaccff][i]
  type(41,y-6,['原声','杂音','合成'][i],col)
  for(let j=-1;j<=1;j++)line(75,y+10*j,269,y+10*j,0x3a2632)
  let last=0
  for(let j=0;j<192;j++){
   let a=76+j,dy=-R(14*phaseLevel(v,q,i,j*TAU/96))
   if(j%8===0)box(a,y-15,1,31,0x56303e)
   if(j)line(a-1,y+last,a,y+dy,col)
   if(i===2&&v.x===q[1]&&v.flip===q[2]&&(j===58||j===89))box(a,y-9,1,18,0xffeabb)
   last=dy
  }
 }
 adjust('earlier',34,170,49,31,'左移',()=>v.x=mod(v.x-1,12))
 adjust('later',86,170,49,31,'右移',()=>v.x=mod(v.x+1,12))
 adjust('polarity',138,170,67,31,v.flip?'已反相':'反相',()=>v.flip^=1,'翻转杂音',v.flip?P.mark:0x6e4542)
 adjust('hear',208,170,68,31,'试听',()=>audition(v,q),'听两秒钟',0x425479)
},(v,q)=>v.x===q[1]&&v.flip===q[2],(v,q)=>['两条线里会有一样的杂音。让一条的山峰填进另一条的山谷。','按反相键翻转杂音。位置每十二格转一圈，看合成轨直到只剩两根小刺。','先复位，右移 '+q[1]+' 格，'+(q[2]?'按一次反相。':'不需要反相。')],(v,q)=>v.x===q[1]?'峰和谷反了。':'两秒的杂音还没消掉。')
const citySteps=(a,b)=>abs(mod(a,6)-mod(b,6))+abs(floor(a/6)-floor(b/6))
machine('beacon','电波定向',()=>({p:-1}),(v,q)=>{
 panel(36,52,155,156,C.black,0xa76c56,0x25243f,0x583746)
 let point=i=>[51+mod(i,6)*25,67+floor(i/6)*25]
 const sites=[0,5,30]
 // 三个测站使用与地图完全相同的代号，防止“台”被误识别为桌子或计量单位。
 const station=i=>langBook&&!['zh-Hant','ja'].includes(gameLang)?stampWide+'ABC'[i]:'甲乙丙'[i]
 for(let i=0;i<36;i++){
  let [x,y]=point(i),n=sites.indexOf(i)
  let hot=hit('loc'+i,x-12,y-12,25,25,'第 '+(floor(i/6)+1)+' 行，第 '+(i%6+1)+' 列',()=>{v.p=i;fx('tick')})
  box(x-11,y-11,23,23,hot?0x9f4f42:i===v.p?0xc24736:n<0?(i%6<floor(i/6)+1?0x734840:0x394065):0xa67040)
  if(n>=0)center(x-11,y-6,23,station(n),C.white)
  else if(i===v.p){oval(x,y,7,7,C.gold);oval(x,y,5,5,0x721f32);oval(x,y,2,2,C.white)}
  else if(i%6>=floor(i/6)+1){path(0x636894,x-6,y,x-4,y-1,x,y+1,x+5,y-1)}
  else{box(x-5,y-4,7,8,0x58333b);box(x-1,y+2,7,4,0x613b40)}
 }
 for(let j=0;j<3;j++){
  let x=200,y=61+39*j,n=v.p<0?null:citySteps(v.p,sites[j])
  if(langBook){
   type(x,y,station(j),C.gold,0,16)
   right(273,y,n==null?'?':String(n),C.text,52)
  }else{
   type(x,y,'甲乙丙'[j]+'台',C.gold)
   right(273,y,n==null?'？':n+' 段',C.text)
  }
  for(let i=0;i<10;i++)box(x+i*7,y+19,5,5,i<n?0xe09353:0x503042)
 }
 if(langBook)text(199,167,'横竖各算一段',82,C.light,3,12)
 else text(199,176,'横竖各算一段',78,C.light,2,14)
},(v,q)=>v.p===q[1],(v,q)=>{
 let i=q[1];return ['按格子，看三座台各要走几段。只计横竖，不走斜线。','依次找离甲 '+citySteps(0,i)+'、乙 '+citySteps(5,i)+'、丙 '+citySteps(30,i)+' 段的位置。','从左上角起，第 '+(floor(i/6)+1)+' 行，第 '+(i%6+1)+' 列。']
},(v,q)=>v.p<0?'先选定一格。':('甲乙丙'[[0,5,30].findIndex(i=>citySteps(i,v.p)!==citySteps(i,q[1]))]+'台的距离还差一点。'))

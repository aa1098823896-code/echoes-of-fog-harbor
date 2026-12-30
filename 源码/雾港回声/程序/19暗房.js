function filmStrip(x,y,w,h){
 box(x,y,w,h,0x110e1b);box(x,y+2,w,1,0x774b45)
 for(let i=0;i<floor(w/10);i++){
  box(x+4+10*i,y+4,6,5,0xc78d58)
  box(x+4+10*i,y+h-9,6,5,0xc78d58)
 }
}
function halfFace(x,y,m){
 const a=mix(0x342737,0xffe1ae,m)
 const b=mix(0x221a29,0x9d4954,m),c=mix(0x291d2c,0x643748,m)
 box(x-43,y-28,85,73,b)
 for(let i=0;i<9;i++)box(x-37+i*9,y-28,3,73,c)
 oval(x+11,y-3,14,19,ink);oval(x+14,y,12,14,a)
 for(let j=0;j<2;j++)box(x+11+j*8,y,4,1,c)
 oval(x+10,y-11,15,5,ink);oval(x+16,y-9,14,2,c)
 box(x+15,y+10,6,1,c)
 poly(ink,x-12,y+40,x-6,y+21,x+12,y+11,x+29,y+17,x+37,y+40)
 oval(x-13,y+19,11,10,a);oval(x-14,y+17,7,6,c);oval(x-12,y+20,6,5,a)
 oval(x+1,y+35,23,9,mix(b,a,.53))
 box(x-34,y-28,2,73,ink)
 poly(mix(b,a,.3),x-32,y+3,x-25,y-28,x-19,y-28,x-32,y+29)
 line(x-26,y+31,x-17,y-14,a)
}
machine('focus','暗房计时器',()=>({values:[0,0,0]}),(v,q)=>{
 const n=sum(v.values.map((x,j)=>abs(x-q[j+1]))),lit=sat(1-n/9)
 panel(37,58,105,135,C.black,0x864855,0x4b2636,0x200e19)
 lampEye(49,70,true)
 box(43,79,93,84,mix(0x56303e,0xfcd69a,lit))
 halfFace(90,112,lit)
 seed=n*174
 for(let i=0;i<min(n*510,6200);i++)box(ri(48,131),ri(84,156),1,1,pick([0x4a1b2c,0x311723,0x502231]))
 center(39,171,100,n?'潜影':'显像',C.gold)
 for(let i=0;i<3;i++){
  const x=151+44*i,t=v.values[i],c=[0xc44933,0x805165,0xb47049][i]
  center(x,59,40,['显影','停显','定影'][i],C.text)
  panel(x+1,78,36,82,C.black,0xb37565,0x231727,0x91665a)
  for(let k=0;k<6;k++)box(x+5,144-12*k,28,10,k<t?c:0x3b2734)
  if(t)box(x+5,156-12*t,28,2,0xffb168)
  hit('tank'+i,x,76,40,84,'点槽壁设定时间',()=>v.values[i]=clamp(0,R((157-ui.my)/12),6),'tick')
  adjust('tankmore'+i,x,168,40,25,t+' +',()=>v.values[i]=(t+1)%7)
 }
 center(37,197,237,'调节三个槽，画面会逐渐显现',C.light)
},(v,q)=>v.values.every((x,j)=>x===q[j+1]),(v,q)=>['在右侧的原件里找三个数，点槽或下方加号设置。','顺序是显影、停显、定影。最后一档再点回零。','三个槽依次调为 '+q.slice(1).join('、')+'。'],'相纸上只剩红影，重新换掉药液的时间。')
machine('film','三头接片台',()=>({steps:[0,0,0]}),(v,q,c)=>{
 filmStrip(32,78,250,83)
 for(let i=0;i<3;i++){
  let x=39+i*81
  // 画面从当天对应房间的原格直接取片
  const f=F(c.ids[(v.steps[i]+i)%3])
  photoClip(x,93,f.cam,c.day,f.start,73,51,f.id)
  const hot=hit('roll'+i,x,93,73,66,'切换边号',()=>v.steps[i]=(v.steps[i]+1)%10)
  if(hot)corners(x-1,92,75,53,C.white)
  adjust('down'+i,x+1,170,21,24,'-',()=>v.steps[i]=mod(v.steps[i]-1,10))
  adjust('up'+i,x+51,170,21,24,'+',()=>v.steps[i]=(v.steps[i]+1)%10)
  numberRoll(x+25,170,v.steps[i],hot,24)
 }
 center(30,55,250,'填写边号　/　'+q[2],C.text)
},(v,q)=>v.steps.join('')===q[1],(v,q)=>['找原件上的三格编号。分别看清哪一格在讲哪一件事。','按上方文字提示的先后，数字剪接，不按发现顺序。','左到右依次是 '+[...q[1]].join('、')+'。'],'片子的顺序颠倒了。再对照一次文字。')
const signalWords=s=>s.replaceAll('.','短').replaceAll('-','长')
function signalView(x,y,s){
 let a=x
 for(let ch of s){
  let w=ch==='.'?12:26
  box(a,y,w,9,0xe45234);box(a+1,y+1,w-2,3,C.gold)
  center(a,y+15,w,ch==='.'?'短':'长',C.text)
  a+=w+7
 }
}
function playPulse(str){
 let at=0
 for(let x of str){fx(x==='.'?'short':'long',at);at+=x==='.'?.31:.58}
}
machine('pulse','电键传信',()=>({input:''}),(v,q)=>{
 panel(39,57,233,74,C.black,0x9c6754,0x1f1929,0x564044)
 type(52,66,'电文',C.gold);right(257,66,v.input.length+' / '+q[1].length,C.light)
 signalView(54,91,v.input)
 for(let j=0;j<2;j++){
  let x=43+j*69
  panel(x,146,61,48,C.black,0x92654e,0x704344,0x401d2e)
  let hot=hit('signal'+j,x,141,62,58,j?'长音':'短音',()=>{
   if(v.input.length>=q[1].length)return tell('先撤掉最后一个信号。')
   v.input+=j?'-':'.';fx(j?'long':'short')
  })
  oval(x+29,167,21,12,0x2b1723);oval(x+29,163,21,12,hot?C.gold:0xc25035)
  center(x,157,60,j?'长':'短',hot?P.ink:C.text)
 }
 deckKey('undo',191,145,77,'撤一笔',()=>v.input=v.input.slice(0,-1))
 deckKey('listen',191,174,77,'听一遍',()=>playPulse(v.input))
},(v,q)=>v.input===q[1],(v,q)=>['长短两种信号，一次按一个。声音关掉也能看电文。','一共有 '+q[1].length+' 下，第一下是'+signalWords(q[1][0])+'。','从左到右，'+signalWords(q[1])+'。'],'回线没有响。检查长短和顺序。')
machine('loom','挑针板',q=>({row:q[2]||'00000'}),(v,q)=>{
 const n=q[1].length,w=floor(222/n)
 panel(34,57,242,141,0x20111e,0xd3915d,0x723634,0x221225)
 for(let j=0;j<7;j++)box(44,77+j*5,220,3,j%2?0xbf6340:0xf1a968)
 for(let i=0;i<n;i++){
  let x=46+i*w,u=x+floor(w/2),b=v.row[i]==='1'
  let hot=hit('loom'+i,x,62,w,111,'第 '+(i+1)+' 针',()=>{
   let a=[...v.row]
   for(let j=0;j<n;j++)if(j===i||q[3]&&abs(j-i)===1)a[j]=a[j]==='0'?'1':'0'
   v.row=a.join('');fx('press')
  })
  box(u-7,67,15,86,0x24152a)
  for(let k=0;k<4;k++)box(u-6+k*3,69,2,75,b?0xef9c71:0x8f5263)
  let y=b?77:111
  box(u-2,y+6,5,43,0x332239)
  panel(u-13,y,27,27,C.black,0xffd092,hot?C.gold:b?0xc84028:0x534155,0x482337)
  center(u-13,y+7,27,b?'挑':'压',hot?C.black:C.text)
  lampEye(u,163,b,C.gold)
 }
 center(34,179,240,q[3]?'一针带起左右两针':'亮灯为挑，熄灯为压',C.text)
},(v,q)=>v.row===q[1],(v,q)=>['从最左边一格起数，点击针板改变状态。','按证物里写的分开处理，灭的灯代表压下。','最后应该是 '+q[1].replaceAll('1','挑').replaceAll('0','压')+'。'],'布面不整齐，针脚还得挪一挪。')


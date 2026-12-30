// 潮汐室：调度保持脚底、椅面和交接过渡，换掉每天在同一地点所做的事。
// 色板只在衣服原有的格子上替换。当天光线依旧由镜头计算。
const fabric=[0xf1b86c,0xb36641,0xffdf91,0xde9453,0xffca81,0xd68a51,0xaf553c,0xd77a43,0xce7042,0xec9b52,0xf3aa59,0xffda7e,0xbc593a,0xffc96f,0xa44b37,0xe1864f,0xae583d]
const wardrobe=[null,
 [0x79c6ba,0x335664,0xd3ebc2,0x598c89,0xa0dbba,0x497b78,0x374e65,0x396d77,0x366270,0x57938d,0x65aca2,0xbae1b7,0x36485e,0xa3dcae,0x253955,0x497f83,0x31465e],
 [0xe69b93,0x93455a,0xffcd9f,0xbf6d76,0xfeb199,0xb46469,0x803851,0xb2515e,0x994755,0xd47572,0xe6867d,0xffbe9d,0x8f394a,0xf7aa88,0x733044,0xc0676b,0x7d3347],
 [0xedc986,0xa4705a,0xfff6b7,0xdd9656,0xfdd697,0xcb8c66,0xab5b4e,0x915040,0xaa644c,0xda9561,0xeab47b,0xf9d995,0x8d5246,0xffcf8a,0x664045,0xbe7e52,0x7d4847]
].map(set=>set&&new Map(fabric.map((c,i)=>[c,set[i]])))
function dailyState(t,d=1){
 const base=locate(t),day=mod(d-1,4)+1,h=hourAt(t),m=h*60
 let k=base.key
 const returned=id=>visited(id,d,m)
 if(day!==1){
  // 坐在书桌前的三段。读函、誊写、打盹、等电话都保留原来的起坐过渡。
  if(k==='write'&&base.duration>10&&day===3)k='read'
  else if(k==='read'&&h<12.3&&day===2)k='write'
  else if(k==='write'&&base.duration<10&&day===2)k='read'
  else if(k==='write'&&base.duration<10&&day===4)k='phone'
  else if(k==='phone'&&day===3&&returned('sold'))k='gaze'
  else if(k==='doze'&&day===2)k=returned('post')?'read':'write'
  else if(k==='doze'&&day===4)k='read'
  else if(k==='read'&&h>15&&h<17.3&&day===4)k='write'
  else if(k==='watch'&&day===4)k='phone'
  else if((k==='remote'||k==='remoteOff')&&day===4)k='read'
  else if(k==='read'&&h>22.4&&day===3)k='write'
  else if(k==='signal')k=day===2?'phone':'gaze'
 }
 const s=state(t,k===base.key?base:{...base,key:k})
 s.day=day
 const scene=voiceHere(d,m,0)
 if(scene&&!s.lie)s.speak=true
 return s
}
function deskToday(s){
 // 缺口朝里的旧杯。第二天以后，信到才把它放在另一只杯子旁。
 const d=s.day,m=s.h*60
 if(d===1||visited('post',d,m)){
  cupAt(108,87);p(108,85,0x51353d);p(109,84,0x57333c)
 }
 if(d>=2){
  box(82,134,18,2,0x412936)
  for(let j=0;j<3;j++){
   const x=81+6*j
   box(x,127+j,5,7-j,0x3a333e);box(x+1,128+j,3,5-j,[0xe05037,0xeebb5c,0x5eaeac][j])
   box(x,127+j,5,1,0xefd090);p(x+1,129+j,0xffe29c)
  }
  if(d===2&&m>=670){
   box(97,102,9,2,0x496972);box(98,101,7,2,0xa9ced0);p(99,102,ink);p(102,102,ink)
  }
  if(d===4||visited('return',d,m)){
   poly(0x713a38,68,104,76,98,82,104);poly(0xf1d1a1,68,101,83,101,79,105,71,105)
   poly(0xf9e7ac,72,101,76,96,79,101);line(72,102,80,102,0xc27848)
  }
 }
}


// 尾声可留空房间。保留原有的光影、遮挡和道具锚点，不将旧影像当作背景贴回去。
function homeAfter(sec,hour,action){
 const shot=shots.find(q=>q.key===(action||'gaze'))
 const t=shot.t+mod(sec,shot.duration),s=state(t)
 Object.assign(s,{day:3,h:hour,vacant:!action,bed:!action,lamp:hour<7||hour>=18,kit:0,tv:0,speak:false})
 draw(t,3,s)
 return out
}

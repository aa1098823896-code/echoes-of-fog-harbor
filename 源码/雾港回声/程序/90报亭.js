// 打开次日早讯，放下报纸。末班的见闻和补办过的案子，可从回执或片尾重看。
// 详情页按实际办理日期的下一班回看。若未办理，保留卖报人闲话。
function streetDay(d,v){return clamp(2,(v?.d||d)+1,48)}
panels.newsstand=s=>{
 const v=g.decisions[s.d],c=caseOf(s.d)
 s.vista=streetDay(s.d,v)
 mornBanner(s.vista,ROOM[c.lead],true,s.d,v)
 key('go',386,235,81,23,'返回',back,'lit')
}
function kioskScene(o,origin,v){
 const {t,z,navy}=o,memo=kioskMemo(origin,v),r=v?.pick??-1
 const timber=0x54283a,black=0x221323,gold=0xffb356,red=0xc44232,rust=0x8b332b,ink=0x26172c
 const ivory=0xffecb2,mid=0xb36342,orange=0xf48541
 seed=7963
 box(242,0,238,220,black)
 for(let i=0;i<13;i++){
  let x=245+19*i,col=pick([0x59263a,0x512034,0x48203a,0x402137])
  box(x,28,18,155,col);box(x,31,1,155,0x81404a)
  for(let j=0;j<22;j++)box(x+ri(2,15),ri(35,145),1,ri(4,24),mix(col,timber,rng()))
 }
 // 报架只占四十格。报纸边有铅条和缠在旧杂志上的草绳。
 for(let j=0;j<4;j++){
  const y=28+35*j
  for(let i=0;i<2;i++){
   let a=420+29*i
   box(a,y,25,33,ink);box(a+1,y+1,23,32,pick([0xedb571,0xd37d4f,0x864056,0xbb5033,0xf2b45a]))
   box(a+2,y+2,20,4,red)
   for(let k=0;k<3;k++)box(a+4+k*6,y+2,4,3,ivory)
   for(let k=0;k<2;k++)box(a+2,y+8+k*2,20,1,wallInk(j))
   oval(a+14,y+22,7,7,wallInk(i));box(a+11,y+18,10,4,orange)
   box(a+2,y+13,4,9,wallInk(j));box(a,y+23,24,1,ivory);p(a+14,y+17,ivory)
  }
  beam(414,y+29,63,6,black,0x713237,0x924137,0xcb7048)
 }
 function wallInk(i){return i%2?0x4e2442:0x7a3537}
 box(414,19,4,143,black);box(416,21,1,143,mid)
 for(let x of [239,470]){
  beam(x,12,10,210,black,0x67263a,0x8d3d37,0xbb6645)
  box(x,13,2,206,black);box(x+3,25,1,194,0xcc7542)
  for(let j of [48,116,164,188]){box(x-1,j,11,5,ink);box(x,j,10,1,mid);box(x+3,j+2,2,1,gold)}
 }
 // 亚麻遮阳布与吊灯
 box(227,0,253,21,black)
 for(let i=0;i<16;i++){
  const a=229+17*i,b=i%2?0xda492e:0xffc879
  box(a,0,17,17,b)
  poly(b,a,14,a+16,14,a+15,20,a+13,22,a+4,22,a+1,20)
  box(a,1,2,15,i%2?rust:0xe39158);box(a+14,2,2,13,mix(b,ivory,.31))
  box(a+2,14,13,2,i%2?rust:0xf29958);box(a+4,20,9,1,i%2?orange:ivory)
 }
 box(225,0,255,3,0x552034)
 box(254,22,1,18,ink);box(253,22,1,19,mid)
 oval(254,51,4,7,ivory);poly(black,239,49,247,42,249,38,259,38,261,42,270,49)
 path(orange,240,48,248,42,250,39,258,39);box(240,49,30,2,orange);box(245,51,18,2,ivory)
 lampBloom(254,56,40,52,0xff9430,.5)
 // 木招牌
 for(let x of [296,389]){box(x,19,2,16,black);box(x,20,1,13,mid)}
 box(274,31,137,28,ink);panel(275,30,133,26,black,0xffc369,rust,0x632337)
 box(279,34,125,18,0x722338)
 center(279,37,125,'街角报亭　'+idFor(origin-1),ivory,1)
 for(let a of [280,400]){box(a,42,2,2,orange);p(a,42,ivory)}
 // 柜台
 poly(0xae5739,246,155,471,155,479,177,232,177)
 box(234,177,246,45,0x492537)
 for(let i=0;i<78;i++){
  const a=ri(248,465),b=ri(155,176)
  box(a,b,min(472-a,ri(3,44)),1,pick([0x964137,0xd46d42,0xe48948]))
 }
 beam(231,175,249,8,black,0x793239,0x9b3b2b,0xffae53)
 for(let i=0;i<8;i++){
  let u=243+i*29
  box(u,183,28,36,i%2?0x6b2c36:timber);box(u+1,184,2,36,0x923e32)
  for(let j=0;j<4;j++)box(u+ri(6,26),185,1,ri(6,31),0x5a2434)
 }
 box(234,184,245,4,black);box(234,184,245,1,orange)
 // 灯光打在当天客人带来的东西上，保留深浅不同的投影。
 lampBloom(334,132,89,101,orange,.31)
 let base=341,row=165
 const k=r<0?144:(origin-1)*3+r
 kioskProps(k,base,row,t)
 for(let j=0;j<5;j++){
  const a=417+ri(-3,3),b=164-j*4
  box(a-2,b+2,58,4,0x2e1722);box(a,b,54,4,0xbd7551);box(a-1,b,56,2,0xf7c38b)
 }
 box(425,139,38,10,0xecaa64);path(timber,423,146,430,139,460,139,468,146)
 for(let j=0;j<3;j++)box(431,140+2*j,25-j*3,1,0xa04d36)
 box(441,139,3,28,0x81322f);box(441,139,1,28,0xf4b465)
 lampBloom(281,150,69,57,0xff9f40,.13)
 // 来客的对白放到底边，整段可直接看完。
 box(277,192,126,24,ink);box(279,194,122,20,0x35172a)
 center(279,198,122,memo.customer,ivory,1)
 box(270,202,6,1,gold);box(405,202,6,1,gold)
 const rows=boothWords(memo.line)
 if(langBook&&rows.length>2)text(13,230,'“'+memo.line+'”',359,0xffe5bc,3,12)
 else rows.forEach((line,i)=>type(13,rows.length===1?240:232+i*16,line,0xffe5bc))
}
// 一行读得下就居中排在字幕带上。两行优先在对白换气处断开，避免把一个词拆成两半。
function boothWords(line){
 if(langBook)return textRows('“'+line+'”',359,2)
 const s='“'+line+'”'
 if(tw(s)<=359)return [s]
 const parts=Array.from(s),breaks=[]
 for(let i=4;i<parts.length-3;i++){
  if(!/[。？！…，、]/.test(parts[i-1])||/[”’」]/.test(parts[i]))continue
  const a=parts.slice(0,i).join(''),b=parts.slice(i).join(''),u=tw(a),v=tw(b)
  if(u<=359&&v<=359)breaks.push([abs(u-v)+(u<v?49:0)+(/[，、]/.test(parts[i-1])?37:0),a,b])
 }
 return breaks.sort((a,b)=>a[0]-b[0])[0]?.slice(1)||textRows(s,359,2)
}

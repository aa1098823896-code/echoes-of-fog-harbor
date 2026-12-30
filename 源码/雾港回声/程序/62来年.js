// 家书可作为一张印好邮票的明信片带走。相片是阁楼的原格裁片，不缩印整张画面。
const portraitsForMail=[
 ['灯亮之前',1056,3,'',false],['半夜的风',1233,8,'cat',true],['七点一刻',435,2.1,'sip',false],['又下雨了',1355,10,'',false]
]
function postcardArt(n){
 const [title,m,t,act,open]=portraitsForMail[n],letter=homeMail()
 loftRoom.show(t,{lightAt:m,act,open,actionTime:t-2.2})
 let pic=frame.slice(36*480,231*480)
 deskWood()
 const ivory=0xffebbe,carmine=0xbd3928,navy=0x39415e
 sheetOf(15,14,450,230,0xfadca9)
 box(19,18,442,222,ivory)
 // 航空信封蓝红斜边、画框、相角和盖销。
 for(let i=0;i<27;i++)for(let y of [17,237]){
  let x=21+i*16
  poly(i%2?carmine:navy,x,y+2,x+3,y-1,x+11,y-1,x+8,y+2)
 }
 for(let x of [17,460])for(let j=0;j<13;j++){
  let y=25+16*j
  poly(j%2?navy:carmine,x,y,x+2,y-2,x+2,y+7,x,y+9)
 }
 panel(27,27,207,203,0x773f3b,0xf5c586,0xffebc7,0xc27847)
 blit(pic,480,31,31,199,195,121,0)
 for(let [x,y,q,b] of [[29,29,1,1],[232,29,-1,1],[29,227,1,-1],[232,227,-1,-1]]){
  poly(0xb38062,x,y,x+q*12,y,x,y+b*12)
  line(x+q*1,y+b*10,x+q*10,y+b*1,0xfbb878)
 }
 box(242,30,1,198,0xcd9a61);box(243,30,1,198,0xfff7cc)
 for(let i=0;i<6;i++)outline(255+i*13,33,10,12,carmine)
 micro(258,37,'8',carmine);micro(271,37,'6',carmine)
 ;[1,0,2,0].forEach((d,i)=>micro(284+i*13,37,String(d),carmine))
 type(254,61,'给  '+letterName(letter.to),P.ink,1)
 box(402,30,43,42,0xfff1ce);box(404,32,39,38,carmine)
 for(let i=0;i<10;i++){box(401+i*5,29,2,3,0xecc58c);box(401+i*5,70,2,3,0xecc58c)}
 box(406,34,35,32,0xe38e52);oval(429,46,9,9,0xffe599)
 poly(navy,406,54,424,57,441,49,441,66,406,66)
 poly(ivory,412,55,416,49,424,49,420,55)
 box(419,42,1,12,navy);poly(0xb53923,420,42,428,46,420,46)
 micro(426,60,'02',0xffcc79)
 for(let i=0;i<180;i++){
  let a=TAU*i/180
  if(i%14)for(let r of [19,17])p(395+R(sin(a)*r),63+R(cos(a)*r),navy)
 }
 type(383,56,'雾港',navy)
 for(let k=0;k<3;k++)for(let a=0;a<33;a++)p(413+a,56+k*4+R(1.8*sin(a*.35)),navy)
 // 字贴着信纸的基线；空排也保留行距。
 for(let k=0;k<3;k++){
  let y=87+k*36
  lined(254,y+13,190,2,14,0xdcb184)
  text(254,y,evenLetter(homeLine(letter.ids[k]),190),190,P.blue,2,14)
 }
 right(442,197,'小满　于雾港',P.ink,1)
 micro(254,218,'1986.10.20',P.coffee)
 right(443,215,'无人知晓 · 雾港回声',P.coffee)
}
function carryPostcard(s){
 if(!homeMail())return
 postcardArt(s.pic||0)
 // PNG 使用整数格直接写出，故纸边与签名没有二次插值。仅由玩家点击后下载。
 const cv=document.createElement('canvas'),k=3
 cv.width=480*k;cv.height=258*k
 const c=cv.getContext('2d'),img=c.createImageData(cv.width,cv.height)
 for(let y=0;y<cv.height;y++)for(let x=0;x<cv.width;x++){
  let q=frame[floor(x/k)+480*floor(y/k)],i=(y*cv.width+x)*4
  img.data[i]=q>>16;img.data[i+1]=q>>8&255;img.data[i+2]=q&255;img.data[i+3]=255
 }
 c.putImageData(img,0,0)
 const d=document.createElement('a')
 d.href=cv.toDataURL('image/png');d.download='雾港家书·'+portraitsForMail[s.pic||0][0]+'.png'
 document.body.appendChild(d);d.click();d.remove()
}
panels.souvenir=s=>{
 const n=s.pic||0
 postcardArt(n)
 box(0,247,480,23,0x14101d)
 key('back',15,248,70,21,'合上',back,'flat')
 key('prev',102,248,32,21,'<',()=>s.pic=mod(n-1,4),'charcoal','上一张相片')
 center(135,252,144,portraitsForMail[n][0],C.text)
 key('next',280,248,32,21,'>',()=>s.pic=mod(n+1,4),'charcoal','下一张相片')
 key('go',338,248,123,21,'保存明信片',()=>carryPostcard(s),'lit','在本机保存一张带有家书的图片')
}
fadeReel.thinPage=t=>{
 // 窗边茶桌上有两份开头相同的信。
 for(let y=0;y<166;y++)box(0,y,480,1,gradient([[0,0x261531],[44,0x754254],[76,0xf78358],[117,0xffd76a],[165,0x49233b]],y))
 seed=1964
 for(let a=0;a<90;a++)box(ri(0,466),ri(0,76),ri(3,20),1,0xaf5763)
 oval(316,65,24,24,0xfff8af);lampBloom(316,66,78,67,0xffb343,.38)
 for(let x=0;x<480;x+=14)box(x,ri(62,83),17,35,pick([0x4a2945,0x682e47,0x582d4b]))
 endCurtains(t,true);endWood(88,t,true)
 for(let x of [75,381]){
  oval(x,111,38,9,0x5a2841);oval(x,107,35,9,0xd87852)
  oval(x,106,27,6,0xffbf69);oval(x,98,22,12,0xb34139)
  const d=x===75?-1:1
  oval(x+24*d,81,11,11,0xe58450);oval(x+24*d,81,8,7,0x7e3241)
  box(x-22,73,44,26,0xca4d2c)
  oval(x,75,23,8,0xffb557);oval(x,74,21,6,0x682939)
  oval(x+2,76,16,4,0x79303a);box(x+13,85,4,12,0xeb7950)
  for(let i=0;i<4;i++)path(0xffac57,x-18+9*i,88,x-14+9*i,93,x-10+9*i,88)
  for(let j=0;j<47;j++)for(let k=0;k<3;k++)glaze(R(x-7+k*6+sin(j*.19+t*1.38+k)*5),72-j,0xffd4a0,.35*(1-j/47))
 }
 // 来回交换的一张薄纸
 for(let i of [-1,1]){
  let x=R(219+i*(50+3*sin(t*.77))),y=86
  poly(0x422134,x-27,151,x+3,y,x+79,y+4,x+76,156)
  poly(i<0?0xffe6a7:0xf7bc83,x-25,148,x+3,y-2,x+76,y+2,x+72,153)
  type(x+9,y+7,'小满',0x922e38)
  for(let j=0;j<3;j++){
   for(let u=0;u<59;u+=ri(3,7))box(x+5+u-j*4,y+25+j*7,ri(1,4),ri(1,2),0x824646)
  }
 }
 const x=229+R(3*sin(t*1.22))
 poly(0xa63b30,x-9,124,x+14,127,x+19,139,x-12,136)
 poly(0xf9c0a3,x-6,122,x+15,125,x+12,135,x-10,132)
 for(let j=0;j<14;j++){let x=ri(122,322),y=ri(98,140);box(x,y,ri(1,3),1,0xb77966)}
 lampBloom(262,63,127,98,0xff8f47,.13)
}
fadeReel.laterMe=t=>{
 for(let y=0;y<163;y++)box(0,y,480,1,mix(0x493146,0xe78652,y/154))
 seed=2705
 for(let i=-1;i<9;i++){
  let x=i*61-2
  for(let j=-1;j<4;j++){
   let y=4+j*32
   panel(x,y,60,30,0x381d37,0xda8157,pick([0x852d36,0x693047,0x9e3c3b]),0x522338)
   panel(x+6,y+7,47,8,0x421e35,0xf69d54,0x321827,0x6e3340)
   panel(x+19,y+17,22,9,0x481f34,0xd97445,0xffcb77,0x883d38)
   micro(x+23,y+19,zero(1+max(0,j)*8+i),0x813130)
   if(rng()<.33)box(x+10,y+10,35,3,0xf9b56b)
   knobDay(x+8,y+22)
  }
 }
 function knobDay(x,y){oval(x,y,3,3,0x381324);oval(x,y-1,2,2,0xe69442);p(x-1,y-2,0xffda90)}
 endWood(108,t,true)
 box(92,20,263,58,ink);box(94,22,259,54,0xffc574);box(98,25,252,48,0x632239)
 type(119,43,'雾 港 邮 局',0xffce7e,3)
 box(238,31,1,35,0xfb935c)
 micro(255,40,'1 9 8 7',0xffecb8);type(255,52,'十月二十日',0xffd783)
 let a=R(sin(t*.91)*2)
 redLetter(167,88+a,true)
 box(172,97+a,25,9,0xffe4a6);micro(176,99+a,'1986',0x96312d)
 catAt(321,126,t,0x190f22,0xfd9a56)
 lampBloom(236,76,214,133,0xff7832,.13)
}

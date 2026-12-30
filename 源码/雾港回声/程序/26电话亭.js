// 余湾亭。钣金和玻璃的高光在外，接通时亮的是门框内那支灯。
function bayBooth(t,f,elapsed){
 const glint=0xffb65b,night=0x130e20,wine=0x632039,brass=0xce6740
 seed=869
 poly(night,203,6,210,0,446,0,457,10,457,17,447,18,447,154,211,154,211,16,203,15)
 box(214,11,229,150,0x4f273b)
 panel(222,13,140,146,0x110f1c,0x993945,0x321d39,0x291324)
 for(let i=0;i<15;i++){
  let a=226+i*9
  box(a,15,8,132,i<4?0x52334a:0x462339)
  box(a,15,1,132,0x673146)
 }
 for(let i=0;i<15;i++){
  let a=225+i*8,h=ri(78,115)
  box(a,h,7,139-h,0x301d31);box(a,h-1,4,1,0x7e3441)
  for(let j=h+3;j<130;j+=5)box(a+1,j,ri(1,4),2,pick([0xa34f42,0x613241,0x854246]))
 }
 box(223,112,136,7,night);box(224,113,135,1,0xb64a3d)
 box(222,17,139,3,0x743739)
 box(226,16,126,2,0xe47640)
 box(229,15,119,2,mix(0xd96843,0xffef96,f))
 lampBloom(280,17,117,87,0xff9d4c,.29+.25*f)
 lampBloom(242,62,34,84,0xec6156,.31)
 // 投币式公话。铭牌、计费表、插卡缝、找零斗和拨号盘彼此避让。
 box(352,14,88,140,night)
 box(354,16,6,144,0x792435);box(355,16,2,144,0xff924d)
 box(363,16,72,134,0x421f34);box(364,16,70,4,brass)
 for(let a=365;a<=432;a+=3)box(a,19,2,2,0xe77d4b)
 panel(367,23,64,19,night,0xe28b54,0x892b30,0x4f1930)
 type(372,26,'公用电话',0xffce81,2)
 panel(365,44,68,112,night,0xffa35a,0x663047,0x2e142a)
 panel(368,46,62,24,night,0xaf7459,0x33233a,0x231427)
 for(let i=0;i<8;i++){box(371,49+i*2,13,1,night);p(371,49+i*2,0xb34a3c)}
 panel(387,49,40,15,0x121021,0x29172c,0xf4aa58,0xe28040)
 box(390,51,33,1,0xffde79)
 micro(391,54,zero(floor(elapsed/60)%100),0x582132);micro(406,54,zero(floor(elapsed)%60),0x582132)
 box(401,55,2,1,night);box(401,58,2,1,night);box(420,57,2,2,0x78302a)
 panel(368,71,18,39,night,0xbd7557,0x683342,night)
 box(374,74,6,23,night);box(380,74,1,22,glint);box(375,74,1,20,0xa4533c)
 oval(376,102,5,4,night);oval(376,101,4,3,brass);box(374,99,4,1,glint);box(374,101,5,1,0x521a2c)
 panel(388,71,42,49,night,0x31132a,0x201321,0x884344)
 for(let j=0;j<12;j++){
  let x=391+j%3*12,y=74+11*floor(j/3)
  panel(x,y,11,10,0x100d19,0xfaa15b,0x995043,0x461c2b)
  if(j!==9&&j!==11)micro(x+4,y+2,String((j+1)%11),0xffdf97)
  if(j===9||j===11){
   box(x+2,y+2,7,6,0x995043);box(x+3,y+4,5,1,glint)
   if(j===9){line(x+3,y+2,x+7,y+6,glint);line(x+7,y+2,x+3,y+6,glint)}
   else{box(x+3,y+6,5,1,glint);box(x+4,y+3,1,5,glint);box(x+6,y+3,1,5,glint)}
  }
 }
 panel(368,111,18,10,night,0x91484a,0xcb4530,0x531e31)
 box(371,113,11,2,glint);box(371,117,11,1,0x792537)
 panel(368,123,62,23,night,0xa45c4b,0x2d182a,0x391727)
 panel(384,125,42,16,night,0x3f2031,0x1c1021,0x6e3342)
 box(386,126,37,3,0x873345);box(387,126,32,1,glint)
 oval(377,132,6,5,night);oval(377,132,4,3,0x804049);p(377,129,glint)
}
function bayWindow(t,f){
 const night=0x120d20,honey=0xffb758
 if(f<1){
  // 玻璃在暗时压低人物对比。接通后变亮，原有的像素坐标始终不动。
  for(let x=222;x<435;x++){
   const h=x<355?.72:.3,k=mod(x+5,9),b=k===7?.12:k===8?-.06:0
   for(let y=16;y<151;y++)glaze(x,y,k===7?0x4c3256:0x261932,(1-f)*(h+b))
  }
 }
 for(let i=0;i<110;i++)for(let j=0;j<28;j++){
  let x=258-i*.43+j
  if(x>222)glaze(x,15+i,0xffd17c,(j===2?.16:j<7?.06:.025)*(1-i/115))
 }
 for(let a of [226,229,350])shadeBox(a,17,1,129,0xffbb74,.18)
 for(let j=0;j<6;j++)shadeBox(392+j*7,16,3,133,0x1b1330,.13)
 seed=74712
 for(let x of [210,435]){
  box(x,9,12,150,night);box(x+2,12,8,144,0x721c30);box(x+1,12,3,146,0xd7402f)
  box(x+1,13,1,137,0xf67e42);box(x+4,13,1,137,0xf86133)
  for(let i=0;i<13;i++){
   let y=ri(15,142)
   box(x+ri(2,5),y,ri(1,3),ri(1,3),0x993034);p(x+2,y,0xff9741)
  }
  for(let y of [24,83,132]){oval(x+6,y,2,2,0x2e1029);box(x+5,y-1,2,1,0xef8e51)}
 }
 poly(0x751f34,204,6,213,0,446,0,455,9,455,13,205,13)
 poly(0xc9372c,206,7,214,1,445,1,452,7)
 box(211,3,237,1,0xf44f29);box(205,7,248,2,0xec562c);box(208,7,242,1,honey)
 box(207,11,245,2,0x46152a)
 for(let i=0;i<12;i++){let a=ri(214,446);box(a,5,ri(1,6),1,0x8b2330);p(a,6,0xff8f38)}
 oval(366,8,4,3,night);oval(366,7,3,2,mix(0x722237,honey,f));p(365,6,0xffc06d)
 if(f>.23)lampBloom(366,7,17,14,0xff7632,.39*f)
}

// 内部形体 4、5 留给海岬的跑腿员和领班。新街区从 6 开始。肖像与现场共用衣色和特征。
const profiles=Array(6).fill(null)
const skinTable=[0xffcb96,0xeba471,0xc77952,0xb96b4c,0xf2ae85,0xdd9669]
const hatNames=['工','帽','绒','护','白','军','礼','巾']
const castDetails=[
 // 身高 肩宽 肤色 头发形态 五官 着装 外衣 领口 头发 裤子
 [74,8,4,'乱','镜','围',0x789db1,0xcb4338,0x292340,0x362941],
 [64,7,0,'卷','痣','带',0xc14538,0xf5b75f,0x672837,0x363052],
 [69,8,2,'平','须','背',0xd19048,0x6a393b,0x3f2234,0x423040],
 [61,9,1,'髻','纹','围',0x98639a,0xf2bf7d,0xbaaea2,0x493552],
 [76,11,3,'绒','胡','围',0x537591,0xffa132,0x353449,0x344362],
 [66,9,0,'巾','点','围',0xd36433,0xffe7b3,0x402039,0x552e3d],
 [67,7,4,'尾','眉','裙',0x60858c,0xf1c968,0x673641,0x252942],
 [72,8,5,'白','镜','长',0xe8d5a5,0x526990,0x482537,0x313449],
 [73,10,1,'工','眉','带',0xb24b3d,0xc8b691,0x2f2232,0x222843],
 [64,8,5,'稀','镜','背',0x966759,0xdeb276,0xcfc49e,0x4c2e37],
 [72,8,0,'军','痣','制服',0x354679,0xe6aa58,0x211d31,0x20233e],
 [71,9,2,'帽','疤','带',0xe5ac37,0x824339,0x332130,0x3c3846],
 [69,7,4,'白','点','长',0xe9d8c1,0xbd534a,0x663341,0x41334e],
 [70,10,1,'巾','纹','围',0x6674a0,0xf78963,0x302036,0x3f3d59],
 [63,7,5,'乱','点','背',0x936645,0xffcb69,0x463247,0x484261],
 [65,9,4,'髻','镜','长',0x8f9bab,0xeac581,0x756673,0x312740],
 [68,7,0,'卷','妆','裙',0xa33350,0xffb558,0x24213c,0x511f37],
 [75,9,4,'冠','妆','长',0xe26638,0xf6db8b,0x221f37,0x552040],
 [65,8,2,'稀','胡','背',0xae8045,0x612d34,0xe4bc8e,0x402d3d],
 [72,8,5,'尾','痣','带',0x557996,0xea6657,0x44203a,0x342c4a],
 [77,11,3,'护','疤','围',0x855145,0xe0b254,0x212233,0x312843],
 [72,8,2,'工','点','带',0x485b86,0xdd663d,0x734733,0x2b324d],
 [73,9,5,'帽','须','制服',0xce6636,0xffca58,0x564041,0x3c3056],
 [65,10,1,'白','眉','围',0xf2d8a7,0x9f4842,0x6c5349,0x4b3550],
 [72,8,5,'军','镜','带',0x596e82,0xe4af53,0x492b3c,0x25283d],
 [66,7,1,'乱','眉','背',0xe19641,0x38436d,0x482836,0x403349],
 [63,8,4,'髻','纹','裙',0xc46270,0x59374e,0xd0c8b0,0x544068],
 [79,10,2,'帽','胡','带',0x585083,0xe39554,0x282033,0x39314f],
 [68,7,0,'耳','痣','背',0xd66653,0xffd983,0x252035,0x422545],
 [75,9,3,'护','须','带',0xdc943b,0x557690,0x56413b,0x444058],
 [70,8,5,'平','镜','围',0x7e9ea6,0xa34035,0x403040,0x39304b],
 [66,7,0,'尾','眉','制服',0x5471a2,0xf2b65f,0x7d4344,0x2b2751],
 [73,11,2,'绒','胡','制服',0xa6643d,0xf1b255,0xab9180,0x3b3a42],
 [63,9,5,'巾','纹','裙',0xa64d48,0xe5b865,0x422330,0x432141],
 [69,7,1,'平','镜','长',0x527489,0xfbae51,0x26242f,0x232337],
 [70,8,3,'卷','眉','围',0x94668d,0xf18956,0x412635,0x3f2943],
 [74,10,5,'稀','须','长',0x474059,0xe8dcad,0xbbad90,0x282439],
 [66,7,0,'短','镜','制服',0xdcaa72,0xb34349,0x623340,0x392444],
 [71,9,1,'军','疤','制服',0x52688b,0xdba947,0x21233e,0x252439],
 [76,9,4,'平','眉','长',0x57567b,0xc05247,0x483442,0x2d2940],
 [72,10,3,'礼','点','带',0xe79253,0x69333e,0x3c2934,0x453350],
 [65,7,0,'尾','纹','围',0x917db7,0xf0c888,0xd7c6bd,0x4f3550],
 [67,10,2,'巾','痣','长',0x537894,0xd77642,0x412937,0x3f3151],
 [69,8,4,'短','纹','制服',0x933845,0xf2bc69,0x73606b,0x33344d],
 // 相纸上的八名访客。衣装与居民共用骨架，身高、头型、特征与携行姿态分别绘制。
 [68,8,1,'髻','纹','长',0x7956a2,0xfacc76,0xdbd3cf,0x342844],
 [78,10,3,'工','眉','带',0x436298,0xe5ad4b,0x291a23,0x32314d],
 [69,7,0,'短','镜','裙',0xc15d4b,0x8a2645,0x282236,0x342442],
 [76,10,1,'绒','胡','背',0x3e577f,0x8a3950,0x50332e,0x30283f],
 [70,8,5,'尾','点','带',0xe75928,0xfcd576,0x2b1c30,0x443050],
 [75,8,2,'平','镜','长',0xeee4cb,0x485667,0x54444a,0x343450],
 [66,10,2,'稀','纹','背',0x945939,0xedb96d,0xd3b89a,0x392a3a],
 [70,9,4,'巾','眉','围',0xf1d792,0xba2736,0x35223a,0x603349],
 // 合照里站在一起的林鹭和小满。
 [71,9,5,'髻','痣','围',0x98334b,0xff9e51,0x301b38,0x642138],
 [67,8,1,'短','眉','带',0x495880,0xe7b367,0x231935,0x392543]
]
for(let [height,wide,tone,style,feature,cloth,coat,accent,hair,pants] of castDetails){
 profiles.push({height,wide,style,tone,feature,cloth,hat:hatNames.includes(style)})
 suits.push([coat,mix(coat,0x25162b,.52),mix(coat,0xffdea0,.4),pants,accent,hair,skinTable[tone]])
 heights.push(height)
}
function coatDetail(a,cx,cy,py,w){
 let {x,i,dir:d}=a,[coat,shade,hi,pants,accent,hair,skin]=suits[i],{cloth}=profiles[i]
 let low=py+max(2,R((cloth==='长'?11:cloth==='裙'?17:9)*(1-a.sit)))
 if(['裙','长','围'].includes(cloth)){
  const m=cloth==='围'?mix(accent,putty,.17):cloth==='裙'?shade:coat
  poly(ink,x-w,py-3,x+w,py-2,x+w+3,low+1,x-w-3,low+1)
  poly(m,x-w+1,py-4,x+w-1,py-3,x+w+2,low,x-w-2,low)
  for(let j=-w+2;j<w;j+=4)line(x+j,py-2,x+j+Math.sign(j),low-1,mix(m,ink,.32))
  if(cloth==='围'){
   poly(m,cx-4,cy+6,cx+6,cy+5,x+7,py,x-5,py)
   path(hi,cx-3,cy,cx-3,cy+7,cx+5,cy+7,cx+4,cy)
   box(x-4,py,10,6,mix(m,ink,.38));box(x-4,py,10,1,putty)
  }
 }
 if(cloth==='制服'||cloth==='长'){
  poly(putty,cx-4,cy-2,cx+4,cy-2,cx+d*2,cy+6)
  path(accent,cx-1,cy+2,cx+2*d,cy+4,x+2*d,py-3)
  box(cx-w+1,cy+6,6,3,shade);box(cx-w+2,cy+6,3,1,accent)
  for(let j=cy+8;j<py;j+=4)box(cx, j,2,1,putty)
 }else if(cloth==='带'){
  line(cx-6*d,cy+1,x+5*d,py,ink);line(cx-5*d,cy+1,x+6*d,py,accent)
  panel(x+2*d-5,py-4,12,10,ink,hi,mix(accent,shade,.5),shade);box(x+2*d,py,2,2,putty)
 }else if(cloth==='背'){
  box(cx-3,cy,6,6,accent)
  line(cx-5,cy,x-6,py,shade);line(cx+4,cy,x+5,py,hi)
  box(x-6,py-3,13,2,accent)
 }else if(cloth==='裙')path(accent,cx-w+1,cy,cx,cy+3,cx+w-1,cy)
}
function headDetail(i,x,y,d,t,mouth,down,rest=false){
 const [coat,shade,hi,pants,accent,hair,skin]=suits[i],q=profiles[i],{style:k,feature:f}=q
 const a=colorSkin(i,-.5),b=colorSkin(i,.48),dy=down?2:0,blink=rest||mod(t+i*.53,3.62)<.13
 const B=(u,v,w,h,c)=>box(x+d*u-(d<0?w-1:0),y+v,w,h,c)
 const O=(u,v,w,h,c)=>oval(x+d*u,y+v,w,h,c)
 const L=(u,v,h,z,c)=>line(x+u*d,y+v,x+h*d,y+z,c)
 const l=mix(hair,0xf99278,.36),ear=0xf6b34c
 O(-1,-1,7,9,ink);O(0,-2,7,8,hair)
 if(k==='尾'||k==='髻'||k==='卷'||k==='耳'){
  const shift=k==='髻'?-8:k==='尾'?-1:3
  O(-7,shift,4,5,ink);O(-7,shift-1,3,4,hair)
  if(k==='尾'||k==='卷'){
   O(-9,5,3,6,hair);O(-10,11,2,4,hair);B(-10,3,4,2,accent)
   L(-11,7,-8,13,l)
  }
 }
 O(1,0,6,7,a);O(2,0,5,6,skin)
 B(0,4,5,3,skin);B(4,-2+dy,3,4,b);B(6,dy,2,2,b);B(7,dy+2,1,1,a)
 B(-5,-5,5,5,hair);O(-2,1,2,2,a);B(-3,0,2,2,skin)
 B(1,dy-3,5,1,hair);B(3,dy-1,3,blink?1:2,ink)
 if(!blink)B(3,dy-1,1,1,0xffefd0)
 B(4,dy+4,3,mouth?2:1,mouth?0x5e2531:0x993130);B(3,6,2,1,b)
 if(k==='乱'||k==='短'||k==='耳')for(let j=-6;j<5;j+=3){L(j,-7,j+3,-3,hair);B(j,-10+mod(j,2),4,3,hair)}
 if(k==='卷')for(let j=0;j<5;j++)O(-7+j*3,-7+sin(j*2)*2,3,3,hair)
 if(k==='稀')O(1,-6,5,3,skin)
 if(k==='耳'){O(-2,1,3,5,ink);O(-2,1,2,3,accent);L(-6,-7,-2,1,accent)}
 if(q.hat){
  const cap=k==='白'?0xffefbf:k==='工'||k==='护'?0xf1ae3c:k==='军'?shade:accent
  O(-1,-7,8,5,ink);O(-1,-8,7,4,cap)
  B(-8,-8,15,3,cap);B(-7,-6,14,1,mix(cap,ink,.37))
  if(['工','军','帽','礼','护'].includes(k))B(k==='礼'?-10:0,-5,k==='礼'?21:11,2,k==='军'?ink:cap)
  if(k==='绒')for(let j=-7;j<6;j+=3)B(j,-8,1,3,hi)
  if(k==='巾'){L(-8,-7,-11,1,cap);L(-7,-5,-12,6,cap);B(-11,2,3,4,cap);O(-8,-4,3,2,cap);L(-8,-6,-4,-9,cream);B(2,-9,2,1,putty);B(-2,-7,2,1,putty)}
  B(-5,-10,5,1,mix(cap,0xffefbb,.72))
  if(k==='军'||k==='白')B(3,-9,2,3,k==='军'?amber:0x984036)
 }else if(k==='冠'){
  for(let z=-2;z<3;z++){O(z*3,-10,2,2,accent);B(z*3,-13+abs(z),1,5,0xffe88c)}
  O(0,-12,3,2,0xd24331);L(-5,-9,-8,8,putty);O(-8,8,1,2,0xff683b)
 }else L(-6,-6,0,-9,l)
 if(i===54){O(-6,-8,4,4,hair);B(-10,-8,5,2,accent);L(-10,-7,-10,4,hair);L(-9,-10,-5,-12,l)}
 if(f==='镜'||k==='护'){
  B(1,dy-3,7,1,ink);B(1,dy+1,7,1,ink);B(1,dy-2,1,3,ink);B(7,dy-2,1,3,ink);B(-2,dy-2,4,1,ink)
  B(2,dy-2,1,2,putty);if(i===52){B(-2,dy-2,4,1,0xd11c3f);B(1,dy+1,7,1,0xe73144);B(1,dy-3,7,1,0xd62639)}
 }
 if(f==='胡'||f==='须'){B(1,3,6,1,hair);if(f==='胡'){O(1,6,5,3,hair);B(-2,2,3,5,hair);B(1,7,3,1,l)}}
 if(f==='妆'||f==='痣'){B(2,2,1,1,f==='妆'?0xbc4451:ink);B(-2,4,1,2,ear)}
 if(f==='眉')L(1,-4,5,-3,ink)
 if(f==='疤')L(2,-4,4,3,0xbb5340)
 if(f==='纹')B(1,2,3,1,a)
 if(f==='点')for(let j=1;j<5;j+=2)B(j,2,1,1,a)
}
function frontDetail(i,x,y){
 if(i>=50)return photoFace(i,x,y)
 let [coat,shade,hi,pants,accent,hair,skin]=suits[i],f=profiles[i]
 oval(x,y-1,8,9,hair);oval(x,y,6,7,skin)
 box(x-6,y-7,13,4,hair)
 if(f.hat){oval(x,y-8,8,4,f.style==='白'?putty:accent);box(x-7,y-7,15,2,shade)}
 for(let j of [-3,3]){
  box(x+j-1,y-1,2,2,ink);box(x+j-1,y-3,3,1,hair)
  if(f.feature==='镜')border(x+j-2,y-2,5,5,ink)
 }
 box(x-2,y+4,4,1,0xa13831)
}


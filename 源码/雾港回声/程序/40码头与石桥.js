// 失物码头。吊钩跟随最后一次指令运动，吊机没停时也可以继续操作。
function quayUmbrella(x,y,t,upright=false){
 const c=0xc02032,glow=0xff5940
 if(upright){
  line(x,y-57,x,y-2,ink);line(x+1,y-57,x+1,y-3,amberRoad)
  oval(x-3,y-4,5,5,ink);oval(x-3,y-5,3,3,wood)
  for(let i=-32;i<=32;i++){
   let w=abs(i),k=y-51+R(16*(w*w/1024))
   box(x+i,k,1,y-29-k-abs(i%16-8)*.27,i<1?0xe1322b:w>18?0x8e1730:0xc11b2e)
   p(x+i,k,i<2?glow:c)
  }
  for(let i=-2;i<=2;i++){
   line(x,y-51,x+i*16,y-28,0x7c2033)
   oval(x+i*16,y-29,1,1,amberRoad)
  }
  lampBloom(x-12,y-37,39,23,0xff3c24,.33)
  return
 }
 oval(x+25,y,6,6,ink);oval(x+25,y,4,4,amberRoad);oval(x+25,y,2,2,wood)
 box(x-38,y-1,62,2,gold)
 poly(ink,x-35,y,x+13,y-9,x+12,y+8)
 poly(c,x-34,y,x+10,y-7,x+10,y+7);line(x-28,y,x+10,y-5,glow)
 line(x-21,y,x+9,y+3,0x94132b);box(x-7,y-5,4,9,0x5f1d32)
}
function lostCargo(x,y,k){
 const c=[0,0x596398,0x9c4b37,0xb37238][k],w=24+k*17
 streetCrate(x-floor(w/2),y-20,w,21,c)
 box(x-8,y-16,17,13,0x27172b);box(x-6,y-15,13,11,0xf5c48a)
 micro(x-2,y-12,String(k),ink)
}
function cargoBeam(x,y,start,end){
 box(x-1,14,2,y-13,0x35192f);box(x-19,14,2,y-15,ink);box(x+17,14,2,y-15,ink)
 panel(x-24,17,48,13,ink,0xfdd478,0xba4f35,wood)
 for(let i=0;i<4;i++){let u=x-20+11*i;poly(ink,u,27,u+5,19,u+10,19,u+5,27)}
 box(x-21,28,42,3,0x381827)
 box(x-22,y-4,44,5,ink);box(x-20,y-4,41,2,amberRoad)
 for(let i of [-1,1]){line(x+i*21,y-1,x+i*17,y+5,ink);line(x+i*20,y-1,x+i*16,y+5,amberRoad)}
}
roads[6]=(a,s,t,q)=>{
 const list=a.list||[[3,2,1],[],[]],X=i=>185+99*i,hi=j=>135-22*list[j].length
 skyRoad(6,t,310,78,116,24);quay(t,6,310,116,171)
 gantry(135,61,43,115);gantry(453,48,-52,116)
 for(let i=0;i<4;i++){
  const x=128+i*70
  box(x,55,9,65,0x673044);box(x+2,57,3,61,0xb05743)
  for(let j=0;j<3;j++)box(x-2,56+j*14,13,4,0x512140)
  for(let j=0;j<9;j++){
   let f=mod(j*7+t*8,54)
   oval(x+2+R(f*.56)+sin(j+t)*4,53-f,5+R(f*.18),4+R(f*.08),mix(0x512941,0x6d3e57,f/60))
  }
 }
 paving(6,152,104)
 for(let x of [108,449]){
  box(x-9,0,20,162,0x361832);box(x-5,2,12,152,0x733343)
  for(let j=0;j<7;j++){let y=14+j*21;line(x-5,y,x+6,y+20,ink);line(x-6,y+1,x+5,y+21,amberRoad)}
 }
 box(0,0,480,18,ink);box(0,3,480,12,0x743444)
 for(let x=0;x<480;x+=34){
  poly(0x331a30,x,4,x+27,4,x+13,14)
  p(x+3,3,amberRoad);p(x+17,14,amberRoad)
 }
 phoneBox(s,8,17,t)
 mechanic(111,183,t,1,a.hook!=null)
 const move=s.carry,progress=ui.dim||!move?1:sat((ui.t-move.t)/.8)
 if(!q.fix){
  // 铁架下的红伞翻出一角。
  quayUmbrella(X(0),145,t)
 }else quayUmbrella(154,164,t,true)
 let carryX=X(a.hook??a.last??0),carryY=a.hook!=null?hi(a.hook)-8:44
 for(let i=0;i<3;i++){
  let x=X(i),lit=i===a.hook
  beam(x-45,153,91,11,ink,0xbb6140,0x904539,0xffce7a)
  box(x-41,137,3,18,0x281725);box(x+38,137,3,18,0x281725)
  box(x-43,135,87,4,ink);box(x-41,135,83,1,amberRoad)
  for(let j=0;j<list[i].length;j++){
   if(progress<1&&move.to===i&&j===list[i].length-1){
    let f=progress
    carryX=lerp(X(move.from),x,ramp(f,.22,.72))
    carryY=lerp(move.y,40,ramp(f,0,.22))+ramp(f,.72,1)*(hi(i)-40)
    lostCargo(carryX,carryY+21,list[i][j])
   }else lostCargo(x,134-j*22,list[i][j])
  }
  roadSign(x-35,166,70,['甲','乙','丙'][i]+'　'+list[i].length+' 箱',lit?0xd34427:0x582435,lit?0xfffadb:cream)
  if(lit)corners(x-45,hi(i)-2,90,25,C.gold)
  if(q.fix)continue
  const free=i===0&&!list[i].length
  roadPart(s,'pile'+i,[x-46,65,92,123],free?'取出红伞':lit?'放下吊钩':a.hook!=null?'移到这里':'勾起最上面的箱子',()=>{
   if(free){a.hook=null;s.carry=null;roadSolved(s);return}
   if(lit){a.hook=null;fx('press');return}
   if(a.hook==null){
    if(!list[i].length)return roadNo(s,'这个货架空着。先勾起一个箱子。')
    a.hook=i;fx('press');s.carry=null;return
   }
   const from=a.hook,k=list[from].at(-1)
   if(list[i].length&&k>list[i].at(-1))return roadNo(s,'架子歪了。大箱会压坏小箱，换一个位置。')
   const next=list.map(x=>[...x]);next[from].pop();next[i].push(k)
   s.carry={from,to:i,y:hi(from),t:ui.t}
   a.hook=null;a.last=i;a.list=next;foley('motor',0,0,true);fx('snap',.57)
   if(!next[0].length)roadYes(s,'最底下露出了伞柄。现在谁都拿得到它了。')
  })
 }
 cargoBeam(carryX,carryY)
 for(let j=0;j<112;j++){
  let a=mod(ri(0,485)-t*17,490),b=mod(ri(-9,193)+t*80,217)
  for(let l=0;l<5;l++)glaze(a-l*.21,b+l,0xffb888,.26)
 }
 explain(s,!list[0].length?'伞露出来了。拿走货架底下的红伞。':'把甲架上的货吊走，取出红伞。点架子勾起顶箱，再点另一个架子放下。大箱不能压在小箱上。','甲到丙，甲到乙，丙到乙。把最大的吊到丙后，甲架底下就只剩红伞。')
}
function courierItem(x,y,k,t){
 if(k===0){catAt(x,y,t,0x231727,amberRoad);return}
 if(k===1){
  poly(ink,x+6,y-10,x+16,y-15,x+14,y-8,x+16,y-2)
  poly(0x7493b0,x+6,y-9,x+15,y-14,x+13,y-8,x+15,y-3)
  oval(x-3,y-8,12,7,ink);oval(x-3,y-8,11,6,0x698db3)
  oval(x-3,y-6,10,3,0xf1c394);oval(x-9,y-9,2,2,cream);p(x-10,y-9,ink)
  for(let j=0;j<5;j++)box(x-4+2*j,y-10+j%2,1,2,0xa4b7c9)
  return
 }
 oval(x,y-12,13,9,ink);oval(x,y-12,11,7,0xb3754d);oval(x,y-11,9,4,ink)
 poly(0xb96038,x-13,y-11,x+14,y-11,x+10,y,x-9,y)
 for(let j=-2;j<3;j++){
  let u=x+j*5,b=R(y-12+2*cos(j*2))
  oval(u,b,3,3,0xf36d45);line(u-2,b-3,u+5,b-7,0xf88b60);box(u-2,b-2,2,1,ink)
  box(u-1,y-9,2,9,0x733447)
 }
 box(x-11,y-7,25,2,amberRoad);box(x-10,y-2,21,2,gold)
}
function archRiver(x,y,r){
 for(let j=-r;j<=r;j++){
  let d=R(sqrt(r*r-j*j)*.66)
  box(x+j,y-d-7,1,7,j%7===2?0x321c39:0x632d45)
  box(x+j,y-d-6,1,1,0xe57c4a);box(x+j,y-d,1,1,0x321738)
  if(j%9===0)box(x+j,y-d-13,2,7,0x733749)
  p(x+j,y-d-13,0x472538)
 }
}
roads[7]=(a,s,t,q)=>{
 const bank=a.bank||[0,0,0],boat=a.boat||0,on=a.on??null,items=['猫','鱼','虾']
 skyRoad(7,t,188,46,77,20);quay(t,7,186,77,200)
 archRiver(230,82,79)
 for(let x of [25,78,384,417,459]){box(x,7,4,127,ink);box(x-10,31,27,3,plum);wire(x,4,489,44,12,plum)}
 for(let j=0;j<2;j++){
  let x=j?338:0
  box(x,138,142,56,ink)
  for(let i=0;i<9;i++)beam(x,139+i*7,142,7,ink,0x79403e,0x5a2934,0xaa613c)
  for(let u of [x+5,x+116]){
   box(u,125,11,69,ink);box(u+2,125,6,69,wood);box(u+1,124,8,4,gold)
   for(let i=0;i<4;i++)box(u-2,133+i*3,14,2,0xefa355)
  }
 }
 for(let i=0;i<5;i++){let x=328+i*36;poly(ink,x,137,x+10,65,x+20,135);poly(0x49243e,x-12,101,x+11,45,x+27,101)}
 serviceLamp(458,42,101);serviceLamp(359,41,104)
 box(371,102,76,42,ink);panel(368,97,82,49,ink,0xffbc62,0x773849,plum)
 for(let j=0;j<3;j++)box(372,118+j*7,74,5,0x301c31)
 roadSign(364,88,92,'河东修理铺')
 phoneBox(s,14,3,t)
 for(let j=0;j<2;j++){
  let b=26+339*j
  for(let i=0;i<3;i++){
   let u=b+42*i
   oval(u,173,17,5,0x432236)
   if(bank[i]!==j)continue
   if(s.passenger!==i||s.sail==null||ui.dim||ui.t-s.sail>=.96)courierItem(u,172,i,t)
   center(u-12,178,24,items[i],on===i?C.gold:C.white)
   if(j===boat){
    if(on===i)corners(u-17,148,35,41,C.gold)
    roadPart(s,'ride'+i,[u-18,147,37,45],on===i?'留在岸上':'带'+items[i]+'过河',()=>{
     a.on=on===i?null:i;s.sail=null;fx('tick')
     if(a.on!=null)roadYes(s,'本趟带'+items[i]+'。点船身开船，再点一次乘客取消。')
    })
   }
  }
 }
 const travel=s.sail==null||ui.dim?1:ramp(ui.t-s.sail,0,.96)
 const x=R(lerp(290-boat*100,190+boat*100,travel)),y=R(151+2*sin(t*1.9)),h=boat?-1:1
 for(let j=0;j<7;j++){let u=R(x-19+j*6+5*cos(t+j));box(u,y+11+j*2,31-j*3,1,j%2?0xef9160:0x301b38)}
 mechanic(x-11*h,y,t,h,on!==null||q.fix)
 line(x,y-44,x-50*h,y+16,ink);line(x,y-43,x-50*h,y+17,0xa07358)
 if(travel<1&&s.passenger!=null)courierItem(x+17*h,y-4,s.passenger,t)
 poly(ink,x-45,y-10,x,y-2,x+44,y-10,x+30,y+13,x-27,y+13)
 poly(0x984434,x-41,y-7,x,y+1,x+41,y-7,x+27,y+11,x-26,y+11)
 path(amberRoad,x-41,y-8,x,y,x+41,y-8)
 box(x-23,y+5,47,2,0x582138)
 if(!q.fix&&!s.recall){
  let hot=abs(ui.mx-x)<29&&ui.my>y&&ui.my<y+23
  roadSign(x-29,y+1,58,on==null?'空渡':'开船',hot?0xc95029:0x562339)
  roadPart(s,'ferry',[x-42,y-12,85,39],on==null?'空船渡河':'带'+items[on]+'出发',()=>{
   let left=bank.map((b,i)=>i===on?1-b:b)
   if(left[1]===boat&&(left[0]===boat||left[2]===boat)){
    return roadNo(s,left[0]===boat?'猫已经盯上了鱼。这一趟不能开。':'鱼会跳进虾篮。这一趟不能开。')
   }
   a.boat=1-boat;a.bank=left;s.sail=ui.t;s.passenger=on;a.on=null;fx('press')
   if(left.every(Boolean))roadSolved(s)
  })
 }
 explain(s,(boat?'船靠右岸。':'船靠左岸。')+'点猫、鱼或虾，再点船。可空渡。每趟只带一样。你离开后，猫吃鱼，鱼吃虾。','先送鱼，空船回。送猫，带鱼回。送虾，空船回。最后再送鱼。')
}

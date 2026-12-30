// 点阵文字只读字形自身的原生 12 格轮廓，不参与设备倍率。
const glyphs=new Map(),charset=document.createElement("canvas")
charset.width=24; charset.height=24
const face=charset.getContext("2d",{willReadFrequently:true})
async function loadType(){
 const font=new FontFace("NightPort","url(data:font/woff2;base64,__FONT__)")
 await font.load(); document.fonts.add(font)
 face.font="12px NightPort,monospace"
 face.textBaseline="alphabetic";face.fillStyle="#fff"
}
function glyph(ch){
 if(glyphs.has(ch))return glyphs.get(ch)
 const advance=R(face.measureText(ch).width)
 face.clearRect(0,0,24,24);face.fillText(ch,2,14)
 const bytes=face.getImageData(0,0,24,24).data
 const pts=[]
 for(let j=0;j<24;j++)for(let i=0;i<24;i++)if(bytes[(j*24+i)*4+3]>=128)pts.push(i-2,j-4)
 const record={pts,w:max(2,advance)}
 glyphs.set(ch,record); return record
}
function tw(s,gap=0){
 let w=0;for(const ch of String(s))w+=glyph(ch).w+gap
 return max(0,w-gap)
}
function type(x,y,s,c,gap=0){
 for(const ch of String(s)){
  const g=glyph(ch)
  for(let i=0;i<g.pts.length;i+=2)p(x+g.pts[i],y+g.pts[i+1],c)
  x+=g.w+gap
 }
 return x
}
function center(x,y,w,s,c,gap=0){type(x+floor((w-tw(s,gap))/2),y,s,c,gap)}
function right(x,y,s,c){type(x-tw(s),y,s,c)}
function cut(s,width,mark='…'){
 if(tw(s)<=width)return s
 let txt=''
 for(let ch of s){if(tw(txt+ch+mark)>width)break;txt+=ch}
 return txt+mark
}
function lines(s,width){
 let a=[],part=''
 for(let ch of s){
  if(ch==='\n'){a.push(part);part='';continue}
  if(tw(part+ch)>width){a.push(part);part=''}
  part+=ch
 }
 if(part||a.length===0)a.push(part)
 return a
}
// 机壳铭牌和时标用三格宽的单独字模
const digits={
 '0':'75557','1':'26227','2':'71747','3':'71717','4':'55711','5':'74717','6':'74757','7':'71122','8':'75757','9':'75717',
 A:'25755',B:'65656',C:'34443',D:'65556',E:'74647',F:'74644',G:'34553',H:'55755',I:'72227',J:'11152',K:'55655',L:'44447',M:'57755',N:'57555',O:'25552',P:'65644',Q:'25573',R:'65655',S:'34216',T:'72222',U:'55557',V:'55552',W:'55775',X:'55255',Y:'55222',Z:'71247',
 '-':'00700','+':'02720','/':'11244',':':'02020','.':'00002',' ':'00000','>':'42124','<':'12421','*':'05250','?':'61202','#':'57575','!':'22202'
}
function micro(x,y,s,c,gap=1){
 for(let ch of String(s)){
  const g=digits[ch.toUpperCase()]||digits['?']
  for(let j=0;j<5;j++)for(let i=0;i<3;i++)if((+g[j])&(4>>i))p(x+i,y+j,c)
  x+=3+gap
 }
}
// 圆角在整数网格上逐层切角
function chamfer(x,y,w,h,r,c){
 x=R(x);y=R(y);w=R(w);h=R(h)
 r=min(floor(w/2),floor(h/2),r)
 box(x,y+r,w,h-r*2,c)
 for(let j=0;j<r;j++){
  let d=max(1,R(r-sqrt(max(0,r*r-(r-j-.15)**2))))
  box(x+d,y+j,w-2*d,1,c);box(x+d,y+h-1-j,w-2*d,1,c)
 }
}
const read=(x,y)=>board[R(x)+R(y)*W]
function glaze(x,y,c,a){p(x,y,mix(read(x,y),c,a))}
function shadeBox(x,y,w,h,c,alpha){
 for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)glaze(i,j,c,alpha)
}
const zero=n=>String(n).padStart(2,'0')
const dateTime=h=>zero(floor(h+.000001)%24)+':'+zero(floor(h*60+.00001)%60)
const slot=layout.矩形
const cameraBox=slot.主镜头,glass=layout.玻璃,rail=slot.侧栏,channel=slot.线路,bar=slot.底栏
const {marks,duration,daylight,hourAt,roomSound}=camera
const chapterAt=t=>max(0,marks.findLastIndex(m=>m.t<=t))
const inBox=(r,x,y)=>x>=r[0]&&y>=r[1]&&x<r[0]+r[2]&&y<r[1]+r[3]

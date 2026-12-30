// 光学输出层。绘画、文字和交互仍用原生 480×270；荧光栅与曲率可独立调整，默认零畸变。
const tubeFX=(()=>{
 let gl=null,program=null,texture=null,loc=null,failed=false
 const rawWords=new Uint32Array(N),rawBytes=new Uint8Array(rawWords.buffer)
 const wide=new Uint32Array(N),blur=new Uint32Array(N),history=new Uint32Array(N)
 const [a,b,w,h]=glass
 let held='',previous=0
 const frag=`#version 300 es
 precision highp float;
 precision highp int;
 uniform highp sampler2D surface;
 uniform vec2 viewSize;
 uniform float mag;
 uniform float lens;
 uniform vec4 bezel;
 uniform vec4 light;
 out vec4 outColor;
 vec3 getPixel(ivec2 p){return texelFetch(surface,clamp(p,ivec2(0),ivec2(479,269)),0).rgb;}
 void main(){
   vec2 phys=vec2(gl_FragCoord.x,viewSize.y-gl_FragCoord.y);
   vec2 src=phys/mag;
   if(src.x>=480.0||src.y>=270.0){outColor=vec4(.0353,.0549,.0941,1.);return;}
   vec2 uv=(src-bezel.xy)/bezel.zw;
   if(lens<.5||any(lessThan(uv,vec2(0)))||any(greaterThanEqual(uv,vec2(1)))){
    outColor=vec4(getPixel(ivec2(src)),1.0);return;
   }
   vec2 n=uv*2.-1.,sq=n*n;
   vec2 bent=n*(1.+light.z*(vec2(.035,.052)*(sq.yx-.12)+vec2(.003,.002)*sq));
   vec2 p=(bent*.5+.5)*bezel.zw;
   vec2 source=bezel.xy+clamp(p,vec2(.5),bezel.zw-.5);
   vec2 base=floor(source-.5)+.5;
   vec2 sub=fract(source-.5);
   float k=smoothstep(1.,3.,mag);
   vec2 blend=smoothstep(vec2(.27,.23),vec2(.73,.77),sub);
   vec3 beam=light.z<.001?getPixel(ivec2(src)):texture(surface,(base+blend)/vec2(480.,270.)).rgb;
   // 亮部有更宽的电子束。荫罩按面板物理像素分色，低倍关掉，避免摩尔纹。
   float luma=dot(beam,vec3(.28,.62,.10));
   float row=abs(fract(source.y)-.5)*2.;
   float line=1.+k*(.060-.33*row*row*row*(1.-.72*luma));
   vec3 grille=vec3(1.);
   if(mag>=3.) {
     int column=int(mod(phys.x,3.));
     grille=column==0?vec3(1.12,.955,.93):column==1?vec3(.946,1.087,.95):vec3(.925,.958,1.12);
   }
   float shade=1.-.066*dot(sq,sq)-.028*sq.x*sq.y;
   vec2 edge=min(p,bezel.zw-p);
   float rim=smoothstep(-.7,1.45,min(edge.x,edge.y));
   vec3 c=beam*mix(vec3(1.),grille*line,light.w)*shade;
   // 镜面中偏斜的百叶窗与台灯高光。采用板面坐标，和像素内容隔离。
   vec2 spec=vec2(n.x+.87,n.y+.89);
   float pane=clamp(1.-dot(spec*vec2(1.83,1.33),spec*vec2(1.83,1.33)),0.,1.);
   float strip=fract(uv.x*8.7+uv.y*1.6);
   float bar=smoothstep(.15,.19,strip)*(1.-smoothstep(.78,.83,strip));
   float lamp=max(0.,1.-length(vec2((uv.x-.993)*8.7,(uv.y-.51)*3.7)));
   vec3 gleam=vec3(.49,.77,.97)*pane*pane*light.x*(.032+.088*bar)
        +vec3(1.,.724,.36)*light.y*lamp*lamp*.135;
   float rimLight=smoothstep(.965,.994,abs(n.x))*(.22+.78*(1.-sq.y));
   gleam+=vec3(.038,.057,.064)*rimLight;
   vec3 black=vec3(.021,.037,.058)+vec3(.024,.014,.01)*uv.x;
   outColor=vec4(mix(black,c,rim)+gleam,1.);
 }`
 function create(){
  let probe=document.createElement('canvas')
  try{
   gl=probe.getContext('webgl2',{alpha:false,antialias:false,depth:false,stencil:false,preserveDrawingBuffer:true,powerPreference:'low-power'})
   if(!gl)return null
   const compile=(kind,source)=>{
    const sh=gl.createShader(kind)
    gl.shaderSource(sh,source);gl.compileShader(sh)
    if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh))
    return sh
   }
   const v=compile(gl.VERTEX_SHADER,`#version 300 es
   void main(){gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);}`)
   program=gl.createProgram();gl.attachShader(program,v);gl.attachShader(program,compile(gl.FRAGMENT_SHADER,frag));gl.linkProgram(program)
   if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
   gl.useProgram(program)
   gl.disable(gl.DITHER)
   texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,texture)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE)
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,W,H,0,gl.RGBA,gl.UNSIGNED_BYTE,null)
   loc=Object.fromEntries(['viewSize','mag','lens','bezel','light'].map(s=>[s,gl.getUniformLocation(program,s)]))
   gl.uniform4f(loc.bezel,a,b,w,h)
   return probe
  }catch(e){gl=null;failed=true;console.warn('显像管启用整格光晕',e.message);return null}
 }

 const curve=()=>ui.dim?0:ui.curve*.01
 function active(){return !!(gl&&ui.filter===2&&ui.on&&ui.inDesk)}
 function project(x,y){
  if(active()&&curve()&&inBox(glass,x,y)){
   let u=2*(x-a)/w-1,v=2*(y-b)/h-1
   x=a+w/2*(1+u*(1+curve()*(.035*(v*v-.12)+.003*u*u)))
   y=b+h/2*(1+v*(1+curve()*(.052*(u*u-.12)+.002*v*v)))
  }
  return [floor(x),floor(y)]
 }
 // 测试和输入法定位使用逆变换，正反两端都是同一组参数。
 function position(x,y){
  if(active()&&curve()&&inBox(glass,x,y)){
   let u=2*(x-a)/w-1,v=2*(y-b)/h-1,p=u,q=v
   for(let i=0;i<5;i++){
    p=u/(1+curve()*(.035*(q*q-.12)+.003*p*p))
    q=v/(1+curve()*(.052*(p*p-.12)+.002*q*q))
   }
   return [a+w/2*(p+1),b+h/2*(q+1)]
  }
  return [x,y]
 }
 function soften(input,output,x,y,inc,count,passes,advance,radius){
  const d=2*radius+1,inv=1/d
  let start=x+y*W
  for(let j=0;j<passes;j++,start+=advance){
   let rx=0,gx=0,bx=0
   for(let k=-radius;k<=radius;k++){
    let c=input[start+max(0,k)*inc]
    rx+=c>>16;gx+=(c>>8)&255;bx+=c&255
   }
   for(let i=0;i<count;i++){
    output[start+i*inc]=(rx*inv<<16)|(gx*inv<<8)|(bx*inv|0)
    let l=input[start+max(0,i-radius)*inc],r=input[start+min(count-1,i+radius+1)*inc]
    rx+=(r>>16)-(l>>16);gx+=((r>>8)&255)-((l>>8)&255);bx+=(r&255)-(l&255)
   }
  }
 }
 function expose(){
  if(!ui.filter||!ui.on||!ui.inDesk){held='';return}
  const now=performance.now(),tag=ui.page+':'+(ui.sceneCam??0)+':'+ui.filter
  const linger=(held===tag&&ui.page==='watch'&&!ui.dim&&now>previous+1&&now-previous<88&&ui.live)?.11:0
  previous=now;held=tag
  soften(frame,wide,a,b,1,w,h,W,4);soften(wide,blur,a,b,W,h,w,1,3)
  const rawGrid=!active()
  // 邻近高亮会在玻璃下照亮暗部。邻域只取自玻璃内部，不碰桌上的实物。
  for(let j=0;j<h;j++){
   let i0=(b+j)*W+a
   const v=2*(j+.5)/h-1,v2=v*v
   for(let i=0;i<w;i++){
    let k=i0+i,c=frame[k],l=i?frame[k-1]:c,r=i<w-1?frame[k+1]:c
    // 左邻像素须取未经处理的颜色，另存上一份。
    if(i)l=wide[k-1]
    wide[k]=c
    const q=blur[k],old=history[k];history[k]=c
    const rr=c>>16,gg=c>>8&255,bb=c&255
    const dark=1-.66*(rr+2*gg+bb)/1020,u=2*(i+.5)/w-1
    const halo=(.046+.11*dark)*ui.halo*.01
    let red=rr*1.01+(q>>16)*halo+(l>>16)*.07-rr*.087+max(0,(old>>16)-rr)*linger*.7
    let green=gg*1.025+(q>>8&255)*halo+((l>>8&255)+(r>>8&255))*.018-gg*.075+max(0,(old>>8&255)-gg)*linger
    let blue=bb*1.024+(q&255)*halo+(r&255)*.071-bb*.075+max(0,(old&255)-bb)*linger*.64
    if(rawGrid){
     let k1=1-.095*(u**4+v2*v2)-.03*u*u*v2
     let sheen=max(0,1-3*(u+.83)**2-2.06*(v+.93)**2)*(mod(i+j*.31,37)>24?.045:.105)
     let warm=ui.lamp?max(0,1-12*(u-.996)**2-9*v2)*.074:0
     red=red*k1+128*sheen+252*warm
     green=green*k1+183*sheen+164*warm
     blue=blue*k1+217*sheen+86*warm
    }
    frame[k]=rgb(red,green,blue+2)
   }
  }
 }
 function show(stage,k,day){
  if(!gl)return false
  const ww=stage.width,hh=stage.height
  for(let i=0;i<N;i++){
   let c=frame[i]
   rawWords[i]=0xff000000|((c&255)<<16)|(c&0xff00)|(c>>16)
  }
  gl.viewport(0,0,ww,hh)
  gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,rawBytes)
  gl.uniform2f(loc.viewSize,ww,hh);gl.uniform1f(loc.mag,k);gl.uniform1f(loc.lens,active()?1:0)
  gl.uniform4f(loc.light,.13+.55*day,ui.lamp?.68:0,curve(),ui.mask*.01)
  gl.drawArrays(gl.TRIANGLES,0,3)
  return true
 }
 return {create,expose,project,position,show,active,forget(){held=''},get supported(){return !!gl}}
})()

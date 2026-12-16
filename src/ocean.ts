import {DataTexture, LinearFilter, LinearMipmapLinearFilter, Mesh, OrthographicCamera, PlaneGeometry, RepeatWrapping, Scene, ShaderMaterial, Vector2, WebGLRenderer} from 'three'

// Periodic waves. Bake the height and both partial derivatives once, then
// sample the field at several scales and different phase velocities on the GPU.
function spectrum() {
 const size=128, data=new Uint8Array(size*size*4)
 const waves=[[3,4,1],[2,-7,1],[-4,6,.58],[1,11,.42],[5,8,.36],[7,-10,.31],[8,17,.2],[9,-13,.22],[-13,19,.18],[12,23,.14],[17,-22,.09]]
 const sine=Array.from({length:size},(_,i)=>Math.sin(i*2*Math.PI/size))
 for(let y=0,i=0;y<size;y++) for(let x=0;x<size;x++,i+=4){
  let h=0,a=0,b=0
  for(const [u,v,w] of waves){
    const k=(x*u+y*v+u*u*v)&127
    h+=w*sine[k]
    const slope=w*sine[(k+32)&127]
    a+=slope*u; b+=slope*v
  }
  data[i]=128+Math.round(28*h)
  data[i+1]=128+Math.round(5*a)
  data[i+2]=128+Math.round(3*b)
  data[i+3]=255
 }
 const map=new DataTexture(data,size,size)
 map.wrapS=map.wrapT=RepeatWrapping
 map.minFilter=LinearMipmapLinearFilter
 map.magFilter=LinearFilter
 map.generateMipmaps=true
 map.needsUpdate=true
 return map
}
const fragmentShader=`
uniform sampler2D field;
uniform float clock, ratio, travel, impulse;
uniform vec2 touch;
varying vec2 st;
vec3 sea(vec2 p){ return texture2D(field,p).rgb*2.-1.; }
void main(){
 float y=1.-st.y;
 float t=clock+travel*1.6;
 float x=st.x-.5;
 // Ray intersection with the mean plane, then correct for the swell.
 float d=1./(.105+y);
 vec2 p=vec2(x*ratio*.52,1.)*d;
 vec3 swell=sea(p*.24+vec2(.012,.046)*t);
 p*=1.+.062*swell.x;
 vec3 a=sea(p*.61+vec2(-.023,.081)*t);
 vec3 b=sea(p*vec2(-1.17,1.48)+vec2(.041,.124)*t+a.yz*.064);
 vec3 c=sea(p*3.28+vec2(.034,.21)*t+b.yz*.054);
 vec3 f=sea(p*7.7+vec2(-.1,.22)*t+c.yz*.078);
 vec3 waves=swell*.8+a+.75*b+.51*c+.32*f;
 vec2 delta=(vec2(st.x,y)-touch)*vec2(ratio,1.85);
 float r=length(delta);
 float wake=sin(32.*r-6.*impulse)*exp(-3.8*abs(r-.49*impulse)-.95*impulse);
 waves.yz+=delta/(r+.04)*wake*1.45;
 vec3 n=normalize(vec3(waves.y*.34,1.,waves.z*.42));
 vec3 ray=normalize(vec3(x*ratio*.17,-y*.26,-1.));
 vec3 ref=reflect(ray,n);
 float fresnel=pow(1.-clamp(-dot(n,ray),0.,1.),4.);
 float sky=smoothstep(-.03,.28,ref.y)*(1.-smoothstep(.32,1.,ref.y));
 vec3 deep=mix(vec3(.003,.061,.21),vec3(.008,.29,.64),.55+waves.x*.47);
 vec3 color=mix(deep,vec3(.43,.76,1.),sky*(.48+.49*fresnel));
 color=mix(color,vec3(.016,.097,.39),exp(-25.*pow(abs(ref.x-.24),2.))*.66);
 float sun=dot(ref,normalize(vec3(-.19+.04*touch.x,.155,-1.)));
 color+=vec3(1.,.97,.83)*(pow(max(0.,sun),480.)*1.25+.25*pow(max(0.,sun),25.));
 float foam=smoothstep(.56,.97,waves.x+.18*c.z+.28*f.x+.42*wake);
 color=mix(color,vec3(.9,.98,1.),foam*.87);
 float haze=exp(-10.*y);
 color=mix(color,vec3(.84,.93,1.),haze);
 gl_FragColor=vec4(color,1.);
}`
function surface(canvas:HTMLCanvasElement){
 const gl=canvas.getContext('webgl2',{alpha:false, antialias:false,powerPreference:'low-power'})
 if(!gl) return null
 const renderer=new WebGLRenderer({canvas,context:gl})
 const scene=new Scene(),camera=new OrthographicCamera(-1,1,1,-1,0,2)
 const uniforms={clock:{value:0},ratio:{value:1},travel:{value:0},touch:{value:new Vector2(.3,.5)},impulse:{value:10},field:{value:spectrum()}}
 const material=new ShaderMaterial({uniforms,depthTest:false,depthWrite:false,
 vertexShader:'varying vec2 st; void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader})
 const geometry=new PlaneGeometry(2,2)
 scene.add(new Mesh(geometry,material))
 return {
  resize(w:number,h:number,ratio:number){renderer.setSize(w,h,false);uniforms.ratio.value=ratio},
  draw(t:number,s:number,x:number,y:number,age:number){
    uniforms.clock.value=t; uniforms.travel.value=s;uniforms.touch.value.set(x,y);uniforms.impulse.value=age
    renderer.render(scene,camera)
  },
  dispose(){material.dispose();geometry.dispose();uniforms.field.value.dispose();renderer.dispose()}
 }
}

// With WebGL unavailable the original ocean stays visible below moving glints.
function ripples(canvas:HTMLCanvasElement){
 const ctx=canvas.getContext('2d')!
 return {
  resize(w:number,h:number){canvas.width=w;canvas.height=h},
  draw(t:number,s:number,x:number,y:number,age:number){
   const {width:w,height:h}=canvas
   ctx.clearRect(0,0,w,h)
   for(let i=0;i<470;i++){
    const v=((i*.618+t*.047+s*.17)%1)**2
    const u=(i*.14473+.018*Math.sin(i+t*1.35))%1
    ctx.fillStyle='rgba(205,236,255,'+(.22+.2*Math.cos(i+t*3))+')'
    ctx.fillRect(w*u,h*v,3+32*v,1+v)
   }
   if(age<2){ctx.beginPath();ctx.strokeStyle='rgba(255,255,255,'+(.65-age*.32)+')';ctx.ellipse(x*w,y*h,age*h,age*h*.38,0,0,7);ctx.stroke()}
  },dispose(){}
 }
}
export function mountOcean(canvas:HTMLCanvasElement){
 const hero=canvas.closest('section')!
 const water=surface(canvas)??ripples(canvas)
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const events=new AbortController(), opt={signal:events.signal,passive:true}
 let visible=false,frame=0,last=0,time=0,trigger=-10,x=.3,y=.5,scroll=0
 let period=1000/30
 function animate(now:number){
  frame=0
  // Hero e sticky: continua "visivel" atras de Projetos. Pausa quando coberto.
  if(!visible||document.hidden||scrollY>innerHeight*.5)return
  if(now-last>=period-1||!last||reduced.matches){
   time+=Math.min(64,now-last)*.001
   last=now
   water.draw(time,scroll,x,y,time-trigger)
   if (!canvas.classList.contains("painted")) canvas.classList.add("painted")
  }
  if(!reduced.matches) frame=requestAnimationFrame(animate)
 }
 function sync(){
   if(frame)cancelAnimationFrame(frame)
   last=0
   if(visible&&!document.hidden&&scrollY<=innerHeight*.5)frame=requestAnimationFrame(animate)
 }
 const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting; sync()})
 observer.observe(canvas)
 const resize=new ResizeObserver(()=>{
  const w=canvas.clientWidth,h=canvas.clientHeight
  const ratio=Math.min(devicePixelRatio, w<760?1:1,1200/w)
  period=1000/(w<760||navigator.hardwareConcurrency<=4?24:45)
  water.resize(Math.round(w*ratio),Math.round(h*ratio),w/h)
  sync()
 })
 resize.observe(canvas)
 function pointer(e:PointerEvent){
  if(!visible||reduced.matches|| (e.type==='pointermove'&&time-trigger<.28))return
  const box=canvas.getBoundingClientRect()
  x=e.clientX/box.width
  y=Math.max(.22,Math.min(1,(e.clientY-box.top)/box.height))
  trigger=time
 }
 hero.addEventListener('pointerdown',pointer,opt)
 hero.addEventListener('pointermove',pointer,opt)
 let covered=false
 window.addEventListener('scroll',()=>{if(!reduced.matches)scroll=Math.min(1,scrollY/innerHeight);const c=scrollY>innerHeight*.5;if(c!==covered){covered=c;sync()}},opt)
 document.addEventListener('visibilitychange',sync,opt)
 reduced.addEventListener('change',sync,opt)
 canvas.addEventListener('webglcontextrestored',sync,opt)
 return ()=>{events.abort();observer.disconnect();resize.disconnect();cancelAnimationFrame(frame);water.dispose()}
}

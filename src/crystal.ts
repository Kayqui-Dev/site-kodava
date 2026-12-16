import {
  ExtrudeGeometry,
  Group,
  Mesh,
  PerspectiveCamera,
  Scene,
  ShaderMaterial,
  Shape,
  SphereGeometry,
  WebGLRenderer,
} from 'three'

// The reflected horizon and the strips of a softbox are evaluated analytically.
// The fragment shader uses object-space coordinates so the veins turn with the glass.
const vertexShader = `
  varying vec3 pos, normalV, eye, face;
  void main(){
    vec4 mv = modelViewMatrix * vec4(position,1.);
    pos=position; normalV=normalMatrix*normal; face=normal; eye=-mv.xyz;
    gl_Position=projectionMatrix*mv;
  }`
const fragmentShader = `
  varying vec3 pos, normalV, eye, face;
  float stripe(float x,float width){return 1.-smoothstep(0.,max(width,fwidth(x)),abs(x));}
  float fold(vec2 q){
    q+=.24*sin(3.9*q.yx + vec2(.8,-1.3));
    q+=.072*sin(8.3*q.yx+1.4);
    return q.y+.38*q.x+.105*sin(5.*q.x+q.y)+.027*sin(11.*q.x-q.y*7.);
  }
  void main(){
    vec3 E=normalize(eye), N=normalize(normalV);
    vec3 p=pos;
    float w=fold(p.xy+vec2(.32,-.32)*p.z);
    float s=sin(w*6.3+p.z*2.);
    float vein=sin(w*16.+1.9*s);
    float edge=1.-abs(face.z);
    vec2 ripple=vec2(s,vein*.36+s*.6);
    N=normalize(N+vec3(ripple*.085+vec2(p.x,p.y)*.105,0.));
    vec3 R=reflect(-E,N);
    float f=1.-clamp(dot(N,E),0.,1.);
    float t=R.y+.31*R.x+.43*p.y+.12*p.x;
    float horizon=smoothstep(-.29,-.255,t);
    vec3 ink=vec3(.002,.021,.17);
    vec3 blue=vec3(.008,.22,.99);
    vec3 ice=vec3(.17,.78,1.);
    vec3 c=mix(ink,blue,smoothstep(-1.3,.6,t));
    c=mix(c,ice,smoothstep(.47,1.45,t));
    c=mix(c,vec3(.02,.055,.38),.36*(1.-horizon));
    float refraction=.5+.5*sin(w*5.4+p.z*3.+R.x*3.6);
    vec3 liquid=mix(ink,blue,smoothstep(.04,.82,refraction));
    liquid=mix(liquid,ice,smoothstep(.75,1.,refraction)*.87);
    c=mix(c,liquid,(.67-.25*edge));
    c+=vec3(.1,.48,.84)*(.23*stripe(vein-.875,.17)+.26*stripe(s-.96,.04));
    float band=R.x*.67+R.y*.84-.27*p.y+.27*p.x;
    float side=R.z+.24*R.y+.29*p.y;
    float light=stripe(band-.84,.19)+stripe(band+.33,.024)+stripe(side-.15,.24)*edge;
    light+=stripe(t-.66,.038)+.6*stripe(t+.79,.085)+.9*stripe(band+.83,.08);
    float rim=smoothstep(.35,1.,f);
    c*=1.-.46*edge;
    c+=vec3(.22,.63,1.)*(1.45*rim+.65*stripe(side+.59,.1));
    c=mix(c,vec3(.95,1.,1.),clamp(light+pow(f,5.),0.,1.));
    // A refracted horizon and a narrow white glint travel across the bevel.
    float line=t+.27+.08*vein;
    c+=vec3(.12,.52,.85)*stripe(line,.055)*(.3+.7*edge);
    c+=vec3(.78,.96,1.)*stripe(line-.042,.012)*(.18+.82*edge);
    // Polished, stacked facets along the depth of the letter.
    float z=abs(pos.z);
    c+=vec3(.58,.83,1.)*(stripe(z-.185,.009)+.65*stripe(z-.15,.006))*edge;
    c*=1.-.54*stripe(z-.16,.009)*edge;
    gl_FragColor=vec4(c,1.);
  }`

// A small lens reflects the same sky and ocean, with an off-axis softbox
// and a caustic opposite the light. No environment texture or extra pass.
const waterShader = `
  varying vec3 normalV, eye;
  void main(){
    vec3 n=normalize(normalV), e=normalize(eye);
    float facing=clamp(dot(n,e),0.,1.);
    vec3 r=reflect(-e,n);
    vec3 light=normalize(vec3(-.52,.76,.42));
    float spec=max(dot(r,light),0.);
    vec3 c=mix(vec3(.56,.78,.99),vec3(.97,1.,1.),smoothstep(-.48,.45,-n.y));
    // Inverted horizon in the transmitted view, sky reflected on the rim.
    float band=n.y+.17*n.x+.11*n.x*n.x;
    c=mix(c,vec3(.09,.31,.56),smoothstep(.17,.36,band)*(1.-smoothstep(.37,.78,band)));
    c=mix(c,vec3(.88,.97,1.),smoothstep(.08,.48,r.y)*.72);
    c=mix(c,vec3(.09,.25,.46),.74*smoothstep(.42,.91,1.-facing));
    c+=vec3(.86,.98,1.)*(pow(spec,55.)+pow(max(dot(n,normalize(vec3(.32,-.73,.65))),0.),28.)*.52);
    c+=pow(1.-facing,6.);
    gl_FragColor=vec4(c,.53+.46*(1.-facing)+pow(spec,20.));
  }`

export function mountCrystal(canvas: HTMLCanvasElement) {
  const isMobile = matchMedia('(max-width: 760px)').matches
  const renderer = new WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'low-power',
  })
  const scene = new Scene(),
    camera = new PerspectiveCamera(33, 1, 0.1, 25)
  camera.position.z = 5.52
  const cluster = new Group()
  scene.add(cluster)
  const outline = new Shape()
  const points = [
    [-0.87, 0.96],
    [-0.36, 0.96],
    [-0.36, 0.13],
    [0.35, 0.96],
    [0.92, 0.96],
    [0.14, 0.045],
    [0.96, -0.96],
    [0.32, -0.96],
    [-0.205, -0.29],
    [-0.36, -0.47],
    [-0.36, -0.96],
    [-0.87, -0.96],
  ]
  points.forEach(([x, y], i) => (i ? outline.lineTo(x, y) : outline.moveTo(x, y)))
  outline.closePath()
  const geo = new ExtrudeGeometry(outline, {
    depth: 0.44,
    bevelSize: 0.049,
    bevelThickness: 0.06,
    bevelSegments: 9,
  })
  geo.translate(0, 0, -0.22)
  const mobile = matchMedia('(max-width: 760px)')
  const light = navigator.hardwareConcurrency <= 4
  const glass = new ShaderMaterial({ vertexShader, fragmentShader })
  const drop = new ShaderMaterial({ vertexShader, fragmentShader: waterShader, transparent: true })
  const sphere = new SphereGeometry(1, isMobile ? 20 : 32, isMobile ? 14 : 24)
  cluster.add(new Mesh(geo, glass))
  const droplets = [
    [-1.092, 0.61, .28, .041, 1.18],
    [1.09, .21, .26, .065, 1.05],
    [-1.18,-.42,.12,.071,1.12],
    [-1.1,-.59,.07,.023,1.24],
    [.74,1.15,.07,.029,1.06],
    [1.22,.35,.18,.021,1.18],
  ].map(([x, y, z, r, stretch]) => {
    const ball = new Mesh(sphere, drop)
    ball.position.set(x, y, z)
    ball.scale.set(r, r * stretch, r)
    ball.rotation.z = -x * 0.4
    cluster.add(ball)
    return ball
  })
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const host = canvas.parentElement!
  let frame = 0,
    visible = false,
    last = 0,
    yaw = 0,
    pitch = 0,
    speed = 0,
    scroll = 0,
    held = false,
    pointer = -1,
    px = 0,
    py = 0,
    time = 0
  function draw(now: number) {
    frame = 0
    if (!visible || document.hidden) return
    const dt = Math.min(35, now - last) / 16.67
    last = now
    if (!held && !reduced.matches) {
      yaw += speed * dt
      speed *= Math.pow(0.9, dt)
    }
    cluster.rotation.set(
      -0.17 + pitch + scroll * 0.36,
      -0.39 + yaw + scroll * 1.4,
      -0.15 + scroll * 0.13,
      'YXZ',
    )
    droplets.forEach((ball,i)=>{
      ball.position.z = .22 + .075 * Math.sin(yaw + scroll*5+i)
      ball.rotation.z = -.4*ball.position.x + .27*Math.sin(i+scroll*7+yaw)
    })
    renderer.render(scene, camera)
    if (!held && Math.abs(speed) > 0.0005 && !reduced.matches) queue()
  }
  function queue() {
    // Hero sticky segue intersectando atras de Projetos: nao renderizar coberto.
    if (!frame && visible && !document.hidden && scrollY <= innerHeight * 0.5)
      frame = requestAnimationFrame(draw)
  }
  const resize = new ResizeObserver(() => {
    const limit = mobile.matches ? (light ? 576 : 800) : 1060
    const ratio = mobile.matches ? (light ? 1.5 : 2) : 1.65
    const n = Math.min(limit, Math.round(canvas.clientWidth * Math.min(devicePixelRatio, ratio)))
    droplets.forEach((ball, i) => {
      ball.visible = !mobile.matches || i < 3
    })
    if (canvas.width !== n || canvas.height !== n) renderer.setSize(n, n, false)
    queue()
  })
  resize.observe(canvas)
  const observe = new IntersectionObserver(([item]) => {
    visible = item.isIntersecting
    if (visible) queue()
    else {
      cancelAnimationFrame(frame)
      frame = 0
      speed = 0
    }
  })
  observe.observe(canvas)
  const events = new AbortController(),
    opt = { signal: events.signal }
  function follow() {
    if (reduced.matches) speed = 0
    const progress = Math.max(0, Math.min(1, scrollY / innerHeight))
    scroll = reduced.matches ? 0 : progress
    if (visible) queue()
  }
  window.addEventListener('scroll', follow, { passive: true, ...opt })
  reduced.addEventListener('change', follow, opt)
  document.addEventListener('visibilitychange', follow, opt)
  follow()
  host.addEventListener(
    'pointerdown',
    (e) => {
      if (!e.isPrimary || e.button !== 0) return
      pointer = e.pointerId
      held = true
      px = e.clientX
      py = e.clientY
      speed = 0
      time = e.timeStamp
      if (e.isTrusted) host.setPointerCapture(e.pointerId)
    },
    opt,
  )
  host.addEventListener(
    'pointermove',
    (e) => {
      if (!held || e.pointerId !== pointer) return
      const dx = (e.clientX - px) * 0.012
      speed = Math.max(-0.13, Math.min(0.13, (dx * 16) / Math.max(6, e.timeStamp - time)))
      yaw += dx
      pitch = Math.max(-1, Math.min(1, pitch + (e.clientY - py) * 0.008))
      px = e.clientX
      py = e.clientY
      time = e.timeStamp
      queue()
    },
    opt,
  )
  function release(e: PointerEvent) {
    if (e.pointerId !== pointer) return
    pointer = -1
    held = false
    if (e.type === 'pointercancel' || e.timeStamp - time > 60 || reduced.matches) speed = 0
    queue()
  }
  host.addEventListener('pointerup', release, opt)
  host.addEventListener('pointercancel', release, opt)
  host.addEventListener('lostpointercapture', release, opt)
  host.addEventListener(
    'click',
    (e) => {
      if (e.detail === 0) {
        yaw += 0.5
        queue()
      }
    },
    opt,
  )
  host.addEventListener(
    'keydown',
    (e) => {
      if (['ArrowRight', 'ArrowLeft', 'Home'].includes(e.key)) {
        e.preventDefault()
        speed = 0
        if (e.key === 'Home') {
          yaw = 0
          pitch = 0
        } else yaw += e.key === 'ArrowRight' ? 0.28 : -0.28
        queue()
      }
    },
    opt,
  )
  canvas.addEventListener('webglcontextrestored', queue, opt)
  return () => {
    events.abort()
    observe.disconnect()
    resize.disconnect()
    cancelAnimationFrame(frame)
    geo.dispose()
    sphere.dispose()
    glass.dispose()
    drop.dispose()
    renderer.dispose()
  }
}

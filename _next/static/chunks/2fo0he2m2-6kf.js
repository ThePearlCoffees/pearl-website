(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,77334,a=>{"use strict";var b=a.i(43476),c=a.i(71645),d=a.i(75056),e=a.i(98903),f=a.i(38408),g=a.i(43257),h=a.i(48455),i=a.i(90072),j=a.i(40055),k=a.i(79082),l=a.i(46554),m=a.i(8838),n=a.i(68557),o=a.i(76877);let p=`
  attribute vec3 aPearl;
  attribute vec3 aBean;
  attribute vec3 aBeanN;
  attribute float aBeanScale;
  attribute vec4 aRand;
  attribute vec2 aHover;
  attribute vec3 aStream;
  uniform float uTime, uMorph, uTileR, uTileH, uFacet, uStagger, uSwirl, uTumble;
  uniform float uStreams, uStreamR, uStreamW, uStreamTwist, uStreamSag, uStreamFlutter;
  uniform float uBreath, uRipple, uRippleAmp, uHoverLift, uHoverPush, uHoverTilt, uScatter;
  uniform vec3 uRippleDir, uCursor, uCream, uRoastA, uRoastB, uGold;
  varying vec3 vTileColor;
  varying float vGloss;
  varying float vGlint;
  varying float vFlare;
  varying float vRoast;
  varying float vLift;
  varying vec3 vShapeNormal;

  mat3 rotAxis(vec3 a, float t) {
    float c = cos(t), s = sin(t), k = 1.0 - c;
    return mat3(
      c + a.x * a.x * k, a.y * a.x * k + a.z * s, a.z * a.x * k - a.y * s,
      a.x * a.y * k - a.z * s, c + a.y * a.y * k, a.z * a.y * k + a.x * s,
      a.x * a.z * k + a.y * s, a.y * a.z * k - a.x * s, c + a.z * a.z * k
    );
  }
`,q=`
  // Where this tile is in the morph (0 = pearl, 1 = bean), staggered like a pour.
  float mt = clamp((uMorph - aRand.w * uStagger) / (1.0 - uStagger), 0.0, 1.0);
  float e = mt * mt * (3.0 - 2.0 * mt);
  float arc = sin(3.14159265 * e); // 0 at both ends, 1 mid-flight

  vec3 dir = normalize(aPearl);

  // The ribbon this tile pours along: a curve that winds around the object from
  // top to bottom, hangs a little like falling liquid, and turns as you scroll.
  float along = aStream.y;
  float th = aStream.x + uStreamTwist * (along - 0.5) + uSwirl * uMorph
           + aStream.z * uStreamW * 3.14159265 / uStreams;
  float bell = sin(3.14159265 * along);
  float r = uStreamR * (0.55 + 0.45 * bell) + (aRand.y - 0.5) * 0.12 * uStreamW;
  float y = mix(1.25, -1.25, along) - uStreamSag * bell
          + uStreamFlutter * sin(along * 17.0 - uMorph * 24.0 + aStream.x * 3.0);
  vec3 mid = vec3(cos(th) * r, y, sin(th) * r);

  // Flight path: a smooth curve from the pearl, through the ribbon, onto the bean.
  vec3 ctrl = 2.0 * mid - 0.5 * (aPearl + aBean);
  float ie = 1.0 - e;
  vec3 base = ie * ie * aPearl + 2.0 * e * ie * ctrl + e * e * aBean;
  // In flight the tiles lie along the ribbon, facing out from it.
  vec3 flow = normalize(vec3(mid.x, 0.0, mid.z) + 1e-4);
  vec3 n = normalize(mix(normalize(mix(dir, aBeanN, e)), flow, arc));

  // Idle life: a slow shimmer of breathing, and a ripple every few seconds.
  float breath = sin(dot(dir, vec3(3.1, 2.3, 1.7)) * 3.0 + uTime * 0.8)
               * sin(dot(dir, vec3(-1.3, 2.9, 2.1)) * 2.7 + uTime * 0.55);
  float ang = acos(clamp(dot(dir, uRippleDir), -1.0, 1.0));
  float ripple = exp(-pow((ang - uRipple) / 0.22, 2.0)) * uRippleAmp;
  float rest = breath * uBreath + ripple;

  // The cursor: lift, slide away, tilt; a fast sweep scatters.
  vec3 toTile = base - uCursor;
  vec3 away = toTile - n * dot(toTile, n);
  float awayLen = length(away);
  away = awayLen > 1e-4 ? away / awayLen : vec3(0.0);
  vec3 scatterDir = normalize(aRand.xyz * 2.0 - 1.0 + n * 0.6);
  float lift = aHover.x;
  float scat = aHover.y;
  vec3 offset = n * (rest + lift * uHoverLift + scat * uHoverLift * 0.6)
              + away * lift * uHoverPush
              + scatterDir * scat * uScatter;

  // Orientation: the tile's up is the surface normal, tilted by the cursor, tumbling in flight.
  vec3 up = normalize(n + away * lift * uHoverTilt + scatterDir * scat * uHoverTilt);
  mat3 tumble = rotAxis(normalize(aRand.zxy * 2.0 - 1.0 + 0.001), uTumble * arc * 6.2831853 * (aRand.y - 0.5) * 2.0);
  up = tumble * up;
  vec3 helper = abs(up.y) < 0.99 ? vec3(0.0, 1.0, 0.0) : vec3(1.0, 0.0, 0.0);
  vec3 tx = normalize(cross(helper, up));
  vec3 tz = cross(up, tx);
  float spin = aRand.x * 6.2831853;
  vec3 sx = tx * cos(spin) + tz * sin(spin);
  vec3 sz = cross(up, sx);

  float size = uTileR * mix(1.0, aBeanScale, e) * (0.9 + 0.2 * aRand.z) * (1.0 - 0.12 * arc);
  vec3 tilePos = base + offset + sx * position.x * size + up * position.y * uTileH + sz * position.z * size;

  vec3 domeNormal = normalize(sx * normal.x / size + up * normal.y / uTileH + sz * normal.z / size);
  vec3 objectNormal = normalize(mix(up, domeNormal, uFacet));

  // Colour: cream pearl to roasted brown, with a gold flare mid-flight.
  float roast = smoothstep(0.2, 0.85, e);
  vec3 pearlCol = uCream * (0.95 + 0.1 * aRand.z);
  vec3 beanCol = mix(uRoastA, uRoastB, aRand.z);
  vec3 col = mix(pearlCol, beanCol, roast);
  vFlare = arc * arc;
  vTileColor = col;
  vRoast = roast;
  vLift = clamp((lift + scat) * 2.5, 0.0, 1.0);
  vGloss = (aRand.y - 0.5) * 0.14 + roast * 0.18;
  vGlint = step(0.95, aRand.x) * smoothstep(0.92, 1.0, e);
  vShapeNormal = normalize(normalMatrix * n);
`,r=`
  uniform float uTime, uGoldFlare, uInnerGlow;
  uniform vec3 uGold, uRose, uSage, uCream;
  varying vec3 vTileColor;
  varying float vGloss;
  varying float vGlint;
  varying float vFlare;
  varying float vRoast;
  varying float vLift;
  varying vec3 vShapeNormal;
`;function s(a,b,c){let d=Math.min(1,Math.max(0,(a-b)/(c-b)));return d*d*(3-2*d)}function t({count:a,detail:d,light:g,reduced:h,reducedShape:l=0}){let u=(0,c.useRef)(null),v=(0,c.useRef)(null),w=(0,c.useRef)(null),x=(0,c.useRef)(null),y=(0,c.useRef)(null),z=(0,c.useMemo)(()=>new i.Zg({transparent:!0,blending:i.tq,depthWrite:!1,uniforms:{uGlow:{value:j.A.coreGlow},uHeart:{value:new i.Es(j.M.cream).lerp(new i.Es(j.M.gold),.25)},uRim:{value:new i.Es(j.M.gold).lerp(new i.Es(j.M.deepForest),.45)}},vertexShader:`
      varying float vFacing;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vFacing = clamp(dot(normalize(normalMatrix * normal), normalize(-mv.xyz)), 0.0, 1.0);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform float uGlow;
      uniform vec3 uHeart, uRim;
      varying float vFacing;
      void main() {
        vec3 col = mix(uRim, uHeart, pow(vFacing, 1.4));
        gl_FragColor = vec4(col * uGlow, 1.0);
      }`}),[]),A=(0,c.useMemo)(()=>(0,n.R)(a),[a]),B=(0,f.f)(a=>a.invalidate);(0,c.useEffect)(()=>B(),[l,B]);let C=(0,c.useMemo)(()=>{let b=new i.Gu(1,8,3,0,2*Math.PI,0,Math.PI/2);b.setAttribute("aPearl",new i.VZ(A.pearl,3)),b.setAttribute("aBean",new i.VZ(A.bean,3)),b.setAttribute("aBeanN",new i.VZ(A.beanNormal,3)),b.setAttribute("aBeanScale",new i.VZ(A.beanScale,1)),b.setAttribute("aRand",new i.VZ(A.rand,4)),b.setAttribute("aStream",new i.VZ(A.stream,3));let c=new i.VZ(new Float32Array(2*a),2);return c.setUsage(i.DT),b.setAttribute("aHover",c),b},[A,a]),D=(0,c.useMemo)(()=>{var a;let b=new i.Ox({color:"#ffffff",roughness:.34,metalness:0,clearcoat:.7,clearcoatRoughness:.42,sheen:.5,sheenColor:new i.Es(j.M.sheenRose),sheenRoughness:.55,side:i.Vs});return b.userData.uniforms={uTime:{value:0},uMorph:{value:0},uTileR:{value:.03},uTileH:{value:j.A.tileThickness},uFacet:{value:j.A.facet},uStagger:{value:j.A.stagger},uSwirl:{value:j.A.swirl},uTumble:{value:j.A.tumble},uStreams:{value:j.A.streams},uStreamR:{value:j.A.streamRadius},uStreamW:{value:j.A.streamWidth},uStreamTwist:{value:j.A.streamTwist},uStreamSag:{value:j.A.streamSag},uStreamFlutter:{value:j.A.streamFlutter},uInnerGlow:{value:j.A.innerGlow},uBreath:{value:j.A.breathing},uRippleDir:{value:new i.cE(0,1,0)},uRipple:{value:10},uRippleAmp:{value:j.A.rippleHeight},uCursor:{value:new i.cE(0,0,10)},uHoverLift:{value:j.A.hoverLift},uHoverPush:{value:j.A.hoverPush},uHoverTilt:{value:j.A.hoverTilt},uScatter:{value:j.A.scatter},uGoldFlare:{value:j.A.goldFlare},uCream:{value:new i.Es(j.M.pearlCream)},uRoastA:{value:new i.Es(j.M.roastDark)},uRoastB:{value:new i.Es(j.M.roastLight)},uGold:{value:new i.Es(j.M.gold)},uRose:{value:new i.Es(j.M.sheenRose)},uSage:{value:new i.Es(j.M.sheenSage)}},a=b.userData.uniforms,b.onBeforeCompile=b=>{Object.assign(b.uniforms,a),b.vertexShader=p+b.vertexShader.replace("#include <beginnormal_vertex>",q).replace("#include <begin_vertex>","vec3 transformed = tilePos;"),b.fragmentShader=r+b.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb *= vTileColor;
        diffuseColor.rgb = mix(diffuseColor.rgb, uGold, vGlint);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = clamp(roughnessFactor + vGloss - vGlint * 0.35, 0.05, 1.0);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        metalnessFactor = max(metalnessFactor, vGlint * 0.85);`).replace("#include <opaque_fragment>",`{
          // Pearl only: faint rose, sage and gold sheen at the edge, and a soft inner depth.
          vec3 sn = normalize(vShapeNormal);
          float facing = clamp(dot(sn, normalize(vViewPosition)), 0.0, 1.0);
          float edge = pow(1.0 - facing, 2.2);
          float hue = atan(sn.y, sn.x);
          vec3 tint = mix(uRose, uSage, 0.5 + 0.5 * sin(hue * 2.0 + uTime * 0.07));
          tint = mix(tint, uGold, 0.35 + 0.25 * sin(hue * 3.0 + 1.3));
          float pearlness = 1.0 - vRoast;
          outgoingLight = mix(outgoingLight, outgoingLight + tint * 0.8, edge * pearlness);
          outgoingLight += uCream * pow(facing, 2.0) * 0.06 * pearlness;
          // Inner light: a soft warm glow from within, brightest at the heart and
          // fading toward the rim, with a faint shift of colour like nacre.
          vec3 inner = mix(mix(uCream, uGold, 0.3), tint, 0.25);
          float core = 0.3 + 0.7 * pow(facing, 1.6);
          outgoingLight += inner * core * uInnerGlow * pearlness;
          // Lifted tiles catch the light from inside, so a disturbed patch glows rather than greys.
          outgoingLight += inner * vLift * 0.45 * pearlness;
          outgoingLight += uGold * vFlare * uGoldFlare * 0.6;
        }
        #include <opaque_fragment>`)},b.customProgramCacheKey=()=>"lab-tiles-v3",b},[]),E=(0,c.useMemo)(()=>(0,o.S)(D.userData.uniforms.uCursor.value,g?j.A.pearlExposureLight:j.A.pearlExposure),[D,g]),F=(0,c.useMemo)(()=>(0,o.N)(D.userData.uniforms.uCursor.value),[D]),G=(0,c.useMemo)(()=>(0,n.q)(d,Math.round(.66*d)),[d]),H=(0,c.useMemo)(()=>(0,n.h)(d,Math.round(.66*d)),[d]);(0,c.useEffect)(()=>()=>{C.dispose(),D.dispose(),z.dispose(),E.dispose(),F.dispose(),G.dispose(),H.dispose()},[C,D,z,E,F,G,H]);let I=(0,c.useRef)(null);return(0,e.f)((b,c)=>{I.current&&I.current.springV.length===2*a||(I.current={springV:new Float32Array(2*a),raycaster:new i.zx,ndc:new i.wq,inverse:new i.nd,ray:new i.Wk,hit:new i.cE,radii:new i.cE,o:new i.cE,d:new i.cE,rippleRandom:(0,k.f)(99),rippleIndex:-1,activity:0,disturb:0,settled:!0,smoothP:0});let d=I.current,e=v.current.material.userData.uniforms,f=Math.min(c,1/30),g=b.clock.elapsedTime;d.smoothP+=(m.v.p-d.smoothP)*(1-Math.pow(.88,60*c));let o=h?m.v.p:d.smoothP,p=h?l:s(o,j.A.morphStart,j.A.morphEnd),q=h?l:p*p*(3-2*p);e.uMorph.value=p,e.uTileR.value=A.tileRadius,e.uTime.value=h?0:g,e.uBreath.value=h?0:j.A.breathing;let r=Math.floor(g/j.A.rippleEvery);if(r!==d.rippleIndex){d.rippleIndex=r;let a=d.rippleRandom;e.uRippleDir.value.set(2*a()-1,2*a()-1,2*a()-1).normalize()}e.uRipple.value=h?10:g%j.A.rippleEvery*1.5-.3;let t=u.current,z=s(o,j.A.morphEnd,1),B=h?0:.9*Math.sin(g*j.A.rotationSpeed/.9);t.rotation.set(.28*q,B*(1-.6*q)+q*(-.45+.7*z),-.42*q);let C=v.current.material;C.sheen=.5-.38*q,C.clearcoat=.7-.45*q,C.roughness=.42-.02*q;let D=1-s(p,.2,.9);w.current.visible=D>.001,w.current.scale.set(.975,.975,.975).lerp(d.d.set(.8*j.A.bean.width,.8*j.A.bean.length,.6*j.A.bean.depth),q),w.current.material.uniforms.uGlow.value=j.A.coreGlow*D;let E=x.current.material.userData.uniforms,F=h?1-l:1-s(p,0,j.A.pearlFadeOut);E.uTime.value=e.uTime.value,E.uFade.value=F,E.uDisturb.value=h?0:d.disturb,x.current.visible=F>.001;let G=y.current.material.userData.uniforms,H=h?l:s(o,j.A.morphEnd-.6*j.A.beanFadeIn,j.A.morphEnd+.4*j.A.beanFadeIn);G.uFade.value=H,G.uDisturb.value=h?0:d.disturb,y.current.visible=H>.001;let J=!h&&(p>0&&H<1||d.disturb>.001);v.current.visible=J,w.current.visible=w.current.visible&&J;let K=b.camera,L=1.3/(Math.tan(j.A.fov/2*Math.PI/180)*(b.size.width/b.size.height)),M=j.A.cameraStartZ+(j.A.cameraEndZ-j.A.cameraStartZ)*s(o,0,j.A.morphStart);if(K.position.z=Math.max(M,L*(M/j.A.cameraStartZ)),K.lookAt(0,0,0),h)return;let N=performance.now()-m.H.lastMove,O=m.H.lastMove>0&&N<90;d.activity+=(!!O-d.activity)*(1-Math.pow(O?.6:.9,60*c)),O||(m.H.speed*=Math.pow(.9,60*c));let P=Math.min(1,m.H.speed/j.A.fastSweep),Q=!1;if(d.activity>.01){t.updateMatrixWorld(),d.ndc.set(m.H.x,m.H.y),d.raycaster.setFromCamera(d.ndc,K),d.inverse.copy(t.matrixWorld).invert(),d.ray.copy(d.raycaster.ray).applyMatrix4(d.inverse),d.radii.set(1,1,1).lerp(d.d.set(j.A.bean.width,j.A.bean.length,.86*j.A.bean.depth),q),d.o.copy(d.ray.origin).divide(d.radii),d.d.copy(d.ray.direction).divide(d.radii);let a=d.d.dot(d.d),b=2*d.o.dot(d.d),c=b*b-4*a*(d.o.dot(d.o)-1);if(c>0){let f=(-b-Math.sqrt(c))/(2*a);d.hit.copy(d.ray.origin).addScaledVector(d.ray.direction,f),e.uCursor.value.copy(d.hit),Q=!0}}if(!Q&&d.settled){d.disturb=0;return}let R=v.current.geometry.attributes.aHover,S=R.array,T=d.springV,U=j.A.hoverRadius*j.A.hoverRadius,V=d.activity*(.35+.65*P),W=d.activity*P*P,X=d.hit.x,Y=d.hit.y,Z=d.hit.z,$=0,_=0;for(let b=0;b<a;b++){let a=0,c=0;if(Q){let d=(0,n.c)(p,A.delay[b]),e=3*b,f=(A.pearl[e]+(A.bean[e]-A.pearl[e])*d-X)**2+(A.pearl[e+1]+(A.bean[e+1]-A.pearl[e+1])*d-Y)**2+(A.pearl[e+2]+(A.bean[e+2]-A.pearl[e+2])*d-Z)**2;if(f<U){let b=1-f/U;a=b*b*V,c=b*b*W}}let d=2*b;T[d]+=(j.A.springStiffness*(a-S[d])-j.A.springDamping*T[d])*f,S[d]+=T[d]*f,T[d+1]+=(j.A.springStiffness*(c-S[d+1])-j.A.springDamping*T[d+1])*f,S[d+1]+=T[d+1]*f,_=Math.max(_,S[d]+S[d+1]),$+=Math.abs(S[d])+Math.abs(S[d+1])+Math.abs(T[d])+Math.abs(T[d+1])}R.needsUpdate=!0,d.disturb=Math.min(1,4*_),d.settled=!Q&&$<.001,d.settled&&(S.fill(0),T.fill(0))}),(0,b.jsxs)("group",{ref:u,children:[(0,b.jsx)("instancedMesh",{ref:v,args:[C,D,a],frustumCulled:!1,raycast:()=>null}),(0,b.jsx)("mesh",{ref:w,material:z,raycast:()=>null,renderOrder:1,children:(0,b.jsx)("sphereGeometry",{args:[1,48,32]})}),(0,b.jsx)("mesh",{ref:x,geometry:G,material:E,raycast:()=>null,renderOrder:2}),(0,b.jsx)("mesh",{ref:y,geometry:H,material:F,raycast:()=>null,renderOrder:2})]})}function u(){let a=(0,c.useRef)({frames:0,since:0});return(0,e.f)(()=>{let b=a.current,c=performance.now();if(b.since||(b.since=c),b.frames++,c-b.since>=500){let a=document.getElementById("lab-fps");a&&(a.textContent=`${Math.round(1e3*b.frames/(c-b.since))} FPS`),b.frames=0,b.since=c}}),null}function v({count:a,light:d}){let f=(0,c.useRef)(null),g=(0,c.useMemo)(()=>(0,l.U)(),[]),h=(0,c.useMemo)(()=>{let b=(0,k.f)(5),c=new Float32Array(3*a);for(let d=0;d<a;d++)c.set([(2*b()-1)*3.2,(2*b()-1)*2.2,(2*b()-1)*1.8-.6],3*d);let d=new i.ld;return d.setAttribute("position",new i.f5(c,3)),d},[a]);return(0,c.useEffect)(()=>()=>{h.dispose(),g.dispose()},[h,g]),(0,e.f)((b,c)=>{let d=f.current.geometry.attributes.position,e=d.array,g=b.clock.elapsedTime;for(let b=0;b<a;b++){let a=e[3*b+1]+Math.min(c,.1)*(.05+b%5*.012);a>2.2&&(a=-2.2),e[3*b+1]=a,e[3*b]+=8e-4*Math.sin(.25*g+b)}d.needsUpdate=!0}),(0,b.jsx)("points",{ref:f,geometry:h,children:(0,b.jsx)("pointsMaterial",{map:g,color:j.M.gold,size:.035,sizeAttenuation:!0,transparent:!0,opacity:d?.45:.7,depthWrite:!1,blending:d?i.F_:i.tq,toneMapped:!1})})}function w(){let a=(0,c.useMemo)(()=>(0,l.U)(),[]);return(0,c.useEffect)(()=>()=>a.dispose(),[a]),(0,b.jsxs)("mesh",{position:[0,-1.28,0],"rotation-x":-Math.PI/2,scale:[2.6,2.6,1],raycast:()=>null,children:[(0,b.jsx)("planeGeometry",{}),(0,b.jsx)("meshBasicMaterial",{map:a,color:j.M.maroon,transparent:!0,opacity:j.A.shadowOpacity,depthWrite:!1,toneMapped:!1})]})}function x({onReady:a}){let{gl:b,scene:d,camera:e,invalidate:g}=(0,f.f)();return(0,c.useEffect)(()=>{let c=!0;return b.compileAsync(d,e).catch(()=>{}).finally(()=>{c&&(a(),g())}),()=>{c=!1}},[b,d,e,g,a]),null}a.s(["default",0,function({phone:a,reduced:e,reducedShape:f,theme:k}){let l="light"===k,[m,n]=(0,c.useState)(!1),o=(0,c.useCallback)(()=>n(!0),[]),p=a?j.A.tilesPhone:j.A.tilesDesktop;return(0,b.jsxs)(d.f,{"aria-hidden":!0,className:"!absolute inset-0",dpr:[1,a?j.A.dprPhone:j.A.dprDesktop],frameloop:m?e?"demand":"always":"never",gl:{antialias:!0,alpha:!0,powerPreference:"high-performance"},camera:{fov:j.A.fov,position:[0,0,j.A.cameraStartZ],near:.1,far:30},onCreated:({gl:a})=>{a.toneMapping=i.x8,a.setClearColor(0,0)},children:[(0,b.jsx)("ambientLight",{intensity:.22,color:j.M.cream}),(0,b.jsx)("directionalLight",{position:[.6,3,-4],intensity:1.6,color:j.M.gold}),(0,b.jsx)("directionalLight",{position:[-3,1.5,4],intensity:1.7,color:j.M.cream}),(0,b.jsxs)(g.f,{resolution:a?64:128,frames:1,children:[(0,b.jsx)(h.f,{form:"circle",color:j.M.cream,intensity:2.2,position:[-3,2,3],scale:5}),(0,b.jsx)(h.f,{form:"ring",color:j.M.gold,intensity:1.2,position:[0,3.5,-3],scale:4}),(0,b.jsx)(h.f,{form:"circle",color:j.M.gold,intensity:.5,position:[3.5,-.5,1.5],scale:3}),(0,b.jsx)(h.f,{form:"rect",color:j.M.cream,intensity:.12,position:[0,.5,6],scale:[9,5,1]}),(0,b.jsx)(h.f,{form:"rect",color:j.M.pearlCream,intensity:.2,position:[0,-3,1],"rotation-x":-Math.PI/2,scale:[6,6,1]}),(0,b.jsx)(h.f,{form:"rect",color:j.M.cream,intensity:1.4,position:[3.2,.6,2.4],"rotation-y":-.9,scale:[.9,3.2,1]}),(0,b.jsx)(h.f,{form:"rect",color:j.M.maroon,intensity:.5,position:[0,-3,0],"rotation-x":Math.PI/2,scale:[8,8,1]})]}),l&&(0,b.jsx)(w,{}),(0,b.jsx)(t,{count:p,detail:a?j.A.meshDetailPhone:j.A.meshDetailDesktop,light:l,reduced:e,reducedShape:f}),!e&&(0,b.jsx)(v,{count:a?j.A.motesPhone:j.A.motesDesktop,light:l}),!e&&(0,b.jsx)(u,{}),(0,b.jsx)(x,{onReady:o})]})}],77334)},15818,function(a){a.n(a.i(77334))}]);
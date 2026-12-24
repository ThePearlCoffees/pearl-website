(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,66936,(a,b,c)=>{function d(a,b){var c=a.length;for(a.push(b);0<c;){var d=c-1>>>1,e=a[d];if(0<g(e,b))a[d]=b,a[c]=e,c=d;else break}}function e(a){return 0===a.length?null:a[0]}function f(a){if(0===a.length)return null;var b=a[0],c=a.pop();if(c!==b){a[0]=c;for(var d=0,e=a.length,f=e>>>1;d<f;){var h=2*(d+1)-1,i=a[h],j=h+1,k=a[j];if(0>g(i,c))j<e&&0>g(k,i)?(a[d]=k,a[j]=c,d=j):(a[d]=i,a[h]=c,d=h);else if(j<e&&0>g(k,c))a[d]=k,a[j]=c,d=j;else break}}return b}function g(a,b){var c=a.sortIndex-b.sortIndex;return 0!==c?c:a.id-b.id}if(c.unstable_now=void 0,"object"==typeof performance&&"function"==typeof performance.now){var h,i=performance;c.unstable_now=function(){return i.now()}}else{var j=Date,k=j.now();c.unstable_now=function(){return j.now()-k}}var l=[],m=[],n=1,o=null,p=3,q=!1,r=!1,s=!1,t=!1,u="function"==typeof setTimeout?setTimeout:null,v="function"==typeof clearTimeout?clearTimeout:null,w="u">typeof setImmediate?setImmediate:null;function x(a){for(var b=e(m);null!==b;){if(null===b.callback)f(m);else if(b.startTime<=a)f(m),b.sortIndex=b.expirationTime,d(l,b);else break;b=e(m)}}function y(a){if(s=!1,x(a),!r)if(null!==e(l))r=!0,z||(z=!0,h());else{var b=e(m);null!==b&&H(y,b.startTime-a)}}var z=!1,A=-1,B=5,C=-1;function D(){return!!t||!(c.unstable_now()-C<B)}function E(){if(t=!1,z){var a=c.unstable_now();C=a;var b=!0;try{a:{r=!1,s&&(s=!1,v(A),A=-1),q=!0;var d=p;try{b:{for(x(a),o=e(l);null!==o&&!(o.expirationTime>a&&D());){var g=o.callback;if("function"==typeof g){o.callback=null,p=o.priorityLevel;var i=g(o.expirationTime<=a);if(a=c.unstable_now(),"function"==typeof i){o.callback=i,x(a),b=!0;break b}o===e(l)&&f(l),x(a)}else f(l);o=e(l)}if(null!==o)b=!0;else{var j=e(m);null!==j&&H(y,j.startTime-a),b=!1}}break a}finally{o=null,p=d,q=!1}}}finally{b?h():z=!1}}}if("function"==typeof w)h=function(){w(E)};else if("u">typeof MessageChannel){var F=new MessageChannel,G=F.port2;F.port1.onmessage=E,h=function(){G.postMessage(null)}}else h=function(){u(E,0)};function H(a,b){A=u(function(){a(c.unstable_now())},b)}c.unstable_IdlePriority=5,c.unstable_ImmediatePriority=1,c.unstable_LowPriority=4,c.unstable_NormalPriority=3,c.unstable_Profiling=null,c.unstable_UserBlockingPriority=2,c.unstable_cancelCallback=function(a){a.callback=null},c.unstable_forceFrameRate=function(a){0>a||125<a?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):B=0<a?Math.floor(1e3/a):5},c.unstable_getCurrentPriorityLevel=function(){return p},c.unstable_next=function(a){switch(p){case 1:case 2:case 3:var b=3;break;default:b=p}var c=p;p=b;try{return a()}finally{p=c}},c.unstable_requestPaint=function(){t=!0},c.unstable_runWithPriority=function(a,b){switch(a){case 1:case 2:case 3:case 4:case 5:break;default:a=3}var c=p;p=a;try{return b()}finally{p=c}},c.unstable_scheduleCallback=function(a,b,f){var g=c.unstable_now();switch(f="object"==typeof f&&null!==f&&"number"==typeof(f=f.delay)&&0<f?g+f:g,a){case 1:var i=-1;break;case 2:i=250;break;case 5:i=0x3fffffff;break;case 4:i=1e4;break;default:i=5e3}return i=f+i,a={id:n++,callback:b,priorityLevel:a,startTime:f,expirationTime:i,sortIndex:-1},f>g?(a.sortIndex=f,d(m,a),null===e(l)&&a===e(m)&&(s?(v(A),A=-1):s=!0,H(y,f-g))):(a.sortIndex=i,d(l,a),r||q||(r=!0,z||(z=!0,h()))),a},c.unstable_shouldYield=D,c.unstable_wrapCallback=function(a){var b=p;return function(){var c=p;p=b;try{return a.apply(this,arguments)}finally{p=c}}}},89499,(a,b,c)=>{b.exports=a.r(66936)},55838,(a,b,c)=>{var d=a.r(71645),e="function"==typeof Object.is?Object.is:function(a,b){return a===b&&(0!==a||1/a==1/b)||a!=a&&b!=b},f=d.useState,g=d.useEffect,h=d.useLayoutEffect,i=d.useDebugValue;function j(a){var b=a.getSnapshot;a=a.value;try{var c=b();return!e(a,c)}catch(a){return!0}}var k="u"<typeof window||void 0===window.document||void 0===window.document.createElement?function(a,b){return b()}:function(a,b){var c=b(),d=f({inst:{value:c,getSnapshot:b}}),e=d[0].inst,k=d[1];return h(function(){e.value=c,e.getSnapshot=b,j(e)&&k({inst:e})},[a,c,b]),g(function(){return j(e)&&k({inst:e}),a(function(){j(e)&&k({inst:e})})},[a]),i(c),c};c.useSyncExternalStore=void 0!==d.useSyncExternalStore?d.useSyncExternalStore:k},52822,(a,b,c)=>{var d=a.r(71645),e=a.r(2239),f="function"==typeof Object.is?Object.is:function(a,b){return a===b&&(0!==a||1/a==1/b)||a!=a&&b!=b},g=e.useSyncExternalStore,h=d.useRef,i=d.useEffect,j=d.useMemo,k=d.useDebugValue;c.useSyncExternalStoreWithSelector=function(a,b,c,d,e){var l=h(null);if(null===l.current){var m={hasValue:!1,value:null};l.current=m}else m=l.current;var n=g(a,(l=j(function(){function a(a){if(!i){if(i=!0,g=a,a=d(a),void 0!==e&&m.hasValue){var b=m.value;if(e(b,a))return h=b}return h=a}if(b=h,f(g,a))return b;var c=d(a);return void 0!==e&&e(b,c)?(g=a,b):(g=a,h=c)}var g,h,i=!1,j=void 0===c?null:c;return[function(){return a(b())},null===j?void 0:function(){return a(j())}]},[b,c,d,e]))[0],l[1]);return i(function(){m.hasValue=!0,m.value=n},[n]),k(n),n}},2239,(a,b,c)=>{b.exports=a.r(55838)},30224,(a,b,c)=>{b.exports=a.r(52822)},68557,76877,a=>{var b=a.i(90072),c=a.i(40055),d=a.i(79082);let e=Math.PI*(3-Math.sqrt(5));function f(a,d){let{width:e,length:f,depth:g,grooveDepth:h,grooveWidth:i,grooveCurve:j}=c.A.bean;d.set(a.x*e,a.y*f,a.z*g),d.z>0&&(d.z*=.72);let k=j*Math.sin(Math.PI*d.y/f),l=(d.x-k)/i,m=Math.exp(-l*l)*b.rB.smoothstep(a.z,.15,.6)*(1-b.rB.smoothstep(Math.abs(a.y),.72,.98));return d.z-=h*m,m}a.s(["R",0,function(a){let g=(0,d.f)(2024),h=new Float32Array(3*a),i=new Float32Array(3*a),j=new Float32Array(3*a),k=new Float32Array(a),l=new Float32Array(4*a),m=new Float32Array(a),n=new Float32Array(3*a),o=2*Math.PI/c.A.streams,p=new b.cE,q=new b.cE,r=new b.cE,s=new b.cE,t=new b.cE,u=new b.cE,v=new b.cE,w=new b.cE;for(let b=0;b<a;b++){let d=1-2*(b+.5)/a,x=Math.sqrt(1-d*d),y=b*e;p.set(Math.cos(y)*x,d,Math.sin(y)*x),h.set([p.x,p.y,p.z],3*b),q.set(0,1,0).cross(p),1e-6>q.lengthSq()&&q.set(1,0,0),q.normalize(),r.crossVectors(p,q).normalize(),f(p,s),f(v.copy(p).addScaledVector(q,.002).normalize(),t),f(v.copy(p).addScaledVector(r,.002).normalize(),u),t.sub(s),u.sub(s),w.crossVectors(t,u);let z=Math.sqrt(w.length()/4e-6);w.normalize(),0>w.dot(s)&&w.negate(),i.set([s.x,s.y,s.z],3*b),j.set([w.x,w.y,w.z],3*b),k[b]=Math.min(1.25,Math.max(.45,z));let A=(1-(p.y+1)/2)*.9+.1*g();m[b]=A,l.set([g(),g(),g(),A],4*b);let B=Math.atan2(p.z,p.x)+Math.PI,C=(Math.min(c.A.streams-1,Math.floor(B/o))+.5)*o;n.set([C-Math.PI,(1-p.y)/2,(B-C)/(o/2)],3*b)}let x=Math.sqrt(4/a)*c.A.tileSize*(1-c.A.gap);return{count:a,pearl:h,bean:i,beanNormal:j,beanScale:k,rand:l,delay:m,stream:n,tileRadius:x}},"c",0,function(a,b){let d=Math.min(1,Math.max(0,(a-b*c.A.stagger)/(1-c.A.stagger)));return d*d*(3-2*d)},"h",0,function(a,c){let d=new b.Gu(1,a,c);d.rotateZ(Math.PI/2);let e=d.attributes.position,g=d.attributes.normal,h=new Float32Array(e.count),i=new b.cE,j=new b.cE,k=new b.cE;for(let a=0;a<e.count;a++)i.fromBufferAttribute(e,a).normalize(),h[a]=function(a,c,d,e=.002){let g=new b.cE(0,1,0).cross(a);1e-6>g.lengthSq()&&g.set(1,0,0),g.normalize();let h=new b.cE().crossVectors(a,g).normalize(),i=new b.cE,j=new b.cE,k=new b.cE,l=f(a,c);return f(i.copy(a).addScaledVector(g,e).normalize(),j),f(i.copy(a).addScaledVector(h,e).normalize(),k),d.crossVectors(j.sub(c),k.sub(c)).normalize(),0>d.dot(c)&&d.negate(),l}(i,j,k),j.addScaledVector(k,.01),e.setXYZ(a,j.x,j.y,j.z),g.setXYZ(a,k.x,k.y,k.z);return d.setAttribute("aGroove",new b.f5(h,1)),d.computeBoundingSphere(),d},"q",0,function(a,c){let d=new b.Gu(1.012,a,c);return d.setAttribute("aGroove",new b.f5(new Float32Array(d.attributes.position.count),1)),d}],68557);let g=`
  float lhash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }
  float lnoise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(lhash(i), lhash(i + vec3(1, 0, 0)), f.x), mix(lhash(i + vec3(0, 1, 0)), lhash(i + vec3(1, 1, 0)), f.x), f.y),
      mix(mix(lhash(i + vec3(0, 0, 1)), lhash(i + vec3(1, 0, 1)), f.x), mix(lhash(i + vec3(0, 1, 1)), lhash(i + vec3(1, 1, 1)), f.x), f.y),
      f.z);
  }
  // Slope of the noise, used to tilt the surface normal (a bump without a texture).
  vec3 lnoiseSlope(vec3 p) {
    float e = 0.04;
    float n = lnoise(p);
    return vec3(lnoise(p + vec3(e, 0, 0)) - n, lnoise(p + vec3(0, e, 0)) - n, lnoise(p + vec3(0, 0, e)) - n) / e;
  }
  // Tilt the view-space normal n by a slope g given in object space.
  vec3 lbump(vec3 n, vec3 g, float amount) {
    vec3 gv = vAxisX * g.x + vAxisY * g.y + vAxisZ * g.z;
    return normalize(n - amount * (gv - n * dot(gv, n)));
  }
`;function h(a,b,c,d){a.userData.uniforms=b,a.onBeforeCompile=a=>{Object.assign(a.uniforms,b),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
        attribute float aGroove;
        varying vec3 vObjPos;
        varying vec3 vN;
        varying vec3 vAxisX, vAxisY, vAxisZ;
        varying float vGroove;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vObjPos = position;
        vN = normalMatrix * normal;
        vAxisX = normalMatrix * vec3(1.0, 0.0, 0.0);
        vAxisY = normalMatrix * vec3(0.0, 1.0, 0.0);
        vAxisZ = normalMatrix * vec3(0.0, 0.0, 1.0);
        vGroove = aGroove;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
        uniform float uDisturb, uHoleR, uFade;
        uniform vec3 uCursor;
        varying vec3 vObjPos;
        varying vec3 vN;
        varying vec3 vAxisX, vAxisY, vAxisZ;
        varying float vGroove;
        ${g}
        ${c.head}`).replace("#include <color_fragment>",`#include <color_fragment>
${c.color??""}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${c.roughness??""}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${c.normal??""}`).replace("#include <opaque_fragment>",`{
          ${c.light??""}
          // The opening around the cursor, and the cross-fade with the tiles.
          float hole = 1.0 - smoothstep(uHoleR * 0.45, uHoleR, distance(vObjPos, uCursor));
          diffuseColor.a = (1.0 - hole * uDisturb) * uFade;
        }
        #include <opaque_fragment>`)},a.customProgramCacheKey=()=>d}function i(a){return{uCursor:{value:a},uDisturb:{value:0},uHoleR:{value:c.A.hoverRadius*c.A.pearlOpening},uFade:{value:1}}}a.s(["N",0,function(a){let d={...i(a),uRoastA:{value:new b.Es(c.M.roastDark)},uRoastB:{value:new b.Es(c.M.roastLight)},uChaff:{value:new b.Es(c.M.roastLight).lerp(new b.Es(c.M.gold),.55)},uRelief:{value:c.A.beanRelief},uLength:{value:c.A.bean.length}},e=new b.Ox({color:"#ffffff",roughness:.5,metalness:0,clearcoat:.35,clearcoatRoughness:.32,sheen:.25,sheenColor:new b.Es(c.M.roastLight),sheenRoughness:.6,envMapIntensity:.9,transparent:!0});return h(e,d,{head:`
        uniform vec3 uRoastA, uRoastB, uChaff;
        uniform float uRelief, uLength;`,color:`
        float broad = lnoise(vObjPos * 4.5);
        float fine = lnoise(vObjPos * 19.0);
        vec3 col = mix(uRoastA, uRoastB, smoothstep(0.2, 0.85, broad * 0.7 + fine * 0.3));
        // The tips roast a little darker than the middle of the back.
        col *= 0.82 + 0.26 * (1.0 - smoothstep(0.45, 1.0, abs(vObjPos.y) / uLength));
        // The crease: in shadow, with pale silverskin caught along its floor.
        col *= 1.0 - 0.7 * vGroove;
        float chaff = smoothstep(0.78, 0.97, vGroove) * smoothstep(0.35, 0.65, lnoise(vObjPos * vec3(26.0, 5.0, 26.0)));
        col = mix(col, uChaff, chaff * 0.75);
        diffuseColor.rgb = col;`,roughness:`
        roughnessFactor = clamp(roughnessFactor + (fine - 0.5) * 0.25 + vGroove * 0.25, 0.2, 1.0);`,normal:`
        normal = lbump(normal, lnoiseSlope(vObjPos * 14.0), 0.035 * uRelief);
        normal = lbump(normal, lnoiseSlope(vObjPos * vec3(48.0, 22.0, 48.0)), 0.012 * uRelief);`},"lab-bean-v1"),e},"S",0,function(a,d){let e={...i(a),uTime:{value:0},uInnerGlow:{value:c.A.pearlGlow},uDepth:{value:c.A.pearlDepth},uOvertone:{value:c.A.pearlOvertone},uRelief:{value:c.A.pearlRelief},uCream:{value:new b.Es(c.M.pearlCream)},uGold:{value:new b.Es(c.M.gold)},uRose:{value:new b.Es(c.M.sheenRose)},uSage:{value:new b.Es(c.M.sheenSage)}},f=new b.Ox({color:new b.Es(c.M.pearlCream).multiplyScalar(d),roughness:.24,metalness:0,clearcoat:1,clearcoatRoughness:.09,sheen:.6,sheenColor:new b.Es(c.M.sheenRose),sheenRoughness:.45,envMapIntensity:1.8,transparent:!0});return h(f,e,{head:`
        uniform float uTime, uInnerGlow, uOvertone, uDepth, uRelief;
        uniform vec3 uCream, uGold, uRose, uSage;`,normal:`
        normal = lbump(normal, lnoiseSlope(vObjPos * 2.2), 0.035 * uRelief);
        normal = lbump(normal, lnoiseSlope(vObjPos * 38.0), 0.006 * uRelief);`,light:`
        vec3 sn = normalize(vN);
        float facing = clamp(dot(sn, normalize(vViewPosition)), 0.0, 1.0);
        float edge = pow(1.0 - facing, 2.4);
        // Orient: the colour play shifts with the viewing angle, as light moves through the layers.
        float phase = facing * 4.0 + dot(vObjPos, vec3(1.7, 2.6, 1.1)) * 0.9 + uTime * 0.05;
        vec3 tint = mix(uRose, uSage, 0.5 + 0.5 * sin(phase));
        tint = mix(tint, uGold, 0.25 + 0.2 * sin(phase * 1.7 + 1.3));
        outgoingLight = mix(outgoingLight, outgoingLight * tint * 1.12, uOvertone * 0.45 * (0.2 + 0.8 * edge));
        outgoingLight += tint * edge * 0.3 * uOvertone;
        // Depth: the turning-away side deepens to a soft warm grey.
        float away = smoothstep(0.0, 0.95, 1.0 - facing);
        outgoingLight *= mix(vec3(1.0), mix(uSage, uRose, 0.7) * (1.0 - uDepth), away);
        // Soft translucent depth: a little light from just under the surface.
        vec3 inner = mix(mix(uCream, uGold, 0.3), tint, 0.25);
        outgoingLight += inner * (0.25 + 0.75 * pow(facing, 1.8)) * uInnerGlow;`},"lab-pearl-v8"),f}],76877)},46554,a=>{var b=a.i(90072);function c(a,d=256){let e=document.createElement("canvas");e.width=d,e.height=d;let f=e.getContext("2d"),g=d/2,h=f.createRadialGradient(g,g,0,g,g,g);a.forEach(([a,b])=>h.addColorStop(a,b)),f.fillStyle=h,f.fillRect(0,0,d,d);let i=new b.Nk(e);return i.colorSpace=b.nj,i}a.s(["Q",0,c,"U",0,function(){return c([[0,"rgba(255,255,255,1)"],[.35,"rgba(255,255,255,0.55)"],[1,"rgba(255,255,255,0)"]],64)},"X",0,function(){return c([[0,"rgba(255,255,255,1)"],[.45,"rgba(255,255,255,0.6)"],[1,"rgba(255,255,255,0)"]])}])},79082,a=>{a.s(["f",0,function(a){let b=a;return()=>{let a=Math.imul((b=b+0x6d2b79f5|0)^b>>>15,1|b);return(((a=a+Math.imul(a^a>>>7,61|a)^a)^a>>>14)>>>0)/0x100000000}}])}]);})()
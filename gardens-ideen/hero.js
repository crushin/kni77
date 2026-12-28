const NAMEN={C4:'Wasser',G3:'Fäden',A2:'Ganz groß',F3:'Farbwechsel','14d':'Kreise','18c':'Schweben',B2:'Model'};
const WM='<p class="wm">GARDENS<small>OF JEWELLERY · PFORZHEIM</small></p>';
const MARK='<p class="g-mark">'+[...'GARDENS'].map(b=>`<span>${b}</span>`).join('')+'<small>OF JEWELLERY · PFORZHEIM</small></p>';
const CL='<p class="cl">Jeder Stein hat seine Farbe. <br>Jede Farbe ihre Kreation.</p>';
const BAND='<div class="band"><i></i><i></i><i></i></div>';
const i=(n,k='')=>`<img src="img/${n}.webp" class="${k}" alt="" draggable="false">`;
const PAUSE='<button class="pause" aria-label="Bewegung anhalten">❚❚</button>';
const stein=n=>`<img src="site/stein-${n}.png" alt="">`;
const ruhig=matchMedia('(prefers-reduced-motion:reduce)').matches;
const buehne=document.getElementById('stage'),hero=document.getElementById('hero');
let ende=()=>{};

const STREU=[['multi-1',14,29,12.5,18,19,25],['turq-1',33,17,6.5,50,13,13],['pink-1',83,24,9.5,82,21,20],['blue-1',62,14,5.5,26,67,12],['gelb-1',12,80,6.5,17,88,17],['green-1',37,83,8,50,69,13],['grau-1',64,82,6.2,74,67,13],['multi-1',88,78,9,84,86,20]];
const streu=()=>`<div class="v11">${BAND}${WM}${STREU.map(s=>`<div class="s" style="--x:${s[1]};--y:${s[2]};--w:${s[3]};--mx:${s[4]};--my:${s[5]};--mw:${s[6]}">${i(s[0])}</div>`).join('')}</div>`;

/** Schleife, die beim Wechsel der Variante endet und auf Pause hört. */
function schleife(fn){let id,alt=0,an=!ruhig;const t=z=>{const d=Math.min(50,z-alt);alt=z;fn(d,an);id=requestAnimationFrame(t)};id=requestAnimationFrame(z=>{alt=z;t(z)});
  const p=buehne.querySelector('.pause');const zeig=()=>{if(!p)return;p.textContent=an?'❚❚':'▶';p.ariaLabel=an?'Bewegung anhalten':'Bewegung starten'};zeig();
  if(p)p.onclick=()=>{an=!an;zeig()};ende=()=>cancelAnimationFrame(id)}

/** Masken fuer den Farbwechsel: jeder Bildpunkt bekommt einen Zeitpunkt zwischen 0 und 1, an dem er die Farbe wechselt. */
let effekt='fluss';const MW=500,MH=400,DAUER={fluss:2600,steine:3000,blende:2000},WEICH={fluss:.5,steine:.2,blende:1},karten={};
function karte(art){
  if(karten[art])return karten[art];const T=new Float32Array(MW*MH),zz=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)},gl=t=>t*t*(3-2*t),
    rausch=(x,y)=>{const X=Math.floor(x),Y=Math.floor(y),a=gl(x-X),b=gl(y-Y);return(zz(X,Y)*(1-a)+zz(X+1,Y)*a)*(1-b)+(zz(X,Y+1)*(1-a)+zz(X+1,Y+1)*a)*b};let zellen=[];
  if(art==='fluss'){let lo=9,hi=-9;for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const lx=x%298,a=rausch(lx/70+3,y/70),b=rausch(lx/70+9,y/70+5),n=rausch(lx/62+a*2.6,y/62+b*2.6)*.7+rausch(lx/26+b*2,y/26+a*2)*.18,d=Math.hypot((lx-100)/150,(y-265)/270),t=n*.75+d*.6;T[y*MW+x]=t;if(t<lo)lo=t;if(t>hi)hi=t}for(let n=0;n<T.length;n++)T[n]=(T[n]-lo)/(hi-lo)}
  if(art==='steine'){const G=19;for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const gx=Math.floor(x/G),gy=Math.floor(y/G);let m=1e9,q=0;for(let b=-1;b<2;b++)for(let a=-1;a<2;a++){const X=gx+a,Y=gy+b,dx=(X+.2+.6*zz(X,Y))*G-x,dy=(Y+.2+.6*zz(Y+40,X))*G-y,d=dx*dx+dy*dy;if(d<m){m=d;q=zz(X+7,Y+13)}}
      const k=Math.max(0,Math.min(1,(y-142)/10)),oben=.35+.3*rausch(x/60,y/60);const nah=Math.min(1,Math.sqrt(m)/14);T[y*MW+x]=(q*.62+nah*nah*.38)*k+oben*(1-k)}
    for(let Y=8;Y<21;Y++)for(let X=0;X<27;X++)zellen.push([(X+.2+.6*zz(X,Y))*G,(Y+.2+.6*zz(Y+40,X))*G,zz(X+7,Y+13),zz(X,Y+90)])}
  return karten[art]={T,zellen}}
/** Ein Paar, sieben Farben: alt und neu werden ueber die Maske gemischt, das Leuchten dahinter wechselt mit. */
function farben(){
  const v=buehne.firstElementChild,c=v.querySelector('canvas'),x=c.getContext('2d'),kn=[...v.querySelectorAll('.punkte button')],nm=v.querySelector('.name'),so=v.querySelector('.glut'),lein=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
  const im=BON.map(b=>Object.assign(new Image(),{src:`img/${b[0]}.webp`})),A=lein(1000,800),N=lein(1000,800),M=lein(MW,MH),a=A.getContext('2d'),e=N.getContext('2d'),m=M.getContext('2d'),D=m.createImageData(MW,MH);let k=-1,z=0,p=1,voll=false;
  const da=()=>im[k].complete&&im[k].naturalWidth;
  const zu=n=>{if(n===k)return;a.globalCompositeOperation='copy';a.drawImage(c,0,0);p=k<0||ruhig?1:0;k=n;z=0;voll=false;
    kn.forEach((b,q)=>b.setAttribute('aria-pressed',q===n));nm.textContent=BON[n][1];const [h,d]=BON[n][3];so.style.setProperty('--h1',h);so.style.setProperty('--h2',d);if(!p)so.animate([{opacity:1},{opacity:.3},{opacity:1}],{duration:2400,easing:'ease-in-out'})};
  const mische=()=>{const {T,zellen}=karte(effekt),w=WEICH[effekt],q=p*p*(3-2*p)*(1+w),B=D.data;for(let n=0,o=3;n<T.length;n++,o+=4){let t=(q-T[n])/w;t=t<0?0:t>1?1:t;B[o]=t*t*(3-2*t)*255}m.putImageData(D,0,0);
    e.globalCompositeOperation='copy';e.drawImage(im[k],0,0,1000,800);e.globalCompositeOperation='destination-in';e.drawImage(M,0,0,1000,800);
    x.globalCompositeOperation='copy';x.drawImage(A,0,0);x.globalCompositeOperation='destination-out';x.drawImage(M,0,0,1000,800);x.globalCompositeOperation='lighter';x.drawImage(N,0,0);
    if(zellen.length){x.globalCompositeOperation='source-atop';for(const [X,Y,t,r] of zellen){const f=1-Math.abs(q-t*.62-w*.8)/.1;if(f<=0||r<.55)continue;const R=(7+r*15)*f,g=x.createRadialGradient(X*2,Y*2,0,X*2,Y*2,R);g.addColorStop(0,`rgba(255,255,255,${.85*f})`);g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(X*2-R,Y*2-R,R*2,R*2)}}
    x.globalCompositeOperation='source-over'};
  zu(0);kn.forEach((b,n)=>b.onclick=()=>zu(n));
  const art=[...document.querySelectorAll('#effekt button')],setze=w=>{effekt=w;art.forEach(b=>b.setAttribute('aria-pressed',b.value===w))};art.forEach(b=>b.onclick=()=>{setze(b.value);zu((k+1)%im.length)});setze(effekt);document.body.classList.add('mit-effekt');
  schleife((d,an)=>{if(!da())return;if(p<1){p=Math.min(1,p+d/DAUER[effekt]);if(p<1)mische()}if(p>=1&&!voll){x.globalCompositeOperation='copy';x.drawImage(im[k],0,0,1000,800);voll=true}if(an&&(z+=d)>DAUER[effekt]+2400)zu((k+1)%im.length)});
  const e0=ende;ende=()=>{e0();document.body.classList.remove('mit-effekt')};
}
/** Haengende Ohrringe an zwei gespannten Faeden. Sie pendeln kaum sichtbar und drehen sich minimal, die Maus stoesst sie nur ganz leicht an. */
function faden(){
  const v=buehne.firstElementChild,svg=v.querySelector('svg');let W,H,mob,z=0,mx=null;
  const f=[...v.querySelectorAll('.hg')].map((e,n)=>{svg.insertAdjacentHTML('beforeend','<path class="b"/><path class="a"/>');return{e,b:svg.children[n*2],a:svg.children[n*2+1],u:0,g:0,p:n*1.37}});
  const mass=()=>{W=v.clientWidth;H=v.clientHeight;mob=W<=820;svg.setAttribute('viewBox',`0 0 ${W} ${H}`);for(const q of f){const d=q.e.dataset;q.aus=mob&&d.mx==='0';q.x=(mob?+d.mx:+d.x)/100*W;q.L=(mob?+d.ml:+d.l)/100*H;q.h=(mob?+d.h*.62:+d.h)/100*H;if(mob&&d.x==='50')q.h=H*.25;q.v=q.h*.085;q.e.style.height=q.h+'px';q.e.style.display=q.b.style.display=q.a.style.display=q.aus?'none':''}};
  mass();addEventListener('resize',mass);
  hero.onpointermove=e=>{if(e.pointerType!=='mouse')return;const R=v.getBoundingClientRect(),x=e.clientX-R.left,y=e.clientY-R.top;if(mx!==null)for(const q of f)if(!q.aus&&y<q.L+q.h&&Math.abs(x-q.x)<q.h*.34)q.g+=Math.max(-12,Math.min(12,x-mx))*-.00035;mx=x};
  schleife((d,an)=>{const s=Math.min(d,32)/1000;if(an)z+=s;
    for(const q of f){if(q.aus)continue;
      if(an){q.g=Math.max(-.02,Math.min(.02,q.g+(-1.6*q.u-1.1*q.g)*s));q.u+=q.g*s}
      const k=Math.sqrt(Math.min(2.2,.26*H/q.L)),w=ruhig?0:k*(.034*Math.sin(z*.95*k+q.p)+.012*Math.sin(z*.43+q.p*2.3))+q.u,ex=q.x-Math.sin(w)*q.L,ey=Math.cos(w)*q.L;
      q.a.setAttribute('d',`M${q.x-q.v},-8L${ex.toFixed(2)},${ey.toFixed(2)}`);q.b.setAttribute('d',`M${q.x+q.v},-8L${ex.toFixed(2)},${ey.toFixed(2)}`);
      q.e.style.transform=`translate(${ex.toFixed(2)}px,${(ey-2).toFixed(2)}px) translateX(-50%) perspective(900px) rotateZ(${w.toFixed(5)}rad) rotateY(${ruhig?0:(Math.sin(z*.55+q.p*1.9)*15).toFixed(2)}deg)`}});
  const e0=ende;ende=()=>{e0();hero.onpointermove=null;removeEventListener('resize',mass)};
}
/** Wasserfläche per WebGL mit gespiegeltem Schmuck. Ohne WebGL bleibt der CSS-Verlauf stehen. */
function wasser(){
  const v=buehne.firstElementChild,c=v.querySelector('canvas'),an0=v.querySelector('.an'),gl=c.getContext('webgl',{alpha:true,premultipliedAlpha:true});let z=6;
  if(!gl){schleife(()=>{});return}
  const VS='attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}';
  const FS=`precision highp float;varying vec2 u;uniform float t;uniform vec2 px;uniform vec4 box;uniform float da;uniform sampler2D bild;
  vec2 welle(vec2 p,vec2 d,float f,float s){float x=dot(d,p)*f+s,w=exp(sin(x)-1.);return vec2(w,-w*cos(x));}
  float hoehe(vec2 p){float ps=length(p)*.1,it=0.,f=1.,tm=1.35,g=1.,s=0.,sg=0.;for(int i=0;i<15;i++){vec2 d=vec2(sin(it),cos(it)),r=welle(p,d,f,t*tm+ps);p+=d*r.y*g*.38;s+=r.x*g;sg+=g;g*=.80;f*=1.19;tm*=1.07;it+=12.9898;}return s/sg;}
  vec2 pkt;float kreis(vec2 p,vec2 m){float d=length((p-m)*vec2(1.,.62));return sin(d*17.-t*3.1)*exp(-d*2.1)*.055;}
  float ges(vec2 p,vec2 a,vec2 b){return hoehe(p*1.25)*.62+kreis(p,a)+kreis(p,b);}
  vec3 himmel(vec3 r){float y=max(r.y,0.);vec3 c=mix(vec3(1.,.945,.895),vec3(.83,.945,.95),smoothstep(.0,.38,y));return mix(c,vec3(.55,.83,.86),smoothstep(.35,1.,y));}
  vec4 spiegel(vec2 q){vec2 r=vec2((q.x-box.x)/box.z,1.-(q.y-box.y)/box.w);if(da<.5||r.x<0.||r.x>1.||r.y<0.||r.y>1.)return vec4(0.);return texture2D(bild,r);}
  void main(){
    float k=px.x/px.y;vec3 d=normalize(vec3((u.x-.5)*k*1.05,-(u.y*.60+.035),1.));float w=1.5/-d.y;vec2 p=d.xz*w;
    vec3 da0=vec3(((box.x+box.z*.205)/px.x-.5)*k*1.05,-(.10*.60+.035),1.),db=vec3(((box.x+box.z*.795)/px.x-.5)*k*1.05,-(.10*.60+.035),1.);vec2 a=da0.xz*1.5/-da0.y,b=db.xz*1.5/-db.y;
    float e=.012+w*.0012,h=ges(p,a,b);vec3 n=normalize(vec3(h-ges(p+vec2(e,0.),a,b),e,h-ges(p+vec2(0.,e),a,b)));
    n=normalize(mix(n,vec3(0.,1.,0.),.86*min(1.,sqrt(w*.012)*1.25)));
    float fr=.045+.955*pow(1.-max(dot(-d,n),0.),5.);vec3 r=reflect(d,n);r.y=abs(r.y);
    vec3 tief=mix(vec3(.30,.70,.72),vec3(.035,.33,.37),smoothstep(.05,1.,u.y));
    vec3 licht=vec3(.42,.86,.84)*pow(clamp(h,0.,1.),1.6)*(.30+.35*u.y);
    vec3 col=tief+licht*.62;col=mix(col,himmel(r),clamp(fr*1.15+.10,0.,1.));
    vec3 so=normalize(vec3(-.55,.13,1.));float gl=max(dot(r,so),0.);col+=vec3(1.,.96,.88)*(pow(gl,520.)*.5+pow(gl,30.)*.07);
    vec2 v=vec2(n.x,n.z)*px.y*(.05+u.y*.34);vec2 q=u*px+vec2(v.x*.55,v.y*.8);
    vec4 s=spiegel(q)*.4+spiegel(q+vec2(0.,px.y*.012))*.3+spiegel(q-vec2(0.,px.y*.012))*.3;
    float st=mix(.80,.16,smoothstep(0.,.72,u.y));col=mix(col,s.rgb/max(s.a,.001)*.88+col*.10,s.a*st);
    col=mix(col,vec3(.93,.965,.945),(1.-smoothstep(0.,.16,u.y))*.72);
    float al=smoothstep(0.,.07,u.y);gl_FragColor=vec4(clamp(col,0.,1.)*al,al);}`;
  const sh=(k,q)=>{const s=gl.createShader(k);gl.shaderSource(s,q);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(s));return s};
  const P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,VS));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);gl.useProgram(P);
  gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const o=gl.getAttribLocation(P,'p');gl.enableVertexAttribArray(o);gl.vertexAttribPointer(o,2,gl.FLOAT,false,0,0);
  const U=k=>gl.getUniformLocation(P,k);let da=0;c.style.background='none';
  const im=new Image();im.onload=()=>{gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);for(const [k,q] of [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,q);da=1};im.src=SPIEGEL;
  schleife((d,an)=>{if(an)z+=d/1000;const f=Math.min(1.5,devicePixelRatio||1),b=c.clientWidth,h=c.clientHeight;if(!b)return;if(c.width!==Math.round(b*f)){c.width=Math.round(b*f);c.height=Math.round(h*f)}gl.viewport(0,0,c.width,c.height);
    const A=an0.getBoundingClientRect(),C=c.getBoundingClientRect(),unten=A.bottom-C.top;
    gl.uniform1f(U('t'),z);gl.uniform2f(U('px'),b,h);gl.uniform4f(U('box'),A.left-C.left,unten+2,A.width,A.height);gl.uniform1f(U('da'),da);gl.drawArrays(gl.TRIANGLES,0,3)});
}
const BON=[['multi','Multicolor','conic-gradient(#C8357C,#E39A2B,#2E9A5E,#4878D2,#7A3B8F,#C7303F,#C8357C)',['#CDEBEA','#7CCACD']],['turq','Türkis','#53C1EE',['#FBE3D3','#F2B897']],['pink','Pink und Orange','#C8357C',['#D3EFE7','#84CDBE']],['green','Tsavorit','#2E9A5E',['#FADFD9','#EFB0A4']],['blue','Blaue Saphire','#4878D2',['#FAEBCB','#EBC87E']],['gelb','Gelb','#D9A92E',['#D2EAF1','#7FBFD3']],['grau','Graue Brillanten','#96979F',['#CDEBEA','#7CCACD']]];
const V=[
['C4','Spiegelung im Wasser',{html:`<div class="vc vw">${WM}<canvas aria-hidden="true"></canvas>${i('multi','an')}${CL}${PAUSE}</div>`,start:wasser}],
['G3','Am Faden',{html:`<div class="vg"><svg class="faeden" aria-hidden="true"></svg>${[['turq',9,17,20,12,17],['gelb',22.5,34,17,0,0],['pink',36,13,22,31,9],['multi',50,27,29,53,21],['blue',64.5,11,21,75,13],['green',78,32,18,0,0],['grau',90,16,19,0,0]].map(s=>`<div class="hg" data-x="${s[1]}" data-l="${s[2]}" data-h="${s[3]}" data-mx="${s[4]}" data-ml="${s[5]}">${i(s[0]+'-1')}</div>`).join('')}${WM}${CL}${PAUSE}</div>`,start:faden}],
['A2','BonBon ganz groß',{html:`<div class="v15"><div class="l">${WM}<div class="tri">${['#7A3B8F','#2A9D9F','#C8357C'].map((c,n)=>`<button style="--c:${c}" aria-label="Farbe ${n+1}"><span><em></em></span></button>`).join('')}</div>${CL}</div><div class="g1">${['multi','turq','pink'].map(n=>`<div class="st">${i(n,'gross')}</div>`).join('')}</div>${PAUSE}</div>`,start:wechsel}],
['F3','Ein BonBon, sieben Farben',{html:`<div class="vf">${WM}<div class="glut"></div><div class="paar"><canvas width="1000" height="800" role="img" aria-label="Ein Paar BonBon-Ohrringe"></canvas></div><div class="wahlf"><p class="name" aria-live="polite"></p><div class="punkte">${BON.map(b=>`<button aria-label="${b[1]}" style="--c:${b[2]}"></button>`).join('')}</div></div>${PAUSE}</div>`,start:farben}],
['14d','Drehteller mit Farbkreisen',{html:`<div class="v14">${WM}<div class="kreise"><i class="k1"></i><i class="k2"></i><i class="k3"></i><i class="k4"></i><i class="kt"></i></div><div class="teller"></div><div class="platz"></div><div class="unten"><button class="pfeil" aria-label="Voriges Stück">←</button><p class="name" aria-live="polite"></p><button class="pfeil" aria-label="Nächstes Stück">→</button></div>${PAUSE}</div>`,start:teller}],
['18c','BonBons schwebend',{html:streu().replace(/<\/div>$/,PAUSE+'</div>'),start:schweben}],
['B2','Model und BonBons',{links:1,html:`<div class="vb"><div class="ph"><img src="img/model.jpg" alt=""></div><div class="re">${WM}${i('multi')}${CL}</div></div>`}]];

function teller(){
  const S=[0,1,2,5,4,3,6].map(n=>[BON[n][0]+'-1','BonBon '+BON[n][1]]),N=S.length,W=Math.PI*2/N;
  const v=buehne.firstElementChild,platz=v.querySelector('.platz'),name=v.querySelector('.name'),rand=v.querySelector('.teller');
  platz.innerHTML=S.map(s=>`<div class="st">${i(s[0])}</div>`).join('');const el=[...platz.children];
  let R,oben,g,t=0,ziel=0,warte=0,zieh=null,jetzt=-1;
  const mass=()=>{const b=v.clientWidth,h=v.clientHeight,m=b<=820;g=m?Math.min(b*.6,h*.32):Math.min(b*.27,h*.42);R=m?b*1.12:Math.max(b*.5,h*.72);oben=m?h*.33:h*.32;
    v.style.setProperty('--R',R);v.style.setProperty('--oben',oben);v.style.setProperty('--g',g)};
  mass();addEventListener('resize',mass);
  const zeichne=()=>{const Ri=R-g*.56-22,my=oben+R;el.forEach((e,n)=>{let a=(n-t)%N;if(a>N/2)a-=N;if(a<-N/2)a+=N;const w=a*W,s=1-.46*Math.min(1,Math.abs(a));
      e.style.transform=`translate(${Math.sin(w)*Ri*1.04}px,${my-Math.cos(w)*Ri}px) rotate(${w*.8}rad) scale(${s})`;e.style.opacity=Math.abs(a)>2.4?0:1});
    rand.style.transform=`rotate(${-t*W}rad)`;
    const k=((Math.round(t)%N)+N)%N;if(k!==jetzt){jetzt=k;name.textContent=S[k][1]}};
  const los=d=>{ziel=Math.round(ziel)+d;warte=0};
  const [l,r]=v.querySelectorAll('.pfeil');l.onclick=()=>los(-1);r.onclick=()=>los(1);
  v.onpointerdown=e=>{if(e.target.closest('button'))return;zieh={x:e.clientX,t:Math.round(ziel),d:0};v.setPointerCapture(e.pointerId)};
  v.onpointermove=e=>{if(zieh){zieh.d=e.clientX-zieh.x;ziel=zieh.t-zieh.d/(v.clientWidth*(v.clientWidth<=820?.55:.3));warte=0}};
  v.onpointerup=v.onpointercancel=()=>{if(zieh){const n=Math.round(ziel);ziel=n===zieh.t&&Math.abs(zieh.d)>18?n-Math.sign(zieh.d):n;zieh=null}};
  schleife((d,an)=>{v.classList.toggle('halt',!an);if(an&&!zieh){warte+=d;if(warte>3600)los(1)}t+=(ziel-t)*(1-Math.exp(-d/(zieh?70:330)));if(ruhig&&!zieh)t=ziel;zeichne()});
  const e0=ende;ende=()=>{e0();removeEventListener('resize',mass)};
}
function wechsel(){
  const v=buehne.firstElementChild,st=[...v.querySelectorAll('.st')],kn=[...v.querySelectorAll('.tri button')],D=5200;let k=0,z=0,an=!ruhig;
  v.style.setProperty('--dauer',D+'ms');
  const zu=n=>{st.forEach((s,m)=>{if(m!==n&&m!==k){s.className='st ohne';s.offsetWidth;s.className='st'}});if(n!==k)st[k].className='st raus';const s=st[n];if(n!==k){s.className='st ohne';s.offsetWidth}s.className='st da';kn.forEach((b,m)=>b.classList.toggle('an',m===n));k=n;z=0};
  zu(0);kn.forEach((b,n)=>b.onclick=()=>zu(n));
  schleife((d,a)=>{if(a!==an||!v.dataset.ok){v.dataset.ok=1;an=a;z=0;v.classList.toggle('lauf',a)}if(a&&(z+=d)>D)zu((k+1)%3)});
}
function schweben(){
  const b=[...buehne.querySelectorAll('.s img')];let z=0,mx=0,my=0,x=0,y=0;
  hero.onpointermove=e=>{if(e.pointerType!=='mouse')return;mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5};
  schleife((d,an)=>{if(an){z+=d/1000;const f=1-Math.exp(-d/900);x+=(mx-x)*f;y+=(my-y)*f}
    b.forEach((e,n)=>{const p=n*1.7;e.style.transform=`translate(${Math.sin(z*.42+p)*6-x*8}px,${Math.sin(z*.6+p)*10-y*6}px) rotate(${Math.sin(z*.36+p)*3}deg)`})});
  const e0=ende;ende=()=>{e0();hero.onpointermove=null};
}

const liste=document.getElementById('liste');liste.innerHTML=V.map((v,n)=>`<option value="${n}">${v[0]} · ${v[1]}</option>`).join('');
let nr=0;
function zeige(n,hash=true){ende();ende=()=>{};nr=(n+V.length)%V.length;const v=V[nr][2];hero.classList.toggle('weiss',!!v.weiss);document.body.classList.toggle('drehintro',!!v.intro);buehne.innerHTML=v.html;liste.value=nr;document.getElementById('marke').innerHTML=`${NAMEN[V[nr][0]]}<small>${nr+1}/${V.length}</small>`;if(v.start)v.start();if(hash)location.hash='e'+V[nr][0]}
const ausHash=()=>{const n=V.findIndex(v=>'#e'+v[0]===location.hash);if(n>=0&&n!==nr||!buehne.innerHTML)zeige(Math.max(0,n),false)};
addEventListener('hashchange',ausHash);
liste.onchange=()=>{zeige(+liste.value);scrollTo(0,0)};
document.getElementById('vor').onclick=()=>{zeige(nr+1);scrollTo(0,0)};document.getElementById('zurueck').onclick=()=>{zeige(nr-1);scrollTo(0,0)};
document.addEventListener('click',e=>{if(e.target.closest('a'))e.preventDefault()});
document.addEventListener('submit',e=>e.preventDefault());
document.querySelectorAll('.g-ci .g-fit:not([data-ready])').forEach(f=>{f.dataset.ready='true'});
ausHash();

// Menü: auf dem ersten Bildschirm weg, nur ein Wort oder klein; beim Scrollen kommt die normale Leiste
const nav=document.querySelector('.g-nav'),art=[...document.querySelectorAll('#menuewahl button')];
const setzeArt=a=>{document.body.dataset.menue=a;art.forEach(b=>b.setAttribute('aria-pressed',b.value===a))};
art.forEach(b=>b.onclick=()=>{setzeArt(b.value);scrollTo({top:0,behavior:'smooth'})});setzeArt('wort');
const leiste=()=>{const da=scrollY>hero.offsetHeight*.45;if(da!==nav.hasAttribute('data-nav'))da?nav.setAttribute('data-nav','shown'):nav.removeAttribute('data-nav')};
addEventListener('scroll',leiste,{passive:true});leiste();
const menue=document.querySelector('.g-menu');menue.addEventListener('click',e=>{if(e.target.closest('a,.g-close'))menue.open=false});
addEventListener('keydown',e=>{if(e.key==='Escape')menue.open=false});

const farbe=[...document.querySelectorAll('#schrift button')],setzeFarbe=a=>{document.body.dataset.schrift=a;farbe.forEach(b=>b.setAttribute('aria-pressed',b.value===a))};farbe.forEach(b=>b.onclick=()=>setzeFarbe(b.value));setzeFarbe('petrol');

// Aus einem Guss: Vorschlaege fuer die Abschnitte unter der Titelseite. Umschalter nur mit ?guss (oder dem alten ?zwei) in der Adresse
{const F=[['','Bisher'],['verlauf','Farbverlauf'],['schliff','Schliff'],['seide','Seide']],k=document.getElementById('zwei'),b=document.body,q=new URLSearchParams(location.search);b.dataset.zwei='licht';
for(const e of document.querySelectorAll('.g-ct2,.g-sw')){const c=e.getAttribute('style').match(/#\w{6}/g),z=e.closest('li');z.style.setProperty('--c1',c[0]);z.style.setProperty('--c2',c[1])}
const sw=[...document.querySelectorAll('li.g-sw')],farbe=e=>e.style.getPropertyValue('--c1');sw.forEach((e,i)=>{e.style.setProperty('--n',i);const m=x=>`color-mix(in oklab,${farbe(e)},${farbe(x||e)})`;e.style.setProperty('--l',m(sw[i-1]));e.style.setProperty('--r',m(sw[i+1]))});
// Schliff: Licht folgt der Maus, am Handy dem Scrollen
const fl=[...document.querySelectorAll('.g-ct2,.g-sw')];let bel=0;const licht=(x,y)=>{for(const e of fl){const r=e.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)continue;const k=e.matches('.g-ct2'),B=k?r.width*1.86:r.height*.92,X=r.left+(k?r.width:r.width/2)-B/2,Y=r.top+r.height*(k?.5:.46)-B/2,g=q=>Math.max(0,Math.min(100,q/B*100)).toFixed(1)+'%';e.style.setProperty('--lx',g(x-X));e.style.setProperty('--ly',g(y-Y))}};
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||b.dataset.guss!=='schliff'||bel)return;bel=requestAnimationFrame(()=>{bel=0;licht(e.clientX,e.clientY)})},{passive:true});
if(matchMedia('(hover:none)').matches)addEventListener('scroll',()=>{if(b.dataset.guss!=='schliff'||bel)return;bel=requestAnimationFrame(()=>{bel=0;licht(innerWidth*(.5+.45*Math.sin(scrollY/170)),innerHeight*.4)})},{passive:true});
let n=0;const setze=m=>{const s=[...document.querySelectorAll('main>section,footer')].find(e=>e.getBoundingClientRect().bottom>innerHeight*.4),v=s.getBoundingClientRect(),t=Math.max(0,-v.top/v.height);
n=(m+F.length)%F.length;b.dataset.guss=F[n][0];b.classList.toggle('guss',n>0);k.querySelector('span').textContent='Inhalt: '+F[n][1];if(v.top<innerHeight*.4){const w=s.getBoundingClientRect();scrollBy({top:w.top+(v.top<0?t*w.height:-v.top),behavior:'instant'})}};
if(q.has('guss')||q.has('zwei')){b.classList.add('zwei');setze(Math.max(1,F.findIndex(f=>f[0]&&f[0]===q.get('guss'))));const [l,r]=k.querySelectorAll('button');l.onclick=()=>setze(n-1);r.onclick=()=>setze(n+1)}}

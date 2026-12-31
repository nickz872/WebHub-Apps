// The WebHub Apps signature transition, ported from today's team/universe.js.
// A star is born where you tap, a slowly turning galaxy unfolds over the old screen,
// the screen is swapped behind it, then the new one gathers out of the stardust, heart first.
//
// It draws with WebGL on the carousel's <canvas id="universe">. The carousel only
// loads this file the first time it needs it, and never in still mode.
//
// Use: const signature = createSignature(canvas); signature.play({ x, y, color: [r, g, b], swap() {} })

const VS =
  'attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}'
const FS = `precision highp float;varying vec2 v;uniform vec2 uZ,uC;uniform vec3 uK;uniform float uP,uT;
float hash(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*noise(p);p=mat2(1.6,1.2,-1.2,1.6)*p+7.3;a*=.5;}return s/.9375;}
mat2 rot(float a){float s=sin(a),c=cos(a);return mat2(c,-s,s,c);}
float stars(vec2 q,float cell,float keep){vec2 g=q/cell,i=floor(g),f=fract(g)-.5;float h=hash(i+cell);
 vec2 o=(vec2(hash(i+3.1),hash(i+9.7))-.5)*.76;float d=length(f-o)*cell,z=.7+1.5*fract(h*57.);
 return step(1.-keep,h)*(exp(-d*d/(z*z))+.22*exp(-d/(z*2.6)))*(.65+.35*sin(uT*1.6+h*40.));}
void main(){
 vec2 p=v*uZ,c=uZ*.5;float u=uP,on=smoothstep(0.,.07,u),gr=smoothstep(.01,.5,u);
 vec2 rel=p-c;float r=length(rel)+.001;
 vec2 s=rot(uT*.16+1.9*exp(-r/190.)+.0016*r)*rel;
 float zoom=mix(2.1,1.,smoothstep(0.,.8,u));
 float n1=fbm(s*.0075*zoom+3.),n2=fbm(s*.013*zoom+n1*2.4+11.+uT*.03);
 float R=gr*gr*200.+gr*700.,f=r-R+(n1-.5)*220.*gr+(n2-.5)*70.*gr;
 float soft=16.+gr*95.,M=max((1.-smoothstep(-soft,soft,f))*on,smoothstep(.44,.5,u));
 float th=atan(s.y,s.x),arm=.5+.5*cos(2.*th-log(r+30.)*3.4),disk=exp(-r/(90.+230.*gr));
 vec3 sp=mix(vec3(.012,.016,.06),vec3(.035,.03,.13),n1);
 float cl=smoothstep(.38,.85,n2);
 // cyan on one side, violet and pink on the other, like the chrome W
 float side=smoothstep(-210.,210.,rel.x-rel.y*.35+(n1-.5)*260.);
 vec3 K=mix(uK,mix(vec3(.08,.5,1.),vec3(.78,.16,.95),side),.72);
 vec3 warm=mix(K,vec3(1.,.80,.95),.4),cool=mix(K,vec3(.14,.22,.95),.5);
 sp+=cool*pow(n1,2.)*.62+K*cl*(.35+.55*arm)*(.35+disk);
 sp+=warm*disk*pow(arm,1.6)*(.35+n2)*.6;
 sp*=1.-.45*smoothstep(.52,.72,fbm(s*.018*zoom+30.))*(1.-disk*.6);
 sp*=.78;
 float st=stars(s*zoom,15.,.15)*.5+stars(s*zoom*.92+90.,29.,.38)+stars(rot(.5)*s*zoom+40.,61.,.5)*1.5;
 sp+=st*mix(vec3(1.),warm,.3)*(.75+.5*arm);
 float dim=.55*smoothstep(0.,.45,u)*on;
 vec3 col=sp*M;float al=M+dim*(1.-M);
 col+=uK*exp(-max(f,0.)/(24.+60.*gr))*.32*on*(1.-M);
 col+=uK*exp(-length(p-uC)/30.)*.9*smoothstep(0.,.05,u)*(1.-smoothstep(.1,.32,u));
 float born=on*(1.-smoothstep(.36,.8,u)),sz=8.+46.*smoothstep(0.,.42,u);
 col+=(exp(-r/sz)*1.25+exp(-r/(sz*3.2))*.38)*mix(vec3(1.,.97,1.),warm,.35)*born;
 vec2 ar=abs(rel);col+=(exp(-ar.y/1.6-ar.x/(sz*2.))+exp(-ar.x/1.6-ar.y/(sz*2.)))*.55*born;
 float k=clamp((u-.52)/.46,0.,1.),w=k*2.15-r/560.-(n2-.5)*.7-.14,F=smoothstep(0.,.62,w);
 if(F>0.){float h=hash(floor(p/1.4)+5.),dust=smoothstep(h*.55,h*.55+.55,F*1.12),G=mix(dust,F,smoothstep(.25,.9,F));
  float e=F*(1.-F)*4.;col*=1.-G;al*=1.-G;
  col+=e*(warm*.14+stars(s*zoom,9.,.5)*.8+step(.96,h)*.25)*(1.-smoothstep(.9,1.,u));}
 col=clamp(col,0.,1.);al=max(al,max(col.r,max(col.g,col.b)));
 gl_FragColor=vec4(col,clamp(al,0.,1.));}`

export type PlayOptions = {
  x: number; // where the star is born, in pixels from the canvas's top left
  y: number;
  color: number[]; // [r, g, b] from 0 to 1
  secs?: number; // how long the whole transition takes
  swap: () => void; // called halfway, when the old screen is hidden
};

export type Signature = {
  readonly busy: boolean;
  play: (o: PlayOptions) => Promise<void>;
  end: () => void;
};

export function createSignature(cv: HTMLCanvasElement): Signature {
  let gl: WebGLRenderingContext | null = null;
  const U: Record<string, WebGLUniformLocation | null> = {};
  let T = Math.random() * 30;
  let run: { end: () => void; swapped: boolean } | null = null;
  let initialized = false;

  // Compile the two shaders above and draw one big triangle that covers the canvas.
  const setup = () => {
    gl = cv.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) return;
    const pr = gl.createProgram()!;
    for (const [t, s] of [
      [gl.VERTEX_SHADER, VS],
      [gl.FRAGMENT_SHADER, FS],
    ] as const) {
      const o = gl.createShader(t)!;
      gl.shaderSource(o, s);
      gl.compileShader(o);
      if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(o) || "shader");
      gl.attachShader(pr, o);
    }
    gl.linkProgram(pr);
    gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const l = gl.getAttribLocation(pr, "a");
    gl.enableVertexAttribArray(l);
    gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
    for (const k of ["uZ", "uC", "uK", "uP", "uT"]) U[k] = gl.getUniformLocation(pr, k);
  };

  cv.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    run?.end();
  });
  cv.addEventListener("webglcontextrestored", () => {
    try {
      setup();
    } catch {
      gl = null;
    }
  });

  const draw = (p: number, o: PlayOptions) => {
    if (!gl) return;
    const W = cv.clientWidth,
      H = cv.clientHeight,
      k = 465 / (Math.hypot(W, H) / 2);
    gl.viewport(0, 0, cv.width, cv.height);
    gl.uniform2f(U.uZ, W * k, H * k);
    gl.uniform2f(U.uC, o.x * k, o.y * k);
    gl.uniform3f(U.uK, o.color[0], o.color[1], o.color[2]);
    gl.uniform1f(U.uP, p);
    gl.uniform1f(U.uT, T);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  // Match the canvas's pixels to its size on screen (capped, so phones stay smooth).
  const size = () => {
    const W = cv.clientWidth,
      H = cv.clientHeight,
      d = Math.min(devicePixelRatio || 1, 2, Math.sqrt(1.1e6 / (W * H)));
    cv.width = Math.round(W * d);
    cv.height = Math.round(H * d);
  };

  const still = () =>
    matchMedia("(prefers-reduced-motion:reduce)").matches || document.documentElement.dataset.motion === "still";

  return {
    get busy() {
      return !!run;
    },
    end() {
      run?.end();
    },
    play(o) {
      run?.end();
      if (!initialized && !still()) {
        initialized = true;
        try {
          setup();
        } catch {
          gl = null;
        }
      }
      if (!gl || gl.isContextLost() || still()) {
        o.swap();
        return Promise.resolve();
      }
      return new Promise((done) => {
        const secs = o.secs || 2.6;
        const me: { end: () => void; swapped: boolean } = { end: () => {}, swapped: false };
        run = me;
        let p = 0,
          last = 0;
        me.end = () => {
          if (run !== me) return;
          run = null;
          cv.hidden = true;
          if (!me.swapped) {
            me.swapped = true;
            o.swap();
          }
          done();
        };
        cv.hidden = false;
        size();
        draw(0, o);
        const tick = (t: number) => {
          if (run !== me) return;
          const dt = last ? (t - last) / 1000 : 0;
          last = t;
          T += dt;
          p = Math.min(1, p + dt / secs);
          if (p >= 0.51 && !me.swapped) {
            me.swapped = true;
            o.swap();
          }
          if (p >= 1) return me.end();
          draw(p, o);
          requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        setTimeout(me.end, 9000); // a safety net, in case frames stop arriving
      });
    },
  };
}

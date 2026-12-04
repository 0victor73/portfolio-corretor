"use client";

import { useEffect, useRef } from "react";

const vert = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

// Luz champanhe “líquida” que reage ao ponteiro. Barato: 4 iterações, meia resolução.
const frag = `precision mediump float;
uniform vec2 r;uniform float t;uniform vec2 m;
void main(){
  vec2 uv=gl_FragCoord.xy/r;
  vec2 p=uv*vec2(r.x/r.y,1.)*2.4;
  for(int i=1;i<5;i++){
    float f=float(i);
    p+=vec2(.55/f*sin(f*p.y+t*.22+.3*f),.4/f*cos(f*p.x+t*.18));
  }
  float glow=smoothstep(.6,1.,.5+.5*sin(p.x+p.y));
  float spot=(1.-smoothstep(0.,.38,distance(uv,m)))*.11;
  float a=clamp((glow*.055+spot)*(1.-uv.y*.5),0.,1.);
  gl_FragColor=vec4(vec3(.80,.70,.54)*a,a);
}`;

/**
 * Sobreposição WebGL (sem bibliotecas) que dá vida ao hero no desktop.
 * Pausa fora da tela e com a aba oculta.
 */
export function HeroShader() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const c = canvas.current;
    const gl = c?.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!c || !gl) return;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, vert));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, frag));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(prog, "r");
    const uT = gl.getUniformLocation(prog, "t");
    const uM = gl.getUniformLocation(prog, "m");

    const mouse = { x: 0.7, y: 0.6, tx: 0.7, ty: 0.6 };
    const resize = () => {
      const scale = 0.5; // meia resolução
      c.width = Math.max(1, Math.floor(c.clientWidth * scale));
      c.height = Math.max(1, Math.floor(c.clientHeight * scale));
      gl.viewport(0, 0, c.width, c.height);
      gl.uniform2f(uR, c.width, c.height);
    };
    resize();
    const onMove = (e: PointerEvent) => {
      const rect = c.getBoundingClientRect();
      mouse.tx = (e.clientX - rect.left) / rect.width;
      mouse.ty = 1 - (e.clientY - rect.top) / rect.height;
    };

    let raf = 0;
    let running = true;
    const start = performance.now();
    const frame = (now: number) => {
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;
      gl.uniform1f(uT, (now - start) / 1000);
      gl.uniform2f(uM, mouse.x, mouse.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (running) raf = requestAnimationFrame(frame);
    };
    const play = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(frame);
      }
    };
    const pause = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    raf = requestAnimationFrame(frame);

    const io = new IntersectionObserver(([e]) => (e.isIntersecting && !document.hidden ? play() : pause()));
    io.observe(c);
    const onVis = () => (document.hidden ? pause() : play());
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      pause();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full mix-blend-screen" />;
}

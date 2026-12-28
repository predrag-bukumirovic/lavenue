"use client";
import { useEffect, useRef } from "react";

const FRAG = `precision highp float;
uniform vec2 r; uniform float t; uniform vec2 m;
float f(vec2 p){
  p += .45*sin(p.yx*1.3+vec2(t*.21,t*.17)+m*.5);
  p += .22*sin(p.yx*2.4+vec2(-t*.16,t*.23));
  return sin(p.x*1.5+p.y*1.9+.8*sin(p.x*.9-p.y*.6+t*.12));
}
void main(){
  vec2 p=(gl_FragCoord.xy-.5*r)/min(r.x,r.y)*1.7+vec2(.6,.2);
  float e=.012,h=f(p);
  vec3 n=normalize(vec3((h-f(p+vec2(e,0.)))/e,(h-f(p+vec2(0.,e)))/e,1.5));
  float d=dot(n,normalize(vec3(-.5,.65,.75)))*.5+.5;
  float s=pow(max(dot(n,normalize(vec3(-.2,.45,1.))),0.),26.);
  vec3 c=mix(vec3(.17,.115,.07),vec3(.56,.44,.30),smoothstep(.1,.72,d));
  c=mix(c,vec3(.82,.72,.57),smoothstep(.66,1.,d));
  c+=s*vec3(.26,.24,.20);
  gl_FragColor=vec4(c,1.);
}`;

/** Tečna svila iza naslova: blago prati pokazivač, staje kada nije na ekranu. */
export function Silk({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl", { antialias: false });
    if (!canvas || !gl) return;

    const program = gl.createProgram()!;
    const add = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      gl.attachShader(program, sh);
    };
    add(gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}");
    add(gl.FRAGMENT_SHADER, FRAG);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.bindAttribLocation(program, 0, "a");
    gl.vertexAttribPointer(gl.getAttribLocation(program, "a"), 2, gl.FLOAT, false, 0, 0);
    const uR = gl.getUniformLocation(program, "r");
    const uT = gl.getUniformLocation(program, "t");
    const uM = gl.getUniformLocation(program, "m");

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const target = [0, 0];
    const mouse = [0, 0];
    let frame = 0;
    let visible = false;

    const draw = (ms: number) => {
      mouse[0] += (target[0] - mouse[0]) * 0.03;
      mouse[1] += (target[1] - mouse[1]) * 0.03;
      gl.uniform2f(uR, canvas.width, canvas.height);
      gl.uniform1f(uT, still ? 4 : 4 + ms / 1000);
      gl.uniform2f(uM, mouse[0], mouse[1]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      frame = visible && !still ? requestAnimationFrame(draw) : 0;
    };
    const resize = new ResizeObserver(() => {
      const k = Math.min(devicePixelRatio, 1.5) * 0.75;
      canvas.width = Math.max(1, canvas.clientWidth * k);
      canvas.height = Math.max(1, canvas.clientHeight * k);
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (!frame) draw(0);
    });
    const watch = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !frame) frame = requestAnimationFrame(draw);
    });
    const move = (e: PointerEvent) => {
      target[0] = (e.clientX / innerWidth) * 2 - 1;
      target[1] = 1 - (e.clientY / innerHeight) * 2;
    };
    resize.observe(canvas);
    watch.observe(canvas);
    addEventListener("pointermove", move, { passive: true });
    return () => {
      visible = false;
      cancelAnimationFrame(frame);
      resize.disconnect();
      watch.disconnect();
      removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden />;
}

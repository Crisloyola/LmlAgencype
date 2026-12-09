"use client";
import { useEffect, useRef } from "react";

const SRC = "/brand/fondo-luz.webp";

const VERT = "attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}";
const FRAG = `precision mediump float;
varying vec2 v;uniform sampler2D t;uniform float s;uniform vec2 k;
void main(){
  vec2 uv=(v-.5)*k*.9+.5;
  float col=floor(uv.x*70.);
  uv.x+=sin(uv.y*2.2+s*.35)*.025+sin(s*.17+uv.x*5.)*.03;
  uv.y+=sin(uv.x*7.+s*.55)*.045+sin(col*1.7+s*.9)*.008;
  vec3 c=texture2D(t,uv).rgb;
  float onda=.82+.28*sin(v.x*6.-s*.8)*sin(v.x*2.3+s*.4);
  float lama=.94+.06*sin(col*12.9+s*1.6);
  gl_FragColor=vec4(c*onda*lama,1.);
}`;

/** Cortina de luz de la marca en movimiento. Si no hay WebGL queda la imagen fija. */
export default function FondoLuz() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext("webgl");
    if (!canvas || !gl) return;

    const prog = gl.createProgram()!;
    for (const [tipo, code] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
      const sh = gl.createShader(tipo)!;
      gl.shaderSource(sh, code);
      gl.compileShader(sh);
      gl.attachShader(prog, sh);
    }
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const p = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(p);
    gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);

    const uS = gl.getUniformLocation(prog, "s");
    const uK = gl.getUniformLocation(prog, "k");
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let visible = true;
    let listo = false;
    const img = new Image();

    const pintar = (ms: number) => {
      raf = 0;
      if (!listo) return;
      const w = Math.round(canvas.clientWidth * 0.75);
      const h = Math.round(canvas.clientHeight * 0.75);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        gl.viewport(0, 0, w, h);
      }
      // equivalente a object-fit: cover
      const r = w / h / (img.width / img.height);
      gl.uniform2f(uK, Math.min(r, 1), Math.min(1 / r, 1));
      gl.uniform1f(uS, ms / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (visible && !quieto) raf = requestAnimationFrame(pintar);
    };

    img.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      listo = true;
      raf = requestAnimationFrame(pintar);
    };
    img.src = SRC;

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(pintar);
    });
    io.observe(canvas);

    return () => {
      listo = false;
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${SRC})` }} />
      <canvas ref={ref} className="absolute inset-0 h-full w-full" />
    </div>
  );
}

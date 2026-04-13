"use client";

import React, { FC, useRef, useEffect, useState } from "react";

export interface LiquidCrystalProps {
  speed?: number;
  radii?: [number, number, number];
  smoothK?: [number, number];
  className?: string;
}

export const liquidCrystalShader = `#version 300 es
precision highp float;

uniform float u_time;
uniform vec2 u_resolution;
uniform float u_speed;
uniform vec3 u_radii;
uniform vec2 u_smoothK;
out vec4 fragColor;

float sdCircle(vec2 p, float r) {
  return length(p) - r;
}

float opSmoothUnion(float d1, float d2, float k) {
  float h = clamp(0.5 + 0.5 * (d2 - d1) / k, 0.0, 1.0);
  return mix(d2, d1, h) - k * h * (1.0 - h);
}

float mapScene(vec2 uv) {
  float t = u_time * u_speed;
  vec2 p1 = vec2(cos(t * 0.5), sin(t * 0.5)) * 0.3;
  vec2 p2 = vec2(cos(t * 0.7 + 2.1), sin(t * 0.6 + 2.1)) * 0.4;
  vec2 p3 = vec2(cos(t * 0.4 + 4.2), sin(t * 0.8 + 4.2)) * 0.35;

  float b1 = sdCircle(uv - p1, u_radii.x);
  float b2 = sdCircle(uv - p2, u_radii.y);
  float b3 = sdCircle(uv - p3, u_radii.z);

  float u12 = opSmoothUnion(b1, b2, u_smoothK.x);
  return opSmoothUnion(u12, b3, u_smoothK.y);
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * u_resolution.xy) / u_resolution.y;
  float d = mapScene(uv);

  float glow = 0.012 / abs(d);
  float intensity = clamp(glow, 0.0, 1.0);
  intensity = pow(intensity, 1.4);
  vec3 pha = 0.5 + 0.5 * cos(u_time * 0.5 + uv.xyx + vec3(0,1,2));
  vec3 neon = pha * intensity * 0.85;
  vec3 col = vec3(1.0) - neon;
  fragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

const LiquidCrystalBackground: FC<LiquidCrystalProps> = ({
  speed = 0.5,
  radii = [0.2, 0.15, 0.22],
  smoothK = [0.2, 0.25],
  className = "",
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl2");
    if (!gl) {
      setError("WebGL2 not supported");
      return;
    }
    const glCtx = gl;

    class Renderer {
      prog: WebGLProgram;
      uRes: WebGLUniformLocation;
      uTime: WebGLUniformLocation;
      uSpeed: WebGLUniformLocation;
      uRadii: WebGLUniformLocation;
      uK: WebGLUniformLocation;
      buf: WebGLBuffer;

      constructor() {
        const compile = (type: GLenum, src: string) => {
          const s = glCtx.createShader(type);
          if (!s) return null;
          glCtx.shaderSource(s, src);
          glCtx.compileShader(s);
          if (!glCtx.getShaderParameter(s, glCtx.COMPILE_STATUS)) {
            console.error(glCtx.getShaderInfoLog(s));
            glCtx.deleteShader(s);
            return null;
          }
          return s;
        };

        const vsSrc = `#version 300 es
        in vec2 position;
        void main() {
          gl_Position = vec4(position, 0.0, 1.0);
        }`;

        const vs = compile(glCtx.VERTEX_SHADER, vsSrc);
        const fs = compile(glCtx.FRAGMENT_SHADER, liquidCrystalShader);
        if (!vs || !fs) {
          throw new Error("Shader compilation failed");
        }

        const program = glCtx.createProgram();
        if (!program) throw new Error("Program creation failed");
        this.prog = program;

        glCtx.attachShader(this.prog, vs);
        glCtx.attachShader(this.prog, fs);
        glCtx.linkProgram(this.prog);
        if (!glCtx.getProgramParameter(this.prog, glCtx.LINK_STATUS)) {
          throw new Error(glCtx.getProgramInfoLog(this.prog) || "Program link failed");
        }

        const quadVerts = new Float32Array([-1, 1, -1, -1, 1, 1, 1, -1]);
        const buffer = glCtx.createBuffer();
        if (!buffer) throw new Error("Buffer creation failed");
        this.buf = buffer;

        glCtx.bindBuffer(glCtx.ARRAY_BUFFER, this.buf);
        glCtx.bufferData(glCtx.ARRAY_BUFFER, quadVerts, glCtx.STATIC_DRAW);

        const posLoc = glCtx.getAttribLocation(this.prog, "position");
        glCtx.enableVertexAttribArray(posLoc);
        glCtx.vertexAttribPointer(posLoc, 2, glCtx.FLOAT, false, 0, 0);

        const uRes = glCtx.getUniformLocation(this.prog, "u_resolution");
        const uTime = glCtx.getUniformLocation(this.prog, "u_time");
        const uSpeed = glCtx.getUniformLocation(this.prog, "u_speed");
        const uRadii = glCtx.getUniformLocation(this.prog, "u_radii");
        const uK = glCtx.getUniformLocation(this.prog, "u_smoothK");
        if (!uRes || !uTime || !uSpeed || !uRadii || !uK) {
          throw new Error("Uniform location lookup failed");
        }

        this.uRes = uRes;
        this.uTime = uTime;
        this.uSpeed = uSpeed;
        this.uRadii = uRadii;
        this.uK = uK;
      }

      render(timeMs: number) {
        const w = glCtx.canvas.width;
        const h = glCtx.canvas.height;
        glCtx.viewport(0, 0, w, h);
        glCtx.clear(glCtx.COLOR_BUFFER_BIT);
        glCtx.useProgram(this.prog);
        glCtx.uniform2f(this.uRes, w, h);
        glCtx.uniform1f(this.uTime, timeMs * 0.001);
        glCtx.uniform1f(this.uSpeed, speed);
        glCtx.uniform3fv(this.uRadii, radii);
        glCtx.uniform2fv(this.uK, smoothK);
        glCtx.drawArrays(glCtx.TRIANGLE_STRIP, 0, 4);
      }
    }

    let renderer: Renderer;
    try {
      renderer = new Renderer();
    } catch (e) {
      setError(e instanceof Error ? e.message : "WebGL initialization error");
      return;
    }

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.floor(canvas.clientWidth * dpr);
      canvas.height = Math.floor(canvas.clientHeight * dpr);
    };
    window.addEventListener("resize", resize);
    resize();

    let rafId: number;
    const animate = (t: number) => {
      renderer.render(t);
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(rafId);
    };
  }, [speed, radii, smoothK]);

  return (
    <div
      role="region"
      aria-label="Liquid crystal shader background"
      className={`relative w-full h-full overflow-hidden ${className}`}
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
      {error && (
        <div className="absolute inset-0 bg-white/80 flex items-center justify-center text-zinc-900 font-mono text-sm p-4">
          {error}
        </div>
      )}
    </div>
  );
};

export default LiquidCrystalBackground;


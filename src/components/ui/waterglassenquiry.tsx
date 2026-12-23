'use client';

import React, { useEffect, useRef, useState } from 'react';

export interface OpeningHour {
  day: string;
  hours?: string;
  time?: string;
}

export interface WaterGlassEnquiryProps {
  brandName?: string;
  address?: string;
  phone?: string;
  email?: string;
  mapsUrl?: string;
  hours?: OpeningHour[];
  backgroundSrc?: string;
  className?: string;
  onSubmitEnquiry?: (payload: {
    channel: 'EMAIL' | 'PHONE' | 'WHATSAPP';
    name: string;
    contact: string;
    message: string;
  }) => void;
}

const DEFAULT_HOURS: OpeningHour[] = [
  { day: 'Monday', hours: '12:00 PM - 10:30 PM' },
  { day: 'Tuesday', hours: '7:30 AM - 11:00 PM' },
  { day: 'Wednesday', hours: '7:30 AM - 11:00 PM' },
  { day: 'Thursday', hours: '7:30 AM - 11:00 PM' },
  { day: 'Friday', hours: '7:30 AM - 11:30 PM' },
  { day: 'Saturday', hours: '7:30 AM - 11:30 PM' },
  { day: 'Sunday', hours: '7:30 AM - 11:00 PM' },
];

const CARD_W = 680;
const CARD_H = 396;
const MOBILE_CARD_W = 360;
const MOBILE_CARD_H = 760;
const UI_SCALE = 3;

interface LayoutMetrics {
  w: number;
  h: number;
  rx: number;
  ry: number;
  rw: number;
  rh: number;
  px: number;
  pw: number;
  gap: number;
  bw: number;
  btnH: number;
  btnR: number;
  step1BtnY: number;
  step1ChannelH: number;
  fieldY1: number;
  fieldY2: number;
  fieldH: number;
  textareaH: number;
  backNextY: number;
  backW: number;
  backGap: number;
  nextW: number;
  sendW: number;
  step4BtnY: number;
  step4BtnW: number;
  mapsRect: { x: number; y: number; w: number; h: number };
}

function getLayoutMetrics(isMobile: boolean): LayoutMetrics {
  if (!isMobile) {
    const rx = 308;
    const ry = 24;
    const rw = 348;
    const rh = 348;
    const px = rx + 22;
    const pw = rw - 44;
    const gap = 8;
    return {
      w: CARD_W,
      h: CARD_H,
      rx,
      ry,
      rw,
      rh,
      px,
      pw,
      gap,
      bw: (pw - gap * 2) / 3,
      btnH: 34,
      btnR: 17,
      step1BtnY: ry + 178,
      step1ChannelH: 40,
      fieldY1: ry + 118,
      fieldY2: ry + 168,
      fieldH: 40,
      textareaH: 88,
      backNextY: ry + 220,
      backW: 84,
      backGap: 10,
      nextW: 88,
      sendW: 136,
      step4BtnY: ry + 164,
      step4BtnW: 144,
      mapsRect: { x: 26, y: 154, w: 266, h: 24 },
    };
  }

  const rx = 16;
  const ry = 408;
  const rw = 328;
  const rh = 336;
  const px = rx + 20;
  const pw = rw - 40;
  const gap = 8;
  return {
    w: MOBILE_CARD_W,
    h: MOBILE_CARD_H,
    rx,
    ry,
    rw,
    rh,
    px,
    pw,
    gap,
    bw: (pw - gap * 2) / 3,
    btnH: 40,
    btnR: 20,
    step1BtnY: ry + 188,
    step1ChannelH: 44,
    fieldY1: ry + 120,
    fieldY2: ry + 174,
    fieldH: 44,
    textareaH: 100,
    backNextY: ry + 242,
    backW: 92,
    backGap: 12,
    nextW: 104,
    sendW: 148,
    step4BtnY: ry + 178,
    step4BtnW: 156,
    mapsRect: { x: 28, y: 168, w: 290, h: 26 },
  };
}

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth || !current) {
      current = candidate;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export default function WaterGlassEnquiry({
  brandName = 'MANGUDI MASALA',
  address = '18 West Masi Heritage Courtyard, Madurai, Tamil Nadu 625001, India',
  phone = '+91 452 234 8810',
  email = 'hello@mangudimasala.com',
  mapsUrl = 'https://www.google.com/maps/search/?api=1&query=18+West+Masi+Heritage+Courtyard,+Madurai,+Tamil+Nadu+625001,+India',
  hours = DEFAULT_HOURS,
  backgroundSrc = '/images/hero-courtyard.webp',
  className = '',
  onSubmitEnquiry,
}: WaterGlassEnquiryProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [channel, setChannel] = useState<'EMAIL' | 'PHONE' | 'WHATSAPP'>('WHATSAPP');
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [hoverEl, setHoverEl] = useState<string | null>(null);
  const [cardBox, setCardBox] = useState({ x: 0, y: 0, w: CARD_W, h: CARD_H, isMobile: false });

  const stateRef = useRef({ step, channel, hoverEl, isMobile: false, uiDirty: true });
  useEffect(() => {
    stateRef.current.step = step;
    stateRef.current.channel = channel;
    stateRef.current.hoverEl = hoverEl;
    stateRef.current.uiDirty = true;
  }, [step, channel, hoverEl]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const gl = canvas.getContext('webgl2', {
      antialias: true,
      alpha: false,
      premultipliedAlpha: false,
      powerPreference: 'high-performance',
    });
    if (!gl) return;

    let useFloatFBO = false;
    if (gl.getExtension('EXT_color_buffer_float')) {
      const probeTex = gl.createTexture();
      const probeFbo = gl.createFramebuffer();
      if (probeTex && probeFbo) {
        gl.bindTexture(gl.TEXTURE_2D, probeTex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, 2, 2, 0, gl.RGBA, gl.FLOAT, null);
        gl.bindFramebuffer(gl.FRAMEBUFFER, probeFbo);
        gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, probeTex, 0);
        useFloatFBO = gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.deleteFramebuffer(probeFbo);
        gl.deleteTexture(probeTex);
      }
    }

    const compileShader = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        throw new Error(gl.getShaderInfoLog(sh) || 'Shader compile error');
      }
      return sh;
    };

    const createProgram = (vsSrc: string, fsSrc: string) => {
      const p = gl.createProgram()!;
      gl.attachShader(p, compileShader(gl.VERTEX_SHADER, vsSrc));
      gl.attachShader(p, compileShader(gl.FRAGMENT_SHADER, fsSrc));
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
        throw new Error(gl.getProgramInfoLog(p) || 'Program link error');
      }
      return p;
    };

    const QUAD_VS = `#version 300 es
    in vec2 a_pos;
    out vec2 v_uv;
    void main() {
      v_uv = a_pos * 0.5 + 0.5;
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }`;

    const SIM_PACK_GLSL = useFloatFBO
      ? `
      vec2 unpackH(vec4 c) { return c.rg; }
      vec4 packH(float hCurr, float hPrev) { return vec4(hCurr, hPrev, 0.0, 1.0); }
      `
      : `
      float decode16(vec2 rg) {
        float v = rg.x * (255.0 / 256.0) + rg.y * (1.0 / 256.0);
        return (v - 0.5) * 4.0;
      }
      vec2 encode16(float h) {
        float v = clamp(h * 0.25 + 0.5, 0.0, 0.99998);
        float hi = floor(v * 256.0) / 255.0;
        float lo = fract(v * 256.0) * (256.0 / 255.0);
        return vec2(hi, lo);
      }
      vec2 unpackH(vec4 c) { return vec2(decode16(c.rg), decode16(c.ba)); }
      vec4 packH(float hCurr, float hPrev) { return vec4(encode16(hCurr), encode16(hPrev)); }
      `;

    const SIM_FS = `#version 300 es
    precision highp float;
    in vec2 v_uv;
    out vec4 outColor;
    uniform sampler2D u_prev;
    uniform vec2 u_texel;
    uniform float u_damping;
    uniform float u_speed;
    uniform vec2 u_aspectScale;
    uniform int u_dropCount;
    uniform vec4 u_drops[12];
    ${SIM_PACK_GLSL}
    void main() {
      vec2 center = unpackH(texture(u_prev, v_uv));
      float hCurr = center.x;
      float hPrev = center.y;
      float hL = unpackH(texture(u_prev, clamp(v_uv - vec2(u_texel.x, 0.0), 0.0, 1.0))).x;
      float hR = unpackH(texture(u_prev, clamp(v_uv + vec2(u_texel.x, 0.0), 0.0, 1.0))).x;
      float hD = unpackH(texture(u_prev, clamp(v_uv - vec2(0.0, u_texel.y), 0.0, 1.0))).x;
      float hU = unpackH(texture(u_prev, clamp(v_uv + vec2(0.0, u_texel.y), 0.0, 1.0))).x;
      float hLD = unpackH(texture(u_prev, clamp(v_uv + vec2(-u_texel.x, -u_texel.y), 0.0, 1.0))).x;
      float hRD = unpackH(texture(u_prev, clamp(v_uv + vec2( u_texel.x, -u_texel.y), 0.0, 1.0))).x;
      float hLU = unpackH(texture(u_prev, clamp(v_uv + vec2(-u_texel.x,  u_texel.y), 0.0, 1.0))).x;
      float hRU = unpackH(texture(u_prev, clamp(v_uv + vec2( u_texel.x,  u_texel.y), 0.0, 1.0))).x;
      float avg = (hL + hR + hD + hU) * 0.2 + (hLD + hRD + hLU + hRU) * 0.05;
      float nextH = hCurr + (hCurr - hPrev) * u_damping + (avg - hCurr) * u_speed;
      float edgeDist = min(min(v_uv.x, 1.0 - v_uv.x), min(v_uv.y, 1.0 - v_uv.y));
      nextH *= mix(0.92, 1.0, smoothstep(0.0, 0.04, edgeDist));
      for (int i = 0; i < 12; i++) {
        if (i >= u_dropCount) break;
        vec4 d = u_drops[i];
        float dist = length((v_uv - d.xy) * u_aspectScale);
        if (dist < d.z) {
          float p = 0.5 + 0.5 * cos((dist / d.z) * 3.14159265);
          nextH += d.w * p * p;
        }
      }
      outColor = packH(clamp(nextH, -1.5, 1.5), hCurr);
    }`;

    const RENDER_FS = `#version 300 es
    precision highp float;
    in vec2 v_uv;
    out vec4 outColor;
    uniform sampler2D u_bgTex;
    uniform sampler2D u_uiTex;
    uniform sampler2D u_waveTex;
    uniform vec2 u_res;
    uniform vec2 u_bgSize;
    uniform vec4 u_cardRect;
    uniform float u_cardRadius;
    uniform vec2 u_waveTexel;
    uniform float u_waveBoost;
    uniform float u_isPortrait;
    ${SIM_PACK_GLSL}
    float sampleH(vec2 uv) {
      vec2 f = uv / u_waveTexel - 0.5;
      vec2 i = floor(f);
      vec2 t = fract(f);
      float h00 = unpackH(texture(u_waveTex, clamp((i + 0.5) * u_waveTexel, 0.0, 1.0))).x;
      float h10 = unpackH(texture(u_waveTex, clamp((i + vec2(1.5, 0.5)) * u_waveTexel, 0.0, 1.0))).x;
      float h01 = unpackH(texture(u_waveTex, clamp((i + vec2(0.5, 1.5)) * u_waveTexel, 0.0, 1.0))).x;
      float h11 = unpackH(texture(u_waveTex, clamp((i + vec2(1.5, 1.5)) * u_waveTexel, 0.0, 1.0))).x;
      return mix(mix(h00, h10, t.x), mix(h01, h11, t.x), t.y);
    }
    float sdRoundedBox(vec2 p, vec2 b, float r) {
      vec2 q = abs(p) - b + r;
      return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
    }
    vec2 getBgUV(vec2 px) {
      float va = u_res.x / u_res.y;
      float ba = u_bgSize.x / u_bgSize.y;
      vec2 uv = px / u_res;
      if (va > ba) { uv.y = (uv.y - 0.5) * (ba / va) + 0.5; }
      else { uv.x = (uv.x - 0.5) * (va / ba) + 0.5; }
      return uv;
    }
    vec3 sampleBgBlurred(vec2 uv, float blurPx) {
      vec2 off = blurPx / u_res;
      vec3 c = texture(u_bgTex, clamp(uv, 0.001, 0.999)).rgb * 0.28;
      c += texture(u_bgTex, clamp(uv + vec2( off.x, 0.0), 0.001, 0.999)).rgb * 0.18;
      c += texture(u_bgTex, clamp(uv + vec2(-off.x, 0.0), 0.001, 0.999)).rgb * 0.18;
      c += texture(u_bgTex, clamp(uv + vec2(0.0,  off.y), 0.001, 0.999)).rgb * 0.18;
      c += texture(u_bgTex, clamp(uv + vec2(0.0, -off.y), 0.001, 0.999)).rgb * 0.18;
      return c;
    }
    void main() {
      vec2 px = vec2(v_uv.x * u_res.x, (1.0 - v_uv.y) * u_res.y);
      vec2 bgUV = getBgUV(px);
      vec3 bgCol = texture(u_bgTex, clamp(bgUV, 0.001, 0.999)).rgb;
      vec2 cardCenter = u_cardRect.xy + u_cardRect.zw * 0.5;
      vec2 halfSize = u_cardRect.zw * 0.5;
      float d = sdRoundedBox(px - cardCenter, halfSize, u_cardRadius);
      vec3 sceneCol = bgCol * (1.0 - exp(-max(d, 0.0) * 0.042) * 0.50);
      if (d > 2.0) { outColor = vec4(sceneCol, 1.0); return; }

      vec2 cardUV = (px - u_cardRect.xy) / u_cardRect.zw;
      vec2 waveUV = vec2(cardUV.x, 1.0 - cardUV.y);
      vec2 e = u_waveTexel * 1.3;
      float hL = sampleH(waveUV - vec2(e.x, 0.0));
      float hR = sampleH(waveUV + vec2(e.x, 0.0));
      float hD = sampleH(waveUV - vec2(0.0, e.y));
      float hU = sampleH(waveUV + vec2(0.0, e.y));
      vec2 waveSlope = vec2(hL - hR, hU - hD);
      float bevelZone = smoothstep(-22.0, 0.0, d);
      vec2 edgeDir = normalize((px - cardCenter) / halfSize + 1e-5);
      float normalGain = mix(1.25, 1.55, u_isPortrait);
      vec3 N = normalize(vec3(waveSlope * (normalGain * u_waveBoost) - edgeDir * bevelZone * 0.10, 1.0));
      float waveMag = length(waveSlope);

      float refractGain = mix(1.0, 2.45, u_isPortrait);
      vec2 refractOffset = N.xy * (0.026 * refractGain * u_waveBoost);
      vec3 glassBg;
      glassBg.r = sampleBgBlurred(bgUV - refractOffset * 0.94, 2.0 + waveMag * 3.4).r;
      glassBg.g = sampleBgBlurred(bgUV - refractOffset * 1.00, 2.0 + waveMag * 3.4).g;
      glassBg.b = sampleBgBlurred(bgUV - refractOffset * 1.07, 2.0 + waveMag * 3.4).b;

      float smokeCoord = mix(cardUV.x + N.x * 0.06, cardUV.y + N.y * 0.06, u_isPortrait);
      float smokeEdge0 = mix(0.36, 0.48, u_isPortrait);
      float smokeEdge1 = mix(0.60, 0.58, u_isPortrait);
      float smokeMix = 1.0 - smoothstep(smokeEdge0, smokeEdge1, smokeCoord);
      vec3 smokedTint = vec3(0.145, 0.088, 0.052);
      vec3 clearGlass = mix(glassBg * vec3(0.84, 0.78, 0.72), glassBg * vec3(0.88, 0.82, 0.76), u_isPortrait);
      vec3 darkGlass = mix(
        mix(glassBg * vec3(0.38, 0.27, 0.20), smokedTint, 0.60),
        mix(glassBg * vec3(0.52, 0.39, 0.30), smokedTint, 0.48),
        u_isPortrait
      );
      glassBg = mix(clearGlass, darkGlass, smokeMix);

      vec2 uiUV = cardUV - waveSlope * (0.014 * refractGain * 0.65 * min(u_waveBoost, 1.45));
      vec4 uiSample = texture(u_uiTex, clamp(uiUV, 0.001, 0.999));
      vec3 glassCol = mix(glassBg, uiSample.rgb, uiSample.a);

      vec3 V = vec3(0.0, 0.0, 1.0);
      float specGain = mix(1.0, 1.45, u_isPortrait);
      float spec1 = pow(max(dot(N, normalize(vec3(-0.55, -0.62, 0.56) + V)), 0.0), 30.0) * smoothstep(0.006, 0.11, waveMag);
      float spec2 = pow(max(dot(N, normalize(vec3(0.42, -0.72, 0.55) + V)), 0.0), 34.0) * smoothstep(0.008, 0.12, waveMag);
      glassCol += vec3(1.0, 0.94, 0.84) * spec1 * (0.50 * specGain * u_waveBoost);
      glassCol += vec3(0.82, 0.90, 1.0) * spec2 * (0.36 * specGain * max(1.0, u_waveBoost * 0.7));

      float rim = smoothstep(2.2, 0.0, abs(d));
      float topLight = clamp(0.55 - cardUV.y * 0.5 + (0.5 - cardUV.x) * 0.15, 0.18, 0.9);
      glassCol += vec3(1.0, 0.96, 0.90) * rim * topLight * 0.40;
      outColor = vec4(mix(sceneCol, glassCol, 1.0 - smoothstep(-1.0, 1.0, d)), 1.0);
    }`;

    const simProg = createProgram(QUAD_VS, SIM_FS);
    const renderProg = createProgram(QUAD_VS, RENDER_FS);

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    let simW = window.innerWidth < 768 ? 224 : 384;
    let simH = window.innerWidth < 768 ? 448 : 224;
    const createWaveTarget = (w: number, h: number) => {
      const tex = gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      if (useFloatFBO) {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, w, h, 0, gl.RGBA, gl.FLOAT, null);
      } else {
        const init = new Uint8Array(w * h * 4);
        for (let i = 0; i < init.length; i += 4) {
          init[i] = 128;
          init[i + 2] = 128;
        }
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, init);
      }
      const fbo = gl.createFramebuffer()!;
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      return { tex, fbo };
    };

    let waveA = createWaveTarget(simW, simH);
    let waveB = createWaveTarget(simW, simH);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);

    // Offscreen UI Canvas2D
    const uiCanvas = document.createElement('canvas');
    uiCanvas.width = CARD_W * UI_SCALE;
    uiCanvas.height = CARD_H * UI_SCALE;
    const uctx = uiCanvas.getContext('2d')!;

    const drawRoundedRect = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
      ctx.beginPath();
      ctx.moveTo(x + r, y);
      ctx.lineTo(x + w - r, y);
      ctx.quadraticCurveTo(x + w, y, x + w, y + r);
      ctx.lineTo(x + w, y + h - r);
      ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      ctx.lineTo(x + r, y + h);
      ctx.quadraticCurveTo(x, y + h, x, y + h - r);
      ctx.lineTo(x, y + r);
      ctx.quadraticCurveTo(x, y, x + r, y);
      ctx.closePath();
    };

    const drawPillButton = (
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      w: number,
      h: number,
      r: number,
      label: string,
      fill: string,
      stroke: string,
      fontSize = 11
    ) => {
      ctx.fillStyle = fill;
      drawRoundedRect(ctx, x, y, w, h, r);
      ctx.fill();
      ctx.strokeStyle = stroke;
      ctx.stroke();
      ctx.save();
      ctx.font = `700 ${fontSize}px -apple-system, BlinkMacSystemFont, "Inter", sans-serif`;
      ctx.fillStyle = '#FAF6F0';
      ctx.textBaseline = 'middle';
      ctx.fillText(label, x + (w - ctx.measureText(label).width) * 0.5, y + h * 0.5 + 0.5);
      ctx.restore();
    };

    const renderUI = () => {
      const st = stateRef.current;
      const isMobile = st.isMobile;
      const m = getLayoutMetrics(isMobile);
      const targetW = m.w * UI_SCALE;
      const targetH = m.h * UI_SCALE;
      if (uiCanvas.width !== targetW || uiCanvas.height !== targetH) {
        uiCanvas.width = targetW;
        uiCanvas.height = targetH;
      }
      const ctx = uctx;
      ctx.save();
      ctx.scale(UI_SCALE, UI_SCALE);
      ctx.clearRect(0, 0, m.w, m.h);

      if (isMobile) {
        // Top Box (Box 1): Essential Info & Opening Hours
        ctx.fillStyle = 'rgba(20, 12, 8, 0.22)';
        drawRoundedRect(ctx, 16, 16, 328, 376, 14);
        ctx.fill();
        ctx.strokeStyle = 'rgba(250, 246, 240, 0.18)';
        ctx.stroke();
      }

      const lx = isMobile ? 32 : 26;
      const lw = isMobile ? 296 : 266;
      const labelFont = isMobile
        ? '700 11.5px -apple-system, BlinkMacSystemFont, "Inter", sans-serif'
        : '700 10.5px -apple-system, BlinkMacSystemFont, "Inter", sans-serif';
      const bodyFont = isMobile
        ? '500 12.5px -apple-system, BlinkMacSystemFont, "Inter", sans-serif'
        : '500 12px -apple-system, BlinkMacSystemFont, "Inter", sans-serif';

      ctx.font = labelFont;
      ctx.fillStyle = 'rgba(250, 246, 240, 0.78)';
      ctx.fillText(isMobile ? 'ESSENTIAL INFO' : 'E S S E N T I A L   I N F O', lx, isMobile ? 42 : 36);

      ctx.font = isMobile ? '500 25px Georgia, "Times New Roman", serif' : '500 24px Georgia, "Times New Roman", serif';
      ctx.fillStyle = '#FAF6F0';
      ctx.fillText(brandName, lx, isMobile ? 70 : 64);

      ctx.strokeStyle = '#E27D60';
      ctx.lineWidth = 1.25;

      // Pin
      const pinY = isMobile ? 93 : 85;
      ctx.beginPath();
      ctx.arc(lx + 5, pinY, 3.8, Math.PI, 0);
      ctx.lineTo(lx + 5, pinY + 8);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(lx + 5, pinY, 1.3, 0, Math.PI * 2);
      ctx.stroke();

      ctx.font = isMobile
        ? '500 13px -apple-system, BlinkMacSystemFont, "Inter", sans-serif'
        : '500 12px -apple-system, BlinkMacSystemFont, "Inter", sans-serif';
      ctx.fillStyle = 'rgba(250, 246, 240, 0.95)';
      let addrLines = wrapLines(ctx, address, lw - 18);
      if (addrLines.length > 2) {
        ctx.font = '500 11.5px -apple-system, BlinkMacSystemFont, "Inter", sans-serif';
        addrLines = wrapLines(ctx, address, lw - 18).slice(0, 2);
      }
      addrLines.forEach((line, idx) => {
        ctx.fillText(line, lx + 18, (isMobile ? 96 : 88) + idx * (isMobile ? 16 : 15));
      });

      // Phone
      ctx.font = bodyFont;
      const phoneIconY = isMobile ? 127 : 117;
      ctx.beginPath();
      ctx.moveTo(lx + 2.5, phoneIconY);
      ctx.quadraticCurveTo(lx + 2, phoneIconY + 7, lx + 8.5, phoneIconY + 8);
      ctx.lineTo(lx + 9.5, phoneIconY + 6);
      ctx.lineTo(lx + 7.2, phoneIconY + 5);
      ctx.lineTo(lx + 6.2, phoneIconY + 6);
      ctx.quadraticCurveTo(lx + 4.5, phoneIconY + 5, lx + 4.2, phoneIconY + 2.5);
      ctx.lineTo(lx + 5.2, phoneIconY + 1.5);
      ctx.lineTo(lx + 4.2, phoneIconY - 0.8);
      ctx.closePath();
      ctx.stroke();
      ctx.fillText(phone, lx + 18, isMobile ? 134 : 124);

      // Mail
      const mailIconY = isMobile ? 148 : 137;
      drawRoundedRect(ctx, lx + 1.5, mailIconY, 8.5, 6.2, 1);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(lx + 1.5, mailIconY + 0.5);
      ctx.lineTo(lx + 5.75, mailIconY + 3.8);
      ctx.lineTo(lx + 10, mailIconY + 0.5);
      ctx.stroke();
      ctx.fillText(email, lx + 18, isMobile ? 155 : 144);

      ctx.font = isMobile
        ? '700 11px -apple-system, BlinkMacSystemFont, "Inter", sans-serif'
        : '700 10.5px -apple-system, BlinkMacSystemFont, "Inter", sans-serif';
      ctx.fillStyle = st.hoverEl === 'directions' ? '#F3A683' : '#E27D60';
      ctx.fillText('GET DIRECTIONS ON GOOGLE MAPS ↗', lx, isMobile ? 184 : 169);

      const divY = isMobile ? 200 : 185;
      ctx.strokeStyle = 'rgba(250, 246, 240, 0.20)';
      ctx.beginPath();
      ctx.moveTo(lx, divY);
      ctx.lineTo(lx + lw, divY);
      ctx.stroke();

      ctx.font = labelFont;
      ctx.fillStyle = 'rgba(250, 246, 240, 0.78)';
      ctx.fillText(isMobile ? 'OPENING HOURS' : 'O P E N I N G   H O U R S', lx, isMobile ? 222 : 206);

      ctx.font = bodyFont;
      hours.forEach((item, i) => {
        const y = (isMobile ? 246 : 228) + i * 21.5;
        const hourText = item.hours || item.time || '';
        ctx.fillStyle = 'rgba(250, 246, 240, 0.96)';
        ctx.fillText(item.day, lx, y);
        ctx.fillStyle = 'rgba(250, 246, 240, 0.84)';
        const hw = ctx.measureText(hourText).width;
        ctx.fillText(hourText, lx + lw - hw, y);
      });

      // Box 2: Enquiry Panel (Right on desktop, Bottom on mobile)
      const { rx, ry, rw, rh, px, pw, gap, bw, btnH, btnR } = m;
      ctx.fillStyle = isMobile ? 'rgba(24, 15, 10, 0.22)' : 'rgba(24, 15, 10, 0.30)';
      drawRoundedRect(ctx, rx, ry, rw, rh, 14);
      ctx.fill();
      ctx.strokeStyle = 'rgba(250, 246, 240, 0.22)';
      ctx.stroke();

      const panelLabelFont = isMobile
        ? '700 11px -apple-system, BlinkMacSystemFont, "Inter", sans-serif'
        : '700 10.5px -apple-system, BlinkMacSystemFont, "Inter", sans-serif';
      const btnFontSize = isMobile ? 11.5 : 11;

      ctx.font = panelLabelFont;
      ctx.fillStyle = 'rgba(250, 246, 240, 0.78)';
      const stepLabel = st.step <= 3 ? `CONTACT US  •  STEP ${st.step} OF 3` : 'CONTACT US  •  CONFIRMED';
      ctx.fillText(stepLabel, px, ry + (isMobile ? 36 : 40));

      ctx.font = '500 24px Georgia, "Times New Roman", serif';
      ctx.fillStyle = '#FAF6F0';
      ctx.fillText(st.step <= 3 ? 'SEND AN ENQUIRY' : 'ENQUIRY RECEIVED', px, ry + (isMobile ? 66 : 70));

      const sublabelY = ry + (isMobile ? 102 : 104);
      if (st.step === 1) {
        ctx.font = panelLabelFont;
        ctx.fillStyle = 'rgba(250, 246, 240, 0.84)';
        ctx.fillText('PREFERRED CONTACT CHANNEL', px, sublabelY);

        const channels: Array<'EMAIL' | 'PHONE' | 'WHATSAPP'> = ['EMAIL', 'PHONE', 'WHATSAPP'];
        const bh = m.step1ChannelH;
        const by = m.fieldY1;
        channels.forEach((ch, idx) => {
          const bx = px + idx * (bw + gap);
          const active = st.channel === ch;
          const hovered = st.hoverEl === `ch-${ch.toLowerCase()}`;
          ctx.fillStyle = active ? '#26140D' : hovered ? 'rgba(250,246,240,0.16)' : 'rgba(250,246,240,0.08)';
          drawRoundedRect(ctx, bx, by, bw, bh, 5);
          ctx.fill();
          ctx.strokeStyle = active ? 'rgba(229,169,82,0.75)' : 'rgba(250,246,240,0.28)';
          ctx.stroke();
          ctx.save();
          ctx.font = `700 ${btnFontSize}px -apple-system, BlinkMacSystemFont, "Inter", sans-serif`;
          ctx.fillStyle = active ? '#FAF6F0' : 'rgba(250,246,240,0.92)';
          ctx.textBaseline = 'middle';
          ctx.fillText(ch, bx + (bw - ctx.measureText(ch).width) * 0.5, by + bh * 0.5 + 0.5);
          ctx.restore();
        });

        drawPillButton(
          ctx,
          px,
          m.step1BtnY,
          m.nextW,
          btnH,
          btnR,
          'NEXT',
          st.hoverEl === 'next' ? '#381E14' : '#26140D',
          'rgba(229,169,82,0.45)',
          btnFontSize
        );
      } else if (st.step === 2) {
        ctx.font = panelLabelFont;
        ctx.fillStyle = 'rgba(250,246,240,0.84)';
        ctx.fillText(`YOUR DETAILS (${st.channel})`, px, sublabelY);

        drawPillButton(
          ctx,
          px,
          m.backNextY,
          m.backW,
          btnH,
          btnR,
          'BACK',
          st.hoverEl === 'back' ? 'rgba(250,246,240,0.16)' : 'rgba(250,246,240,0.08)',
          'rgba(250,246,240,0.28)',
          btnFontSize
        );
        drawPillButton(
          ctx,
          px + m.backW + m.backGap,
          m.backNextY,
          m.nextW,
          btnH,
          btnR,
          'NEXT',
          st.hoverEl === 'next' ? '#381E14' : '#26140D',
          'rgba(229,169,82,0.45)',
          btnFontSize
        );
      } else if (st.step === 3) {
        ctx.font = panelLabelFont;
        ctx.fillStyle = 'rgba(250,246,240,0.84)';
        ctx.fillText('YOUR MESSAGE & PARTY SIZE', px, sublabelY);

        drawPillButton(
          ctx,
          px,
          m.backNextY,
          m.backW,
          btnH,
          btnR,
          'BACK',
          st.hoverEl === 'back' ? 'rgba(250,246,240,0.16)' : 'rgba(250,246,240,0.08)',
          'rgba(250,246,240,0.28)',
          btnFontSize
        );
        drawPillButton(
          ctx,
          px + m.backW + m.backGap,
          m.backNextY,
          m.sendW,
          btnH,
          btnR,
          'SEND ENQUIRY',
          st.hoverEl === 'next' ? '#381E14' : '#26140D',
          'rgba(229,169,82,0.55)',
          btnFontSize
        );
      } else {
        ctx.font = '500 13.5px -apple-system, BlinkMacSystemFont, "Inter", sans-serif';
        ctx.fillStyle = 'rgba(250,246,240,0.92)';
        const confirmLines = wrapLines(
          ctx,
          `Thank you. We will reach out via ${st.channel.toLowerCase()} shortly.`,
          pw
        );
        confirmLines.forEach((line, idx) => {
          ctx.fillText(line, px, ry + (isMobile ? 112 : 110) + idx * 19);
        });

        drawPillButton(
          ctx,
          px,
          m.step4BtnY,
          m.step4BtnW,
          btnH,
          btnR,
          'SEND ANOTHER',
          st.hoverEl === 'next' ? '#381E14' : '#26140D',
          'rgba(229,169,82,0.45)',
          btnFontSize
        );
      }

      ctx.restore();
      st.uiDirty = false;
    };

    const uiTex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, uiTex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    const bgTex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, bgTex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([18, 12, 8, 255]));

    let bgSize = [1548, 1008];
    const bgImg = new Image();
    bgImg.crossOrigin = 'anonymous';
    bgImg.onload = () => {
      bgSize = [bgImg.naturalWidth, bgImg.naturalHeight];
      gl.bindTexture(gl.TEXTURE_2D, bgTex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, bgImg);
    };
    bgImg.src = backgroundSrc;

    const dropQueue: number[][] = [];
    const enqueueDrop = (u: number, v: number, radius: number, strength: number) => {
      if (dropQueue.length < 12) dropQueue.push([u, 1.0 - v, radius, strength]);
    };

    let cardRect = { x: 0, y: 0, w: CARD_W, h: CARD_H, r: 20 };
    const updateLayout = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = container.getBoundingClientRect();
      const W = rect.width;
      const H = rect.height;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);

      const isMobile = window.innerWidth < 768;
      const logicalW = isMobile ? MOBILE_CARD_W : CARD_W;
      const logicalH = isMobile ? MOBILE_CARD_H : CARD_H;
      const targetW = logicalW * UI_SCALE;
      const targetH = logicalH * UI_SCALE;
      if (stateRef.current.isMobile !== isMobile || uiCanvas.width !== targetW || uiCanvas.height !== targetH) {
        stateRef.current.isMobile = isMobile;
        stateRef.current.uiDirty = true;
        uiCanvas.width = targetW;
        uiCanvas.height = targetH;
        simW = isMobile ? 224 : 384;
        simH = isMobile ? 448 : 224;
        gl.deleteFramebuffer(waveA.fbo);
        gl.deleteTexture(waveA.tex);
        gl.deleteFramebuffer(waveB.fbo);
        gl.deleteTexture(waveB.tex);
        waveA = createWaveTarget(simW, simH);
        waveB = createWaveTarget(simW, simH);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      }

      const aspect = logicalW / logicalH;
      const cw = Math.min(W * (isMobile ? 0.90 : 0.9), H * (isMobile ? 0.88 : 0.84) * aspect);
      const ch = cw / aspect;
      const cx = (W - cw) * 0.5;
      const cy = (H - ch) * (isMobile ? 0.5 : 0.48);
      cardRect = { x: cx, y: cy, w: cw, h: ch, r: cw * (20 / logicalW) };
      setCardBox({ x: cx, y: cy, w: cw, h: ch, isMobile });
    };

    const ro = new ResizeObserver(updateLayout);
    ro.observe(container);
    updateLayout();

    const getCardUV = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      return {
        u: (clientX - rect.left - cardRect.x) / cardRect.w,
        v: (clientY - rect.top - cardRect.y) / cardRect.h,
      };
    };

    let lastInteractTime = -1e6;

    const triggerRippleStroke = (
      prev: { u: number; v: number } | null,
      clientX: number,
      clientY: number,
      radius: number,
      minAmp: number,
      maxAmp: number,
      mult: number,
      initialStrength: number
    ): { u: number; v: number } | null => {
      const { u, v } = getCardUV(clientX, clientY);
      if (u < 0 || u > 1 || v < 0 || v > 1) return null;
      lastInteractTime = performance.now();
      if (prev) {
        const du = u - prev.u;
        const dv = v - prev.v;
        const dist = Math.hypot(du, dv);
        if (dist > 0.001) {
          const steps = Math.min(8, Math.max(1, Math.ceil(dist / 0.018)));
          const amp = Math.min(maxAmp, Math.max(minAmp, dist * mult));
          for (let i = 1; i <= steps; i++) {
            enqueueDrop(prev.u + (du * i) / steps, prev.v + (dv * i) / steps, radius, -amp);
          }
        }
      } else {
        enqueueDrop(u, v, radius, initialStrength);
      }
      return { u, v };
    };

    const activePtrs = new Map<number, { u: number; v: number }>();

    const onMove = (e: PointerEvent) => {
      const isTouch = e.pointerType === 'touch' || e.pointerType === 'pen';
      const prev = activePtrs.get(e.pointerId) ?? null;
      const next = isTouch
        ? triggerRippleStroke(prev, e.clientX, e.clientY, 0.085, 0.036, 0.095, 0.65, -0.09)
        : triggerRippleStroke(prev, e.clientX, e.clientY, 0.062, 0.008, 0.038, 0.34, -0.020);
      if (next) {
        activePtrs.set(e.pointerId, next);
      } else {
        activePtrs.delete(e.pointerId);
      }
    };

    const onDown = (e: PointerEvent) => {
      const { u, v } = getCardUV(e.clientX, e.clientY);
      const isTouch = e.pointerType === 'touch' || e.pointerType === 'pen';
      if (u >= 0 && u <= 1 && v >= 0 && v <= 1) {
        lastInteractTime = performance.now();
        enqueueDrop(u, v, isTouch ? 0.098 : 0.058, isTouch ? -0.22 : -0.08);
        activePtrs.set(e.pointerId, { u, v });
      }
    };

    const onPtrUp = (e: PointerEvent) => {
      activePtrs.delete(e.pointerId);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onPtrUp);
    window.addEventListener('pointercancel', onPtrUp);

    // High opening water movement (also triggers when scrolled into view)
    let openTime = performance.now();
    const triggerOpeningSplash = () => {
      openTime = performance.now();
      enqueueDrop(0.5, 0.48, 0.095, -0.26);
      enqueueDrop(0.35, 0.56, 0.075, 0.18);
      enqueueDrop(0.68, 0.42, 0.07, -0.16);
    };
    triggerOpeningSplash();

    let hasSeenInView = false;
    const io = new IntersectionObserver(
      (entries) => {
        if (!hasSeenInView && entries.some((entry) => entry.isIntersecting)) {
          hasSeenInView = true;
          triggerOpeningSplash();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(container);

    const stepSimulation = (drops: number[][]) => {
      gl.bindFramebuffer(gl.FRAMEBUFFER, waveB.fbo);
      gl.viewport(0, 0, simW, simH);
      gl.useProgram(simProg);
      gl.bindVertexArray(vao);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, waveA.tex);
      gl.uniform1i(gl.getUniformLocation(simProg, 'u_prev'), 0);
      gl.uniform2f(gl.getUniformLocation(simProg, 'u_texel'), 1 / simW, 1 / simH);
      gl.uniform1f(gl.getUniformLocation(simProg, 'u_damping'), 0.989);
      gl.uniform1f(gl.getUniformLocation(simProg, 'u_speed'), 0.25);
      // With orientation-matched FBO texels, isotropic (1, 1) produces circular waves.
      gl.uniform2f(gl.getUniformLocation(simProg, 'u_aspectScale'), 1.0, 1.0);

      const flat = new Float32Array(12 * 4);
      const count = Math.min(12, drops.length);
      for (let i = 0; i < count; i++) {
        flat[i * 4] = drops[i][0];
        flat[i * 4 + 1] = drops[i][1];
        flat[i * 4 + 2] = drops[i][2];
        flat[i * 4 + 3] = drops[i][3];
      }
      gl.uniform1i(gl.getUniformLocation(simProg, 'u_dropCount'), count);
      gl.uniform4fv(gl.getUniformLocation(simProg, 'u_drops'), flat);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      [waveA, waveB] = [waveB, waveA];
    };

    let rafId = 0;
    let lastTime = performance.now();
    let simAccum = 0;

    const frame = (now: number) => {
      const dt = Math.min(50, Math.max(0, now - lastTime));
      lastTime = now;

      if (stateRef.current.uiDirty) {
        renderUI();
        gl.bindTexture(gl.TEXTURE_2D, uiTex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, uiCanvas);
      }

      simAccum += dt;
      let first = true;
      while (simAccum >= 1000 / 60) {
        stepSimulation(first ? dropQueue : []);
        if (first) {
          dropQueue.length = 0;
          first = false;
        }
        simAccum -= 1000 / 60;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(renderProg);
      gl.bindVertexArray(vao);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, bgTex);
      gl.uniform1i(gl.getUniformLocation(renderProg, 'u_bgTex'), 0);
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, uiTex);
      gl.uniform1i(gl.getUniformLocation(renderProg, 'u_uiTex'), 1);
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, waveA.tex);
      gl.uniform1i(gl.getUniformLocation(renderProg, 'u_waveTex'), 2);

      gl.uniform2f(gl.getUniformLocation(renderProg, 'u_res'), canvas.width, canvas.height);
      gl.uniform2f(gl.getUniformLocation(renderProg, 'u_bgSize'), bgSize[0], bgSize[1]);
      gl.uniform4f(
        gl.getUniformLocation(renderProg, 'u_cardRect'),
        cardRect.x * dpr,
        cardRect.y * dpr,
        cardRect.w * dpr,
        cardRect.h * dpr
      );
      gl.uniform1f(gl.getUniformLocation(renderProg, 'u_cardRadius'), cardRect.r * dpr);
      gl.uniform2f(gl.getUniformLocation(renderProg, 'u_waveTexel'), 1 / simW, 1 / simH);
      const openT = Math.min(1.0, (now - openTime) / 2400.0);
      const openBoost = 1.0 + 1.85 * Math.pow(1.0 - openT, 2.0);
      const interactT = Math.min(1.0, Math.max(0, (now - lastInteractTime) / 1500.0));
      const interactBoost = 1.0 + 1.35 * Math.pow(1.0 - interactT, 2.0);
      gl.uniform1f(gl.getUniformLocation(renderProg, 'u_waveBoost'), Math.max(openBoost, interactBoost));
      gl.uniform1f(gl.getUniformLocation(renderProg, 'u_isPortrait'), stateRef.current.isMobile ? 1.0 : 0.0);

      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      rafId = requestAnimationFrame(frame);
    };

    renderUI();
    gl.bindTexture(gl.TEXTURE_2D, uiTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, uiCanvas);
    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onPtrUp);
      window.removeEventListener('pointercancel', onPtrUp);
    };
  }, [brandName, address, phone, email, hours, backgroundSrc]);

  const m = getLayoutMetrics(cardBox.isMobile);
  const sx = cardBox.w / m.w;
  const sy = cardBox.h / m.h;
  const { px, pw, gap, bw, btnH, fieldY1, fieldY2, fieldH, textareaH, backNextY, backW, backGap, nextW, sendW, step1BtnY, step1ChannelH, step4BtnY, step4BtnW, mapsRect } = m;

  const handleAdvance = () => {
    if (step === 3) {
      onSubmitEnquiry?.({ channel, name, contact, message });
      setStep(4);
    } else if (step === 4) {
      setName('');
      setContact('');
      setMessage('');
      setStep(1);
    } else {
      setStep((s) => (s + 1) as 1 | 2 | 3 | 4);
    }
  };

  return (
    <div
      ref={containerRef}
      style={{ touchAction: 'pan-y' }}
      className={`relative w-full overflow-hidden bg-[#120c08] min-h-[820px] md:min-h-[560px] ${className}`}
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
      <div
        className="absolute pointer-events-auto z-10"
        style={{
          left: cardBox.x,
          top: cardBox.y,
          width: cardBox.w,
          height: cardBox.h,
          touchAction: 'none',
        }}
      >
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Get directions on Google Maps"
          onMouseEnter={() => setHoverEl('directions')}
          onMouseLeave={() => setHoverEl(null)}
          className="absolute pointer-events-auto cursor-pointer"
          style={{ left: mapsRect.x * sx, top: mapsRect.y * sy, width: mapsRect.w * sx, height: mapsRect.h * sy }}
        />

        {step === 1 && (
          <>
            {(['EMAIL', 'PHONE', 'WHATSAPP'] as const).map((ch, idx) => (
              <button
                key={ch}
                type="button"
                aria-label={`Select ${ch}`}
                onClick={() => setChannel(ch)}
                onMouseEnter={() => setHoverEl(`ch-${ch.toLowerCase()}`)}
                onMouseLeave={() => setHoverEl(null)}
                className="absolute pointer-events-auto cursor-pointer bg-transparent border-0"
                style={{
                  left: (px + idx * (bw + gap)) * sx,
                  top: fieldY1 * sy,
                  width: bw * sx,
                  height: step1ChannelH * sy,
                }}
              />
            ))}
          </>
        )}

        {step === 2 && (
          <>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              className="absolute pointer-events-auto rounded-md border border-[#faf6f0]/30 bg-[#faf6f0]/10 px-3 text-sm text-[#faf6f0] placeholder-[#faf6f0]/60 outline-none focus:border-[#e5a952]"
              style={{ left: px * sx, top: fieldY1 * sy, width: pw * sx, height: fieldH * sy }}
            />
            <input
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder={channel === 'EMAIL' ? 'you@example.com' : '+91 ...'}
              className="absolute pointer-events-auto rounded-md border border-[#faf6f0]/30 bg-[#faf6f0]/10 px-3 text-sm text-[#faf6f0] placeholder-[#faf6f0]/60 outline-none focus:border-[#e5a952]"
              style={{ left: px * sx, top: fieldY2 * sy, width: pw * sx, height: fieldH * sy }}
            />
          </>
        )}

        {step === 3 && (
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Date, party size, or special requests..."
            className="absolute pointer-events-auto resize-none rounded-md border border-[#faf6f0]/30 bg-[#faf6f0]/10 p-3 text-sm text-[#faf6f0] placeholder-[#faf6f0]/60 outline-none focus:border-[#e5a952]"
            style={{ left: px * sx, top: fieldY1 * sy, width: pw * sx, height: textareaH * sy }}
          />
        )}

        {(step === 2 || step === 3) && (
          <button
            type="button"
            aria-label="Back"
            onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3 | 4)}
            onMouseEnter={() => setHoverEl('back')}
            onMouseLeave={() => setHoverEl(null)}
            className="absolute pointer-events-auto cursor-pointer rounded-full bg-transparent border-0"
            style={{ left: px * sx, top: backNextY * sy, width: backW * sx, height: btnH * sy }}
          />
        )}

        <button
          type="button"
          aria-label={step === 3 ? 'Send enquiry' : step === 4 ? 'Send another' : 'Next'}
          onClick={handleAdvance}
          onMouseEnter={() => setHoverEl('next')}
          onMouseLeave={() => setHoverEl(null)}
          className="absolute pointer-events-auto cursor-pointer rounded-full bg-transparent border-0"
          style={{
            left: (step === 2 || step === 3 ? px + backW + backGap : px) * sx,
            top: (step === 1 ? step1BtnY : step === 4 ? step4BtnY : backNextY) * sy,
            width: (step === 3 ? sendW : step === 4 ? step4BtnW : nextW) * sx,
            height: btnH * sy,
          }}
        />
      </div>
    </div>
  );
}
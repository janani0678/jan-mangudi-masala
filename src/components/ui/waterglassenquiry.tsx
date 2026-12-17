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
const UI_SCALE = 2;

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
  const [cardBox, setCardBox] = useState({ x: 0, y: 0, w: CARD_W, h: CARD_H });

  const stateRef = useRef({ step, channel, hoverEl, uiDirty: true });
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

    const useFloatFBO = !!gl.getExtension('EXT_color_buffer_float');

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
        float dist = length((v_uv - d.xy) * vec2(1.717, 1.0));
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
      vec3 N = normalize(vec3(waveSlope * (1.25 * u_waveBoost) - edgeDir * bevelZone * 0.10, 1.0));
      float waveMag = length(waveSlope);

      vec2 refractOffset = N.xy * (0.024 * u_waveBoost);
      vec3 glassBg;
      glassBg.r = sampleBgBlurred(bgUV - refractOffset * 0.94, 2.2 + waveMag * 3.0).r;
      glassBg.g = sampleBgBlurred(bgUV - refractOffset * 1.00, 2.2 + waveMag * 3.0).g;
      glassBg.b = sampleBgBlurred(bgUV - refractOffset * 1.07, 2.2 + waveMag * 3.0).b;

      float smokeMix = 1.0 - smoothstep(0.36, 0.60, cardUV.x + N.x * 0.06);
      vec3 smokedTint = vec3(0.145, 0.088, 0.052);
      glassBg = mix(glassBg * vec3(0.84, 0.78, 0.72), mix(glassBg * vec3(0.32, 0.22, 0.16), smokedTint, 0.84), smokeMix);

      vec2 uiUV = cardUV - waveSlope * (0.022 * u_waveBoost);
      vec4 uiSample = texture(u_uiTex, clamp(uiUV, 0.001, 0.999));
      vec3 glassCol = mix(glassBg, uiSample.rgb, uiSample.a);

      vec3 V = vec3(0.0, 0.0, 1.0);
      float spec1 = pow(max(dot(N, normalize(vec3(-0.55, -0.62, 0.56) + V)), 0.0), 38.0) * smoothstep(0.015, 0.16, waveMag);
      float spec2 = pow(max(dot(N, normalize(vec3(0.42, -0.72, 0.55) + V)), 0.0), 42.0) * smoothstep(0.02, 0.16, waveMag);
      glassCol += vec3(1.0, 0.94, 0.84) * spec1 * (0.28 * u_waveBoost);
      glassCol += vec3(0.82, 0.90, 1.0) * spec2 * 0.22;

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

    const SIM_W = 320;
    const SIM_H = 186;
    const createWaveTarget = () => {
      const tex = gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      if (useFloatFBO) {
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, SIM_W, SIM_H, 0, gl.RGBA, gl.FLOAT, null);
      } else {
        const init = new Uint8Array(SIM_W * SIM_H * 4);
        for (let i = 0; i < init.length; i += 4) {
          init[i] = 128;
          init[i + 2] = 128;
        }
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, SIM_W, SIM_H, 0, gl.RGBA, gl.UNSIGNED_BYTE, init);
      }
      const fbo = gl.createFramebuffer()!;
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
      return { tex, fbo };
    };

    let waveA = createWaveTarget();
    let waveB = createWaveTarget();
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

    const renderUI = () => {
      const st = stateRef.current;
      const ctx = uctx;
      ctx.save();
      ctx.scale(UI_SCALE, UI_SCALE);
      ctx.clearRect(0, 0, CARD_W, CARD_H);

      const lx = 34;
      const lw = 252;

      ctx.font = '600 8.5px -apple-system, BlinkMacSystemFont, "Inter", sans-serif';
      ctx.fillStyle = 'rgba(250, 246, 240, 0.64)';
      ctx.fillText('E S S E N T I A L   I N F O', lx, 38);

      ctx.font = '400 21px Georgia, "Times New Roman", serif';
      ctx.fillStyle = '#FAF6F0';
      ctx.fillText(brandName, lx, 64);

      ctx.strokeStyle = '#E27D60';
      ctx.lineWidth = 1.1;

      // Pin
      ctx.beginPath();
      ctx.arc(lx + 5, 86, 3.6, Math.PI, 0);
      ctx.lineTo(lx + 5, 93.5);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(lx + 5, 86, 1.2, 0, Math.PI * 2);
      ctx.stroke();

      ctx.font = '400 10px -apple-system, BlinkMacSystemFont, "Inter", sans-serif';
      ctx.fillStyle = 'rgba(250, 246, 240, 0.86)';
      const splitIdx = address.lastIndexOf('625001');
      if (splitIdx > 0) {
        ctx.fillText(address.slice(0, splitIdx).trim(), lx + 16, 89);
        ctx.fillText(address.slice(splitIdx).trim(), lx + 16, 102);
      } else {
        ctx.fillText(address, lx + 16, 89);
      }

      // Phone
      ctx.beginPath();
      ctx.moveTo(lx + 2.5, 114);
      ctx.quadraticCurveTo(lx + 2, 121, lx + 8.5, 122);
      ctx.lineTo(lx + 9.5, 120);
      ctx.lineTo(lx + 7.2, 119);
      ctx.lineTo(lx + 6.2, 120);
      ctx.quadraticCurveTo(lx + 4.5, 119, lx + 4.2, 116.5);
      ctx.lineTo(lx + 5.2, 115.5);
      ctx.lineTo(lx + 4.2, 113.2);
      ctx.closePath();
      ctx.stroke();
      ctx.fillText(phone, lx + 16, 121);

      // Mail
      drawRoundedRect(ctx, lx + 1.5, 134, 8.5, 6.2, 1);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(lx + 1.5, 134.5);
      ctx.lineTo(lx + 5.75, 137.8);
      ctx.lineTo(lx + 10, 134.5);
      ctx.stroke();
      ctx.fillText(email, lx + 16, 140);

      ctx.font = '600 8.5px -apple-system, BlinkMacSystemFont, "Inter", sans-serif';
      ctx.fillStyle = st.hoverEl === 'directions' ? '#F3A683' : '#E27D60';
      ctx.fillText('G E T   D I R E C T I O N S   O N   G O O G L E   M A P S   ↗', lx, 166);

      ctx.strokeStyle = 'rgba(250, 246, 240, 0.16)';
      ctx.beginPath();
      ctx.moveTo(lx, 184);
      ctx.lineTo(lx + lw, 184);
      ctx.stroke();

      ctx.fillStyle = 'rgba(250, 246, 240, 0.64)';
      ctx.fillText('O P E N I N G   H O U R S', lx, 206);

      ctx.font = '400 10px -apple-system, BlinkMacSystemFont, "Inter", sans-serif';
      hours.forEach((item, i) => {
        const y = 228 + i * 21.5;
        const hourText = item.hours || item.time || '';
        ctx.fillStyle = 'rgba(250, 246, 240, 0.88)';
        ctx.fillText(item.day, lx, y);
        ctx.fillStyle = 'rgba(250, 246, 240, 0.68)';
        const hw = ctx.measureText(hourText).width;
        ctx.fillText(hourText, lx + lw - hw, y);
      });

      // Right Panel
      const rx = 314, ry = 26, rw = 336, rh = 344;
      ctx.fillStyle = 'rgba(24, 15, 10, 0.22)';
      drawRoundedRect(ctx, rx, ry, rw, rh, 14);
      ctx.fill();
      ctx.strokeStyle = 'rgba(250, 246, 240, 0.18)';
      ctx.stroke();

      const px = rx + 26, pw = rw - 52;
      ctx.font = '600 8.5px -apple-system, BlinkMacSystemFont, "Inter", sans-serif';
      ctx.fillStyle = 'rgba(250, 246, 240, 0.64)';
      const stepLabel = st.step <= 3 ? `C O N T A C T   U S   •   S T E P   ${st.step}   O F   3` : 'C O N T A C T   U S   •   C O N F I R M E D';
      ctx.fillText(stepLabel, px, ry + 42);

      ctx.font = '400 21px Georgia, "Times New Roman", serif';
      ctx.fillStyle = '#FAF6F0';
      ctx.fillText(st.step <= 3 ? 'SEND AN ENQUIRY' : 'ENQUIRY RECEIVED', px, ry + 70);

      if (st.step === 1) {
        ctx.font = '600 8.5px -apple-system, BlinkMacSystemFont, "Inter", sans-serif';
        ctx.fillStyle = 'rgba(250, 246, 240, 0.72)';
        ctx.fillText('P R E F E R R E D   C O N T A C T   C H A N N E L', px, ry + 104);

        const channels: Array<'EMAIL' | 'PHONE' | 'WHATSAPP'> = ['EMAIL', 'PHONE', 'WHATSAPP'];
        const gap = 8, bw = (pw - gap * 2) / 3, bh = 36, by = ry + 118;
        channels.forEach((ch, idx) => {
          const bx = px + idx * (bw + gap);
          const active = st.channel === ch;
          const hovered = st.hoverEl === `ch-${ch.toLowerCase()}`;
          ctx.fillStyle = active ? '#26140D' : hovered ? 'rgba(250,246,240,0.16)' : 'rgba(250,246,240,0.08)';
          drawRoundedRect(ctx, bx, by, bw, bh, 5);
          ctx.fill();
          ctx.strokeStyle = active ? 'rgba(229,169,82,0.75)' : 'rgba(250,246,240,0.25)';
          ctx.stroke();
          ctx.font = '600 9px -apple-system, BlinkMacSystemFont, "Inter", sans-serif';
          ctx.fillStyle = active ? '#FAF6F0' : 'rgba(250,246,240,0.85)';
          const spaced = ch.split('').join(' ');
          ctx.fillText(spaced, bx + (bw - ctx.measureText(spaced).width) * 0.5, by + 21);
        });

        ctx.fillStyle = st.hoverEl === 'next' ? '#381E14' : '#26140D';
        drawRoundedRect(ctx, px, ry + 170, 68, 30, 15);
        ctx.fill();
        ctx.strokeStyle = 'rgba(229,169,82,0.45)';
        ctx.stroke();
        ctx.fillStyle = '#FAF6F0';
        const nt = 'N E X T';
        ctx.fillText(nt, px + (68 - ctx.measureText(nt).width) * 0.5, ry + 188);
      } else if (st.step === 2) {
        ctx.font = '600 8.5px -apple-system, BlinkMacSystemFont, "Inter", sans-serif';
        ctx.fillStyle = 'rgba(250,246,240,0.72)';
        ctx.fillText(`Y O U R   D E T A I L S   (${st.channel.split('').join(' ')})`, px, ry + 104);

        const bby = ry + 212;
        ctx.fillStyle = st.hoverEl === 'back' ? 'rgba(250,246,240,0.16)' : 'rgba(250,246,240,0.08)';
        drawRoundedRect(ctx, px, bby, 68, 30, 15);
        ctx.fill();
        ctx.strokeStyle = 'rgba(250,246,240,0.25)';
        ctx.stroke();
        ctx.fillStyle = '#FAF6F0';
        ctx.fillText('B A C K', px + 14, bby + 18);

        ctx.fillStyle = st.hoverEl === 'next' ? '#381E14' : '#26140D';
        drawRoundedRect(ctx, px + 78, bby, 68, 30, 15);
        ctx.fill();
        ctx.strokeStyle = 'rgba(229,169,82,0.45)';
        ctx.stroke();
        ctx.fillStyle = '#FAF6F0';
        ctx.fillText('N E X T', px + 93, bby + 18);
      } else if (st.step === 3) {
        ctx.font = '600 8.5px -apple-system, BlinkMacSystemFont, "Inter", sans-serif';
        ctx.fillStyle = 'rgba(250,246,240,0.72)';
        ctx.fillText('Y O U R   M E S S A G E   &   P A R T Y   S I Z E', px, ry + 104);

        const bby = ry + 212;
        ctx.fillStyle = st.hoverEl === 'back' ? 'rgba(250,246,240,0.16)' : 'rgba(250,246,240,0.08)';
        drawRoundedRect(ctx, px, bby, 68, 30, 15);
        ctx.fill();
        ctx.strokeStyle = 'rgba(250,246,240,0.25)';
        ctx.stroke();
        ctx.fillStyle = '#FAF6F0';
        ctx.fillText('B A C K', px + 14, bby + 18);

        ctx.fillStyle = st.hoverEl === 'next' ? '#381E14' : '#26140D';
        drawRoundedRect(ctx, px + 78, bby, 118, 30, 15);
        ctx.fill();
        ctx.strokeStyle = 'rgba(229,169,82,0.55)';
        ctx.stroke();
        ctx.fillStyle = '#FAF6F0';
        ctx.fillText('S E N D   E N Q U I R Y', px + 90, bby + 18);
      } else {
        ctx.font = '400 11.5px -apple-system, BlinkMacSystemFont, "Inter", sans-serif';
        ctx.fillStyle = 'rgba(250,246,240,0.86)';
        ctx.fillText(`Thank you. We will reach out via ${st.channel.toLowerCase()} shortly.`, px, ry + 112);

        const bby = ry + 150;
        ctx.fillStyle = st.hoverEl === 'next' ? '#381E14' : '#26140D';
        drawRoundedRect(ctx, px, bby, 120, 30, 15);
        ctx.fill();
        ctx.strokeStyle = 'rgba(229,169,82,0.45)';
        ctx.stroke();
        ctx.font = '600 8.5px -apple-system, BlinkMacSystemFont, "Inter", sans-serif';
        ctx.fillStyle = '#FAF6F0';
        ctx.fillText('S E N D   A N O T H E R', px + 14, bby + 18);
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

      const aspect = CARD_W / CARD_H;
      const cw = Math.min(W * 0.9, H * 0.84 * aspect);
      const ch = cw / aspect;
      const cx = (W - cw) * 0.5;
      const cy = (H - ch) * 0.48;
      cardRect = { x: cx, y: cy, w: cw, h: ch, r: cw * (20 / CARD_W) };
      setCardBox({ x: cx, y: cy, w: cw, h: ch });
    };

    const ro = new ResizeObserver(updateLayout);
    ro.observe(container);
    updateLayout();

    let lastPtr: { u: number; v: number } | null = null;
    const onMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const u = (e.clientX - rect.left - cardRect.x) / cardRect.w;
      const v = (e.clientY - rect.top - cardRect.y) / cardRect.h;
      if (u >= 0 && u <= 1 && v >= 0 && v <= 1) {
        if (lastPtr) {
          const du = u - lastPtr.u;
          const dv = v - lastPtr.v;
          const dist = Math.hypot(du, dv);
          if (dist > 0.001) {
            const steps = Math.min(6, Math.max(1, Math.ceil(dist / 0.02)));
            const amp = Math.min(0.036, Math.max(0.008, dist * 0.32));
            for (let i = 1; i <= steps; i++) {
              enqueueDrop(lastPtr.u + (du * i) / steps, lastPtr.v + (dv * i) / steps, 0.062, -amp);
            }
          }
        } else {
          enqueueDrop(u, v, 0.062, -0.018);
        }
        lastPtr = { u, v };
      } else {
        lastPtr = null;
      }
    };

    const onDown = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const u = (e.clientX - rect.left - cardRect.x) / cardRect.w;
      const v = (e.clientY - rect.top - cardRect.y) / cardRect.h;
      if (u >= 0 && u <= 1 && v >= 0 && v <= 1) {
        enqueueDrop(u, v, 0.048, -0.055);
      }
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerdown', onDown);

    // High opening water movement
    const openTime = performance.now();
    enqueueDrop(0.5, 0.48, 0.095, -0.26);
    enqueueDrop(0.35, 0.56, 0.075, 0.18);
    enqueueDrop(0.68, 0.42, 0.07, -0.16);

    const stepSimulation = (drops: number[][]) => {
      gl.bindFramebuffer(gl.FRAMEBUFFER, waveB.fbo);
      gl.viewport(0, 0, SIM_W, SIM_H);
      gl.useProgram(simProg);
      gl.bindVertexArray(vao);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, waveA.tex);
      gl.uniform1i(gl.getUniformLocation(simProg, 'u_prev'), 0);
      gl.uniform2f(gl.getUniformLocation(simProg, 'u_texel'), 1 / SIM_W, 1 / SIM_H);
      gl.uniform1f(gl.getUniformLocation(simProg, 'u_damping'), 0.988);
      gl.uniform1f(gl.getUniformLocation(simProg, 'u_speed'), 0.25);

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
      gl.uniform2f(gl.getUniformLocation(renderProg, 'u_waveTexel'), 1 / SIM_W, 1 / SIM_H);
      const openT = Math.min(1.0, (now - openTime) / 2400.0);
      gl.uniform1f(gl.getUniformLocation(renderProg, 'u_waveBoost'), 1.0 + 1.85 * Math.pow(1.0 - openT, 2.0));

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
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
    };
  }, [brandName, address, phone, email, hours, backgroundSrc]);

  const sx = cardBox.w / CARD_W;
  const sy = cardBox.h / CARD_H;
  const rx = 314, ry = 26, px = rx + 26, pw = 336 - 52;
  const gap = 8, bw = (pw - gap * 2) / 3;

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
    <div ref={containerRef} className={`relative w-full overflow-hidden bg-[#120c08] ${className}`} style={{ minHeight: 560 }}>
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
      <div
        className="absolute pointer-events-none z-10"
        style={{ left: cardBox.x, top: cardBox.y, width: cardBox.w, height: cardBox.h }}
      >
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Get directions on Google Maps"
          onMouseEnter={() => setHoverEl('directions')}
          onMouseLeave={() => setHoverEl(null)}
          className="absolute pointer-events-auto cursor-pointer"
          style={{ left: 34 * sx, top: 152 * sy, width: 240 * sx, height: 22 * sy }}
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
                  top: (ry + 118) * sy,
                  width: bw * sx,
                  height: 36 * sy,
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
              className="absolute pointer-events-auto rounded-md border border-[#faf6f0]/30 bg-[#faf6f0]/10 px-3 text-xs text-[#faf6f0] placeholder-[#faf6f0]/50 outline-none focus:border-[#e5a952]"
              style={{ left: px * sx, top: (ry + 118) * sy, width: pw * sx, height: 36 * sy }}
            />
            <input
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder={channel === 'EMAIL' ? 'you@example.com' : '+91 ...'}
              className="absolute pointer-events-auto rounded-md border border-[#faf6f0]/30 bg-[#faf6f0]/10 px-3 text-xs text-[#faf6f0] placeholder-[#faf6f0]/50 outline-none focus:border-[#e5a952]"
              style={{ left: px * sx, top: (ry + 164) * sy, width: pw * sx, height: 36 * sy }}
            />
          </>
        )}

        {step === 3 && (
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Date, party size, or special requests..."
            className="absolute pointer-events-auto resize-none rounded-md border border-[#faf6f0]/30 bg-[#faf6f0]/10 p-3 text-xs text-[#faf6f0] placeholder-[#faf6f0]/50 outline-none focus:border-[#e5a952]"
            style={{ left: px * sx, top: (ry + 118) * sy, width: pw * sx, height: 82 * sy }}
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
            style={{ left: px * sx, top: (ry + 212) * sy, width: 68 * sx, height: 30 * sy }}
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
            left: (step === 2 || step === 3 ? px + 78 : px) * sx,
            top: (step === 1 ? ry + 170 : step === 4 ? ry + 150 : ry + 212) * sy,
            width: (step === 3 ? 118 : step === 4 ? 120 : 68) * sx,
            height: 30 * sy,
          }}
        />
      </div>
    </div>
  );
}
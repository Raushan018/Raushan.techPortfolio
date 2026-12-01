// Surface samples from the LeePerrySmith model in the three.js examples.
export default function mountParticleFace(canvas, playback, onError) {
  const gl = canvas.getContext("webgl", {alpha: true, antialias: false});
  const context = gl ? null : canvas.getContext("2d");
  if ((!gl && !context) || typeof fetch === "undefined") return () => {};
  const controller = new AbortController();
  let frame,
    disposed = false,
    data,
    program,
    buffer;
  let elapsed = 0,
    previous = 0,
    width = 0,
    height = 0,
    ratio = 1;
  const pointer = {x: 0, y: 0, targetX: 0, targetY: 0};
  const uniforms = {};
  let faceCount = 0,
    eyeCount = 0,
    hornCount = 0;

  const vertex = `
    attribute vec3 aPosition;
    attribute vec3 aNormal;
    uniform float uTime, uAspect, uDpr, uStill, uFeature;
    uniform vec2 uPointer;
    varying float vLight, vAccent, vAlpha, vFeature;
    void main() {
      float yaw = -0.12 + sin(uTime * 0.26) * 0.18 + uPointer.x * 0.3;
      float pitch = uPointer.y * 0.12;
      mat3 ry = mat3(cos(yaw),0.,-sin(yaw), 0.,1.,0., sin(yaw),0.,cos(yaw));
      mat3 rx = mat3(1.,0.,0., 0.,cos(pitch),sin(pitch), 0.,-sin(pitch),cos(pitch));
      vec3 p = rx * ry * aPosition;
      vec3 n = rx * ry * aNormal;
      float seed = fract(sin(dot(aPosition.xy, vec2(127.1,311.7))) * 43758.5453);
      float assemble = (1. - smoothstep(0., 2.8, uTime)) * (1. - uStill);
      p.xy += vec2(sin(seed * 62.), cos(seed * 48.)) * assemble * 0.3;
      p += n * sin(uTime * 1.2 + aPosition.y * 12.) * 0.002 * (1. - uStill);
      gl_Position = vec4(p.x * 2.65 / uAspect, p.y * 2.65, -p.z, 3.0 - p.z);
      vLight = 0.18 + 0.82 * max(0., dot(n, normalize(vec3(-0.55,0.6,1.))));
      vAccent = smoothstep(0.25,0.95,n.x) * 0.5 + pow(1. - abs(n.z),3.) * 0.25;
      vAlpha = smoothstep(-0.15,0.2,n.z) * (0.5 + seed * 0.5);
      vFeature = uFeature;
      if (uFeature > 0.5) vAlpha = 0.8;
      gl_PointSize = uDpr * (0.7 + vLight * 0.4 + seed * 0.25);
      if (uFeature > 0.5 && uFeature < 1.5) gl_PointSize = uDpr * (1.8 + seed * 0.8);
    }
  `;
  const fragment = `
    precision mediump float;
    varying float vLight, vAccent, vAlpha, vFeature;
    void main() {
      float d = length(gl_PointCoord - vec2(0.5));
      if (d > 0.5 || vAlpha < 0.03) discard;
      vec3 color = mix(vec3(0.2,0.72,0.5), vec3(0.65,1.,0.65), vAccent);
      float light = vLight;
      if (vFeature > 0.5) {
        color = vFeature < 1.5 ? vec3(1.,0.12,0.22) : vec3(0.8,0.25,0.35);
        light = vFeature < 1.5 ? 1. : 0.7;
      }
      gl_FragColor = vec4(color * light, (1. - smoothstep(0.25,0.5,d)) * vAlpha);
    }
  `;

  function shader(type, source) {
    const result = gl.createShader(type);
    gl.shaderSource(result, source);
    gl.compileShader(result);
    if (!gl.getShaderParameter(result, gl.COMPILE_STATUS)) {
      const message = gl.getShaderInfoLog(result);
      gl.deleteShader(result);
      throw new Error(message);
    }
    return result;
  }

  function resize() {
    const bounds = canvas.getBoundingClientRect();
    width = bounds.width;
    height = bounds.height;
    ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, Math.round(width * ratio));
    canvas.height = Math.max(1, Math.round(height * ratio));
    if (gl) gl.viewport(0, 0, canvas.width, canvas.height);
  }

  function draw(now) {
    if (disposed) return;
    frame = requestAnimationFrame(draw);
    if (!width || !height) {
      resize();
      previous = now;
      return;
    }
    const {paused, reducedMotion} = playback.current;
    if (!document.hidden && !paused && !reducedMotion)
      elapsed += Math.min((now - (previous || now)) / 1000, 0.05);
    previous = now;
    pointer.x += (pointer.targetX - pointer.x) * 0.04;
    pointer.y += (pointer.targetY - pointer.y) * 0.04;
    if (gl) {
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform1f(uniforms.uTime, reducedMotion ? 4 : elapsed);
      gl.uniform1f(uniforms.uStill, reducedMotion ? 1 : 0);
      gl.uniform1f(uniforms.uAspect, width / height);
      gl.uniform1f(uniforms.uDpr, ratio);
      gl.uniform2f(
        uniforms.uPointer,
        paused || reducedMotion ? 0 : pointer.x,
        paused || reducedMotion ? 0 : pointer.y
      );
      gl.uniform1f(uniforms.uFeature, 0);
      gl.drawArrays(
        gl.POINTS,
        0,
        width < 480 ? Math.min(faceCount, 17000) : faceCount
      );
      gl.uniform1f(uniforms.uFeature, 1);
      gl.drawArrays(gl.POINTS, faceCount, eyeCount);
      gl.uniform1f(uniforms.uFeature, 2);
      gl.drawArrays(gl.POINTS, faceCount + eyeCount, hornCount);
    } else {
      context.clearRect(0, 0, canvas.width, canvas.height);
      const yaw = reducedMotion ? 0 : -0.12 + Math.sin(elapsed * 0.26) * 0.18;
      const scale = canvas.height * 0.44;
      for (let i = 0; i < data.length; i += 6) {
        if (data[i + 5] < 0) continue;
        const x = data[i] / 32767,
          y = data[i + 1] / 32767,
          z = data[i + 2] / 32767;
        const light = Math.max(0.18, data[i + 5] / 32767);
        const feature = i / 6 >= faceCount;
        context.fillStyle = feature
          ? "rgba(255,50,75,0.8)"
          : `rgba(80,210,135,${light * 0.8})`;
        context.fillRect(
          canvas.width / 2 + (x * Math.cos(yaw) + z * Math.sin(yaw)) * scale,
          canvas.height / 2 - y * scale,
          ratio,
          ratio
        );
      }
    }
  }

  function move(event) {
    const rect = canvas.getBoundingClientRect();
    pointer.targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    pointer.targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
  }
  function leave() {
    pointer.targetX = 0;
    pointer.targetY = 0;
  }
  const observer =
    typeof ResizeObserver === "undefined" ? null : new ResizeObserver(resize);
  observer?.observe(canvas);
  window.addEventListener("resize", resize);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerleave", leave);

  fetch(`${process.env.PUBLIC_URL}/face-particles.bin`, {
    signal: controller.signal
  })
    .then(response => {
      if (!response.ok) throw new Error("Portrait unavailable");
      return response.arrayBuffer();
    })
    .then(bytes => {
      if (disposed) return;
      data = new Int16Array(bytes);
      // Fewer face samples leave clear space between dots. Eye slits and horns
      // are in the same 3D coordinate system, so they rotate with the portrait.
      faceCount = Math.min(data.length / 6, 26000);
      const details = [];
      const random = seed => {
        const value = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
        return value - Math.floor(value);
      };
      const add = (x, y, z, nx, ny, nz) =>
        details.push(
          ...[x, y, z, nx, ny, nz].map(value =>
            Math.round(Math.max(-1, Math.min(1, value)) * 32767)
          )
        );
      for (const side of [-1, 1]) {
        for (let i = 0; i < 130; i++) {
          const u = random(i + 1) * 2 - 1;
          const v = random(i + 401) * 2 - 1;
          const x = side * 0.16 + u * 0.075;
          const y =
            0.36 + (Math.abs(x) - 0.16) * 0.28 + v * 0.012 * (1 - u * u);
          add(x, y, 0.455 - Math.abs(u) * 0.012, 0, 0, 1);
        }
      }
      eyeCount = details.length / 6;
      for (const side of [-1, 1]) {
        for (let i = 0; i < 520; i++) {
          const t = random(i + 801),
            angle = random(i + 1401) * Math.PI * 2;
          const radius = 0.065 * Math.pow(1 - t, 0.8);
          add(
            side * (0.3 + 0.19 * t) + Math.cos(angle) * radius,
            0.64 + 0.36 * t,
            0.06 + Math.sin(angle) * radius,
            Math.cos(angle),
            0.3,
            Math.sin(angle)
          );
        }
      }
      hornCount = details.length / 6 - eyeCount;
      const particles = new Int16Array(faceCount * 6 + details.length);
      particles.set(data.subarray(0, faceCount * 6));
      particles.set(details, faceCount * 6);
      data = particles;
      if (gl) {
        program = gl.createProgram();
        const vs = shader(gl.VERTEX_SHADER, vertex),
          fs = shader(gl.FRAGMENT_SHADER, fragment);
        gl.attachShader(program, vs);
        gl.attachShader(program, fs);
        gl.linkProgram(program);
        gl.deleteShader(vs);
        gl.deleteShader(fs);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS))
          throw new Error(gl.getProgramInfoLog(program));
        gl.useProgram(program);
        buffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
        ["aPosition", "aNormal"].forEach((name, index) => {
          const location = gl.getAttribLocation(program, name);
          gl.enableVertexAttribArray(location);
          gl.vertexAttribPointer(location, 3, gl.SHORT, true, 12, index * 6);
        });
        ["uTime", "uStill", "uAspect", "uDpr", "uPointer", "uFeature"].forEach(
          name => {
            uniforms[name] = gl.getUniformLocation(program, name);
          }
        );
        gl.clearColor(0, 0, 0, 0);
        gl.enable(gl.DEPTH_TEST);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
      }
      resize();
      frame = requestAnimationFrame(draw);
    })
    .catch(error => {
      if (error.name !== "AbortError" && !disposed) onError();
    });

  return () => {
    disposed = true;
    controller.abort();
    cancelAnimationFrame(frame);
    observer?.disconnect();
    window.removeEventListener("resize", resize);
    canvas.removeEventListener("pointermove", move);
    canvas.removeEventListener("pointerleave", leave);
    if (gl) {
      if (buffer) gl.deleteBuffer(buffer);
      if (program) gl.deleteProgram(program);
    }
  };
}

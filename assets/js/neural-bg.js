/**
 * Ambient Neural Network background adapted from Tacit Sonic Studio's
 * NeuralPlasmaCanvas (idle heartbeat + slow orbit, no audio reactivity).
 */
(function () {
  "use strict";

  var THREE_CDN = "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js";

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      if (window.THREE) return resolve(window.THREE);
      var s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.onload = function () { resolve(window.THREE); };
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  var BACKDROP_VERT = [
    "varying vec2 vUv;",
    "void main() {",
    "  vUv = position.xy * 0.5 + 0.5;",
    "  gl_Position = vec4(position.xy, 0.9999, 1.0);",
    "}"
  ].join("\n");

  var BACKDROP_FRAG = [
    "precision highp float;",
    "varying vec2 vUv;",
    "uniform float uAspect;",
    "void main() {",
    "  vec2 delta = vUv - vec2(0.5, 0.52);",
    "  delta.x *= uAspect;",
    "  float maxR = length(vec2(0.5 * uAspect, 0.52));",
    "  float d = clamp(length(delta) / max(0.001, maxR), 0.0, 1.0);",
    "  vec3 cCenter = vec3(0.220, 0.125, 0.140);",
    "  vec3 cMid    = vec3(0.098, 0.056, 0.068);",
    "  vec3 cEdge   = vec3(0.036, 0.022, 0.028);",
    "  vec3 col = d < 0.52",
    "    ? mix(cCenter, cMid, smoothstep(0.0, 0.52, d))",
    "    : mix(cMid, cEdge, smoothstep(0.52, 1.0, d));",
    "  gl_FragColor = vec4(col, 1.0);",
    "}"
  ].join("\n");

  var CONFOCAL_VERT = [
    "attribute vec4 aInfo;",
    "attribute vec3 aColor;",
    "attribute vec3 aNormal;",
    "varying vec3 vColor;",
    "varying float vAlpha;",
    "varying float vBokeh;",
    "uniform float uTime;",
    "uniform float uPulseFronts[4];",
    "uniform float uPulseAmps[4];",
    "uniform float uBeatPulse;",
    "uniform float uPixelRatio;",
    "void main() {",
    "  float pathDist = aInfo.x;",
    "  float baseSize = aInfo.y;",
    "  float branchGroup = aInfo.z;",
    "  float isPearl = aInfo.w;",
    "  float spike = 0.0;",
    "  for (int i = 0; i < 4; i++) {",
    "    float front = uPulseFronts[i];",
    "    float amp = uPulseAmps[i];",
    "    if (amp > 0.005) {",
    "      float localFront = front * (0.92 + 0.16 * fract(branchGroup * 0.37));",
    "      float d = (pathDist - localFront) * 7.2;",
    "      spike += exp(-d * d) * amp;",
    "    }",
    "  }",
    "  float somaFlash = exp(-pathDist * 7.0) * (0.24 + uBeatPulse * 0.82);",
    "  float totalExcite = clamp(spike + somaFlash, 0.0, 1.65);",
    "  vec4 mvPos = modelViewMatrix * vec4(position, 1.0);",
    "  float depth = max(0.35, -mvPos.z);",
    "  vec3 viewN = normalize(normalMatrix * aNormal);",
    "  vec3 viewDir = normalize(-mvPos.xyz);",
    "  float facing = abs(dot(viewN, viewDir));",
    "  float rimScatter = mix(pow(1.0 - facing, 1.65), 1.0, clamp(pathDist * 2.1, 0.0, 1.0));",
    "  float somaAtten = mix(0.22 + 0.78 * rimScatter, 1.0, smoothstep(0.0, 0.22, pathDist));",
    "  float focalErr = abs(depth - 3.25);",
    "  vBokeh = clamp(focalErr * 0.44, 0.0, 1.0);",
    "  float microTwinkle = 0.90 + 0.10 * sin(uTime * 2.0 + pathDist * 38.0 + branchGroup * 9.0);",
    "  float dofSpread = 1.0 + vBokeh * 2.25;",
    "  float ptSize = baseSize * dofSpread * (1.0 + totalExcite * 0.42 + isPearl * 0.36) * (310.0 * uPixelRatio / depth);",
    "  gl_PointSize = clamp(ptSize, 1.25 * uPixelRatio, 38.0 * uPixelRatio);",
    "  vec3 flashCol = vec3(1.0, 0.96, 0.90);",
    "  vec3 baseTinted = mix(aColor * 1.10, aColor * 1.68, rimScatter);",
    "  vColor = mix(baseTinted * microTwinkle, flashCol, clamp(totalExcite * 0.62, 0.0, 1.0));",
    "  float dofAtten = 1.0 / (1.0 + vBokeh * 1.9);",
    "  float rawAlpha = mix(0.50, 0.86, isPearl) * somaAtten + totalExcite * 0.64 * (0.38 + 0.62 * somaAtten);",
    "  vAlpha = clamp(rawAlpha * dofAtten, 0.0, 0.98);",
    "  gl_Position = projectionMatrix * mvPos;",
    "}"
  ].join("\n");

  var CONFOCAL_FRAG = [
    "precision highp float;",
    "varying vec3 vColor;",
    "varying float vAlpha;",
    "varying float vBokeh;",
    "void main() {",
    "  vec2 uv = gl_PointCoord - vec2(0.5);",
    "  float r = length(uv);",
    "  if (r > 0.5) discard;",
    "  float sharpGrain = exp(-r * r * 10.5);",
    "  float bokehDisc = smoothstep(0.5, 0.32, r) * (0.62 + 0.38 * smoothstep(0.14, 0.40, r));",
    "  float shape = mix(sharpGrain, bokehDisc, vBokeh);",
    "  gl_FragColor = vec4(vColor, shape * vAlpha);",
    "}"
  ].join("\n");

  function buildNeuronGeometry(THREE) {
    var rng = mulberry32(9021042);
    var positions = [];
    var normals = [];
    var colors = [];
    var infos = [];

    function addPt(x, y, z, nx, ny, nz, r, g, b, pathDist, size, branchGroup, isPearl) {
      positions.push(x, y, z);
      normals.push(nx, ny, nz);
      colors.push(r, g, b);
      infos.push(pathDist, size, branchGroup, isPearl);
    }

    var somaChampagne = [0.90, 0.71, 0.64];
    var goldDendrite = [0.93, 0.76, 0.62];
    var pearlHighlight = [1.0, 0.92, 0.85];
    var distalAmber = [0.80, 0.50, 0.36];

    // Lighter density than Sonic Studio for site-wide ambient use
    var densityScale = 0.42;
    var trunkCount = 9;
    var somaRadius = 0.42;
    var center = { x: 0, y: 0, z: 0 };
    var isHero = true;
    var groupOffset = 0;

    var trunkDirs = [];
    var t, phi, theta, dir;
    for (t = 0; t < trunkCount; t++) {
      phi = Math.acos(1 - (2 * (t + 0.5)) / trunkCount) + (rng() - 0.5) * 0.28;
      theta = t * 2.399963 + groupOffset + (rng() - 0.5) * 0.32;
      dir = {
        x: Math.sin(phi) * Math.cos(theta),
        y: Math.sin(phi) * Math.sin(theta),
        z: Math.cos(phi) * 0.58
      };
      var len = Math.sqrt(dir.x * dir.x + dir.y * dir.y + dir.z * dir.z) || 1;
      dir.x /= len; dir.y /= len; dir.z /= len;
      trunkDirs.push(dir);
    }

    var somaPts = Math.floor(9000 * densityScale);
    var i, u, v, hillock, closestTrunk, maxDot, d, organicIrreg, shellFactor, r, px, py, pz;
    var dirV = { x: 0, y: 0, z: 0 };
    for (i = 0; i < somaPts; i++) {
      u = rng();
      v = rng();
      theta = 2 * Math.PI * u;
      phi = Math.acos(2 * v - 1);
      dirV.x = Math.sin(phi) * Math.cos(theta);
      dirV.y = Math.sin(phi) * Math.sin(theta);
      dirV.z = Math.cos(phi);
      hillock = 0;
      closestTrunk = 0;
      maxDot = -1;
      for (t = 0; t < trunkDirs.length; t++) {
        d = Math.max(0, dirV.x * trunkDirs[t].x + dirV.y * trunkDirs[t].y + dirV.z * trunkDirs[t].z);
        if (d > maxDot) { maxDot = d; closestTrunk = t; }
        hillock += Math.pow(d, 5.4) * 0.92;
      }
      organicIrreg = 1 + 0.06 * Math.sin(dirV.x * 5.0 + 1.2) * Math.cos(dirV.y * 4.4) + 0.05 * Math.sin(dirV.z * 6.1);
      shellFactor = rng() < 0.9 ? 0.93 + rng() * 0.09 : 0.45 + rng() * 0.42;
      r = somaRadius * (organicIrreg + hillock) * shellFactor;
      px = center.x + dirV.x * r;
      py = center.y + dirV.y * r;
      pz = center.z + dirV.z * r;
      var isMembraneSparkle = rng() > 0.92 ? 1 : 0;
      var col = isMembraneSparkle ? pearlHighlight : somaChampagne;
      addPt(px, py, pz, dirV.x, dirV.y, dirV.z, col[0], col[1], col[2], Math.min(0.18, hillock * 0.16), isMembraneSparkle ? 0.02 : 0.012, groupOffset + closestTrunk, isMembraneSparkle * 0.65);
    }

    function catmullPoint(pts, uu, out) {
      var n = pts.length - 1;
      var scaled = uu * n;
      var i0 = Math.floor(scaled);
      var f = scaled - i0;
      var p0 = pts[Math.max(0, i0 - 1)];
      var p1 = pts[i0];
      var p2 = pts[Math.min(n, i0 + 1)];
      var p3 = pts[Math.min(n, i0 + 2)];
      var f2 = f * f, f3 = f2 * f;
      out.x = 0.5 * ((2 * p1.x) + (-p0.x + p2.x) * f + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * f2 + (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * f3);
      out.y = 0.5 * ((2 * p1.y) + (-p0.y + p2.y) * f + (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * f2 + (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * f3);
      out.z = 0.5 * ((2 * p1.z) + (-p0.z + p2.z) * f + (2 * p0.z - 5 * p1.z + 4 * p2.z - p3.z) * f2 + (-p0.z + 3 * p1.z - 3 * p2.z + p3.z) * f3);
    }

    function populateCurve(pts, rStart, rEnd, pDistStart, pDistEnd, count, bGroup, pearlEvery) {
      var pt = { x: 0, y: 0, z: 0 };
      var pt2 = { x: 0, y: 0, z: 0 };
      for (var ci = 0; ci < count; ci++) {
        var cu = rng();
        catmullPoint(pts, cu, pt);
        catmullPoint(pts, Math.min(1, cu + 0.02), pt2);
        var tx = pt2.x - pt.x, ty = pt2.y - pt.y, tz = pt2.z - pt.z;
        var tl = Math.sqrt(tx * tx + ty * ty + tz * tz) || 1;
        tx /= tl; ty /= tl; tz /= tl;
        var nx = -ty, ny = tx, nz = 0;
        var nl = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
        nx /= nl; ny /= nl;
        var bx = ty * nz - tz * ny;
        var by = tz * nx - tx * nz;
        var bz = tx * ny - ty * nx;
        var bl = Math.sqrt(bx * bx + by * by + bz * bz) || 1;
        bx /= bl; by /= bl; bz /= bl;
        var tubeR = rStart * Math.pow(rEnd / Math.max(1e-4, rStart), Math.pow(cu, 0.72));
        var ang = rng() * Math.PI * 2;
        var cosA = Math.cos(ang), sinA = Math.sin(ang);
        var nnx = cosA * nx + sinA * bx;
        var nny = cosA * ny + sinA * by;
        var nnz = cosA * nz + sinA * bz;
        var radialShell = tubeR * (0.85 + rng() * 0.22);
        var globalDist = pDistStart + (pDistEnd - pDistStart) * cu;
        var mixU = Math.min(1, globalDist);
        addPt(
          center.x + pt.x + nnx * radialShell,
          center.y + pt.y + nny * radialShell,
          center.z + pt.z + nnz * radialShell,
          nnx, nny, nnz,
          goldDendrite[0] * (1 - mixU) + distalAmber[0] * mixU,
          goldDendrite[1] * (1 - mixU) + distalAmber[1] * mixU,
          goldDendrite[2] * (1 - mixU) + distalAmber[2] * mixU,
          globalDist, 0.0115 + (1 - mixU) * 0.0045, bGroup, 0
        );
      }
      for (var p = 1; p <= pearlEvery; p++) {
        var pu = Math.min(0.97, (p - 0.35 + rng() * 0.5) / pearlEvery);
        catmullPoint(pts, pu, pt);
        var gDist = pDistStart + (pDistEnd - pDistStart) * pu;
        for (var sd = 0; sd < 8; sd++) {
          var spread = 0.0085 * (1 - pu * 0.45);
          addPt(
            center.x + pt.x + (rng() - 0.5) * spread,
            center.y + pt.y + (rng() - 0.5) * spread,
            center.z + pt.z + (rng() - 0.5) * spread,
            0, 0, 1,
            pearlHighlight[0], pearlHighlight[1], pearlHighlight[2],
            gDist, sd === 0 ? 0.034 : 0.016, bGroup, 1.0
          );
        }
      }
    }

    for (t = 0; t < trunkDirs.length; t++) {
      dir = trunkDirs[t];
      var length = 1.55 + rng() * 0.95;
      var perpA = { x: -dir.y, y: dir.x, z: dir.z * 0.25 };
      var pl = Math.sqrt(perpA.x * perpA.x + perpA.y * perpA.y + perpA.z * perpA.z) || 1;
      perpA.x /= pl; perpA.y /= pl; perpA.z /= pl;
      var perpB = {
        x: dir.y * perpA.z - dir.z * perpA.y,
        y: dir.z * perpA.x - dir.x * perpA.z,
        z: dir.x * perpA.y - dir.y * perpA.x
      };
      var pts = [];
      for (var k = 0; k < 5; k++) {
        var kk = k / 4;
        var wobble = 0.12 * Math.sin(kk * 4.2 + t);
        pts.push({
          x: dir.x * length * kk + perpA.x * wobble + perpB.x * wobble * 0.6,
          y: dir.y * length * kk + perpA.y * wobble + perpB.y * wobble * 0.6,
          z: dir.z * length * kk + perpA.z * wobble + perpB.z * wobble * 0.6
        });
      }
      populateCurve(pts, 0.055, 0.012, 0.08, 0.72, Math.floor(420 * densityScale), groupOffset + t, 5);

      // one sub-branch
      var branchU = 0.45 + rng() * 0.25;
      var bPts = [];
      var bDir = {
        x: dir.x * 0.4 + perpA.x * (0.6 + rng() * 0.4),
        y: dir.y * 0.4 + perpA.y * (0.6 + rng() * 0.4),
        z: dir.z * 0.4 + perpB.z * (0.5 + rng() * 0.3)
      };
      var bLen = 0.55 + rng() * 0.35;
      var base = pts[Math.floor(branchU * (pts.length - 1))];
      for (k = 0; k < 4; k++) {
        var bk = k / 3;
        bPts.push({
          x: base.x + bDir.x * bLen * bk,
          y: base.y + bDir.y * bLen * bk,
          z: base.z + bDir.z * bLen * bk
        });
      }
      populateCurve(bPts, 0.02, 0.006, 0.45, 0.95, Math.floor(180 * densityScale), groupOffset + t + 20, 3);
    }

    // sparse ambient dust
    for (i = 0; i < 180; i++) {
      addPt(
        (rng() - 0.5) * 3.4,
        (rng() - 0.5) * 3.6,
        (rng() - 0.5) * 2.2,
        0, 0, 1,
        0.86, 0.66, 0.52,
        rng(), 0.014 + rng() * 0.02, i % 12, rng() > 0.82 ? 1 : 0
      );
    }

    var geom = new THREE.BufferGeometry();
    geom.setAttribute("position", new THREE.BufferAttribute(new Float32Array(positions), 3));
    geom.setAttribute("aNormal", new THREE.BufferAttribute(new Float32Array(normals), 3));
    geom.setAttribute("aColor", new THREE.BufferAttribute(new Float32Array(colors), 3));
    geom.setAttribute("aInfo", new THREE.BufferAttribute(new Float32Array(infos), 4));
    return geom;
  }

  function init(THREE) {
    var host = document.getElementById("neural-bg");
    if (!host) return;

    var renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    host.appendChild(renderer.domElement);

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(40, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 40);
    camera.position.set(0.04, 0.03, 3.15);

    var backdropMat = new THREE.ShaderMaterial({
      uniforms: { uAspect: { value: window.innerWidth / Math.max(1, window.innerHeight) } },
      vertexShader: BACKDROP_VERT,
      fragmentShader: BACKDROP_FRAG,
      depthTest: false,
      depthWrite: false
    });
    var backdrop = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), backdropMat);
    backdrop.renderOrder = -1000;
    backdrop.frustumCulled = false;
    scene.add(backdrop);

    var pulseFronts = new Float32Array(4);
    pulseFronts.fill(2.0);
    var pulseAmps = new Float32Array(4);
    pulseAmps.fill(0.0);
    var pulseSlot = 0;
    var idleTimer = 0;
    var clock = 0;

    var material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPulseFronts: { value: pulseFronts },
        uPulseAmps: { value: pulseAmps },
        uBeatPulse: { value: 0.18 },
        uPixelRatio: { value: renderer.getPixelRatio() }
      },
      vertexShader: CONFOCAL_VERT,
      fragmentShader: CONFOCAL_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    var geom = buildNeuronGeometry(THREE);
    var points = new THREE.Points(geom, material);
    var group = new THREE.Group();
    group.add(points);
    scene.add(group);

    // seed first pulse
    pulseFronts[0] = 0.0;
    pulseAmps[0] = 0.78;

    var last = performance.now();
    var staticMode = host.getAttribute("data-static") === "true";
    var reduced = staticMode || (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    // Freeze a flattering mid-pulse pose for static / reduced-motion pages.
    if (staticMode) {
      clock = 1.35;
      pulseFronts[0] = 0.42;
      pulseAmps[0] = 0.55;
      material.uniforms.uTime.value = clock;
      material.uniforms.uBeatPulse.value = 0.28;
      group.rotation.y = clock * 0.12;
      group.rotation.x = Math.sin(clock * 0.22) * 0.11;
      group.rotation.z = Math.cos(clock * 0.16) * 0.04;
    }

    function onResize() {
      var w = window.innerWidth;
      var h = Math.max(1, window.innerHeight);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      backdropMat.uniforms.uAspect.value = w / h;
      material.uniforms.uPixelRatio.value = renderer.getPixelRatio();
      if (staticMode) renderer.render(scene, camera);
    }
    window.addEventListener("resize", onResize);

    if (staticMode) {
      renderer.render(scene, camera);
      return;
    }

    function frame(now) {
      requestAnimationFrame(frame);
      var delta = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (reduced) {
        renderer.render(scene, camera);
        return;
      }
      clock += delta;
      idleTimer += delta;
      if (idleTimer > 2.2) {
        idleTimer = 0;
        var slot = pulseSlot % 4;
        pulseSlot++;
        pulseFronts[slot] = 0.0;
        pulseAmps[slot] = 0.68;
      }
      for (var i = 0; i < 4; i++) {
        if (pulseAmps[i] > 0.002) {
          pulseFronts[i] += delta * 0.95;
          pulseAmps[i] *= Math.pow(0.28, delta);
        }
      }
      material.uniforms.uTime.value = clock;
      material.uniforms.uBeatPulse.value = Math.max(0.18, pulseAmps[0] * 0.38);
      group.rotation.y = clock * 0.12;
      group.rotation.x = Math.sin(clock * 0.22) * 0.11;
      group.rotation.z = Math.cos(clock * 0.16) * 0.04;
      renderer.render(scene, camera);
    }
    requestAnimationFrame(frame);
  }

  // Static pages (e.g. dataset catalog): CSS backdrop only — no Three.js / WebGL.
  var host = document.getElementById("neural-bg");
  if (host && host.getAttribute("data-static") === "true") {
    host.classList.add("is-static-bg");
    return;
  }

  loadScript(THREE_CDN).then(init).catch(function (err) {
    console.warn("Neural background failed to load", err);
  });
})();

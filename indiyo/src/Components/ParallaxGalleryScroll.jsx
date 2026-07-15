import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * ParallaxGalleryScroll
 * Self-contained React port of a Three.js parallax image scroller.
 * Drag (mouse/touch), swipe, or scroll (wheel/trackpad) to scrub through
 * depth-layered image sprites.
 *
 * Loading strategy: the scene renders immediately using solid-color
 * placeholder tiles (drawn synchronously, no network wait). All entries in
 * IMAGE_PATHS load in the background, and once the whole batch has settled
 * (loaded or failed), every placeholder gets swapped for a real photo in
 * one evenly-distributed pass. There is no loading screen and no blocking
 * wait — add as many or as few paths to IMAGE_PATHS as you want.
 */

const DEPTH_LAYERS = 5;
const IMAGES_PER_LAYER = 10;
const MAX_WIDTH = 160;
const MAX_HEIGHT = 160;

const LAYER_CONFIG = [
  { scale: 1.5, speed: 90, opacity: 1.0 },
  { scale: 1.0, speed: 40, opacity: 0.85 },
  { scale: 0.8, speed: 30, opacity: 0.7 },
  { scale: 0.6, speed: 20, opacity: 0.55 },
  { scale: 0.5, speed: 15, opacity: 0.4 },
];

const IMAGE_PATHS = [
  "/public/artistPics/colorIndi.jpeg",
  "/public/artistPics/tooHot.jpeg",
  "/public/artistPics/tooHot.jpeg",
  "/public/artistPics/a.jpg",
  "/public/artistPics/b.jpg",
];

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

export default function ParallaxGalleryScroll() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let layers = [];
    const textures = [];
    let lastTime = 0;
    let dragActive = false;
    let lastX = 0;
    let dragVelocity = 0;
    let speedFactor = 1;
    let camera;
    let rafId = null;
    let disposed = false;

    const scene = new THREE.Scene();
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // Cheap, synchronous, cycles through a small palette so placeholder
    // tiles still look varied before real photos arrive.
    const PLACEHOLDER_COLORS = [
      "#4a6572",
      "#344955",
      "#232f34",
      "#1c2529",
      "#0f1518",
      "#5c4a72",
      "#2f4955",
    ];
    function fallbackTexture(seedIndex) {
      const c = document.createElement("canvas");
      c.width = MAX_WIDTH;
      c.height = MAX_HEIGHT;
      const ctx = c.getContext("2d");
      ctx.fillStyle = PLACEHOLDER_COLORS[seedIndex % PLACEHOLDER_COLORS.length];
      ctx.fillRect(0, 0, c.width, c.height);
      return new THREE.CanvasTexture(c);
    }

    for (let l = 0; l < DEPTH_LAYERS; l++) layers[l] = [];

    function sizeFromTexture(tex, cfgScale, sizeVar) {
      const image = tex.image;
      let width = MAX_WIDTH;
      let height = MAX_HEIGHT;
      if (image && image.width && image.height) {
        const ratio = image.width / image.height;
        if (ratio > 1) {
          width = MAX_WIDTH;
          height = MAX_WIDTH / ratio;
        } else {
          height = MAX_HEIGHT;
          width = MAX_HEIGHT * ratio;
        }
      }
      return { w: width * cfgScale * sizeVar, h: height * cfgScale * sizeVar };
    }

    function resize() {
      const w = container.clientWidth;
      const h = container.clientHeight;
      renderer.setSize(w, h);
      if (!camera) {
        camera = new THREE.OrthographicCamera(0, w, h, 0, -1000, 1000);
        camera.position.z = 10;
      } else {
        camera.right = w;
        camera.top = h;
        camera.updateProjectionMatrix();
      }
      for (const layer of layers) {
        if (!layer) continue;
        for (const s of layer) {
          scene.remove(s);
          // Textures may be shared across many sprites — only dispose the
          // sprite's own material here, never its (possibly shared) map.
          s.material.dispose();
          s.geometry.dispose();
        }
      }
      layers = [];
      for (let l = 0; l < DEPTH_LAYERS; l++) layers[l] = [];
      fillViewport();
    }

    function addSprite(layerIndex, startX) {
      const cfg = LAYER_CONFIG[layerIndex];
      const usingPlaceholder = textures.length === 0;
      const texture = usingPlaceholder
        ? fallbackTexture(layerIndex + layers[layerIndex].length)
        : textures[Math.floor(Math.random() * textures.length)];
      const mat = new THREE.SpriteMaterial({
        map: texture,
        transparent: true,
        opacity: cfg.opacity,
      });
      const sprite = new THREE.Sprite(mat);
      const sizeVar = rand(0.85, 1.15);
      const { w, h } = sizeFromTexture(texture, cfg.scale, sizeVar);
      const spacing = w * rand(0.5, 0.9);
      sprite.scale.set(w, h, 1);
      sprite.position.set(
        startX + w / 2 + spacing,
        rand(h / 2, container.clientHeight - h / 2),
        -layerIndex * 50,
      );
      const speedVariation = rand(0.45, 1.15);
      sprite.userData = {
        speed: cfg.speed * speedVariation,
        width: w,
        height: h,
        seed: rand(0, 1000),
        baseY: sprite.position.y,
        opacity: cfg.opacity,
        cfgScale: cfg.scale,
        sizeVar,
        isPlaceholder: usingPlaceholder,
      };
      layers[layerIndex].push(sprite);
      scene.add(sprite);
      return sprite;
    }

    // As real textures finish loading, swap them into any sprite that's
    // still showing a placeholder tile — no reload, no pop, just an
    // in-place texture + size update.
    function refreshPlaceholders() {
      if (textures.length === 0) return;
      for (const sprites of layers) {
        if (!sprites) continue;
        for (const s of sprites) {
          const ud = s.userData;
          if (!ud.isPlaceholder) continue;
          const tex = textures[Math.floor(Math.random() * textures.length)];
          s.material.map = tex;
          s.material.needsUpdate = true;
          const { w, h } = sizeFromTexture(tex, ud.cfgScale, ud.sizeVar);
          s.scale.set(w, h, 1);
          ud.width = w;
          ud.height = h;
          ud.isPlaceholder = false;
        }
      }
    }

    function cleanupSprites() {
      const w = container.clientWidth;
      const bufferZone = w * 0.5;
      for (let l = 0; l < DEPTH_LAYERS; l++) {
        if (!layers[l] || layers[l].length === 0) continue;
        const sprites = layers[l];
        const maxSprites = IMAGES_PER_LAYER + 3;
        if (sprites.length > maxSprites) {
          for (let i = sprites.length - 1; i >= 0; i--) {
            const s = sprites[i];
            const ud = s.userData;
            let shouldRemove = false;
            if (speedFactor > 0) {
              shouldRemove = s.position.x - ud.width / 2 > w + bufferZone;
            } else if (speedFactor < 0) {
              shouldRemove = s.position.x + ud.width / 2 < -bufferZone;
            }
            if (shouldRemove) {
              scene.remove(s);
              // Shared texture maps aren't disposed per-sprite.
              s.material.dispose();
              sprites.splice(i, 1);
              if (sprites.length <= maxSprites) break;
            }
          }
        }
      }
    }

    function fillViewport() {
      const w = container.clientWidth;
      for (let l = 0; l < DEPTH_LAYERS; l++) {
        let sprites = layers[l];
        if (!sprites) continue;
        let rightMost =
          sprites.length > 0
            ? Math.max(
                ...sprites.map((s) => s.position.x + s.userData.width / 2),
              )
            : -container.clientWidth * 1.2;
        while (rightMost < w) {
          addSprite(l, rightMost);
          sprites = layers[l];
          rightMost = Math.max(
            ...sprites.map((s) => s.position.x + s.userData.width / 2),
          );
        }
      }
    }

    function animate() {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min(40, now - lastTime) / 1000;
      lastTime = now;
      const w = container.clientWidth;

      // Drag/scroll momentum decays each frame. Speed magnitude tracks how
      // fast the drag/scroll was, easing back to a gentle ambient drift
      // once momentum settles instead of freezing at a stray value.
      dragVelocity *= 0.9;
      if (dragActive || Math.abs(dragVelocity) > 0.05) {
        const clamped =
          Math.sign(dragVelocity) * Math.min(6, Math.abs(dragVelocity));
        if (clamped !== 0) speedFactor = clamped;
      } else {
        const target = Math.sign(speedFactor || 1) * 1;
        speedFactor += (target - speedFactor) * 0.05;
      }

      if (Math.random() < 0.01) cleanupSprites();
      for (const sprites of layers) {
        if (!sprites || !sprites.length) continue;
        for (const s of sprites) {
          const ud = s.userData;
          s.position.x += ud.speed * speedFactor * dt;
          if (speedFactor > 0 && s.position.x - ud.width / 2 > w) {
            s.position.x = -ud.width / 2 - rand(0, ud.width);
          } else if (speedFactor < 0 && s.position.x + ud.width / 2 < 0) {
            s.position.x = w + ud.width / 2 + rand(0, ud.width);
          }
          const pulse = 1 + Math.sin(now * 0.001 + ud.seed) * 0.015;
          s.scale.x = ud.width * pulse;
          s.scale.y = ud.height * pulse;
          s.position.y = ud.baseY + Math.sin(now * 0.001 + ud.seed) * 5;
          s.material.opacity = ud.opacity;
        }
      }
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    }

    function onLoaded(tex) {
      textures.push(tex);
    }

    // Fire off a load for every path in IMAGE_PATHS, however many there
    // are, and wait for the whole batch to settle (load or fail) before
    // swapping any placeholders in one shot — swapping incrementally would
    // let the first image to finish get assigned to every placeholder,
    // since it was briefly the only texture in the pool.
    function loadAll() {
      let settled = 0;
      const total = IMAGE_PATHS.length;
      if (total === 0) return;
      function onSettled(tex) {
        onLoaded(tex);
        settled++;
        if (settled === total) refreshPlaceholders();
      }
      IMAGE_PATHS.forEach((path, i) => {
        loader.load(
          path,
          (tex) => onSettled(tex),
          undefined,
          () => onSettled(fallbackTexture(i)),
        );
      });
    }

    const loader = new THREE.TextureLoader();
    loader.crossOrigin = "anonymous";

    // Let our own pointer/wheel handling fully own drag/swipe/scroll —
    // stop the browser from hijacking touch gestures for page
    // scroll/zoom/pull-to-refresh.
    container.style.touchAction = "none";
    container.style.userSelect = "none";

    // Render immediately with placeholders — no loading gate.
    resize();
    lastTime = performance.now();
    animate();

    window.addEventListener("resize", resize);
    loadAll();

    // Pointer Events unify mouse, touch, and pen into one code path, and
    // pointer capture keeps delivering move/up events to this element even
    // if the cursor or finger moves outside its bounds mid-drag.
    function onPointerDown(e) {
      dragActive = true;
      lastX = e.clientX;
      try {
        container.setPointerCapture(e.pointerId);
      } catch {
        // Pointer capture can fail in some environments — dragging still
        // works without it, it just won't survive the pointer leaving
        // the element.
      }
    }
    function onPointerMove(e) {
      if (!dragActive) return;
      const x = e.clientX;
      const dx = x - lastX;
      lastX = x;
      // Scaled so swipe speed actually drives scroll speed.
      dragVelocity = dx * 0.06;
    }
    function onPointerUp(e) {
      dragActive = false;
      try {
        container.releasePointerCapture(e.pointerId);
      } catch {
        // no-op — see onPointerDown
      }
    }

    // Wheel / trackpad handling.
    function onWheel(e) {
      e.preventDefault();
      const delta =
        Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      if (delta === 0) return;
      const direction = delta > 0 ? 1 : -1;
      const acceleration = 0.8;
      speedFactor = direction * (Math.abs(speedFactor) + acceleration);
      const maxSpeed = 5;
      const sign = Math.sign(speedFactor);
      const absSpeed = Math.min(maxSpeed, Math.abs(speedFactor));
      speedFactor = sign * absSpeed;
      dragVelocity = 0;
      cleanupSprites();
    }

    container.addEventListener("pointerdown", onPointerDown);
    container.addEventListener("pointermove", onPointerMove);
    container.addEventListener("pointerup", onPointerUp);
    container.addEventListener("pointercancel", onPointerUp);
    container.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      disposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      container.removeEventListener("pointerdown", onPointerDown);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerup", onPointerUp);
      container.removeEventListener("pointercancel", onPointerUp);
      container.removeEventListener("wheel", onWheel);

      for (const layer of layers) {
        if (!layer) continue;
        for (const s of layer) {
          scene.remove(s);
          s.material.dispose();
          s.geometry.dispose();
        }
      }
      textures.forEach((t) => t.dispose());
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        margin: 0,
        background: "#111",
        color: "#fff",
        fontFamily: "system-ui, 'Segoe UI', Roboto, sans-serif",
        overflow: "hidden",
        zIndex:'-1'
      }}
    >
      <div
        ref={containerRef}
        style={{ position: "fixed", inset: 0, overflow: "hidden" }}
      />
    </div>
  );
}

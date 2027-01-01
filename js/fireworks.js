/**
 * @file
 * Fireworks shared by Bonfire Night and New Year: rockets that go up and
 * burst. The animation loop only runs while something is in the air.
 */
(function () {
  'use strict';

  const colours = ['#ff3b3b', '#ffc400', '#1e90ff', '#22c55e', '#ff4fd8', '#ff8c1a', '#a855f7', '#00c2c7'];

  /**
   * Builds a fireworks display on a stage.
   *
   * @param {Object} stage
   *   The stage the engine hands to an effect.
   *
   * @return {Object}
   *   start() and stop() for the effect to call from its own, and burst(x, y)
   *   to set one off at a point on the screen.
   */
  Backdrop.seasonalEffects.fireworks = function (stage) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    let rockets = [];
    let sparks = [];
    let looping = false;

    stage.addStyle('canvas{position:absolute;inset:0;width:100%;height:100%}');

    /**
     * Matches the canvas to the visible area.
     */
    function resize() {
      canvas.width = stage.width() * ratio;
      canvas.height = stage.height() * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    /**
     * Starts the animation loop unless it is already going.
     */
    function wake() {
      if (!looping) {
        looping = true;
        stage.loop(step);
      }
    }

    /**
     * Bursts into sparks: a sphere, a ring, or a willow that droops.
     */
    function burst(x, y) {
      const colour = stage.pick(colours);
      const second = stage.chance(0.35) ? stage.pick(colours) : colour;
      const kind = stage.pick(['sphere', 'sphere', 'ring', 'willow']);
      const k = stage.size();
      const count = stage.touch ? 60 : 110;
      for (let i = 0; i < count; i++) {
        const a = Math.PI * 2 * i / count + stage.rand(-0.05, 0.05);
        const speed = (kind === 'ring' ? 260 : stage.rand(90, 300)) * k;
        sparks.push({
          x: x, y: y,
          vx: Math.cos(a) * speed, vy: Math.sin(a) * speed,
          life: kind === 'willow' ? stage.rand(1.8, 2.6) : stage.rand(1.0, 1.6),
          age: 0,
          colour: i % 2 ? colour : second,
          drag: kind === 'willow' ? 0.9 : 1.5,
          gravity: kind === 'willow' ? 70 : 45,
          size: k
        });
      }
      wake();
    }

    /**
     * Sends up one rocket.
     */
    function launch() {
      // A salvo's later rockets are on timers, so the visitor may have
      // switched the effect off since.
      if (!stage.running) {
        return;
      }
      const h = stage.height();
      rockets.push({
        x: stage.rand(0.15, 0.85) * stage.width(),
        y: h + 10,
        vx: stage.rand(-30, 30),
        vy: -stage.rand(0.95, 1.25) * Math.sqrt(2 * 180 * h * stage.rand(0.45, 0.75))
      });
      wake();
    }

    /**
     * Sends up one to four rockets, a moment apart.
     */
    function salvo() {
      const n = Math.floor(stage.rand(1, 5));
      for (let i = 0; i < n; i++) {
        setTimeout(launch, i * stage.rand(250, 700));
      }
    }

    /**
     * Draws one frame; returns false once the sky is empty.
     */
    function step(dt) {
      const w = stage.width();
      const h = stage.height();
      ctx.clearRect(0, 0, w, h);

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.vy += 180 * dt;
        r.x += r.vx * dt;
        r.y += r.vy * dt;
        ctx.fillStyle = '#e8801f';
        ctx.fillRect(r.x - 1.5, r.y - 1, 3, 9);
        if (r.vy > -40) {
          burst(r.x, r.y);
          rockets.splice(i, 1);
        }
      }

      for (let j = sparks.length - 1; j >= 0; j--) {
        const s = sparks[j];
        s.age += dt;
        if (s.age >= s.life) {
          sparks.splice(j, 1);
          continue;
        }
        s.vx -= s.vx * s.drag * dt;
        s.vy -= s.vy * s.drag * dt;
        s.vy += s.gravity * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        const fade = 1 - s.age / s.life;
        // A soft halo then a bright core, so sparks show on light pages too.
        ctx.globalAlpha = fade * 0.25;
        ctx.fillStyle = s.colour;
        ctx.beginPath();
        ctx.arc(s.x, s.y, (3 + fade * 4) * s.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = fade * (0.75 + Math.random() * 0.25);
        ctx.beginPath();
        ctx.arc(s.x, s.y, (1.4 + fade * 1.8) * s.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!rockets.length && !sparks.length) {
        ctx.clearRect(0, 0, w, h);
        looping = false;
        return false;
      }
    }

    return {
      start: function () {
        stage.layer.appendChild(canvas);
        resize();
        window.addEventListener('resize', resize);
        stage.every(7000, 16000, salvo, 1200);
      },
      stop: function () {
        window.removeEventListener('resize', resize);
        rockets = [];
        sparks = [];
        looping = false;
      },
      burst: burst
    };
  };
})();

/**
 * @file
 * New Year: fireworks, and "Happy New Year!" popping up around the page.
 * Click a greeting and it goes off as a firework. The fireworks themselves
 * are in js/fireworks.js.
 */
(function () {
  'use strict';

  const colours = ['#ffd23f', '#ff8fd8', '#7fd4ff', '#8ff0a4', '#ffb066'];

  Backdrop.seasonalEffects.register('new_year', function (stage) {
    const fireworks = Backdrop.seasonalEffects.fireworks(stage);
    let alive = 0;

    // The dark outline keeps the light colours readable on any page.
    stage.addStyle(
      '.greeting{position:absolute;padding:6px 10px;white-space:nowrap;user-select:none;' +
      'font-family:system-ui,sans-serif;font-weight:800;line-height:1.2;' +
      '-webkit-text-stroke:5px #1b1b3a;paint-order:stroke fill}' +
      '.greeting:hover{filter:drop-shadow(0 0 6px rgba(255,210,63,.9))}'
    );

    /**
     * Shows one greeting at a random point, until clicked or it fades away.
     */
    function greet() {
      if (alive >= stage.maxAlive) {
        return;
      }
      const el = stage.add('', 'greeting hit');
      el.textContent = Backdrop.t('Happy New Year!');
      el.style.color = stage.pick(colours);
      // Capped by the screen width, so it fits on a phone.
      el.style.fontSize = Math.round(Math.min(26 * stage.size(), stage.width() / 11)) + 'px';
      // Stops short of the foot of the page, where the on/off button is.
      el.style.left = stage.rand(8, Math.max(8, stage.width() - el.offsetWidth - 8)) + 'px';
      el.style.top = stage.rand(8, Math.max(8, stage.height() - el.offsetHeight - 70)) + 'px';
      alive++;

      const tilt = 'rotate(' + stage.rand(-8, 8) + 'deg)';
      const showing = el.animate([
        {opacity: 0, transform: stage.reduced ? tilt : tilt + ' scale(.3)', offset: 0},
        {opacity: 1, transform: tilt, offset: 0.06},
        {opacity: 1, transform: tilt, offset: 0.9},
        {opacity: 0, transform: tilt, offset: 1}
      ], {duration: stage.rand(8000, 12000), fill: 'both'});

      function remove() {
        el.remove();
        alive--;
      }

      function onGreetingClick() {
        const box = el.getBoundingClientRect();
        showing.cancel();
        remove();
        fireworks.burst(box.left + box.width / 2, box.top + box.height / 2);
      }

      showing.onfinish = remove;
      el.addEventListener('click', onGreetingClick, {once: true});
    }

    return {
      icon: '🎉',
      start: function () {
        fireworks.start();
        stage.every(5000, 11000, greet, 2500);
      },
      stop: fireworks.stop
    };
  });
})();

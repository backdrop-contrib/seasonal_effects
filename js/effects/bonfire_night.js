/**
 * @file
 * Bonfire Night: now and then a few rockets go up and burst over the page.
 * Nothing is clickable. The fireworks themselves are in js/fireworks.js.
 */
(function () {
  'use strict';

  Backdrop.seasonalEffects.register('bonfire_night', function (stage) {
    const fireworks = Backdrop.seasonalEffects.fireworks(stage);
    return {
      icon: '🎆',
      start: fireworks.start,
      stop: fireworks.stop
    };
  });
})();

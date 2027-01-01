# Changelog - Seasonal Effects

## 1.x-1.1.0 (2027-01-01)

Git tag: `1.x-1.1.0`.

### Added
- New Year effect, 1 to 3 January: fireworks, and "Happy New Year!" greetings that go off as a firework when clicked. On existing sites, tick it on the settings page.
- An effect's `js` can be a list of files.

### Changed
- Christmas ends on 31 December by default. Existing sites keep their saved dates.

### Fixed
- Fireworks could stay off after a visitor switched effects off and on again while rockets were going up.

## 1.x-1.0.0 (2026-10-31)

Git tag: `1.x-1.0.0`. First release.

### Added
- Engine: an overlay in a shadow root, click-through except on the effect's own pieces, with a visitor on/off button and reduced-motion support.
- Effects: Halloween, Bonfire Night, Christmas (snow and the gremlin game), Easter and Thanksgiving.
- Dates per effect, fixed or counted from Easter Sunday or US Thanksgiving; one effect at a time.
- Bertie, a Dutch rabbit, hops through Easter and does a binky when clicked.
- How often (1 to 5) and creature size (1.0x to 2.0x, or random) settings.
- Administrator preview of any effect with `?seasonal-effect=NAME`.
- `hook_seasonal_effects_info()` for other modules to add effects; their drawings are cleaned of anything that could run code.

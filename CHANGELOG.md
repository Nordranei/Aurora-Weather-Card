# Changelog

All notable changes to this project will be documented in this file.

This project follows Semantic Versioning.

## [1.4.3] - Unreleased

- Fix #2: selected coordinates and time zone take precedence over weather entity metadata for local sun times. The forecast source stays unchanged.
- Show polar night and midnight sun in all six languages. The dynamic background follows the local solar altitude.
- Calculate sunrise and sunset independently for the current local day. A dash indicates a missing event. Home Assistant sun times are used only when no valid coordinates are available in entity mode.

## [1.4.2] - 2026-12-18

- Add French, Spanish and Dutch translations for both forecast views and the visual editor, including regional language variants.
- Use localized weather labels and compass directions when Home Assistant translations are missing for these languages.

## [1.4.1] - 2026-11-03

### Added
- Automatic, Light and Dark appearance modes in both card views.
- Optional direct Open-Meteo hourly forecasts for selected coordinates, with attribution, 30-minute cache, timeout and retry handling.
- English, Norwegian Bokmål and German card/editor translations; Home Assistant weather labels and English fallback for other languages.
- Forecast receipt date/time in compact and expanded views.

### Fixed
- Hide unavailable gusts and their legend; preserve valid zero values.
- Match axes, grids, plot allocation and wind scale to enabled graph series.
- Clarify that place search changes forecast location only in direct mode.
- Improve light-mode contrast and long translated labels.

### Compatibility
- Existing weather entities and public card type remain supported and are the default.
- Original Aurora night atmosphere retained; experimental curtain effect excluded.
- Direct API is intended for non-commercial use. Full Aurora-specific translation coverage beyond en/nb/de is not included.

## [1.3.1] - 2026-10-19

### Fixed
- Bundle Lit in the distribution file so the card loads without a public CDN.
- Subscribe to hourly forecast updates instead of fetching the forecast only once.
- Clean up subscriptions on disconnect and entity changes, ignore stale responses, and retry failed subscriptions.
- Preserve automatic updates in both compact and expanded views.

### Build
- Add editable source, an esbuild bundle script, a dependency lockfile and regression tests.

## [1.3.0] - 2026-09-24

### Added
- Six GRAPH switches: temperature, precipitation, wind, wind gusts, wind direction and weather icons.
- Hidden series also hide their legend entries in compact and expanded views.
- Tabbed visual editor with CONFIG, APPEARANCE, GRAPH and ADVANCED.
- Place-name search with coordinate and time-zone selection, plus manual fallback settings.
- Location-aware clock and solar calculations.

### Compatibility
- All graph elements are enabled by default; 24/48-hour selection is preserved.
- Existing `custom:aurora-weather-card` configurations and the HACS filename are preserved.
- Location search does not change the forecast location of the selected weather entity.

## [1.2.0] - 2026-08-10

### Added
- Aurora Dynamic Atmosphere
- Animated Northern Lights night atmosphere
- Day atmosphere
- Seasonal atmosphere support
- Expanded-view weather information tiles
- Wind direction indicators
- Code-based inline SVG metric icons

### Changed
- Refined compact and expanded layouts
- Improved graph spacing and readability
- Improved precipitation scaling
- Wind values normalized for display in m/s
- Responsive refinements for desktop, tablet and mobile
- Updated documentation for the current 24 / 48 hour forecast options

### Compatibility
- Preserves the public card type: `custom:aurora-weather-card`
- Preserves the HACS distribution filename: `aurora-weather-card.js`

## [1.0.1]

### Fixed
- Fixed fog icon rendering on Windows browsers.
- Updated README feature list.
- Removed outdated 72-hour forecast references.

## [1.0.0] - 2026-08-09

### Added
- Initial public release
- Temperature graph
- Precipitation graph
- Wind graph
- Wind gust graph
- Hourly weather forecast
- 24 and 48 hour forecast
- Expandable detailed view
- Visual configuration editor
- Responsive layout
- Light mode support
- Dark mode support
- Aurora Static theme
- Aurora Dynamic foundation

### Fixed
- Card registration in Home Assistant
- Light mode rendering
- Legend layout
- Responsive scaling
- Weather icon rendering
- Precipitation axis
- Wind graph scaling

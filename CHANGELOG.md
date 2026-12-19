# Changelog

All notable changes to this project will be documented in this file.
The format is based on [Keep a Changelog](http://keepachangelog.com/en/1.0.0/) and this project adheres to [Semantic Versioning](http://semver.org/spec/2.0.0.html).

[//]: # "Acceptable subheadings are 'Added', 'Changed', 'Deprecated', 'Removed', 'Fixed', and 'Security'"
[//]: # "Dates should be formatted as 'MM/DD/YYYY'"

<!---
* Template line ([DSCS-##](https://camburgaler.atlassian.net/browse/DSCS-##))
-->

## [0.1.1] - TBD

### Added

-   [DSCS-32](https://camburgaler.atlassian.net/browse/DSCS-32): Create Home Screen
-   [DSCS-34](https://camburgaler.atlassian.net/browse/DSCS-34): Create Rules/PDF Screen
-   Implement the Character Creation screen: a name, class and level form
    that stores the new character in the app store, shows it on the Home
    character list, and seeds the character sheet from it

### Fixed

-   Fixed `npm run build` failing on fresh installs: dropped the broken
    `react-app/jest` eslint preset from eslintConfig (its `jest/globals`
    environment cannot resolve without a lockfile); Jest tests are
    unaffected since they run through `react-scripts test`

## [0.1.0-alpha] - 03/07/2023

### Added

-   First draft of character sheet

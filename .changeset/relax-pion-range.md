---
"@neovici/cosmoz-slideout": patch
---

Relax `@pionjs/pion` dependency to `^2.16.2` so consumers can deduplicate it to a single copy (an exact pin forced a nested duplicate alongside other packages using `^2.x` ranges).

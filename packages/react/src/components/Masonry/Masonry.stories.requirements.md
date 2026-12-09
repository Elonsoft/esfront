## Browser support

`Masonry` uses the CSS Grid Level 3 grid lanes layout. At the time of writing it is supported in Safari 26.4+ and iOS
26.4+; the Chromium and Firefox implementations are still behind flags. Browsers without grid lanes fall back to a
regular grid, where items keep their natural heights and start alignment, but rows align to the tallest item and may
leave gaps.

Use `gapX` and `gapY` for fixed gaps, or omit them and apply the `gap-x-*` and `gap-y-*` utilities when the spacing has
to change at breakpoints.

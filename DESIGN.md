# Prototype 01

Wedding seating kiosk, landscape touchscreen. Full-screen perspective WebGL garden model with centered floating search and a compact floating guest directory. No terrace, curved perimeter, ornamental flowers or photographic textures.

Palette: canvas #F6F3EC, alternate surface #ECE4DA, taupe #B9A590, ink #36302A, secondary ink #574C3F. Warm frosted glass is explicitly approved: translucent ivory, 24px backdrop blur, restrained soft lift. Body uses Pontano Sans; table and selected-result headings use Tenor Sans. Original stacked handwritten logo remains an image asset.

Spacing uses 8px increments with 32px outer margins on desktop, 24px panel padding, 59px guest rows, 66px search height. Touch keyboard appears only during search. No interaction depends on hover. Camera interpolation and route reveal honor reduced motion. Reset after 45 seconds inactivity, with countdown in the last 10 seconds.

Tables follow the provided seating scan: 1 and 2 nearest entrance, long 3 in middle, 4, long 5, and joined 6–7 in back row. Positions, lengths and hill geometry are diagrammatic. 90 names and assignments are fictional samples. Routes avoid table footprints in the sample arrangement; on-site clearance remains unverified.

Real geometry uses Three.js, matte standard materials, hemisphere and directional lighting, soft shadows, modeled chairs and a 3D/plan camera toggle. Chair sides and counts follow the seating scan; distances remain approximate.

Current refinement: no walls or raised perimeter slab; ground fades into the ivory background. Planting uses restrained leafy shrub clusters. First names only throughout search and results. Selecting a sample guest highlights their individual chair, shows a seat marker and seat number, and reveals the route with eased motion. Seat assignments remain explicitly illustrative. Reduced motion disables animation.


Usability refinement: map camera fits the usable area dynamically, reserving measured space for the narrow directory and touch keyboard. During typing the full keyboard sits below the map and results remain alongside it. Selecting a guest closes the keyboard and replaces the directory with a compact name/table/seat result and a single restart action. Guest-facing copy is abbreviated; prototype disclosure remains in the footer.


Entrance correction: entry is to the right of table 2. Bottom-row table groups are spaced farther apart so end chairs do not overlap and gaps remain between groups. Tables 6 and 7 remain joined. Shared layout.js supplies chair geometry and obstacle-aware grid routes, including padding around furniture. Route reveal lasts 1.8 seconds and rebuilds on seat changes. Verified 90 chairs, zero chair overlaps, and non-colliding paths to every sample seat. Model units remain approximate, not verified venue aisle measurements.


Map exploration: drag to pan, wheel/pinch or +/- to zoom (1–4x). Map-only inactivity returns camera to initial 3D view after 10 seconds; the selected guest remains until the existing 45-second session reset. Restablecer vista explicitly resets camera only. Source-backed chair name labels appear at 1.8x zoom, clipped to the usable area and culled against overlapping labels. Removed the transcription footer text. Desktop drag, zoom, labels and timed reset were browser-verified; physical multitouch pinch remains untested.

Arrival update: the iron doors are behind the hedge on the right-hand side. An arrival passage wraps around the hedge end to the lawn; the hedge is included in route collision checks. Geometry is based on the supplied November 28 photos and is approximate. Julia replaces Lula at table 3, seat 10. All 90 seat routes pass furniture and hedge clearance checks.

Entrance placement correction: the user confirmed the iron doors and hedge belong BEHIND TABLE 1, not to the right of table 2. Doors start behind the hedge, and guests wrap around its end before entering the lawn. This supersedes earlier right-hand entrance notes. Photos establish landmarks, not measured dimensions.

Photo-grounded orientation correction: the overview now faces the same direction as IMG_7177/IMG_7180. Front row is table 2 on the left and table 1 on the right; table 3 is central; back row is joined 7–6 on the left, 5 in the middle, 4 on the right. The hedge runs along the right garden edge beside table 1, extending toward the middle row. Iron doors and the narrow approach are outside the hedge; guests walk along its outside and round the far end to enter the lawn. This supersedes the earlier transverse hedge above table 1 and the previous right-of-table-2 entrance. Plan seat coordinates and assignments are retained; camera orientation and entrance geometry have changed. Measurements remain approximate.

Visual refinement: iron door geometry is omitted at the user’s request. The entrance marker and route remain on the outside of the side hedge. The hedge is a continuous trimmed row of stylized leaves matching the other plants, with no solid block or ribbed cap. Its collision footprint remains unchanged.

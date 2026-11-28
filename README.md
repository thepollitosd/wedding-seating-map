# Raquel & Rafa · Prototype 01

Local, buildless seating kiosk prototype with locally bundled Three.js. Run `python -m http.server 8080` in this folder and open http://localhost:8080.

Includes a real WebGL 3D garden with perspective camera, lighting, shadows, 90 modeled chairs and a plan-view toggle, touch search and Spanish keyboard, 90 fictional guest records, seven table labels, animated routes and a 45-second inactivity reset. Tables follow the supplied seating drawing, viewed from the entrance near tables 1 and 2. Tables 6 and 7 touch. Terrace is excluded.

This is a prototype: distances, hill location and routes require on-site confirmation. Guest names are sample data, not transcribed assignments. The original logo is stored locally. Fonts currently load from Google Fonts; package these locally before offline kiosk deployment. Browser/OS kiosk lockdown must be configured on the final device.

Chair arrangement from the supplied scan (top, bottom, left end, right end): table 1: 4/4/2/2; table 2: 4/4/0/1; table 3: 8/8/2/1; table 4: 4/4/1/1; table 5: 8/8/2/2; table 6: 4/4/2/0; table 7: 4/4/0/2. Counts total 90. Guest records remain fictional; per-seat guest assignments are not transcribed.

Guest selection now identifies a specific sample seat: seats are numbered along the scan's top edge, bottom edge, left end, then right end. This is a prototype numbering convention, not verified event seat numbering. The UI uses first names only. Walls are removed and the ground has feathered edges; leafy planting replaces the former solid shrubs.


Current entrance is to the right of table 2. layout.js owns shared table positions, seat geometry and obstacle-aware walking routes. Bottom-row groups have widened gaps; 6 and 7 stay joined. All 90 sample seat routes were checked against table/chair bounds with padding; no overlaps or route collisions were found in the model. Physical clearances require measurements.


Seating data update: seating.js now replaces all fictional guests with 90 records transcribed from Scanned Document 7.pdf. Source-side order is top left-to-right, bottom left-to-right, left top-to-bottom, right top-to-bottom. Seat numbers are internal identifiers generated in that order, not numbers printed in the source. Duplicate first names remain distinct by table and seat. Five best readings are explicitly flagged needsConfirmation: table 1 seat 12 Iman; table 5 seats 3 Itel, 8 Joseo, 10 Maryo; table 6 seat 1 Efrailin. All 90 records map to distinct modeled chairs. Exact inter-chair distances remain approximate.


User-confirmed spellings supersede the review notes above: table 1 seat 12 Mani; table 5 seat 3 Stef, seat 8 Josea, seat 10 Maya; table 6 seat 1 Efrailin. No name review flags remain.

Arrival update: the iron doors are behind the hedge on the right-hand side. An arrival passage wraps around the hedge end to the lawn; the hedge is included in route collision checks. Geometry is based on the supplied November 28 photos and is approximate. Julia replaces Lula at table 3, seat 10. All 90 seat routes pass furniture and hedge clearance checks.

Entrance placement correction: the user confirmed the iron doors and hedge belong BEHIND TABLE 1, not to the right of table 2. Doors start behind the hedge, and guests wrap around its end before entering the lawn. This supersedes earlier right-hand entrance notes. Photos establish landmarks, not measured dimensions.

Photo-grounded orientation correction: the overview now faces the same direction as IMG_7177/IMG_7180. Front row is table 2 on the left and table 1 on the right; table 3 is central; back row is joined 7–6 on the left, 5 in the middle, 4 on the right. The hedge runs along the right garden edge beside table 1, extending toward the middle row. Iron doors and the narrow approach are outside the hedge; guests walk along its outside and round the far end to enter the lawn. This supersedes the earlier transverse hedge above table 1 and the previous right-of-table-2 entrance. Plan seat coordinates and assignments are retained; camera orientation and entrance geometry have changed. Measurements remain approximate.

Visual refinement: iron door geometry is omitted at the user’s request. The entrance marker and route remain on the outside of the side hedge. The hedge is a continuous trimmed row of stylized leaves matching the other plants, with no solid block or ribbed cap. Its collision footprint remains unchanged.

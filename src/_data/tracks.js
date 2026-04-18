/*
	tracks.js  —  Reservedekk track listing (Side A / Side B)
	=========================================================

	The five Vimeo videos that make up the mixtape. Rendered by
	src/_includes/tracks.njk. The hero iframe switches to the
	clicked track via reservedekk-player.js (which reads the
	data-track-vimeo-id attribute on each row).

	Fields:
	  vimeoId  — Vimeo video ID (number, used to build embed URL)
	  side     — "A" or "B" (determines which paper card it lands on)
	  trk      — Two-digit track number ("01" through "05")
	  title    — Title shown on the row
	  runtime  — mm:ss (display only, no auto-parse)
	  note     — Small handwritten note under the title

	Runtimes verified against Vimeo's public oembed API
	(https://vimeo.com/api/oembed.json?url=https://vimeo.com/{id})
	— the values here are the authoritative durations from Vimeo.
	Vimeo's canonical titles differ slightly from Daniel's display
	choices:
	  · 80853176   → Vimeo: "Barista - Episode 0: Reservedekk Spesial"
	  · 95606574   → Vimeo: "Reservert dekk" (lowercase d)
	  · 1184314497 → Vimeo: "Reservedekk: Between Two Firs"
	Daniel's versions are shorter / re-cased for the track listing.
*/

module.exports = [
	{ vimeoId: 82246471, side: "A", trk: "01", title: "Reservedekk", runtime: "20:55", note: "hovedspor" },
	{ vimeoId: 80853176, side: "A", trk: "02", title: "Barista: Reservedekk Spesial", runtime: "07:07", note: "ekstra" },
	{ vimeoId: 122852278, side: "B", trk: "03", title: "Reservedekk: Teaser", runtime: "00:47", note: "promo" },
	{ vimeoId: 95606574, side: "B", trk: "04", title: "Reservert Dekk", runtime: "14:59", note: "testopptak" },
	{
		vimeoId: 1184314497,
		side: "A",
		trk: "05",
		title: "Between Two Firs",
		runtime: "22:26",
		note: "kommentar",
	},
];

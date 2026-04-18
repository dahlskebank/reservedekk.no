/*
	shop.js  —  Physical release product cards
	=========================================================

	Two products: Blu-ray and DVD, both sold via 3fvideo.no.
	Each card shows a cassette-sleeve mockup (poster art behind
	a yellow format strip), title, specs, and a KJØP » button.

	Fields:
	  format    — Shown on the yellow label strip and the header
	  bars      — Cassette-tape catalog code (C-90, C-60…)
	  sub       — Spec string under the title
	  url       — External product URL on 3fvideo.no
	  coverImg  — /assets/img/ path to the sleeve background
*/

module.exports = [
	{
		format: "BLU-RAY",
		bars: "C-90",
		sub: "HD · region free",
		url: "https://3fvideo.no/produkt/rdrebd/",
		coverImg: "/assets/img/reservedekk-bd-cover.png",
	},
	{
		format: "DVD",
		bars: "C-60",
		sub: "SD · PAL",
		url: "https://3fvideo.no/produkt/rdredvd/",
		coverImg: "/assets/img/reservedekk-dvd-cover.png",
	},
];

/*
	credits.js  —  Credits roll (scrolling reel)
	=========================================================

	Ordered list of credits. Rendered by the credits-reel partial,
	duplicated twice in the DOM for a seamless @keyframes wrap.

	Fields:
	  role   — Role label (Courier mono, small, dim paper-fox).
	           Empty string = blank row (vertical rhythm only).
	  people — Array of names. One line per name.
	  big    — Optional. If true, the first name renders in the
	           large structural font (Rubik Mono One) — used for
	           the "RESERVEDEKK" main title line.
*/

module.exports = [
	{ role: "En 3F-produksjon",    people: [] },
	{ role: "",                    people: ["RESERVEDEKK"], big: true },
	{ role: "MMXI",                people: [] },
	{ role: "",                    people: [] },

	{ role: "Regi · Manus · Klipp", people: ["Kenny Wang"] },
	{ role: "Produsenter",         people: ["Kenny Wang", "Daniel Dahl", "Stine Kråbøl"] },
	{ role: "Foto",                people: ["Raymond Haugland", "Yvonne Partridge", "Eva Gausvik"] },
	{ role: "Musikk",              people: ["TrendyMessiah", "Savant"] },
	{ role: "Medvirkende",         people: ["Kenny Wang", "Daniel Dahl", "Stine Kråbøl"] },

	{ role: "",                    people: [] },
	{ role: "Originalformat",      people: ["1080p25 · 2.40:1"] },
	{ role: "Medietilsynsnummer",  people: ["178390"] },
];

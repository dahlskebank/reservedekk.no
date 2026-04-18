/*
	nav.js  —  Tape-header navigation anchors
	=========================================================

	De fem ankerlenkene i mixtape-headeren (src/_includes/
	tape-header.njk). Helt vanlige scroll-ankere — nettleseren
	håndterer hoppet selv; ingen JS-hijack.

	Ankrene må stemme overens med seksjons-ID-ene i
	index.njk / tracks.njk / credits-reel.njk.

	"Side A" / "Side B" ble fjernet fordi de hoppet til samme
	viewport (begge sidene står side-by-side i Sporliste-
	seksjonen). Erstattet med "Sporliste" (hele seksjonen) og
	"Utgivelser" (kjøp-seksjonen).
*/

module.exports = [
	{ label: "Sporliste",  url: "#sporliste"  },
	{ label: "Notater",    url: "#notater"    },
	{ label: "Galleri",    url: "#galleri"    },
	{ label: "Utgivelser", url: "#utgivelser" },
	{ label: "Rulletekst", url: "#rulletekst" },
];

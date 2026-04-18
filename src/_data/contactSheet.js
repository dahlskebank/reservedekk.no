/*
	contactSheet.js  —  Galleri-bilder (12 stk, 3x4)
	=========================================================

	Galleriet vises i index.njk som en PhotoSwipe-lightbox
	(<a href ... data-pswp-width ... data-pswp-height>).
	PhotoSwipe krever ekte piksel-dimensjoner — de er hardkodet
	nedenfor.

	Filnavnene følger mønsteret:
	  reservedekk-gallery-{caption-slug}.jpg
	hvor slug er ASCII-transliterert (ø→o, æ→a) og lowercase,
	med bindestreker i stedet for mellomrom / komma. Ved duplikat-
	captions legges "-1" / "-2" på for å gjøre filnavnet unikt.

	Felt:
	  src     — Offentlig sti (under /assets/img/)
	  caption — Håndskrevet-aktig tekst under bildet
	  width   — Piksel-bredde  (PhotoSwipe data-pswp-width)
	  height  — Piksel-høyde   (PhotoSwipe data-pswp-height)
*/

module.exports = [
	{
		src: "/assets/img/reservedekk-gallery-lydeffektinnspilling.jpg",
		caption: "lydeffektinnspilling",
		width: 720,
		height: 540,
	},
	{
		src: "/assets/img/reservedekk-gallery-promobilde-1.jpg",
		caption: "promobilde",
		width: 1176,
		height: 693,
	},
	{
		src: "/assets/img/reservedekk-gallery-spesialeffektmontering-1.jpg",
		caption: "spesialeffektmontering",
		width: 720,
		height: 540,
	},
	{
		src: "/assets/img/reservedekk-gallery-spesialeffektmontering-2.jpg",
		caption: "spesialeffektmontering",
		width: 720,
		height: 540,
	},
	{
		src: "/assets/img/reservedekk-gallery-nattlig-fjos.jpg",
		caption: "nattlig fjos",
		width: 720,
		height: 540,
	},
	{
		src: "/assets/img/reservedekk-gallery-motorsag.jpg",
		caption: "motorsag",
		width: 1292,
		height: 672,
	},
	{
		src: "/assets/img/reservedekk-gallery-artikkel-i-fadrelandsvennen.jpg",
		caption: "artikkel i fædrelandsvennen",
		width: 2048,
		height: 1536,
	},
	{
		src: "/assets/img/reservedekk-gallery-avisutklipp.jpg",
		caption: "avisutklipp",
		width: 1480,
		height: 2048,
	},
	{
		src: "/assets/img/reservedekk-gallery-promobilde-2.jpg",
		caption: "promobilde",
		width: 1920,
		height: 1080,
	},
	{
		src: "/assets/img/reservedekk-gallery-best-girl.jpg",
		caption: "best girl",
		width: 540,
		height: 720,
	},
	{
		src: "/assets/img/reservedekk-gallery-sjablongtesting.jpg",
		caption: "sjablongtesting",
		width: 540,
		height: 720,
	},
	{
		src: "/assets/img/reservedekk-gallery-3f-duo.jpg",
		caption: "3F duo",
		width: 1600,
		height: 1067,
	},
];

/*
	copy.js  —  Site-level prose (synopsis, tagline, quotes)
	=========================================================

	Longer pieces of body copy that would clutter templates if
	hard-coded. Kept here so Daniel can edit wording without
	opening any .njk file.

	Structure:
	  tagline    — The cassette-quote card shown in the hero. A
	               three-line block with a law-§ header, a short
	               quote, and a follow-up paragraph.
	  synopsis   — Liner-notes synopsis. The heading is emphasised
	               as "Grisevold, <em>nakenhet</em>, og syk sex."
	               Paragraphs render to the right of the heading.
	  imdbQuote  — IMDb pull-quote block under the press grid.
*/

module.exports = {
	tagline: {
		overline: "§ Straffeloven — klippet ut",
		quote: "«Enhver som bevitner en ulykke har plikt til å hjelpe»",
		body:
			"John punkterer midt i ødemarka, men at noen kan oppdage at han har ei knebla blondine i bagasjerommet kan fort bli hans minste problem…",
	},

	synopsis: {
		heading: {
			// Rendered as three stacked lines. The middle word is
			// emphasised in the blood-red accent color.
			before: "Grisevold,",
			accent: "nakenhet",
			after: "og syk sex.",
		},
		subheading: ["en road movie hvor", "blodspruten akkompagneres", "av hardrock og motorsagdur"],
		paragraphs: [
			"John kjører gjennom den mest gudsforlatte ødemarka når han selvsagt punkterer og må ut for å skifte dekk. Det viser seg så klart at han ikke har med reservedekk. Men som sendt fra oven er grøfta full av dem.",
			"Som om John ikke har hatt nok hell i uhell ruller verdens hyggeligste fyr opp på siden hans og tilbyr hjelp. Problemet er at John egentlig ikke vil ha hjelp — og en ulykke kommer sjelden alene…",
		],
		footnote:
			"Regissør Kenny Wang og produsent Daniel Dahl lover grisevold, nakenhet og syk sex i 3Fs første fullblods road movie.",
	},

};

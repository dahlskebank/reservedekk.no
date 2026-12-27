/*
	============================================================
	 Reservedekk Player  —  src/assets/js/reservedekk-player.js
	============================================================

	Runs on the home page. Does two things:

	  1. Initializes Vimeo Player.js on the hero iframe (#hero-player),
	     persists every track's scrub position to localStorage, and
	     restores them on reload OR on click.

	  2. Listens for clicks on any [data-track-vimeo-id] element
	     (the track rows rendered by src/_includes/track-row.njk)
	     and swaps the hero iframe to the clicked video — resuming
	     from that video's saved position if there is one.

	localStorage layout (key "reservedekk.player.v1"):
	  {
	    "last": 82246471,                  // last-played video id
	    "positions": {                     // per-video scrub seconds
	      "82246471": 125,
	      "80853176": 42
	    }
	  }

	Ended videos save seconds=0 so the next click on that track
	starts cleanly from the beginning. A two-second throttle on
	the timeupdate handler keeps writes sane.

	Why we recreate the iframe on swap rather than calling
	`player.loadVideo(id)`:
	  loadVideo() quietly drops some of the query-string params
	  that Vimeo honors at iframe-construction time (title=0,
	  color, etc.). Re-inserting the iframe with a fresh src is
	  more reliable and always respects our param set.

	Loaded site-wide from base.njk; init is a no-op on pages that
	don't have a #hero-player element.
	============================================================
*/

(function () {
	"use strict";

	const STORAGE_KEY      = "reservedekk.player.v1";
	const SAVE_THROTTLE_MS = 2000;
	const VIMEO_COLOR      = "d9c179"; // --label (scrubber color)

	const IFRAME_ID   = "hero-player";
	const WRAP_ID     = "hero-player-wrap";
	const PLAYER_ROOT = "cassette-player";

	/* -------- localStorage helpers -------- */
	/*  All reads and writes funnel through loadData / saveData so the
	    state format stays centralized. Any throw from localStorage
	    (strict private-mode) is swallowed — we return an empty shape
	    on read and silently skip on write. */

	function loadData() {
		try {
			const raw = localStorage.getItem(STORAGE_KEY);
			if (!raw) return emptyData();
			const d = JSON.parse(raw);
			return {
				last: (d && d.last) ? Number(d.last) : null,
				positions: (d && d.positions && typeof d.positions === "object") ? d.positions : {},
			};
		} catch (e) {
			return emptyData();
		}
	}

	function saveData(data) {
		try {
			localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
		} catch (e) {
			/* quota / private mode — ignore */
		}
	}

	function emptyData() {
		return { last: null, positions: {} };
	}

	// Module-local state, loaded once and mutated in place.
	const data = loadData();

	function getSavedSeconds(vimeoId) {
		const v = data.positions[vimeoId];
		return (typeof v === "number" && v > 0) ? v : 0;
	}

	function setSavedSeconds(vimeoId, seconds) {
		data.positions[vimeoId] = Math.max(0, Math.floor(seconds || 0));
		data.last = vimeoId;
		saveData(data);
	}

	/* -------- Vimeo iframe helpers -------- */
	function buildSrc(vimeoId, autoplay) {
		// badge=0 does NOT hide the owner's custom logo (the small
		// "3F Video" watermark in the bottom-right corner, which can
		// overlap Vimeo's fullscreen button on narrow mobile). Vimeo
		// sends the same logo with badge=0 and badge=1. The logo can
		// only be switched off in the video's embed settings on Vimeo.
		let src = "https://player.vimeo.com/video/" + vimeoId +
			"?title=0&byline=0&portrait=0&badge=0&color=" + VIMEO_COLOR +
			"&dnt=1&playsinline=1";
		// Autoplay param in the URL is the most reliable way to kick
		// playback after a track-row click. Browsers honor it because
		// the click itself counts as user interaction. We intentionally
		// do NOT pass autoplay on initial page load (first mount).
		if (autoplay) src += "&autoplay=1";
		return src;
	}

	/*  Swap the hero iframe to the given Vimeo ID.
	    Recreates the <iframe> element, destroys the previous
	    Vimeo.Player wrapper, and attaches a new one. Resumes from
	    `startSeconds` if provided. `autoplay` starts playback as
	    soon as the video is ready (only honor on user-initiated
	    calls — not initial load). Returns the new Player. */
	function mountPlayer(vimeoId, startSeconds, autoplay) {
		const wrap = document.getElementById(WRAP_ID);
		if (!wrap) return null;

		// Kill the old iframe + wrapper (if any).
		wrap.innerHTML = "";

		// Fresh iframe.
		const iframe = document.createElement("iframe");
		iframe.id = IFRAME_ID;
		iframe.src = buildSrc(vimeoId, autoplay);
		iframe.title = "Reservedekk — video";
		// The Permissions Policy `allow` covers fullscreen; the legacy
		// `allowfullscreen` attribute is redundant and triggers linter
		// warnings, so we rely on `allow` only.
		iframe.setAttribute("allow", "autoplay; fullscreen; picture-in-picture; encrypted-media");
		iframe.dataset.vimeoId = String(vimeoId);
		wrap.appendChild(iframe);

		// Wrap with Vimeo Player API for events + seek.
		if (typeof Vimeo === "undefined" || !Vimeo.Player) return null;
		const player = new Vimeo.Player(iframe);

		player.ready().then(function () {
			if (startSeconds && startSeconds > 0) {
				player.setCurrentTime(startSeconds).catch(function () {});
			}
		});

		// Throttled progress save — per-video, keyed by this mount's vimeoId.
		let lastSaveAt = 0;
		player.on("timeupdate", function (ev) {
			const now = Date.now();
			if (now - lastSaveAt < SAVE_THROTTLE_MS) return;
			lastSaveAt = now;
			setSavedSeconds(vimeoId, ev.seconds || 0);
		});

		// Save immediately on pause so short interactions still persist.
		player.on("pause", function () {
			player.getCurrentTime().then(function (s) {
				setSavedSeconds(vimeoId, s || 0);
			}).catch(function () {});
		});

		// When the user watches to the end, reset this track's position
		// so the next click starts it from zero rather than the final frame.
		player.on("ended", function () {
			setSavedSeconds(vimeoId, 0);
		});

		return player;
	}

	/* -------- Cassette-player window (TRK / TITLE / RUNTIME) -------- */
	/*  The small yellow strip above the iframe shows the current
	    track's meta. We read it back from the track row that was
	    clicked, then stamp it into the window spans. */
	function updateWindow(row) {
		const root = document.getElementById(PLAYER_ROOT);
		if (!root || !row) return;

		const trk  = row.querySelector(".track-row__num");
		const ttl  = row.querySelector(".track-row__title");
		const rt   = row.querySelector(".track-row__runtime");

		const side = row.closest("#side-b") ? "B" : "A";
		const win  = {
			trk:   root.querySelector("[data-cassette-trk]"),
			title: root.querySelector("[data-cassette-title]"),
			rt:    root.querySelector("[data-cassette-rt]"),
		};

		if (win.trk   && trk) win.trk.textContent   = trk.textContent.trim() + " · SIDE " + side;
		if (win.title && ttl) win.title.textContent = ttl.textContent.trim().toUpperCase();
		if (win.rt    && rt)  win.rt.textContent    = rt.textContent.trim();
	}

	/* -------- Track-row click delegation -------- */
	function markActive(row) {
		document.querySelectorAll(".track-row.is-active").forEach(function (el) {
			el.classList.remove("is-active");
		});
		if (row) row.classList.add("is-active");
	}

	function findRowByVimeoId(vimeoId) {
		return document.querySelector('.track-row[data-track-vimeo-id="' + vimeoId + '"]');
	}

	/* -------- Init -------- */
	document.addEventListener("DOMContentLoaded", function () {
		const heroIframe = document.getElementById(IFRAME_ID);
		if (!heroIframe) return; // not the home page

		// Resume from saved state if we have a last-played id and its
		// row still exists (data may be stale after a tracks.js change).
		const initialRow = data.last ? findRowByVimeoId(data.last) : null;

		let activePlayer;
		if (initialRow) {
			// Resume: swap to the saved video + its saved position.
			// No autoplay on page load — user hasn't interacted yet.
			const vimeoId = Number(initialRow.dataset.trackVimeoId);
			activePlayer = mountPlayer(vimeoId, getSavedSeconds(vimeoId), false);
			markActive(initialRow);
			updateWindow(initialRow);
		} else {
			// No saved state — attach the Vimeo wrapper to the iframe that
			// Eleventy already rendered (the first track, Side A).
			if (typeof Vimeo !== "undefined" && Vimeo.Player) {
				activePlayer = new Vimeo.Player(heroIframe);
			}
			const defaultRow = findRowByVimeoId(heroIframe.dataset.vimeoId);
			if (defaultRow) markActive(defaultRow);
		}

		// Click delegation on any track row.
		document.addEventListener("click", function (e) {
			const row = e.target.closest("[data-track-vimeo-id]");
			if (!row) return;

			const vimeoId = Number(row.dataset.trackVimeoId);
			if (!vimeoId) return;

			// Resume from this track's saved position (0 if never played).
			// autoplay=true: user just clicked, so a fresh iframe with
			// autoplay=1 in the URL will start playing without being
			// blocked by autoplay policies.
			const resumeSeconds = getSavedSeconds(vimeoId);
			mountPlayer(vimeoId, resumeSeconds, true);
			markActive(row);
			updateWindow(row);

			// Remember that this video is now the "last-played" so a
			// page reload lands back here. We don't overwrite its
			// position — that's preserved from the saved map.
			data.last = vimeoId;
			saveData(data);

			// Scroll the cassette player into view so the user who just
			// clicked a row on Side B (far below the hero) can actually
			// see the video they're about to watch. Only scroll if the
			// player isn't already fully in view — no pointless jump if
			// the user clicked from the hero-adjacent Side A card.
			const player = document.getElementById(PLAYER_ROOT);
			if (player) {
				const rect = player.getBoundingClientRect();
				const fullyInView = rect.top >= 0 && rect.bottom <= window.innerHeight;
				if (!fullyInView) {
					player.scrollIntoView({ behavior: "smooth", block: "start" });
				}
			}
		});

		// Touch `activePlayer` to avoid "assigned but never read" in minifiers.
		// The wrapper's side-effects (event listeners in mountPlayer) are
		// what actually matter — we don't need to call anything on it here.
		void activePlayer;
	});
})();

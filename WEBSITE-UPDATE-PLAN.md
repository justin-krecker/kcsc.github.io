# KCSC homepage update plan

Make it easier to find the next meetup, see what the Kansas City Synthesizer Collective does, and join the community. Keep the homepage as one static HTML page on GitHub Pages. Retain the KCSC logo, wireframe background, colors, typography, and button styling. Treat the homepage as a standing guide to KCSC, with a few sections that stay useful between events and releases.

## Homepage layout

1. **Intro.** Tighten the space around the logo so the meetup information and **Join Discord** button appear sooner on phones. Add a short description of what newcomers can expect at a meetup.
2. **Upcoming events.** Show dates, times, venues, and directions. Confirm the currently listed first- and third-Tuesday schedule and Stockyards Brewing Co. location before publishing. If organizers want to update dates outside GitHub, use a dedicated public Google Calendar with an agenda embed and an **Open calendar** link. If dates are maintained in the repo, use a short HTML list styled to match the page. Keep schedule exceptions and special events in the chosen source. [Google Calendar embed guide](https://support.google.com/calendar/answer/41207?hl=en-GB)
3. **Watch.** Feature Western Waveforms as the main KCSC YouTube playlist. Confirm its direct playlist URL before wiring up the player. Show a thumbnail and load the player when a visitor presses play. Include a **Watch on YouTube** link. [YouTube embed guide](https://support.google.com/youtube/answer/171780?hl=en)
4. **Community.** Give the existing Discord invite and Instagram profile clear labels. A featured flyer or meetup recap can link to Instagram, with a public post embed as an option for a later update. [Instagram embed documentation](https://developers.facebook.com/docs/graph-api/reference/instagram-oembed)
5. **More from KCSC.** Keep the Artist Directory, KCSC Radio, Bandcamp, and Twitch easy to find further down the page.

## Performance work

- **Compress the background.** The wireframe PNG is about 756 KB on disk. Test a WebP version against the original on desktop and mobile, paying attention to line sharpness and scrolling with the fixed background.
- **Defer third-party content.** Load YouTube on demand and lazy-load the calendar below the fold if used. Keep direct links available alongside embeds.
- **Trim homepage JavaScript.** Check whether the directory uses Bootstrap ScrollSpy. If it can be removed, test dropping Bootstrap JavaScript and Popper from the homepage while keeping Bootstrap CSS for the layout. Render the directory in one pass, either as HTML or on first open.
- **Treat Radio as a separate performance task.** Its video file is about 48 MB on disk and is referenced by `radio.html`.

## Build and verify

1. Capture a cold-load baseline with mobile throttling before editing. Record transferred bytes, request count, and when meetup information becomes visible. The current priorities come from inspecting the repo and asset sizes. Browser timings are still unmeasured.
2. Confirm who will maintain the event schedule and which playlist to feature. Implement the layout and integrations on `kcsc-site-updates` using the existing HTML, CSS, and JavaScript setup. [GitHub Pages documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)
3. Repeat the baseline checks at `http://127.0.0.1:8010/` under the same conditions. Check that meetup information and the Discord invite are easy to find on a phone, the page stays stable as embeds load, and direct links work when embeds are blocked. Test keyboard access to the Artist Directory and verify that the Radio link still works.

## Design inspiration

### KCSC visual direction

Use Erased Tapes as the closest overall brand reference for its simplicity and the audience it speaks to. Take cues from its restrained typography, generous spacing, and room for artwork. Give KCSC a little more visual texture through the existing logo, dark wireframe background, and one prominent KCSC flyer or performance still. Keep meetup details in readable HTML beside or below the artwork. Use Warp for how to frame featured artwork and Hyperdub for the interactive header. [Erased Tapes](https://www.erasedtapes.com/)

Review a sample of recurring meetup flyers, special-event posts, and performance photos before choosing any new type or accent colors. Look for colors, lettering, and image treatments that recur across posts. Let the featured artwork carry event-specific colors and use recurring KCSC elements to tie the page together. Check the homepage and Instagram grid side by side before finalizing. [KCSC Instagram](https://www.instagram.com/kcsynthesizercollective/) · [Warp Records](https://warp.net/)

### KCSC's own artwork

- **Bi-state Voltage Controllers, Vols. 001 and 002.** The covers repeat the boxed KCSC mark, circuit schematics, grid lines, small technical labels, and paper grain. Each volume has its own dominant color, mustard yellow for 001 and red for 002. [Vol. 001](https://kcsynthesizercollective.bandcamp.com/album/bi-state-voltage-controllers-vol-001) · [Vol. 002](https://kcsynthesizercollective.bandcamp.com/album/bi-state-voltage-controllers-vol-002)
- **Cicada Serenade.** The cover keeps the boxed mark and paper texture, with a green field, cream title panel, and black cicada illustration. Its generous empty space gives the title and illustration room. [Cicada Serenade](https://kcsynthesizercollective.bandcamp.com/album/cicada-serenade-2025)

Use the boxed mark and familiar linework as recurring elements. Let each release or event supply its own color through a single featured image. For the interactive header, try circuit traces or a drafting grid on the KCSC object so the 3D effect feels related to the covers.

The Bandcamp covers above were reviewed directly. For Instagram, use representative meetup flyers, special-event graphics, and performance posts to check whether the boxed mark, linework, and color treatments recur. The public profile did not expose post artwork during this review. [KCSC Instagram](https://www.instagram.com/kcsynthesizercollective/)

### Independent labels


- **Warp Records.** Start here for art direction. Explore how a distinctive label identity can tie together artwork from different artists. For KCSC, use the existing wireframe and logo as the recurring visual elements around changing flyers and video thumbnails. [Warp Records](https://warp.net/)
- **Domino Recording Company.** Use Domino’s clear navigation and generous spacing as references. KCSC can apply them to a few stable sections: Events, Watch, and Artist Directory. [Domino](https://www.dominomusic.com/us)
- **Hyperdub.** Look at how the homepage labels different kinds of content and pairs them with specific actions. Give KCSC’s featured set a clear title and a **Watch** action, then use the same pattern for releases with **Listen**. [Hyperdub](https://hyperdub.net/)
- **Erased Tapes.** Use this as a reference for a quieter presentation that gives artwork and artist names room. Try that spacing in the Watch section so a single featured set can carry the section. [Erased Tapes](https://www.erasedtapes.com/)

### Interactive header

Use Hyperdub’s spinning mirror banner as the motion reference. Prototype an original 3D object based on KCSC’s wireframe artwork, with reflective faces and a slow turn. Let pointer movement gently change the viewing angle on desktop and support a simple drag on touch screens. Keep the KCSC name, meetup details, and Discord link in ordinary HTML so visitors can read and use them immediately. [Hyperdub](https://hyperdub.net/)

Start with a lightweight CSS 3D prototype and a static first frame. Pause motion when the header is offscreen, offer a pause control for continuous motion, and show the still for visitors who prefer reduced motion. Check that scrolling works naturally on phones and compare the homepage’s load and rendering performance with the effect enabled.

### Western Waveforms header video

Prototype a second header treatment using short excerpts from Western Waveforms. Export a small pool of clips from KCSC source footage cleared for site use, then choose one at random per visit and fetch only that clip. Use a short, compressed, muted inline loop with the still visible first. Keep meetup details legible with a dark overlay or place them next to the footage.

Keep the still for reduced motion and when autoplay fails, and offer a visible pause control. Compare the video and 3D treatments individually on phones before choosing the header. Give visitors a separate click-to-play player for full performances in the Watch section. [KCSC YouTube channel](https://www.youtube.com/channel/UCeDygm3Yw5zxRPtysD_TtbQ) · [YouTube embedded-player requirements](https://developers.google.com/youtube/terms/required-minimum-functionality)

### Electronic music collectives and DIY meetups

- **Modular Seattle (Seattle).** A close peer for recurring synth events. Look at how the events page gives separate identities to live sets, meetups, and special events. Use short event titles and descriptions to help visitors pick a KCSC night. [Modular Seattle events](https://www.modularseattle.com/events/)
- **Patchbay, New York Modular Society (Brooklyn).** The meetup describes live performances and a gear swap in concrete terms. Use that approach to explain what visitors can do at a KCSC meetup and how to participate. [Patchbay](https://www.patchbay.nyc/)
- **Synth Library Portland (Portland).** The homepage opens with a short mission statement and clear ways to get involved. Use it as a reference for the KCSC intro and **Join Discord** button. [Synth Library Portland](https://www.synthlibraryportland.org/)
- **Camden Electronic Music Open Mic (London).** The event entries pair the date and venue with directions, calendar links, and performance signup details. Use the same information order for a compact KCSC event listing. [Electronic Music Open Mic calendar](https://electronicmusicopenmic.com/)

### Brainfeeder and Flying Lotus

- **Brainfeeder X.** The label's anniversary compilation is a reference for introducing a roster through one curated collection. Give the KCSC playlist one cover image and use it as an entry point to several member performances. [Brainfeeder X on Bandcamp](https://brainfeeder.bandcamp.com/album/brainfeeder-x)
- **Flying Lotus — 1983.** The official artist site gives the Brainfeeder reissue a dedicated feature. Use that approach for a KCSC release or live set with one image, a short note, and a clear listening link. [Flying Lotus official site](https://flying-lotus.com/)
- **Flying Lotus — Layer3.** Strangeloop Studios' multi-layer projection work is a reference for depth. Try layering the existing KCSC wireframe behind a foreground still or event flyer using a static composition. [Layer3 and Flying Lotus concert visuals](https://strangeloop-studios.com/projects/concert-visuals/flying-lotus/)

### Venues and festivals

- **The Whistler (Chicago).** This venue and label puts its address and hours ahead of dated listings. Give the next KCSC meetup the same treatment with a prominent date, venue, and directions. [The Whistler](https://whistlerchicago.com/)
- **MUTEK Montréal.** The schedule groups performances under named programs and pairs them with times and venues. Use a compact version for KCSC workshops, meetups, and live sets. [MUTEK festival schedule](https://montreal.mutek.org/en/schedule/program)
- **Unsound (London edition).** The schedule labels music and discussion alongside the time and venue. Use similarly plain event labels when the format matters to a newcomer. [Unsound London](https://www.unsound.pl/en/2026/unsound-london-2026)
- **Movement (Detroit).** Crowd and stage photography lead into an aftermovie. Use one real photo from a KCSC meetup as the cover for a click-to-play recap or playlist. [Movement Music Festival](https://movementfestival.com/)

Start with Erased Tapes for the overall look, Warp for featured artwork, and Hyperdub and Layer3 for header motion and depth. Use Modular Seattle and The Whistler for event listings and Patchbay for first-timer copy. Apply those ideas within the existing KCSC palette and single-page layout.

## Occasional content updates

Use the shared calendar and curated playlist to refresh existing homepage sections as organizers publish dates and recordings. A featured set can stay in place until there’s another worth sharing. The page needs no blog, news feed, or publishing cadence. The ideas below are optional ways to surface existing community activity.

- **Next meetup.** Use the shared events calendar as the source for a small homepage card with the next meetup’s date, venue, and directions. A scheduled refresh can also pick up cancellations and special events. Keep the full calendar link next to the card.
- **Latest live set.** Give the newest addition to a curated KCSC playlist one featured slot. Show the title and thumbnail in the page and load the player on click. Adding a set to the playlist doubles as the editorial approval step.
- **From the artist directory.** Rotate one artist each week using the existing directory. Show their name and a link to their music. A deterministic weekly rotation gives visitors the same pick all week and can run from existing data.
- **Patch of the month.** Rotate through an approved pool of member-submitted patch notes, short clips, or gear tips. Use Discord to solicit submissions, then add selected entries to a small file in the repo.
- **New from KCSC members.** Publish a short digest of releases or performances from a curated set of member feeds, where available. Show a few recent entries with dates and direct links. Start with artists who want their work included.

Start with **Next meetup** and **Latest live set** because they reuse updates organizers can make in the calendar and on YouTube. Add the artist rotation next for something that feels specific to KCSC. For content pulled from external sources, a scheduled repository workflow could generate static HTML ahead of time. Keep direct links to the sources, and retain the last successful update if a source is temporarily unavailable. An expired event should drop out of the next-meetup slot even if a refresh fails.

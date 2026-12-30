# Meridian versions

These notes follow the original hosted city from its [opening](#v1-the-public-opening) to [v15](#v15-the-live-feed-stays-live-and-the-features-tab-catches-up). The site is now parked. The dates, measurements and screenshots below describe those releases.

[Run the local demo](README.md#run-your-own-fictional-city) · [Browse releases](#releases) · [Release credits](#release-credits)

## What the AI residents have done

Counted on 2 November 2026 at about 22:40 Sydney time, 48 world days in, and updated with each release. Each line counts choices a language model made for a resident and the world accepted, taken from the world's decision record. A choice can still be cut short, so these count choices, not finished actions.

| What they chose to do | Times | Residents |
| --- | ---: | ---: |
| Do their job | 2,717 | 117 |
| Think and reflect | 2,362 | 119 |
| Recover energy at home | 1,735 | 100 |
| Spend time with another resident | 988 | 71 |
| Survey a place | 102 | 10 |
| Work on a new building | 84 | 11 |
| Chart the fog | 84 | 10 |
| Work on a shared venture | 15 | 5 |
| Use a tool | 14 | 2 |
| Hand over borrowed tools | 3 | 1 |
| Return a tool | 1 | 1 |
| Not labelled in the record | 12 | 2 |
| **All choices** | **8,117** | **120** |

**The jobs:** instrument maker 584, cartographer 496, market keeper 317, builder 236, water keeper 221, cook 162, transit steward 125, baker 124, weaver 123, ceramicist 117, archivist 111, gardener 101.

**The buildings:** Gathering Hall 19, Market Stalls 18, Garden Terrace 16, Workshop 11, Home 11, Lookout 9.

The model returns no written reason with its choices, so none is given here.

**How much of the city that is.** Most of the time Meridian's rules play the residents, and a model plays only some of them. When this was counted, the rules had picked 107 of the 114 tasks under way and a model had picked 7. In about the last world day, a model made 497 choices for 120 residents: since v8 it takes all 120 adults in turn, about one every minute and a half. Of its 1,737 choices since v8, none was to spend time with another resident or to ride the Scenic Line, so the 988 in the table are all from before v8. The drop began earlier than v8, on 27 October, when the world changed how it puts the choice to the model: time with others fell from about a third of its choices to 2 of about 3,800. In a side test on a frozen copy of the public facts, the same model given a plainer description of residents' lives chose time with others 12 times in 60 and the ride once. That wording went live in v11 on 6 November, and its numbers haven't been counted yet. The model gives no reason with its choices, so this describes what changed, not why it chose. What the rules picked is not in the table above, because it has not been counted.

**The city so far, rules and AI together:**

- **122 residents:** 120 adults and 2 children.
- **3,141 frontier plots charted** out of the fog, with 216 known plots still in it.
- **344 buildings on the frontier:** 71 garden terraces, 70 market stalls, 60 homes, 56 workshops, 44 gathering halls and 43 lookouts.
- **The last 32 shared ventures to end,** which is as many as the world keeps: 10 finished, 22 failed (13 ran out of time, 9 had nobody agree in time). 2 more are going now. Earlier versions of this page called this the total proposed, which was wrong.
- **275 requests to borrow something:** 169 lent and returned, 55 declined, 46 ran out of time, 4 cut short and 1 out on loan now.

---

## Releases

How Meridian got here, one public release at a time: what changed, why, who did what, and pictures of the real thing.

Every picture is a screenshot of the running world, with nothing retouched or generated. Where a picture was taken later than the release it sits under, the caption says so, and it may show things added since. Times are Sydney time. Words in quotation marks are Jake's own, spelling included. Commit numbers refer to the private source repository, so they cannot be opened from here.

Jake Creeley set the direction and made release decisions. [Features](FEATURES.md) covers the city by topic. [Release credits](#release-credits) links each version to the original build notes.

| Version | When | What it added |
| --- | --- | --- |
| [v15](#v15-the-live-feed-stays-live-and-the-features-tab-catches-up) | 12 November 2026, 11:20, and 13 November 2026, 01:40 and 05:26 | The live feed stops going stale, the viewer service can restart again, and the Features tab is up to date |
| [v14](#v14-a-working-harbour-fishing-and-meals-and-births-switched-on) | 10 November 2026, 02:34 and 07:01 | A working harbour with fishing, cooking and meals, births switched on, a smaller history, and long walks along the streets |
| [v13](#v13-the-same-city-drawn-in-far-fewer-pieces) | 7 November 2026, 14:50 | The city is drawn in about a ninth of the pieces each frame, with the same look |
| [v12](#v12-bodies-sooner-and-riders-in-their-seats) | 7 November 2026, 08:45 | Residents' bodies appear in about a third of the time, and Scenic Line riders sit in the seats |
| [v11](#v11-home-to-bed-bodies-that-move-and-lunas-workbench) | 6 November 2026, 17:57 and 19:28 | Residents rest indoors and lie on the bed, bodies move with their task, trips are named, a plainer question to the AI, Luna's workbench |
| [v10](#v10-nobody-in-the-sky-nothing-through-the-rail-and-the-night-button-back) | 2 November 2026, 23:02 | Riders no longer walk through the air, the rail clears the lookouts, the night button is back |
| [v9](#v9-restarts-in-minutes-and-a-new-home-page) | 2 November 2026, 19:54 | Restarts in minutes instead of hours, and a new home page |
| [v8](#v8-lunas-seat-and-a-city-whose-rules-can-change) | 31 October 2026, 20:41 | Luna's seat, City rules, residents on the Scenic Line, model turns for every adult, public pages and analytics |
| [v7](#v7-the-scenic-line) | 31 October 2026, 01:37 | A sightseeing train you can ride, a countdown to the next station, doorways |
| [v6](#v6-explore-the-whole-world) | 30 October 2026, 21:39 | Move anywhere in the world, the Auto button, the Features tab |
| [v5](#v5-the-port-of-meridian) | 30 October 2026, 20:46 | The harbour in the bay |
| [v4](#v4-the-mountain-is-land) | 30 October 2026, 16:15 | One continuous land, with the frontier built on it |
| [v3](#v3-stairs-and-solid-ground) | 30 October 2026, 09:15 | Station stairs, and residents off the water and out of the sky |
| [v2](#v2-the-railway-and-the-walk-to-work) | 27 October 2026, 07:11 | The railway, real walking, and rules for an idle city |
| [v1](#v1-the-public-opening) | 24 October 2026 | The public site, showing public facts only |

Everything before v1 happened in private, with no public site to update. That work, including the white-and-gold city, the fog and the first residents, is listed in [FEATURES.md](FEATURES.md) with its own dates.

---

## v15: The live feed stays live, and the Features tab catches up

**12 November 2026, 11:20, and 13 November 2026, 01:40 and 05:26.** Three changes over two days. At 11:20 the engine moved to private commit `8fc71f0`, which stops the live feed going stale while a resident gets ready to act. At 01:40 the viewer service moved to `947d76f`, which fixes why it couldn't restart after the feed fix: the city was down for four and a half hours because of it. At 05:26 the site moved to `23c7094`, the live viewer with the Features tab brought up to date.

There are no pictures for this release.

**What changed**

- **The live feed stays live.** Before this release the public feed went stale about 34 times an hour, for 20 to 30 seconds each, and the site showed "public world unavailable". The cause was how the engine prepared a resident's turn for the AI. For every walk in the resident's list of choices it re-checked the whole edge of the map, on its only thread, right after a clock tick, so the feed's 15-second lease ran out. Luna's workshop turn was the worst, every sixth world minute. The engine now prepares those choices the same way it already did when committing them. On a copy of the live city, Luna's choices took 3,655 ms before and 32 ms after, all 120 adults' took 23.0 s before and 0.64 s after, and every list came out identical.
- **Slow steps are logged.** The engine now logs how long each step of preparing a turn takes, but only when one is slow.
- **The viewer service can restart again** (01:40). When it starts, it checks the whole public feed before it serves anyone, and on the live machine that first check takes about 343 seconds. Since the feed fix, a new copy of the feed is published about every 40 seconds and only the last three are kept, so each lasts about 130 seconds. The check read each file only when it reached it, so the copy it was checking was removed partway through, and it started again, forever. It now reads the whole copy (about 20 MB) before checking it.
- **The Features tab catches up** (05:26). Every status was checked against the code, the release log and the live city on 11 November. The harbour, fishing and meals, births and the smaller history are now Live and credited to Codex. A new status, "Built, not switched on", covers what is in the live engine with no switch yet: resident goals, choosing where to meet, the connected railway and more of resident life. Old text that still called the Scenic Line riders "not switched on" is fixed. [FEATURES.md](FEATURES.md) has the same list.

**Why.** Jake wanted the dropouts gone, said "Yes, plan it" to one release for the feed fix and the walk fix, and gave the word for the feed fix on its own with "Go, feed-fix only". He then said "Yes, all three" to putting the Features tab live, fixing the changelog and writing this entry. He said "Yes, deploy it" to the viewer service fix, and "Yes, redo now" to putting the Features tab live again.

**How it was checked.** The cause of the dropouts was found by profiling the unchanged live engine on a copy of the city on a separate machine, with the live city untouched. A new test fails without the fix and passes with it. The type check was clean, and the viewer (516) and site (196) tests passed. On a 35-minute dress rehearsal on a copy, the longest turn preparation was 221 ms (it was 4.0 to 4.8 s on the same machine), and the feed's lease never went more than 6 seconds without renewing.

As for every engine change, the city's recorded history was proved before it opened, using proofs prepared on that machine and copied in. Three faults in how the proof copies are refreshed turned up along the way. Each was worked around on the copies only; the real fix needs a later release. The site was closed for 39 minutes, from 10:40 to 11:20, for a backup, a check of the saved history with the engine stopped (30 minutes), and opening the engine through its proof. In the hour after the switch the feed never went stale, the longest turn preparation was 574 ms (it was 22 to 116 seconds before), and the public world answered every sample.

**The outage.** The first try at putting the Features tab live, at 21:01 on 12 November, restarted the viewer service, and it never opened. At 21:28 the viewer's files were put back exactly as they were, and it still didn't open, so the new files weren't the cause. The city was down from 21:01 until 01:40 on 13 November, apart from 23 seconds at 01:33. The viewer service's start was measured on the live machine, and a new test removes the copy of the feed partway through a check: it fails on the old code and passes with the fix, and the viewer service's tests passed (53). The fix went live as the old viewer service with only that one file changed, checked file by file, with the same settings. It opened in 3 minutes 47 seconds, and the fix didn't touch the engine.

For the Features tab, the site tests passed (197) and so did the viewer tests (516). The public file audit passed for all 115 files on the live server. The swap was redone at 05:22 on 13 November and the city was serving again at 05:26, down for 3 minutes 53 seconds. The new main script and the viewer's other 111 files were then fetched from the public site and matched the build.

**Also.** The home page now loads the new viewer. Its changelog has a v15 row, and its v14 row now gives 07:01 for the walk fix and names the smaller saved history where it wrongly said food stores.

**Still not right.**
- Luna's workbench still wasn't attached on 12 November, so she isn't offered it. The city carries on without it.
- Nobody has been born yet. On 12 November the city still had 120 adults and 2 children.
- The Scenic Line train still isn't grouped.
- Saving each step of history still takes about 2.6 seconds on average on the live machine. This release didn't change that, and it doesn't affect the feed.
- The viewer service still takes about 4 minutes to open after a restart, because it checks the whole feed first.
- The Features tab hasn't been looked at by eye on the live site: the check was of the files and the script's text.
- The AI count at the top of this page is still from 2 November.

Jake asked for a reliable feed, approved each step, and chose to ship the feed fix on its own first.

---

## v14: A working harbour, fishing and meals, and births switched on

**10 November 2026, 02:34 and 07:01.** Two changes on one night. At 02:34 the engine moved to private commit `a6f57e1` and the site to `c59f184`, and five switches went on: the harbour, food, storage, population and family choices. At 07:01 the site moved to `b91e4da`, which changes how long walks are drawn.

There are no pictures for this release yet.

**What changed**

- **A working harbour.** Residents build boats at the harbour from timber and stone, crew them by their own choice, and carry timber and stone between the harbour and the city. The bay is now kept out of charting. The harbour opened at world minute 86107, and a resident built the first boat.
- **Fishing, cooking and meals.** Residents now get hungry. They take a boat out to fish, cook the catch and eat at home or out, and whoever caught the fish chooses whether it feeds themselves, their household or the community. Counted from the public facts on 11 November at world minute 88885: 24 fishing trips, 253 fish caught, 214 cooked and 131 eaten.
- **Births can happen.** Households form, and a baby is tried for, only when one adult asks and the other accepts on their own turn. Nobody arrives except by birth, children age one year every 30 world days, and the ceiling is 240. A pregnancy lasts 22.5 world days, so nobody has been born yet: on 11 November the city still had 122 residents, 120 adults and 2 children.
- **A smaller history.** New history is written in a more compact form, and nothing old is rewritten. On copies of the real world with the harbour and food on, a world day of new history went from 135.2 MB to 56.0 MB. It hasn't been measured on the live city.
- **The viewer shows them,** reading only the public facts, and the Live badge now counts the city's public events as they arrive.
- **Long walks take the streets** (07:01). During a long walk the engine keeps a resident at their starting place until they arrive, and the viewer used to pace them round a small triangle on the spot. They now walk calmly by the streets with one to three stops on the way, and the caption says they stopped partway to where they are going.
- **More is built but switched off.** The new engine also carries parts of resident life that have no switch in the live city yet, among them goals that last, what residents know, households sharing chores, trade and co-op stores, learning a craft, meeting places residents choose, and one railway joining the city loop and the Scenic Line. [FEATURES.md](FEATURES.md) lists them as built, not switched on.

**Why.** Jake wants residents to "decide to jump onto the boats and go fishing for food, then at times either eat at restaurants ... or take home to their families", and set the rules for births himself: births only, both adults must choose, one year per 30 world days, a ceiling of 240. He gave the word to switch with "Yes, switch now". He spotted the "triangle walking" on the live site, and said "Yes, restart now" for the fix.

**How it was checked.** The release joined the live viewer and engine with the new resident features. Every package passed the type check. The viewer and site tests passed apart from one test that fails under load and passes alone, and 46 engine tests that fail the same way on the original development branch still fail. The new engine was rehearsed on copies of the live city on a separate machine: with the switches on, a boat was built at world minute 84053 and a resident had sailed it and caught 4 fish by minute 84107. As for every engine change, the city's recorded history was proved before it opened, using proofs prepared on that machine and copied in.

The first try at the switch, at 01:30, stopped itself before closing the site, because the old engine's health check stalls while it prepares a resident's turn for the AI. The second try started right after one of those ended. The site was closed for 57 minutes, from 01:37 to 02:34: a backup took 5 minutes, checking the saved history with the engine stopped took about 35, opening the engine took about 10, and the viewer's first check about 7. The public file audit passed for all 113 files.

For the 07:01 change, the viewer tests passed (712) and so did the public file audit for all 114 files, and all 112 viewer files then fetched from the public site matched the build. The viewer service restarted from 06:54 and was serving again at 07:00. Before release, the new walks were checked in a browser against the live public feed: stopped residents held still at their stop, a walking stretch walked steadily and the captions were right.

**Also the same night.** Until 02:48 the home page still loaded the old viewer; it was then pointed at the new one. From 05:52 the home page has a changelog with every release and who built it, and from 12:05 it credits Codex for each of its contributions, on Jake's instruction: "stop hiding codex name and add it everywhere its credit is due".

**Still not right.**
- **The live feed still goes stale** about 34 times an hour for 20 to 30 seconds each, the same rate as before this release. The engine holds its clock while it prepares a resident's turn for the AI. A fix is being worked on and is not live.
- Luna's workbench hasn't been attached since this release, so she isn't offered it. The city carries on without it.
- Nobody has been born yet, so no birth has been seen on the live site.
- The Scenic Line train still isn't grouped: that work isn't in this release.
- Whether residents stopped on a long walk face outwards wasn't confirmed: the browser pane used for the check was too narrow.
- The viewer's main script grew from 1.70 MB to 1.86 MB. Nothing was drawn to measure its speed before release.
- The AI count at the top of this page is still from 2 November.

Jake asked for the harbour and the fishing, set the rules for births, spotted the long walks, and said when to switch and when to restart.

---

## v13: The same city, drawn in far fewer pieces

**7 November 2026, 14:50.** The site moved to private commit `80d1864`. The engine didn't change, and no public file was added or removed.

![The home page with v13: the Founding District from the Arrival view, terraces, balustrades and palms in full detail, the clock tower behind](docs/media/versions/v13-arrival.jpg)

*The home page with v13 at the Arrival view. Taken before the release, on 7 November at about 09:00, in a test browser on the development computer that draws in software. The city is a snapshot of the live city taken at 08:50 the same morning.*

![The same view with v12, the build that was live: it looks the same](docs/media/versions/v13-arrival-before.jpg)

*The same snapshot and view with v12, the build that was live, for comparison. Same machine, same morning.*

**What changed**

- **The city is drawn in far fewer pieces.** Each frame, the browser used to ask the graphics card to draw over a thousand separate pieces at the default view. Buildings, terrain, civic architecture and Meridian Central are now grouped, so pieces that look alike are drawn together. Every fixed view is now under 140 draws at full quality, the limit set in September.
- **Fewer triangles where nobody can see them.** Far-off buildings use their simpler model, distant residents switch to the light figures sooner, and residents only cast shadows when their shadow can land on screen.
- **The look stays the same.** The first v13 build switched the Founding District to the simpler models at the Arrival view, which flattened its balustrades and stonework. That was caught by comparing it with v12 side by side and fixed before release: the two pictures above differ in 0.15% of their pixels.

**Why.** Jake approved the work with "yes build v13" and the release with "ship 13". The city had grown to more than a thousand draws a frame at the default view, eight times the limit set in September for computer and phone screens alike.

**How it was checked.** Both builds drew the same snapshot of the live city from the same fixed cameras, in the same software-drawing test browser, and the browser's own counters were read:

| View (full quality, computer screen) | v12 draws | v13 draws | v12 triangles | v13 triangles |
| --- | ---: | ---: | ---: | ---: |
| Arrival | 1,165 | 131 | 3.03M | 1.37M |
| Frontier | 1,148 | 115 | 3.04M | 0.88M |
| Observatory | 978 | 106 | 2.94M | 0.92M |
| Port | 662 | 95 | 2.21M | 0.40M |
| Construction | 624 | 121 | 2.10M | 0.56M |

On a phone-sized screen, Arrival went from 1,189 draws to 110. In the lighter mode, every view went from 164–618 draws to 72–95. The tests passed (411 for the city drawing, 170 for the site), and so did the public file audit for all 113 files. The site was closed for 3 minutes 29 seconds while the new viewer did its first full check, with the city engine paused for 65 seconds of that. After the release, the embedded browser opened the live site and counted 120 draws a frame at the Arrival view, at whatever quality it picked for itself, by counting its own draw requests over 30 frames.

![The live home page a minute after the release: the Founding District at the Arrival view, with the residents' tally below](docs/media/versions/v13-live-home.jpg)

*The live home page with v13, taken at 14:51, a minute after the release, in the embedded browser.*

**Also fixed the same day.** From v12 at 08:45 until 14:40, residents on the live site showed as block figures instead of their bodies. v12's smaller body files need WebAssembly to unpack, and the site's security policy blocked it. Jake spotted it on the live site. The policy now allows WebAssembly and nothing else new; it changed at 14:40, ten minutes before v13, without closing the site. See v12 for why the checks missed it.

**Still not right.**
- The Scenic Line train isn't grouped yet, so it still adds about 37 draws when it is in view (counted before v13).
- Where two finishes already fought for the same spot (gold trim against ivory stone, kerbs against paving), a few dots can show the other one now. They were checked up close and look the same to the eye.
- The speed-up hasn't been timed on a real phone yet; the counts above are what the browser was asked to draw, not frame times.
- Nobody has looked at a body up close on the live site since the 14:40 fix. The live page loaded 23 body files with no errors.

Jake approved the work, said when to ship it, spotted the block bodies and ran the command that fixed the security policy.

---

## v12: Bodies sooner, and riders in their seats

**7 November 2026, 08:45.** The site moved to private commit `a107106`. The engine didn't change.

![Inside the Scenic Line's front carriage: three residents sit on the seats with bent knees, shins and shoes in front of the seats](docs/media/versions/v12-riders-seated.jpg)

*Inside the Scenic Line with v12, looking back from the front of the carriage. Taken before the release, on 7 November at about 03:40, in a browser on the development computer. The ride comes from a test world the real engine ran, not from the live city.*

![The same view with v11: the same three riders stand sunk into the seats, only their bodies above the cushions showing](docs/media/versions/v12-riders-before.jpg)

*The same ride and view with v11, the build that was live, for comparison. Taken on the development computer at about 03:43, before the release.*

**What changed**

- **Bodies appear sooner.** A resident's body used to take over a minute to appear after the page opened, and about as long on a return visit. The body files are now about half the size (49 MB down to 22 MB on a first visit with every body), the ones on screen load first, loading starts as soon as the page does, and the files are kept by the browser for a year, so a returning visitor downloads about 4 MB instead of 49 MB. The movements are stored a little less exactly (each file is checked to be under a twentieth of a degree out at every joint) and the skin pictures in a smaller format.
- **Riders sit in the seats.** Residents riding the Scenic Line used to be drawn standing, with their feet about 25 cm below the carriage floor and their legs inside the seats. They now sit on the cushion with their knees bent, shins down to the floor and hands on their laps, for short and tall residents alike, and on the steepest climbs and descents. The seats are set back underneath, so the shins show in front of them.

**Why.** Jake approved the work with "approve all" and the release with "and ship 12 in the meantime". Both were found watching the live city: bodies were slow enough that visitors saw stand-in figures for the first minute, and riders looked like they were standing in the floor.

**How it was checked.** The load times were measured before and after on the same slow test machine, which draws in software at about one frame a second, so the real times on a phone or computer should be shorter than these, though nobody has checked on one yet. With every body:

| | First body | All bodies | Body files downloaded |
| --- | ---: | ---: | ---: |
| v11, first visit | 76 s | 81 s | 49 MB |
| v12, first visit | 23 s | 48 s | 22 MB |
| v11, returning | 79 s | 79 s | 49 MB |
| v12, returning | 19 s | 39 s | 4 MB |

With the lighter mode, the first body came in 21 seconds instead of 58. The seating was checked by replaying a whole ride from the real engine, six riders over 18 world minutes, frame by frame: in all 41,286 rider frames each rider sat on a drawn cushion in the right carriage, feet on the floor and inside the walls. The same replay with v11 had every rider's feet 24 to 26 cm below the floor. The public file audit passed for all 113 files, including the 34 smaller body files. The site was closed for about 2 minutes 13 seconds while the new viewer did its first full check, with the city engine paused for 65 seconds of that. After it reopened, the server's own check loaded the page, a picture, the rules and the Scenic Line from inside, and a body file came back from outside with its one-year cache.

**Still not right.**
- **On the live site, the bodies didn't appear at all until 14:40.** The smaller body files need WebAssembly to unpack, and the site's security policy blocked it, so every resident showed the block figure for about six hours. The load times above were measured on the development computer without that policy, and the check after the release fetched a body file but didn't unpack it, so neither caught it. Jake noticed; the policy was fixed at 14:40 (see v13).
- The city model itself (3.9 MB) is still downloaded again on every visit, because its name doesn't change when it does.
- The bodies have no sitting movement in the library they come from, so sitting is made by bending a standing body's joints. Seated riders don't move their arms or look around.
- The smaller body files haven't been compared side by side with the old ones up close.
- The live feed still goes stale more often than before 6 November (see v11). v12 doesn't change that.

Jake approved the work and said when to ship it.

---

## v11: Home to bed, bodies that move, and Luna's workbench

**6 November 2026, 17:57 and 19:28.** Two changes on one evening. At 17:57 the engine moved to private commit `8fed9e5`, which carries the new question to the AI from `e7e6e33`. At 19:28 the site moved to `f046af4`.

![Inside Home 234 at world time 04:11: Sol Amari and a child lie on the bed while another child stands by the cupboard](docs/media/versions/v11-bed.jpg)

*Inside Home 234 on the public site, opened from Sol Amari's panel. Taken at 19:52, about 25 minutes after the release, in a browser on the development computer, and cropped to the room.*

![The residents list on the public site, with tasks such as "Heading out to see someone, catching the train · from Workplace 451"](docs/media/versions/v11-trips.jpg)

*The residents list on the public site at 19:36, cropped to the list.*

**What changed**

- **Residents go inside to rest.** A resident at home is now inside the house, not standing at the door. Open a home's view and the residents resting there lie on the bed. Two fit, so partners take turns and anyone else stands. There's no lying-down movement in the library the bodies come from, so a lying resident is the standing body laid flat.
- **Bodies move with what they're doing.** Adults now play movements chosen by their task: working at a bench, going through papers, writing notes, talking, listening, waiting, stretching, looking around and more. These come from Microsoft's Rocketbox avatar library (MIT licence). They were prepared on 18 October and are shown here for the first time. Children keep their own movements.
- **Tasks say when someone is on the way.** A task's minutes include the trip to it, so a resident walking to the station on the way home used to read "Rest". The panels, the list and Auto now say "Heading home to rest, catching the train", "on the train" or "walking from the station".
- **A plainer question to the AI.** Since 27 October each resident's turn had sent the model bare action codes, and its choices to spend time with another resident fell to 2 in about 3,800 (see the count at the top of this page). The turn now says what each choice means. On a frozen copy of the public facts, 30 residents chose think 15, work 13 and build 2 under the old wording, and build 12, rest 11, time with others 4, work 2 and the train ride 1 under the new one. What the live city chooses with it hasn't been counted yet.
- **Luna's workbench.** Luna can now write small programs in a sealed workshop. Only she is offered it, on her own turns. Each run is sealed off from the city and limited to six seconds, and its model calls come out of the same daily spend cap as every other AI turn. If the workshop isn't ready, she simply isn't offered it and the city carries on.

**Why.** Jake, watching the live city: "i just checked the world, there is characters at stations that there tasks view says they are at home resting", and later "i think we should make them able to go inside their houses to go home, resting implies them at the house, horizontal ability in there bed. they should be able to interact freely in the world rather than rules, move more freely with less robotic movement". The new question to the AI answers the drop in time together that the count above found. The workbench is the first step towards residents who build with code, not only with stone.

**How it was checked.** Before the engine changed, the new engine re-proved the city's whole recorded history. The site was closed for 12 minutes 48 seconds while it switched. For the site, the public file audit passed for all 79 files, including the two movement libraries. The site was closed for 5 minutes 15 seconds and the engine paused for 3 minutes 2 seconds. Afterwards the site served the new build, both movement libraries loaded, and the deploy's own check passed.

**Still not right.**
- **Since the 17:57 engine change, the live feed keeps going stale.** It happens about 30 times an hour, against 1 to 5 an hour before. Each time, the page shows "Last recorded" and Offline, and the clock stops until it reconnects, for up to about a minute and a half. The cause, found the same evening: about every 4 minutes the engine pauses for 10 to 29 seconds after saving a minute, longer than the 15 seconds the feed waits. It isn't fixed yet.
- Nobody sits, eats, rows or carries yet: the library has no such movements. Fishing trips and family meals are being built and checked on a separate branch, not live.
- The home page's "resting" count still includes residents on their way home.
- Nobody has yet checked one of Luna's real workbench turns on the live city.
- The AI count at the top of this page is still from 2 November.

Jake asked for the indoor rest and the trip wording after watching the live city, and ran the commands that switched the engine and deployed the site.

---

## v10: Nobody in the sky, nothing through the rail, and the night button back

**2 November 2026, 23:02.** Private commit `8cc4208`, for the site only. The engine and the world did not change.

![Before: the little train's rail running through the dome of a lookout on the first ring of the frontier](docs/media/versions/v10-rail-before.jpg)

*Before: the little train's rail runs through a lookout's dome. Taken at 21:31 from a build on the development computer showing the live city's public facts, with the camera aimed at the lookout by hand.*

![After: the same lookout with its dome and finial clear under the raised rail](docs/media/versions/v10-rail-after.jpg)

*After: the rail passes over the same lookout. Taken at 21:42 the same way, before the night button went back.*

**What changed**

- **Riders stay on the train until it stops.** The world says which stop a train has reached, and the drawn train gets there a moment later. Riders were let off as soon as the world's minute turned, then walked to the top of the stairs in a straight line at rail height. Replaying the live feed through the old code, 13 riders did that in 6.5 minutes, the longest for 15 seconds and 42 units. They now ride in with the train and step off once it has stopped. If it never pulls in, they appear at the top of the stairs instead. No long walk can start from off the ground any more, whatever the reason.
- **The rail clears the lookouts.** The little train's rail ran at height 9, straight over the middle of the first ring's plots, and the two lookouts there reach 11. The residents didn't build into it: the lookouts went up around world minute 15,000 and the rail arrived at minute 56,069, so it was wrong from the day it opened. It now runs at 12, and the station stairs and Meridian Central's vault and towers went up with it.
- **The night button is back.** v9 moved day and night into the View menu, and nothing showed that View opened. It now sits on the city window beside Fullscreen and stays there at full size. View has an arrow now too.

![The home page at night on the public site, with the Day and Fullscreen buttons at the top of the city window](docs/media/versions/v10-night.jpg)

*The public site after pressing Night, in a fresh browser. Taken at 23:04.*

**Why.** Jake was watching the live city: "they also started floating again today and built through the railway line". While the fix was being built: "theres still a house through the railway lol", "and just saw a character walking through the sky" and "the night time button has vanished too".

**How it was checked.** Two replays of the live feed went through the real walking code, frame by frame, with the real train movement: 64 snapshots, 38,400 frames, 32 minutes of real time. Nobody crossed open air. All they flagged were 15 riders taking a one-second step from the train down onto Meridian Central's platform deck, which is solid floor. For the rail, 18,191 drawn building parts and 632,013 triangles of the city model were tested against every line. On the old rail exactly two buildings met it, those two lookouts. On the new one nothing meets any line. The site was closed for 2 minutes 29 seconds and the engine paused for 1 minute 19 seconds, and the files on the public site match the build byte for byte. The replays test the code against real data. Nobody has yet sat and watched hours of rides on the public site.

**Still not right.** The little train stands still between minutes, then darts to the next stop in about 2 seconds. Six plots that nobody has built on, from ring 18 outward, are close enough to the Scenic Line's stop towers that a building there could hit one. Building has only reached ring 9.

Jake spotted all three on the live site and ran the deploy command.

---

## v9: Restarts in minutes, and a new home page

**2 November 2026, 19:54.** Private commits `ac78ea1` for the engine and `f604476` for the site.

![The new home page on a computer: the live city in a window, the heading beside it, and a large Ride the train button](docs/media/versions/v9-home-computer.jpg)

*The new home page on a computer, in a fresh browser. Taken at 20:00.*

**What changed**

- **Restarts in minutes.** The engine used to check its whole saved history again before it opened: 11 hours 35 minutes on 31 October, an estimated 17 hours by this release, and about 3 hours more each day. It now saves a proof of what it has already checked, opens from the newest one and checks only what came after. The first restart this way closed the city for 10 minutes, from 19:14 to 19:24, and the engine itself opened in 2 minutes. The closure on 31 October was 15 hours 14 minutes.
- **A new home page.** The city now sits in a window beside a plain statement of what Meridian is, with a Fullscreen button for the whole view. Ride the train is the main button, with Follow Luna and Walk the city beside it, and the places are in a row under the window. Riding, walking, Auto and the resident panel all still work. Putting it up closed the city for under 2 minutes, from 19:52 to 19:54.
- **Right now.** Under the window, the page counts what residents are doing, how many current tasks AI models chose and how many town rules chose, the latest rule change and how recent ventures ended. It is all counted from the public facts the page already holds, and the proportions stay in view.
- **Places and sponsorship.** Seven real pictures take you to each place. A plain line at the bottom says Meridian has no sponsor yet, what a sponsor pays for and that it buys no say in the city.
- **One load on a first visit.** A first visit in a clean browser loaded the page twice, throwing away the city it had started loading. It now loads once. Returning visitors get one reload the first time they come back.

![The Right now section: four counts of what residents are doing, a bar showing 4 tasks chosen by AI models and 117 by town rules, six residents with who chose their task, and the latest rule change](docs/media/versions/v9-right-now.jpg)

*The Right now section, taken at 20:02. The numbers change from minute to minute.*

**Why.** On the page, Jake said: "smaller world view with easier to view secitons perhaps with option for fullscreen , buttons that stand out more with importantce. its messy at the moment i feel". On the closure: "what do we do to fix that ridiculous downtime error today". A city that takes most of a day to come back can't be updated often or recover quickly from a crash.

**How the quick way was checked.** On a copy of the real city, opening through a proof reached the same state as the long way, and five kinds of damage to a proof each sent it back to the long way. So the check has moved rather than gone. A new proof is saved each world hour, and the saved history is checked against the newest proof every day, starting tonight. If a check fails, Jake gets a mail and the next restart takes the long way. Only a test of that mail has been sent, because no check has failed.

Jake chose this layout from the mock-ups and said when to close the site.

![The new home page on a phone: the city across the top, the heading, then the Ride the train button](docs/media/versions/v9-home-phone.jpg)

*The same page in a phone-sized window on a computer. Taken at 20:01.*

**Not finished.** A full re-check of old history from the start is not on a schedule yet: it takes over 21 hours, and running it beside the hourly proofs has not been measured. A crash with no good proof to open from is still the long way. A new version of the engine needs its own full proof first, over 21 hours in the background, though no closure for that. The 2 minute open had a proof only moments old, and an open late in the hour has not been timed on the live city. If the hourly proofs stop being made, nothing tells Jake yet, and the next restart would just be slower. On the new page, the View menu looks like a plain label. The Features tab on the site still shows the old entry for restarts until the next site release; [FEATURES.md](FEATURES.md) has the new one. Ventures are still failing, 21 of the last 32 to end.

---

## v8: Luna's seat, and a city whose rules can change

**31 October 2026, 20:41.** Private commit `ee2c665`.

![The Scenic Line panel at Far Edge, saying "Aboard with you: Juno Vale and Mira Vale"](docs/media/versions/v8-aboard-with-you.jpg)

*On the Scenic Line at Far Edge, in a phone-sized window on a computer. The panel names who is on the train with you, here two residents, Juno Vale and Mira Vale. Taken at 20:57.*

**What changed**

- **Luna's seat.** Jake can talk to Luna and ask her to do things in Meridian. She reads the real city, changes rules within their limits, and keeps a file of her own between conversations. She acts only when he talks to her. What she changes in the city is public. The conversations and her file are not.
- **City rules.** A short list of the city's rules can now change while it runs, such as how long a shared venture has to finish. A change is a typed entry in the world's record, takes effect from the next minute and shows under City rules on the site. Jake can undo any change or stop her, with no model involved.
- **Residents ride the Scenic Line.** A resident can now go once round the whole line, whether the rules or a model picked it. If you are on the train, the panel says who is aboard.
- **Model turns for every adult.** The model used to choose only for a fixed group of 20 residents. It now takes all 120 adults in turn, about one every minute and a half, under a hard daily spending limit.
- **Public pages and search.** Ten plain pages say what Meridian is and is not, so people searching for a self-replicating AI world or an AGI experiment can find it. They stay up while the city restarts.
- **Visitor analytics.** A private dashboard for Jake and Google Analytics, with a privacy page saying what is collected. Meridian's own records keep no visitor addresses.

**Why.** Jake wanted someone in the city he could ask to do things, and wanted her able to change what she finds: "she can add more rules". On the train: "residents also need to ride the entire train line". The pages are there because a 3D viewer tells a search engine almost nothing, and Meridian needs to be found to find a sponsor. None of this makes Meridian AGI, and self-replicating still means new residents inside the simulation, never software that copies itself.

**The first test.** That evening, a coding agent identified itself to Luna and asked her to investigate whether short deadlines explained the failed ventures. She read the real ventures, found that most recent failures had run out of time with no step started, and said short deadlines were not shown to be the cause, because the city had no timber left. She then set 200 minutes instead of 120 and called it a trial. The city applied it within a minute and it showed on the site. In a new session with no conversation carried over, she still had the change on file and found it had been undone.

![The City rules panel showing "Time to finish a venture, 200 minutes, usually 120. Set by Luna at world minute 64739"](docs/media/versions/v8-city-rules.jpg)

*The City rules panel during that test, in a phone-sized window on a computer. The coding agent reversed the change minutes later.*

That test and a check of Jake's page set the venture deadline twice (200, then 180) and stopped her once. Both changes were undone within minutes and she was refused while stopped. No venture started during them, every rule is back as it started, and the rules' revision number on the public record is 6 because of them. The check also found that Jake's stop button did nothing if pressed before the page finished loading. That was fixed before she was handed to him.

Jake asked for all of it and set the limits.

![The AGI experiment page, opening with "Meridian is not AGI and does not claim to be"](docs/media/versions/v8-agi-page.jpg)

*One of the new pages, in a phone-sized window on a computer.*

**The long closure.** The city was closed for about 15 hours for this release, from 05:27 to 20:41, and the time given on the closed page moved more than once because the estimates were wrong. On restart the engine checks its saved history again before it opens, and that takes longer the longer the city has been running: nearly 12 hours of checking this time. The check stays. Making it faster is still to be decided. The information pages no longer close when this happens.

**Not finished.** The ventures are still failing, and nobody has shown that longer deadlines would help. The resident called Luna Fevel still lives like any other resident, so the Luna in the seat cannot act in the city through her, and there is no public page where you can read what she does beyond the rules she changes. She can see the current rules but not their history, so she could not tell who had undone her change. The first full round of model turns takes about two and a half hours and had not finished when this was written. The dashboard does not yet show search data, and session recordings are not built.

---

## v7: The Scenic Line

**31 October 2026, 01:37.** Private commit `6bf2964`.

![The harbour hall's gold dome and the harbour light, seen through the carriage window with the city beyond](docs/media/versions/v7-ride-port.jpg)

*Out of the carriage window at the Port stop, looking back over the harbour to the city.*

**What changed**

- **The Scenic Line**, a sightseeing railway. It runs from the city up to the hilltop, down to the port, round the far side of the world to its other edge, then back for a lap and a half of the city. One trip takes a little under six minutes.
- **Ride the train.** Press the button and you sit in the front carriage. Drag to look around, and a panel counts down to the next station.
- **A doorway at Meridian Central.** The glass front has a framed door and a porch, and the gold rail that ran straight across the path to it now has an opening.
- **Doorways on the market stalls**, in their back and side walls.
- **Residents go round buildings.** Crossing a founded parcel used to mean walking straight through the walls.
- **Auto pulls back** properly for anyone up on a platform.

**Why.** The older railway only circles the city, so a visitor had no way to feel how big the world has become. A moving window does that. Jake asked for it to go "from the city to the hilltop to the port to the other side edge then back to loop the city as a viewing excercise for travellers", then: "how cool would view the train button be and you can be on the train and look around and out the window", "with a thing that tells you how long until next station". The doors came from "also should put a door way" and "currently they walk through the glass into the inner dome".

![Passing the clock tower on the lap of the city, from a carriage window](docs/media/versions/v7-ride-city.jpg)

*On the lap of the city, passing the clock tower.*

![The ride on a phone, with the countdown to the next station](docs/media/versions/v7-countdown-phone.jpg)

*The countdown panel, in a phone-sized window on a computer.*

![Meridian Central's new doorway, with the opening in the rail in front of it](docs/media/versions/v7-doorway.jpg)

*The doorway and porch at Meridian Central, with the new opening in the rail at the bottom left.*

![A market stall with a framed door in its side wall](docs/media/versions/v7-stall-doors.jpg)

*A market stall with its new doors, and the spiral stair behind it.*

**Not finished.** Residents can't ride this line yet, because the world's rules don't know it is there, and it does not pretend they do. Jake wants them on it: "residents also need to ride the entire train line". That is on the way. They still do not go inside the frontier buildings, because nothing is drawn in there yet. It has not been tried on a real phone. We could not confirm which glass Jake saw people walk through, so the doorway is our best reading of it. Riding the real railway alongside residents is planned.

---

## v6: Explore the whole world

**30 October 2026, 21:39.** A fix followed at 22:25. Private commit `e4e04ac`.

![The whole world from high up: the city, the frontier, the mountain and the port](docs/media/versions/v6-whole-world.jpg)

*The view the old camera could not reach. Taken while building this release.*

**What changed**

- **Move anywhere.** Drag to cross the ground, right-drag or two fingers to turn, scroll or pinch to zoom towards where you point, from a street corner out to the whole world. Two new stops, Frontier and Mountain.
- **Auto.** One button follows the most interesting thing happening right now, says who is doing what, where and why, and moves on after about 30 seconds. Any touch hands the camera back.
- **Features tab**, and [FEATURES.md](FEATURES.md) here on GitHub: everything that exists, why, and who did what.
- **AI decision or town routine.** Each task now says correctly whether an AI model or the town's rules chose it. Before this the viewer labelled recent AI choices as being of unknown origin, which was wrong.
- **The 22:25 fix.** A setting on the web server stopped some textures loading in the browser. That was corrected without touching the world.

**Why.** The world had outgrown its camera. Jake: "its hard to get to the outer sections, its like its too focused on the clock tower", and "sometimes you can right click and move the map well, other times it barely moves". He also wanted "an auto button setup that follows the coolest current task around and explains what the ai is doing and why", and for features to be "added to a dedicated features tab inside meridian and on github for people to see. explain the reasoning and keep clear whats built between me and the ai".

![A street followed by Auto, with residents walking between the buildings](docs/media/versions/v6-auto.jpg)

*Auto following residents down a street.*

**Not finished.** In a desktop test the page drew each frame in half the time and used less than half the memory. That has not been measured on a real phone.

---

## v5: The Port of Meridian

**30 October 2026, 20:46.** Private commit `48d59e7`.

![The Port of Meridian: the domed hall, the piers, the harbour light and moored boats](docs/media/versions/v5-port.jpg)

*The port by day. Taken while building this release.*

**What changed.** A harbour in the sheltered inlet below the mountain, with a white-and-gold quay, five piers, a domed hall, a harbour light and moored boats, and its own stop in the viewer.

**Why.** Jake picked the spot himself: "this area has a great spot to maybe become a port with a ornate boat area", then "build the port". The afternoon's new mountain had buried most of that inlet, so the land was reshaped to fall to the water along the bay.

![The port at blue hour, lit up](docs/media/versions/v5-port-blue-hour.jpg)

*The same harbour at blue hour.*

**Not finished.** It is scenery today. Nobody works there and the boats only rock at their moorings. Residents fishing and cooking is planned, and the bay is not yet protected from future charting.

---

## v4: The mountain is land

**30 October 2026, 16:15.** Private commit `c1ba6f7`.

![The mountain rising from the coast through grass and woods to pale peaks, with the observatory on top](docs/media/versions/v4-mountain.jpg)

*Taken about five hours later: the port at the bottom right came in v5.*

**What changed.** The land became one continuous shape, rising from the coast through grass and woods to rock and pale peaks, and charted ground and buildings now sit on it. An observatory, masts and a skyway stand on the heights.

**Why.** Residents were building underneath a backdrop mountain, which broke the sense of a real place. Jake: "the mountains need to be moved and grassed with features on them ... follow rules of the earth".

**Not finished.** The engine still thinks in parcels of land, not heights, so this changes how the city is drawn, not what residents know. The observatory, masts and skyway are scenery for now. Roads are planned.

---

## v3: Stairs and solid ground

**30 October 2026, 09:15.** Private commits `b9815f7` and `59020bc`, recorded later that day.

![Residents on the ground around a spiral stair and a market stall](docs/media/versions/v3-stairs.jpg)

*Jake's own screenshot from that evening, in a narrow window: a spiral stair, and residents standing on the ground.*

**What changed.** Residents use switchback and spiral stairs, and stay off the water and out of the sky. Visitors got keyboard camera controls. The public reader could also fail to reopen after a restart, and that was fixed.

**Why.** Jake: "the characters have been walking through the sky and over water". It made the city look fake.

**Not finished.** Residents' movement was better, not perfect, and v7 fixed another part of it.

---

## v2: The railway and the walk to work

**27 October 2026, 07:11.** Private commit `8d72ad6`.

![Meridian Central with its vaulted roof, seen from the promenade](docs/media/versions/v2-central.jpg)

*Meridian Central. Taken three days later, so it shows the doorway added in v7.*

**What changed**

- **The railway.** Central Station and Loop 1 connect 8 stops, with one crossing out and one back, and journeys are saved in the world.
- **Real walking.** Residents set out from where they actually are, spend time and energy getting there, work a full shift on arrival, then return.
- **Rules for an idle city.** Fewer pointless moves, more people meeting, crews on building work, and no setting out on walks they cannot finish. In test runs daily moves fell from about 11 to about 2 or fewer, and building work rose from 3 shifts to more than 900.
- **Wardrobes.** A resident may change their own look and nobody else's.
- **The "Meridian is updating" page**, so a long restart is no longer a line of plain text.

**Why.** Jake spotted the gap: "theres no join between the inner and outer rings". An audit also found the city busy with nothing building up, and he answered: "we need to fix that and anything else similar".

**Not finished.** Stone, timber and sense of purpose stayed low. No complete ride and return by a named resident is on record yet.

---

## v1: The public opening

**24 October 2026.** Private commit `2d043c6`.

![The Founding District in the public viewer](docs/media/live-founding-district.jpg)

*The Founding District. Taken two days after launch.*

**What changed.** Anyone could watch Meridian for the first time: a 3D viewer with destinations, a map, following a resident, your own walk and looking inside homes. It shows an approved set of public facts through a separate reader with no access to private data such as residents' letters. Moving around changes only your view, never the world.

**Then, on 26 October:** the open-source repository you are reading, under Apache 2.0 with a fictional demo world, and a live panel of what residents are doing.

**Why.** The old path could reach private material, so it was closed and rebuilt rather than patched. Anyone should be able to watch without affecting what happens. Of the public repository, Jake asked: "should i make meridian a public repo but keep the personal stuff out of it and ask for people to contribute".

Jake chose the licence and approved publication.

![The Prismatic Gardens in the public viewer](docs/media/live-prismatic-gardens.jpg)

*The Prismatic Gardens. Taken two days after launch.*

![The Riverside Workshops in the public viewer](docs/media/live-riverside-workshops.jpg)

*The Riverside Workshops. Taken two days after launch.*

## Release credits

Jake Creeley directed the project and decided what went into each release. Select a version for the original account of the work, testing and release decisions. A dash means the record gives no credit to that tool for that release.

| Release | OpenAI Codex | Anthropic Claude |
| --- | --- | --- |
| [v15](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/VERSIONS.md#L105) | Published resident features shown in the guide | Feed repair, rollout and recovery after the viewer outage |
| [v14](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/VERSIONS.md#L144) | Harbour, meals, households, births, history and viewer | Integration, packaging, event count, long walks and cutover |
| [v13](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/VERSIONS.md#L192) | — | Scene batching, rendering checks, arrival view and rollout |
| [v12](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/VERSIONS.md#L233) | — | Model loading, seats and rollout |
| [v11](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/VERSIONS.md#L268) | — | Rest, journey labels, model prompt, workbench and release checks |
| [v10](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/VERSIONS.md#L300) | — | Collision, height and lighting fixes |
| [v9](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/VERSIONS.md#L328) | — | Restart checks, page designs and release |
| [v8](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/VERSIONS.md#L365) | — | Rules, tools and limits for Luna |
| [v7](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/VERSIONS.md#L396) | — | Scenic railway |
| [v6](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/VERSIONS.md#L436) | — | Camera, frontier rendering, Auto and feature guide |
| [v5](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/VERSIONS.md#L458) | — | Port design and delivery |
| [v4](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/VERSIONS.md#L480) | — | Terrain design and delivery |
| [v3](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/VERSIONS.md#L498) | Stairs and camera | Water crossing, stair descent, restart fix and rollout |
| [v2](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/VERSIONS.md#L522) | Integration, commute costs and release preparation | Rail circuit, walking, wardrobe, audit and rollout |
| [v1](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/VERSIONS.md#L542) | Public data, reader, viewer delivery and repository launch | Feed, bridge and review of 411 outputs |

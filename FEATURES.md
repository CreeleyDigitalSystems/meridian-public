# Meridian features

This guide records the original city as at **11 November 2026**. The public site is now parked. [Run a fresh city locally](README.md#run-your-own-fictional-city) or [browse the releases](VERSIONS.md).

“Live” means visitors could see a feature on the date recorded. Other entries describe work that was switched off, in development or planned. The [public demo](docs/DEVELOPMENT.md) has a smaller set of features.

[The world](#the-world) · [Residents](#residents) · [Getting around](#getting-around) · [How it runs](#how-it-runs) · [On the way](#on-the-way) · [Development credits](#development-credits)

## The world

### The white-and-gold city

**Live since 2026-10-14.** A planned city of pale stone and gold where every home and workplace has its own building and door, assembled from 79 original building pieces.

**Why:** Jake wanted a city that looked like his own vision instead of rings of generated houses. The plan was fitted one-to-one to the places residents already had.

**Jake:** Looked at ready-made asset kits, then: "nah maybe i build my own??" He set the look, "white and gold with accents", and decided not to switch game engines.

### The fog and the frontier

**Live since 2026-10-12.** Beyond the water the world sits under fog. Cartographers and their helpers push it back shift by shift, and residents can then found places and homes on that ground from a fixed catalogue.

**Why:** Room to grow has to come from residents' work rather than being handed to them: where there is fog, nobody crosses. Far more ground is charted than built on today, so charting is paused by rule until land gets scarce.

**Jake:** "i want the world to expand and give them more room." He also corrected the first version, drawn as circles: "it doesnt join the ground together". It was redrawn as joined land.

### The mountain is real land

**Live since 2026-10-30.** The land is one continuous shape, rising from the coast through grass and woods to rock and pale peaks, and charted ground and buildings now sit on it. The observatory, masts and skyway on the heights are scenery for now.

**Why:** Residents were building underneath a backdrop mountain, which broke the sense of a real place. The land had to behave like land.

**Jake:** "the mountains need to be moved and grassed with features on them ... follow rules of the earth"

### The Port of Meridian

**Live since 2026-10-30.** A harbour in the sheltered inlet with a white-and-gold quay, five piers, a domed hall, a harbour light and moored boats, plus its own stop in the viewer. It opened as scenery. Since 10 November residents work there too: see A working harbour.

**Why:** Jake picked out the inlet himself as the right place for it. Making it a working harbour was a separate step, which went live on 10 November and keeps the bay from being charted.

**Jake:** "this area has a great spot to maybe become a port with a ornate boat area", then "build the port".

### A working harbour

**Live since 2026-11-10.** Residents build boats at the harbour from timber and stone, crew them by their own choice, take them out to fish, and carry timber and stone between the harbour and the city. The bay is kept out of charting. On 11 November there was one boat, built by a resident, and it had made 3 cargo trips.

**Why:** The port was scenery, and parts of it would have given way if charting resumed. A harbour residents work is also what makes fishing possible.

**Jake:** Asked for the port, "build the port", and wanted residents using the boats (see Fishing and family meals). He said when to switch it on.

## Residents

### Who plays the residents

**Live since 2026-10-12.** About 122 residents have needs, jobs, homes and relationships, and the engine plays them by rule until their turn. Every adult takes turns getting an occasional AI model decision, one at a time, choosing from the legal options, and a named 20 also set private intentions every few hours. The model calls have a daily spending limit, and when it is reached the rules carry on until the next Sydney day.

**Why:** The world has to run fine with AI switched off, so model choices feed into the engine rather than drive it. Jake wanted a larger group of residents making those choices, then every adult.

**Jake:** Asked for it in passing while pushing the world forward: "ai like 20 of them". Later asked for every adult, with a daily spending limit.

### Fixing the idle city

**Live since 2026-10-27.** Rules that cut pointless moves, get people meeting, put crews on building work and stop residents setting out on walks they cannot finish. Test runs showed daily moves falling from about 11 to about 2 or fewer, and building work rising from 3 shifts to more than 900.

**Why:** An audit found the city busy with nothing building up, and most adults had no social contact, which blocked them from building. Stone, timber and sense of purpose are still low, and that stays a stated limit.

**Jake:** On the audit findings: "we need to fix that and anything else similar".

### Shared projects and upkeep

**Live since 2026-09-13.** Residents start shared ventures with invitations and materials, civic improvements appear piece by piece, builders and gardeners refill the stores, and finished work wears down over time. Meetings spread across the city rather than filling one square.

**Why:** Materials ran out within a day and everything climbed to its maximum, leaving residents looping. Wear and resupply mean there is always real work to do.

**Jake:** No specific request for these mechanics on record. They serve his aim: "i wanna see the world built from in there as they want it".

### The first family

**Live since 2026-10-09.** Two residents share a home with their twin children. The children stay with family and take no work, and the public view leaves out their exact ages.

**Why:** Family life had to arrive without rewriting history, so it happened as one recorded change at one recorded minute. Children needed firm safety rules from the first day.

**Jake:** Asked for the family and made the decisions about who and how.

### Fishing and family meals

**Live since 2026-11-10.** Residents get hungry. They take a boat out to fish, cook the catch and eat at home or out, and whoever caught the fish chooses whether it feeds themselves, their household or the community. By 11 November they had made 24 fishing trips, caught 253 fish, cooked 214 and eaten 131, counted from the public facts.

**Why:** It is part of Jake's long-term aim of testing something closer to a full human life in the city.

**Jake:** Residents should "decide to jump onto the boats and go fishing for food, then at times either eat at restaurants ... or take home to their families". He said when to switch it on.

### Births and growing up

**Live since 2026-11-10.** Households form, and a baby is tried for, only when one adult asks and the other accepts on their own turn. Nobody arrives except by birth, children age one year every 30 world days and become adults at 18, there are no deaths, and the ceiling is 240. A pregnancy lasts 22.5 world days, so nobody had been born yet on 11 November: the city still had 122 residents, 120 adults and 2 children.

**Why:** The population had been stuck at 122, because nothing in the engine added, aged or removed residents. Under Jake's rule nobody ever appears without a birth.

**Jake:** Decided the rules: births only, both adults must choose, one year per 30 world days, a ceiling of 240. He said when to switch it on.

### Residents' bodies and wardrobes

**Live since 2026-10-12.** Adults have distinct 3D bodies from an open-licensed avatar set, matched to their saved appearance, and since the railway release a resident may change their own look and nobody else's.

**Why:** A look should belong to the resident wearing it. The wardrobe came from Jake's point about a resident asking why she looked the way she did.

**Jake:** "need those skins implemented". He also raised a resident questioning her own look, which led to the wardrobe.

### Bodies that show what residents are doing

**Live since 2026-11-06.** Adults play movements chosen by their task: working at a bench, going through papers, writing notes, talking, listening, waiting, stretching, looking around and more, from an open-licensed avatar library. A resident resting at home is inside the house and can lie on the bed.

**Why:** Residents looked robotic and gave no visual sign of the work they were doing.

**Jake:** "they are so robotic and they dont perform visual actions when they work". Later: "i think we should make them able to go inside their houses to go home, resting implies them at the house, horizontal ability in there bed".

## Getting around

### The railway and the walk to work

**Live since 2026-10-27.** Central Station and Loop 1 connect 8 stops, with one crossing out and one back, and journeys are saved in the world. Residents set out from where they actually are, spend time and energy getting there, work a full shift on arrival, then return. Since 10 November a resident on a long walk is shown taking the streets, with a few stops on the way captioned with where they stopped, instead of pacing on the spot.

**Why:** The outer ground had no real connection to the inner city, and an earlier sky tram was only ever visual. No complete ride and return by a named resident is on record yet, so that remains open.

**Jake:** Spotted the gap: "theres no join between the inner and outer rings". He also pointed out that a cartographer stuck inside has to walk out to chart further. He also spotted residents pacing on the spot during long walks.

### Stairs and solid ground

**Live since 2026-10-30.** Residents use switchback and spiral stairs and stay off the water and out of the sky, and visitors get keyboard camera controls. Residents' movement is better but still not perfect.

**Why:** Residents walking through the air and across the water made the city look fake.

**Jake:** "the characters have been walking through the sky and over water".

### Explore in your browser

**Live since 2026-10-24.** A 3D viewer with destinations, a map, following a resident, your own walk, looking inside homes, reduced motion, and lighter detail on phones. Moving around changes only your view, never the world.

**Why:** Anyone should be able to watch on any device without affecting what happens.

**Jake:** "do the phone detail thing".

### Move around the whole world

**Live since 2026-10-30.** Drag to move across the ground, right-drag or two fingers to turn, and scroll or pinch to zoom towards where you point, from a street corner out to the whole world at once. There are new stops for the frontier and the mountain, and in a desktop test the page drew each frame in half the time and used less than half the memory. It has not been measured on a real phone.

**Why:** The world had outgrown its camera: it stayed pinned on the clock tower, a drag barely moved it when zoomed in, and resizing the window could throw you back to the start.

**Jake:** "its hard to get to the outer sections, its like its too focused on the clock tower", and "sometimes you can right click and move the map well, other times it barely moves".

### Auto: what is happening, and why

**Live since 2026-10-30.** One button follows the most interesting thing happening right now, moves on after about 30 seconds or when the task ends, and says who is doing what, where and why. Any drag, scroll or tap hands the camera straight back.

**Why:** Watching should not mean hunting for something to watch. The reason shown is the engine's real rule with that resident's published needs, and when an AI model chose, it says the model gave no written reason instead of inventing one.

**Jake:** "an auto button setup that follows the coolest current task around and explains what the ai is doing and why".

### The Scenic Line, and riding it

**Live since 2026-10-31.** A sightseeing railway. It runs from the city up to the hilltop, down to the port, round the far side of the world to its other edge, then back for a lap and a half of the city. Press Ride the train and you sit in the front carriage, drag to look around, and a panel counts down to the next station. It opened on 31 October for visitors only, running to the wall clock. Since later that day residents ride it too: see Residents riding the whole Scenic Line.

**Why:** The older railway only circles the city, and a visitor had no way to feel how big the world has become. A moving window does that.

**Jake:** "it goes from the city to the hilltop to the port to the other side edge then back to loop the city as a viewing excercise for travellers". And: "how cool would view the train button be and you can be on the train and look around and out the window", "with a thing that tells you how long until next station".

### Doorways, and walking round buildings

**Live since 2026-10-31.** Meridian Central's glass front now has a real doorway with a porch, so the way in reads as a way in, and the gold rail that used to run straight across the path to it has an opening. The market stalls have doorways in their back and side walls. Residents crossing a founded parcel now go round the building instead of straight through its walls. They still do not go inside these buildings, because nothing is drawn in there yet.

**Why:** Jake saw residents walking through glass, and people gather all round buildings that looked like blank boxes from most sides.

**Jake:** "also should put a door way" and "currently they walk through the glass into the inner dome".

### Residents riding the whole Scenic Line

**Live since 2026-10-31.** The Scenic Line is part of the world itself. A resident can choose to go round once, whether a model or the rules are deciding for them: board at the city stop, stay on through Hilltop, The Port and Far Edge, and get off back at the city. The engine holds the timetable in world minutes, so riders, train and countdown agree, and the public feed says who is aboard, so a visitor on board sees who is really there or is told nobody else is. It went on with the release of 31 October at 20:41, after a restart of the world.

**Why:** A train nobody in the world can ride is scenery. Meridian's rule is that what you see is what residents are really doing.

**Jake:** "residents also need to ride the entire train line".

## How it runs

### The engine decides, and everything is recorded

**Live since 2026-09-02.** One engine decides what actually happens, on one clock that runs about 30 seconds per world minute. Every change goes into a linked history that is checked on restart.

**Why:** An AI can ask for something but cannot make it so, which keeps the record trustworthy and lets the world be replayed exactly. The present speed is a rehearsal setting rather than the final clock.

**Jake:** Settled the principle that AI decides what residents want and the engine decides what happens.

### Public facts only

**Live since 2026-10-24.** The site shows an approved set of public facts through a separate reader that has no access to private data such as residents' letters.

**Why:** The old path could reach private material, so it was closed and rebuilt rather than patched.

**Jake:** No request in his own words found in the records searched.

### Right now and the watching count

**Live since 2026-10-26.** A section under the city showing what residents are doing now, counted from the public view, with who chose each task. The "watching" number is an approximate count of open tabs, not unique people.

**Why:** Visitors should be able to see real outcomes without seeing anything private. The count is labelled approximate because bots and extra tabs can move it.

**Jake:** No specific request found in the records searched.

### A home page with the city in a window

**Live since 2026-11-02.** The city sits in a smaller window with a fullscreen button, beside what Meridian is and a clear main button to ride the train. Under it: what residents are doing now, the places, and how to sponsor it. Riding, walking and Auto go full size by themselves.

**Why:** The old first screen had 26 clickable things and no main action, and never said what Meridian was. On a phone the controls covered the city.

**Jake:** "smaller world view with easier to view secitons perhaps with option for fullscreen , buttons that stand out more with importantce" and, picking from three mock-ups, "a is the best mockup i agree implement this please."

### AI decision or town routine

**Live since 2026-10-30.** Each current task says whether an AI model chose it or the town's rules did. Before 30 October the viewer showed recent AI choices as an earlier choice of unknown origin, which was wrong.

**Why:** The point of the experiment is telling what the AI actually decided from what the engine did by rule, so the label has to be right.

**Jake:** No request in his own words found. It came up while building Auto.

### The "Meridian is updating" page

**Live since 2026-10-27.** During an update the whole site becomes one page with the Meridian seal and a picture of the world, showing the expected return time in your local time. It reopens the city by itself.

**Why:** The old notice was a single line of plain text, which told visitors little during a long restart.

**Jake:** "the meridian logo and world picture ... could be the whole page and say 'Meridian is updating'"

### Open source and the public pages

**Live since 2026-10-26.** A clean public code repository under the Apache 2.0 licence with a fictional demo world, plus About, Research and Contribute pages. The private repository and the live world's data stay private.

**Why:** People can read and build on the code without anything private leaving with it.

**Jake:** "should i make meridian a public repo but keep the personal stuff out of it and ask for people to contribute". He chose the licence and approved publication.

### The rule book

**Being built since 2026-10-11.** A written constitution with twelve resident rights and designs for government and justice. Only part of it is in the engine today and government and justice are not built. In the civic cases prototype, residents can read a proposal independently, disagree, revise it and keep dissent on the record. This feature was switched off. Neither of two trials on a saved copy reached a case.

**Why:** A world meant to run by its own rules needs them written down before residents' lives depend on them, including what even the owner may not do.

**Jake:** Wants a world that keeps going by its own rules while people watch. He decided the settled entries, including that after the real start he may only fix bugs, pause or amend rules on the record.

### The feedback box

**Being built.** A "Help improve Meridian" form in the viewer. Sending messages on to an inbox was off by default and the last record says it was not yet set up, so it does not count as working.

**Why:** Visitors need a way to report problems that keeps the sender's details away from the public city.

**Jake:** No request in his own words found in the records searched.

### Who builds Meridian

Jake Creeley sets the direction, tests the city and decides what to release. The [development credits](#development-credits) show which tools helped build each feature. The [original development notes](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L317-L325) record how responsibilities changed during the project.

### A version history with pictures

**Live since 2026-10-30.** VERSIONS.md on GitHub lists each public release: what changed, why, and pictures of it. Every new release adds an entry. Pictures are real captures of the running city, and an entry says so when a picture was taken later than the release it shows.

**Why:** People following Meridian should be able to see how it got here and the thinking behind each step.

**Jake:** "git should have version control and the people can see v1 updated to x y z and heres screenshots and reasoning behind it".

### This features page

**Live since 2026-10-30.** The list you are reading, inside Meridian and on GitHub, both made from one source.

**Why:** People should be able to see what exists, why it exists, and who did what, without taking anyone's word for it.

**Jake:** "all of these features should be added to a dedicated features tab inside meridian and on github for people to see. explain the reasoning and keep clear whats built between me and the ai"

### City rules that can change

**Live since 2026-10-31.** A short list of the city's rules can change while it runs: how long a venture invitation stays open, how long a venture has to finish, how long before a civic venture can start again, and how often and how full the Scenic Line's routine rides are. A rule can also hold an action back until a resident's energy, social or purpose need is at a set level. Each change goes into the city's history, applies from the next world minute, and shows in the City rules panel with who made it.

**Why:** The rules were fixed in code, so changing one meant a release. A fixed list with limits means a change is always a form the engine can check, a bad one is visible and easy to undo, and the saved city still replays exactly.

**Jake:** Asked for Luna to be able to change the rules she sees: "she can add more rules". He can undo any change or stop her, with no model involved.

### Luna's seat

**Live since 2026-10-31.** Jake can talk to Luna and ask her to do things in Meridian. She looks at the real city, changes rules within their limits, asks helper AIs to read things, writes build orders, and keeps her own file between conversations. She acts when Jake talks to her and doesn't run between conversations. It's a private page for Jake, on a language model, inside a spending limit. What she changes in the city is public. The conversations and her file are not.

**Why:** Until now Luna could write one proposal a day and wait. Jake wanted someone in the city he could ask to do things. Features, looks and tools still come to him as build orders, and residents never write or run code.

**Jake:** Set the aim and the limits, and decides what gets built from her orders.

### Public pages and search

**Live since 2026-10-31.** Ten plain pages say what Meridian is: the self-replicating AI world, the AGI experiment, how it compares with other AI worlds, common questions, sponsorship and privacy. Search engines and AI crawlers can read them, and they stay up while the city restarts.

**Why:** A 3D viewer tells a search engine almost nothing, so people looking for a project like this couldn't find it. Each page answers one real question and says what has not been achieved: Meridian is not AGI, and self-replicating means new residents inside the simulation, never software that copies itself.

**Jake:** Asked for "a full seo run" so people searching for a self-replicating AI world or AGI can find it, because that is how the project finds a sponsor. He also asked to let two AI crawlers in on Meridian only.

### Visitor analytics and a private dashboard

**Live since 2026-10-31.** The public site counts visits, pages, where people came from and which search engines and AI crawlers call. Jake reads it on a password-protected dashboard, and Google Analytics runs alongside it. No visitor address is stored. The privacy page says what is collected and lets you say no, and saying no means no Google at all.

**Why:** Meridian needs to be found and funded, which takes knowing what people do on the site, without following anyone further than they agree to.

**Jake:** Asked for "every possible tracking analytic thats legal in a admin only entry dashboard", and sets the password himself.

### Restarts in minutes

**Live since 2026-11-02.** The engine saves a proof of the history it has already checked and opens from the newest one, checking only what came after. If a proof fails any check, it goes back to checking everything, which is still about 17 hours and growing. A new proof is saved each world hour, and the saved history is checked against it daily. The first restart this way closed the city for 10 minutes.

**Why:** On 31 October a restart closed the city for over 15 hours, and that time grew by about 3 hours a day. A city that takes most of a day to come back can't be updated often or recover quickly from a crash.

**Jake:** "what do we do to fix that ridiculous downtime error today", then "swap! close site and fix please". He ran the last install commands himself.

### Smaller history

**Live since 2026-11-10.** New history is stored in a more compact form, and nothing old is deleted or rewritten. Measured on copies of the real world with the harbour and food on, a world day of new history went from 135.2 MB to 56.0 MB. That was on copies, not on the live city.

**Why:** The world's history is growing faster than its storage can hold for long.

**Jake:** No request in his own words found for this.

## On the way

### Roads, carts and moving goods

**Being built.** Residents would survey, grade and pave routes over world days, ready for carts one day, and goods would be produced, carried and delivered instead of drawn from a shared counter. Residents can propose a road along a familiar route, survey it, grade it and pave it with stone. It is not switched on, and carts are not built. Boats carrying timber and stone went live with the harbour on 10 November. Delivering preserved food and repairing worn boats are built and switched off.

**Why:** Roads should be work residents do, not scenery, and each stage should change what is possible. A real economy needs goods to come from somewhere and be carried by someone.

**Jake:** "roads to be starting to get developed to one day build carts". He has decided carts and their cargo must be real, with no stand-in.

### The Commons and resident-designed buildings

**Planned.** Residents would propose changes to their world's looks, designs and tools and settle them by group vote, and design buildings from checked parts.

**Why:** Jake wants the people living in the city to shape it, with lifelike residents coming first and the Commons after that.

**Jake:** "build new themes based on their ideas, build things however they want, add tools, look different if they so choose after a group vote"

### Goals that steer what residents do

**Built, not switched on.** A resident can hold a goal with a short plan, starting with feeding their household, that survives travel, rest, interruptions and restarts and suggests their next step from the legal options. The resident can still choose anything else, or drop it. It is built and tested on copies of the world, and it is not switched on: the live city has no switch for it yet.

**Why:** Today each decision largely starts from scratch, so residents do not yet follow a plan across several steps.

**Jake:** "lunas coherence ai properly into the world"

### More of resident life, built and switched off

**Built, not switched on.** These features were tested on copies of the world. Their code is in the live engine, but none is switched on, and the live city has no switch for them yet: what each resident knows, kept apart from what they were told, with contradictions kept; households agreeing to share meals, chores and care; building a shared building together, with consent and upkeep; trust earned from real outcomes, trading a meal for a fish, and co-op stores; learning a craft from someone who shows it, then qualifying by doing it; and small experiments to find a better way of preserving fish. Weather and clothing, and a waterworks on the shore, were built the same way. Regular gatherings and the experiments' full checks were not finished.

**Why:** Jake wants residents living something closer to a full human life. Each part opens only through an explicit, recorded switch, so a saved world replays exactly as it did until one is turned on.

**Jake:** Asked for the ideas in Meridian's world-ideas proposal to be built in packages, aiming at 50 parts. Switching any of them on is his call.

### The method workbench

**Being built.** A sealed-off workbench where a resident can write and test a method, adopt it for paid work, and teach it to others who agree. From 6 November Luna was offered a sealed workshop for small programs on her own turns. Since the 10 November release it has not been attached, so she is not offered it now, and the city carries on without it. Adopting and teaching methods are proven offline only.

**Why:** Jake wants residents to be able to make and use tools, not only pick from a fixed list of actions.

**Jake:** No request in his own words found for this design.

### Luna proposing changes to her own world

**Being built.** Luna would read the public facts about the city and write one plain-words proposal a day: a rule, a feature, a look or a tool. A coding agent would try to build it in a separate copy of the code and report back, and Jake decides whether it goes live. She never writes code or holds keys. The proposal desk is written and tested, but it has not yet run with a real model, so nothing she has proposed exists yet.

**Why:** Jake wants residents shaping the world they live in, not only living in it. One resident and one idea a day is the smallest honest test of that.

**Jake:** "i would love it if luna had access to this thinking and building your doing. like she could decide hmm, i think we need to add this set of rules to the environment, or this feature. and can build it". And: "lets get luna going pleaser".

### Residents choosing where to meet

**Built, not switched on.** Today a rule picks the meeting place for a pair: the least crowded place, with ties settled alphabetically, counting only people who have already arrived, so most meetings land on a few places. Residents choosing for themselves is built: a pair weighs both residents' tastes, past visits, company, activity, travel and energy, counts crowding as a cost, and saves up to three public reasons. In a simulated week it spread meetings from 14 places to 199. It is not switched on: the live city has no switch for it yet.

**Why:** People were gathering round the same little building for no reason of their own. A rule should not decide where two friends go.

**Jake:** "why do they always hang around where is in view now, around this little shack building". And: "they should be alouid to go wehere they like".

### Riding the real railway with residents

**Built, not switched on.** The same on-board view on the real railway, so the people around you are real residents on their way somewhere. A three-car train connects the city circuit and the Scenic Line. Travellers and sightseers share 24 seats. The onboard view faces fellow passengers. This ran on test copies only.

**Why:** On the real railway, residents really are aboard and going somewhere, and from inside you would be travelling with them. Meridian does not show people who are not there.

**Jake:** "will u be able to see characters on the train with u when u look around".

### Following a journey, and a richer look

**Being built.** Visitors could pick a resident and follow their real day from platform to work and home, using facts only with no invented story. Following a resident through their day is built and has been checked against the live feed, but it is not released. Richer materials, light and detail for the live city are not built.

**Why:** The railway is hard to see working today, and the live city's look still falls short of the reference images Jake is aiming for.

**Jake:** Wants to be able to see the rail in action.

## Development credits

Jake Creeley created Meridian and set the brief for each feature. The table summarises coding assistance recorded at the time. Select any feature for the original entry. A dash means the record gives no credit to that tool for that task.

| Feature | OpenAI Codex | Anthropic Claude |
| --- | --- | --- |
| [The white-and-gold city](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L19) | — | Street kit and scene integration. The civic kit and city plan are unattributed. |
| [The fog and the frontier](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L29) | — | Charting shifts, shared map and founding |
| [The mountain is real land](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L39) | — | Terrain rendering |
| [The Port of Meridian](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L49) | — | Port design and delivery |
| [A working harbour](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L59) | Harbour engine and viewer | Integration, packaging fix and rehearsal |
| [Who plays the residents](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L71) | Public decisions and privacy separation | Decision queue, group size and intentions |
| [Fixing the idle city](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L81) | Commute fix and combined release | Audit, rules and measurement |
| [Shared projects and upkeep](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L91) | — | Shared projects and upkeep |
| [The first family](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L101) | — | Design, saved-world change and child safety |
| [Fishing and family meals](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L111) | Hunger, fishing, cooking and the viewer | Integration and activation |
| [Births and growing up](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L121) | Births and growth | Audit, brief, integration and activation |
| [Residents' bodies and wardrobes](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L131) | Wardrobe integration | Resident bodies and clothing |
| [Bodies that show what residents are doing](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L141) | — | Animation and rest indoors |
| [The railway and the walk to work](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L153) | Integration, commute costs and release preparation | Rail, walking, long journeys and cutover |
| [Stairs and solid ground](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L163) | Stairs and camera | Water crossing, stair descent and restart fix |
| [Explore in your browser](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L173) | Public data and navigation fixes | Mobile detail and home navigation. The first viewer is unattributed. |
| [Move around the whole world](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L183) | — | Camera and frontier rendering |
| [Auto: what is happening, and why](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L193) | — | Tour and decision descriptions |
| [The Scenic Line, and riding it](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L203) | — | Scenic route, timetable and onboard view |
| [Doorways, and walking round buildings](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L213) | — | Doorways and walking |
| [Residents riding the whole Scenic Line](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L223) | — | Rider rules, public records and seating |
| [The engine decides, and everything is recorded](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L235) | Verified faster start | Checkpoints and compression from 13.8 GB to 3.2 GB. The September foundation is unattributed. |
| [Public facts only](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L245) | Public facts, reader, viewer delivery, corrections and launch | Feed, bridge and privacy review of 411 outputs |
| [Right now and the watching count](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L255) | Original activity panel | Home page integration |
| [A home page with the city in a window](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L265) | — | Design choices and persistent 3D scene |
| [AI decision or town routine](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L275) | — | Audit against five decision records and viewer correction |
| [The "Meridian is updating" page](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L285) | Integration and wording | Update page |
| [Open source and the public pages](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L295) | Public repository and pages | — |
| [The rule book](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L305) | Civic cases | Rule book draft |
| [The feedback box](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L315) | Viewer integration | Form and private relay |
| [Who builds Meridian](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L325) | November simulation work | Queue, work orders and integration |
| [A version history with pictures](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L335) | — | Release notes |
| [This features page](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L345) | — | Feature guide and credit research |
| [City rules that can change](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L355) | — | Rules interface and checks |
| [Luna's seat](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L365) | — | Luna’s seat, tools and limits |
| [Public pages and search](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L375) | — | Site pages and search listings |
| [Visitor analytics and a private dashboard](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L385) | — | Counting service, dashboard and privacy page |
| [Restarts in minutes](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L395) | — | Restart work and testing |
| [Smaller history](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L405) | History compaction | Brief and activation |
| [Roads, carts and moving goods](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L417) | Road work and harbour supply chain | Briefs |
| [The Commons and resident-designed buildings](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L427) | — | Proposal and briefs only |
| [Goals that steer what residents do](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L437) | Persistent goals | Brief |
| [More of resident life, built and switched off](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L447) | Implementation and tests on copies | Release integration with features off |
| [The method workbench](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L457) | Workbench | Follow-up fixes |
| [Luna proposing changes to her own world](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L467) | — | Proposal desk and checks |
| [Residents choosing where to meet](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L477) | Meeting places | Investigation, brief and review |
| [Riding the real railway with residents](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L487) | Connected railway | Brief |
| [Following a journey, and a richer look](https://github.com/CreeleyDigitalSystems/meridian-public/blob/acb0d4a7c69d222b9954c39bf7a2c3b0745975c1/FEATURES.md#L497) | — | Journey following and brief for the visual update |

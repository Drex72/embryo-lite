# Product

[Docs home](./README.md) · Next: [Setup and deploy](./setup.md)

## The problem

Nigerian senior secondary students (SS1–SS3) learn maths from a board and a textbook, then sit WAEC/NECO. Most of what goes wrong is not effort. Students memorise steps for ideas they have never *seen*: why the gradient of a distance graph is speed, why completing the square is literally completing a square, why a bearing is measured clockwise from north.

## What Embryo is

A maths studio where every topic is a **live scene** tied to a Nigerian real-life story:

| Scene | Story |
|-------|-------|
| Simultaneous equations | Two ride-hailing fares: where the lines cross is the break-even distance |
| Derivative | Speed read off a distance graph, with a speedometer whose needle *is* the derivative |
| Velocity–time | A danfo driving between bus stops, moving in lockstep with the graph |
| Bearings | A boat trip from Badagry, with the clockwise angle drawn as you change the course |
| Compound interest | Savings that snowball vs a phone that loses value |

All 21 scenes are listed in [Status and roadmap](./roadmap.md).

Every number on screen (graph, diagram, readouts, gauges) is computed from the same few parameters. That way they always agree, and dragging one thing moves everything else with it.

## Who uses it, and how

There are two **modes**, toggled in the top bar:

- **Teach.** A teacher (or a student revising) plays a narrated walkthrough. Each step speaks a line, shows an equation, and animates the scene to the point being made. Keys: ← → step, space play/pause.
- **Explore.** The student drives the sliders. Quick prompts ("What am I seeing?", "Give me a challenge", "Real-life example", "Quiz me") go to the co-teacher.

There are three **class levels** (SS1, SS2, SS3). Every class sits the same weekly topic; the level changes the depth:

- **SS1:** intuition.
- **SS2:** the method.
- **SS3:** exam technique.

The notes under each scene and the co-teacher's pitch both change with the level.

## The pieces

1. **Onboarding** (first visit only). The user picks a role (teach or learn), a class level and a theme, sees how the app fits together, then chooses a start: the baseline check, a first lesson, or the scheme.
2. **Scheme of work** (home). The Academic Clinic 12-week accelerated programme, with two tracks: Mathematics and Further Mathematics. Each week lists its "areas of focus". Areas with a scene open it; areas marked WAEC are on the "highly repeated WAEC topics" list.
3. **Topic workspace.** A topic's scenes appear as tabs, with the scene, the sliders, the walkthrough or explore panel, the co-teacher chat, and level-specific notes.
4. **Baseline quiz** (`?quiz=baseline`). A Week 1 diagnostic in two sections. Students type answers and the app marks them itself, with no AI. Each wrong answer is then sorted into "careless slip" or "knowledge gap", and the result gives advice.
5. **Co-teacher.** A chat that knows only the current topic. It replies in text and voice, can move the sliders to show what it means, and accepts photos of a question.
6. **Ask anything.** A typed or photographed question is routed to the best scene, with its sliders set from the question's numbers.

## The end goal

A complete, WAEC-aligned visual classroom: **every area in the 12-week scheme has a scene**. A teacher should be able to run a full lesson from the walkthrough alone, and a student revising alone should be able to explore and ask "why?" until it clicks. Today, 26 of the 91 areas have scenes. Most of the remaining work is writing more scenes (see [Writing a scene](./scenes.md)); the engine is mostly done.

Constraints that shape every decision:

- **Cheap to run.** Free tiers and caching everywhere. AI is only used where it adds something; quiz marking and the maths are deterministic.
- **Phone-first.** Most students are on Android phones with weak data, so scenes are SVG with no heavy assets.
- **Exam-honest.** Notation, methods and tips match WAEC marking.

Next: [Setup and deploy](./setup.md)

# S5E05 reel: "When 25 million fans tap at once" (Hotstar, traffic spikes)

Draft: `plan_in_depth/Episodes/S5E05_Hotstar_25_Million_Traffic_Spikes_DRAFT.md` (draft v0, 2026-12-17).
Source line: G. Kamboj (Hotstar), "Scaling hotstar.com for 25 million concurrent viewers", AWS re:Invent 2019
(CMY302), slides. As of 2019. Voice: Kokoro af_heart, speed 1.05. Second person, "senior over chai" register
(coordinator's addendum from the user's reference reels).

## Shot list (line id -> what is on screen)

| line | voice | screen |
|---|---|---|
| hook1 | Match night. India needs runs, and a push goes out: India batting, tune in now. | Our own phone drawing (no app or logo, "STREAMING APP"); notification "India batting / Tune in now" drops in on "push"; tap ripple on "tune" |
| hook2 | Within a minute, a million more people press play. Then another million. | Phone shrinks to a corner; counter +0 -> +1,000,000 (MINUTE 1, cyan) -> +2,000,000 (MINUTE 2, amber); 200-dot crowd lights up in two waves |
| ask | The interviewer asks: how do you handle that spike? | INTERVIEWER bubble types "A million new viewers a minute. How do you handle that spike?" (amber mood) |
| you | You say: just turn on autoscaling. Sounds right. | YOU bubble types "Just turn on autoscaling."; "SOUNDS RIGHT" pill; naive diagram from the deck's load-test slide: Internet/CDN -> Load balancer -> Auto scaling group -> servers; packets flow; 4th server "booting" |
| turn | Here's where the round slips away. | Pill turns red and is struck; ASG node red; stamp "TOO SLOW?" (red mood) |
| stat1 | Hotstar, 2019 World Cup, India versus New Zealand: 25.3 million people watching at once. | HOTSTAR · 2019 WORLD CUP / India v New Zealand; big number follows the redrawn concurrency chart (13.9M day 1, NZ batting; 16.2M; 25.3M India batting); dashed IPL 2019 FINAL 18.6M line; "REDRAWN FROM THEIR SLIDE · SIMPLIFIED" |
| stat2 | Viewers grew by over a million a minute. A new server took about a minute to boot. | THEIR SLIDE: "RACE AGAINST TIME": VIEWERS 1M+ more every minute (bars grow); A NEW SERVER ~1 min to boot up (boot bar 0-60 s); the slide's bullets as pills (amber mood) |
| break1 | So a scaler that waits to see the load is always a minute behind. | WAIT-AND-SEE SCALING + "OUR READING OF THE SLIDES"; sketch: viewers line vs servers-ready staircase lagging 1 min; "~1 MIN BEHIND" arrow; "EACH NEW ONE: ~1 MIN BOOT" (red mood) |
| break2 | And one push sends a wave faster than any scaler reacts. | PUSH marker; viewers jump ("THE WAVE"); staircase still behind; stamp "TOO LATE" |
| slide | Hotstar even had a slide titled: why we don't use auto scaling. | YOU bubble struck through; card: "Why we don't use auto scaling" and its five bullets, as written, each with a red cross |
| name | This is called pre-scaling. Add servers before the crowd, not after. | Green "THIS IS CALLED / Pre-scaling"; the same sketch, now with servers ready ahead of the viewers, even through the push; "SKETCH · NOT REAL DATA" (fix mood) |
| how1 | They pre-warmed before match time, and scaled on concurrency: how many people are watching. | THEIR SLIDE "Battle-tested scaling strategy": four bullets tick on as spoken; half the servers light on "pre-warmed", the rest follow a "people watching" signal bar |
| how2 | Then they rehearsed it. Load generators in four regions fired a tsunami of test traffic, to find what breaks first. | GAME DAY · "Face the real game before actual game."; us-east-1, us-west-1, eu-west-1, eu-west-2 -> Internet/CDN -> platform (services A/B/C, generic); packets speed up on "tsunami"; service B turns red "BREAKING POINT"; chaos ingredients as pills |
| cost | The cost? You pay for servers sitting idle. And if the spike beats your forecast, degrade gracefully. | THE COST: 32 servers on "before match time, no viewers yet", "IDLE, STILL PAID FOR" + "OUR READING"; chart: spike crosses a dashed forecast line; "DEGRADE GRACEFULLY" + slide quote "It's okay to degrade gracefully" (amber mood) |
| iyi | In your interview: pre-scale for the event, scale on users, not just CPU, and load test past the peak. | IN YOUR INTERVIEW checklist (3 rows tick on their words); recap card from draft section 9 |
| turn1 | Your turn. A million new viewers a minute. Servers take a minute to boot and hold ten thousand each. | YOUR TURN card, "OUR ARITHMETIC · PRACTICE QUESTION": +1,000,000 viewers/minute, ~1 min to boot a server, 10,000 viewers per server (amber mood) |
| turn2 | How many must already be booting? Tell me in the comments. | "servers already booting when the surge starts? ≈ ?"; TELL ME IN THE COMMENTS; sources card; NEXT EPISODE · S5E06 "Fail gracefully, not completely" |

## Every number and claim, and where it comes from in the draft

| on screen / in voice | draft section |
|---|---|
| Match night, India needs runs, push "India batting: tune in now", a million more press play within a minute, then another million | §1 Hook (scene-setting, written by the draft) |
| 25.3 million concurrent viewers, 2019 World Cup, India v New Zealand (not IPL) | §2 table; header correction note |
| IPL 2019 final 18.6M (dashed comparison line) | §2 table; header correction note |
| Chart: 13.9M day one while NZ bat; 16.2M then 25.3M on day two, 25.3M while India bat; redrawn and simplified | §4 visual note (the deck's concurrency chart) |
| 1M+ growth rate per minute | §2, §4 "Race against time" slide |
| ~1 minute application boot-up time | §2, §4 |
| 90 seconds reaction time; push notifications (as slide bullets, no interpretation) | §2, §4 |
| Naive answer "turn on autoscaling; CPU goes up, the cloud adds servers"; CDN -> load balancer -> auto scaling group -> instances | §3 |
| "A scaler that waits to see the load is always a minute behind; a push sends a wave faster than any scaler reacts", tagged OUR READING OF THE SLIDES; the lag sketch has no numbers and says so | §4 [ours, reading those bullets together] |
| Slide title "Why we don't use auto scaling" + its 5 bullets, as written | §4 |
| Pre-scaling = add capacity before an expected event | §5 [ours, summary] |
| Pre-warm infra before match time; scale up on request count or platform concurrency; proactive automated scale up on concurrency; EC2 Spot Fleet diversified instance types | §6 "Battle-tested scaling strategy" |
| Game Day "Face the real game before actual game."; load generation in four AWS regions us-east-1, us-west-1, eu-west-1, eu-west-2, through Internet/CDN to the platform | §6 |
| Push notification, tsunami traffic, delayed scale-up, network failures (CDN) | §6 "Ingredients of actual chaos" (4 of 6 shown) |
| "Breaking point" / find what breaks first | §6 "What are we looking for?" |
| Paying for idle servers (tagged OUR READING) | §7 [ours] |
| Spike beats the forecast -> degrade gracefully; quote "It's okay to degrade gracefully" | §7; §6 key takeaways (closing slide) |
| Pre-scale for the event (forecasts); scale on users, not just CPU (concurrent users, requests); load test past the peak (first bottleneck) | §8 points 1-3 |
| Recap sentence | §9 recap |
| Practice question: 1M/min, 1 min boot, 10,000 viewers per server -> how many already booting (answer, about 100, not shown) | §9 question 3, [ours]; tagged OUR ARITHMETIC · PRACTICE QUESTION |
| Next episode S5E06 "Fail gracefully, not completely" | S5E06 draft title |

Generic labels that are ours and carry no claim: "STREAMING APP", "SERVICE A/B/C", "FORECAST CAPACITY", the
dot crowd, the server squares.

## Checks

- Whisper read-back (`voice.py --check`): all 17 lines heard as written. First pass dropped "Then they rehearsed."
  in how2; after the rewrite it is heard. 229 words, voice 82.3 s (about 2.8 words a second).
- Stills: every beat looked at before video (25 stills, then the changed beats twice). Fixed: hook phone too small
  (lower half empty), "NZ BATTING" on the IPL dashed line, break legend wrapping, "SERVERS READY FIRST" on the
  PUSH pill (moved to a legend; PUSH pill now sits on the chart floor), cost scene bare until its chart, small
  interview labels, two near-still stretches (play-button pulse; pre-warmed servers light before the signal).
- Final render, sheet, mp4 stills, loudness: see "Final" below.

## Final (2026-12-22)

- `out/S5E05.mp4`: 82.33 s, 1080x1920, 30 fps, 2470 frames, no page errors. Rendered twice to the same name;
  the second render fixed "NZ BATTING" touching the day-1 curve and a link line through "THE PLATFORM".
- `out/sheet.png` looked at: every 2.5 s tile shows a different picture; no blank stretch apart from the 0.35 s
  scene fades; the longest near-still stretch is about 1.4 s at the start of how2 (diagram up, packets start on
  "Load").
- Stills from the mp4 itself at 6.5, 16.6, 24.0, 35.9, 55.5, 57.5 and 80 s: captions are on the spoken word,
  everything stays inside the 70 px margins and the y 230-1410 band, and captions are never covered.
- Poster `out/S5E05_poster.jpg` (t of about 24.7 s): 25.3M + the redrawn chart; it reads on its own.
- Loudness: integrated -15.0 LUFS, LRA 2.0 LU.

## Unsure

- The draft's "90 seconds reaction time" bullet is shown as written, without interpretation; the talk's spoken
  explanation isn't available, so its exact meaning is unknown.
- 229 words is a little over the kit's 150-220 guide, inside 60-90 s.
- The concurrency chart's shape between the labelled points is ours (only the three peaks are from the deck).
- "Too slow?" stamp is our tease line, not a claim.

## Kit ideas (not applied to kit/)

- A `R.pulse(t, period)` helper for idle-motion rings would save every episode re-writing it.
- `.pill` (inline mono tag without the kit `.tag`'s fixed letter-spacing) and the `.stampx` stamp were rebuilt
  here and in S1E05; worth moving into reel.css.
- render.py `stills` could also write a tiled sheet of the stills it made (Git Bash ffmpeg has no glob support).

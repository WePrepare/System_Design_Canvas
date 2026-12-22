# S1E02 · How does a name become a machine? (Cloudflare 1.1.1.1: DNS, TCP/UDP, HTTP)

Draft: `plan_in_depth/Episodes/S1E02_Cloudflare_DNS_DRAFT.md`.
Source: Matthew Prince, "Announcing 1.1.1.1: the fastest, privacy-first consumer DNS service", Cloudflare Blog, 1 Apr 2018.
As of: 1 Apr 2018 (draft §10).

Voice: Kokoro `af_heart`, speed 1.05. 18 lines, 222 caption words (more spoken: numbers and letters read out).

## Order (and why it differs a little from the kit's)

Hook -> naive answer -> where it breaks -> DNS named (two sides) -> the lookup with TTL -> where UDP/TCP/HTTPS
sit -> the catch (your network's resolver learns every name) -> how Cloudflare answered it (1.1.1.1, speed,
privacy rules, encrypted DNS) -> the cost -> in your interview -> your turn.
The stat cards come with the company beat, not straight after the hook: the draft says this episode's numbers
are small on purpose ("the scale is every click"), and 14 ms or "24 hours" mean nothing before the viewer knows
what a resolver is.

## Shot list (line id -> what is on screen)

| line | on screen |
|---|---|
| type | Our own browser drawing: "example.com" types into the address bar; an Enter keycap is pressed on "Enter"; a loading bar runs and the page skeleton fills in; "A NAME GOES IN → WHICH MACHINE?" |
| ask | Amber INTERVIEWER bubble types "You typed a name and pressed Enter. What just happened?"; below it a strip example.com → (pulsing dashed "?") → The page |
| nums | Two cards: WHAT YOU TYPE "example.com" (a name) ≠ WHAT COMPUTERS USE "?.?.?.?" (a number); a machine node below. The name's dot reaches the machine and bounces off red with a ✕ on "names"; the number's dot gets through on "numbers" (machine turns green). Title: "How does a name become a machine?" |
| you | Cyan YOU bubble types "My laptop keeps a list of every name and its number."; a laptop drawing and a long NAME → NUMBER list (grey bars, no real names or addresses) scrolling slowly |
| break | Problem mood; tag OUR READING on the list. On "new": rows flood in tagged NEW and the list races; on "old": rows flash MOVED, their numbers scramble amber; on "keeps up": the YOU bubble is struck through, the laptop and list go red, stamp "OUT OF DATE" |
| name | Fix mood: "THIS IS CALLED" + DNS (huge, green); "A directory with two kinds of desk."; "2 SIDES OF DNS": Resolver (the desk you ask · consumer side) lights on "ask", Authoritative (the office that knows · content side) lights on "knows"; a dot loops between them. Poster frame (just before the line ends). |
| flow | Laptop → Resolver → Authoritative: a dot makes the trip as it is said; a green "number" chip rides back to the laptop ("GOT THE NUMBER"); on "remembers" a REMEMBERED card (example.com → number) with a draining TTL bar; on "TTL" the definition "How long an answer may be remembered."; a "Next caller" is answered at once from memory (tag ANSWERED AT ONCE) |
| proto | "AROUND THE LOOKUP" + tag OUR READING · GENERAL BACKGROUND, NOT THE POST. Three panels slide in dim at the line's start and light in turn: UDP (the DNS question · usually one small packet, no setup first; one dot hops), TCP (the connection · reliable and in order; numbered packets flow in a pipe, "ARRIVE 1, 2, 3 · IN ORDER"), HTTPS (the request · HTTP inside encryption (TLS): the lock; a padlock lands and "GET /menu" turns into dots) |
| catch | Problem mood, "THE CATCH": ISP / Coffee-shop Wi-Fi / Mobile network pop in and feed a "Resolver · PICKED BY YOUR NETWORK" node |
| sees | The lock pipe (laptop ↔ site, "THE LOCK · WHAT YOU SAY TO THE SITE IS ENCRYPTED"); "The lock hides what you say."; the resolver's eye opens and a log "IT LEARNS EVERY NAME" fills (example.com SEEN, then unnamed rows); "Not which site you looked up." |
| cf1 | "CLOUDFLARE · 1 APR 2018" + AS PUBLICLY DESCRIBED; a calendar tile APR 1 2018; "Cloudflare opens a resolver · a consumer DNS service"; 1.1.1.1 in huge type; "ALSO 1.0.0.1 · ADDRESSES HELD BY APNIC'S RESEARCH GROUP"; on "Four ones" each 1 lights amber with counters 1-4; on "4/1": "four 1s → 4/1 · the launch date, chosen for the address" |
| cf2 | "1.1.1.1 · AT LAUNCH": card "IN CLOUDFLARE'S OWN TESTING · Faster than the other consumer resolvers, including Google's 8.8.8.8" (chevrons move; 8.8.8.8 lights as it is said); a strip "ONE LOOKUP · QUESTION OUT, ANSWER BACK": a dot loops laptop → 1.1.1.1 → laptop (a picture, not a timing) |
| ms | Card ~14 ms counting up (ends on "14") with "average global lookup time · as ranked by DNSPerf · at launch" and a sweeping ring; "Speed figures were true at launch and change over time." |
| cf3 | Fix mood, "PRIVACY AS A DESIGN RULE": rows slide in as said: Your IP: never written to disk · Logs wiped within 24 hours (clock hand spins) · KPMG audit, every year (checks those promises); a watcher's eye reads a question "example.com?" travelling from a laptop to 1.1.1.1 |
| cf4 | Row "Encrypted questions · DNS over TLS · DNS over HTTPS · from launch"; the question is locked ("••••••••"), the eye closes: "ENCRYPTED · A WATCHER SEES: ••••••••" |
| cost | Amber, "THE COST · Taking on the garbage.": junk dots pour in from every side onto 1.1.1.1 inside a dashed "CLOUDFLARE'S NETWORK" outline (tag JUNK TRAFFIC); "Before this, APNIC couldn't announce these addresses: the junk would overwhelm a conventional network."; "Cloudflare carried the flood. · and studied it, in exchange for running the resolver" |
| intv | "IN YOUR INTERVIEW · "What happens when I type a URL?"": 1 Resolve the name (resolver → authoritative · cache · TTL), 2 Connect (TCP · plus TLS for HTTPS), 3 Send the request (HTTP request → response), ! Say what the lock doesn't hide (it hides the content, not the lookup, unless the DNS question is encrypted too); each ticks as said |
| turn | "YOUR TURN · Why couldn't Cloudflare give its resolver a catchy name?"; card WHAT IT USED 1.1.1.1, a bobbing "?", a dashed WHY NOT card where "a catchy name" flickers (shown whole, never half-typed); COMMENT YOUR ANSWER; "NEXT EPISODE · S1E03 Why three ways to ask for the same data?" |

## Every number and claim -> draft section

| on screen / in the voice | draft |
|---|---|
| You type a website's name; computers know numbers, not names; how does a name become a machine | §1 Hook, title |
| "What happens when I type a URL?" (interviewer) | §8 |
| Naive answer: every computer keeps a list of every name and its number | §3 |
| New sites appear every minute, old ones move, no single list keeps up — tag OUR READING | §4 [ours] |
| DNS has two sides: resolver (consumer side, the one you ask, goes and finds the answer) and authoritative (content side, knows the answer) | §2 "2 sides", §4 |
| "A directory with two kinds of desk"; the resolver asks the office, brings the number back, remembers it for a while; the next caller is answered at once | §5 heading + analogy |
| TTL = how long an answer may be remembered | §6 last bullet (definition), §8 point 1 |
| UDP: the DNS question, usually one small packet, no connection set up first; TCP: reliable, ordered connection, nothing missing or shuffled; HTTPS: HTTP inside encryption (TLS), the lock; "GET /menu" — tag OUR READING · GENERAL BACKGROUND, NOT THE POST | §5 [ours], §10 ("TCP/UDP and HTTP/HTTPS explanations are general background [ours]") |
| Your network usually picks your resolver: ISP, coffee-shop Wi-Fi, mobile network | §4 |
| Even with the lock, the resolver learns the name of every site you visit; the lock hides what you say, not which site you looked up | §4, §5 last paragraph |
| Cloudflare, 1 Apr 2018, as publicly described; a consumer DNS resolver | header (anchor), §6, §10 |
| 1.1.1.1 (and 1.0.0.1), addresses held by APNIC's research group | §6 |
| Launch date 4/1 chosen because the address has four 1s | §2 |
| In Cloudflare's own testing, faster than the other consumer resolvers, including Google's 8.8.8.8 | §6 |
| ~14 ms average global lookup time, as ranked by DNSPerf at launch; speed figures true at launch, change over time | §2 (+ its source note) |
| IP never written to disk; logs wiped within 24 hours; annual KPMG audit of those promises | §2, §6 |
| Encrypted questions: DNS-over-TLS and DNS-over-HTTPS from launch; the question is no longer readable by whoever watches the network | §6 |
| Cost: those addresses attract junk ("garbage") traffic; APNIC couldn't announce them before because the flood would overwhelm a conventional network; Cloudflare carried it, and offered to absorb and study it in exchange for running the resolver | §6, §7 |
| Interview checklist: resolve the name (resolver, authoritative, caching, TTL), connect (TCP, TLS for HTTPS), the HTTP request and response, say what the lock doesn't hide | §8 points 1-4 |
| Your turn: why couldn't Cloudflare give its resolver a catchy name? (answer not given) | §6 second bullet, §9 Q2 |
| Next: S1E03 "Why three ways to ask for the same data?" | S1E03 draft title |

Placeholders, not claims: "example.com" (the reserved example name) and "?.?.?.?" / grey bars instead of real
addresses, so no address appears that the draft doesn't give.

Left out on purpose: Cloudflare's authoritative DNS since September 2010; the resolver and authoritative service
sharing a network so updates don't wait for TTLs; "short logs leave less to debug" and "cached answers can go
stale" (draft §7): one cost beat keeps the reel under 90 s, and stale answers would half-answer the
did-it-stick questions. No query-volume numbers (the draft says the post gives none).

## The script as voiced (18 lines, 222 caption words)

type: You type a website's name and press Enter. · ask: Your interviewer asks: what just happened? ·
nums: Computers don't know names. They know numbers. · you: You say: my laptop keeps a list of every name and
its number. · break: But new sites appear every minute. Old ones move. No single list keeps up. · name: That's DNS.
It has two sides: a resolver you ask, and an authoritative server that knows. · flow: The resolver asks, brings
the number back, and remembers it for a set time, its TTL. · proto: The question usually rides UDP: one small
packet. Then TCP opens a reliable line, and HTTPS adds the lock. · catch: But your network usually picks your
resolver. · sees: Even behind the lock, it learns every site you visit. · cf1: On April first, 2018, Cloudflare
opened 1.1.1.1, a resolver anyone can use. Four ones, so 4/1. · cf2: In its own tests, it beat Google's
resolver, 8.8.8.8. · ms: DNSPerf put its average near 14 milliseconds. · cf3: Your IP is never written to disk.
Logs are wiped within 24 hours. KPMG audits it every year. · cf4: And the question itself can travel encrypted. ·
cost: The cost? Those addresses attract a flood of junk traffic, and Cloudflare had to carry it. · intv: In your
interview: resolve the name, connect, then send the request. And say what the lock doesn't hide. · turn: So why
couldn't Cloudflare give its resolver a catchy name? Tell me in the comments.

## Checks (23 Dec 2026)

- **Final:** `out/S1E02.mp4`, 1080x1920, 30 fps, h264 + aac, **86.5 s** (2,594 frames); poster = the DNS reveal
  with both sides lit (end of `name` - 0.12 s); `out/sheet.png` from the mp4.
- **Voice:** Kokoro af_heart, speed 1.05; about 2.9 spoken words a second. Four voice rounds:
  1. `--check` (prompted): the first half of the old `catch` line was not heard at all, "touches" came back
     "ouches", and "eight eight eight eight" came back as three 8s. Fixes: `catch` split into `catch` + `sees`;
     "never touches disk" became "is never written to disk" (also the draft's own wording); addresses read
     with "dot".
  2. Added "usually" to `proto` (the draft's hedge: DNS questions are *usually* sent over UDP).
  3. Google's address still came back as five 8s, prompted and unprompted. Tried six phrasings in isolation
     (`_tools/try_cf2.py`, since deleted): only "Google's resolver, eight dot eight dot eight dot eight" read
     back as four, and only when the line ended there, so `cf2` was split into `cf2` + `ms`.
  4. Final: every line read back as written by Whisper **with no prompt**, line by line
     (`_tools/voice_and_check.py`). The prompted pass still prints five 8s for `cf2`: that is the prompt's
     bias; the caption is one word, so timing is unaffected.
- **Independent read-back:** faster-whisper small on the final mp4, no prompt: the whole script word for word
  (homophones only: "it's TTL", "DNS perf", "April 1").
- **Loudness:** ebur128 on the mp4: integrated -15.0 LUFS, LRA 1.8 LU.
- **Frozen picture:** ffmpeg freezedetect (noise 0.0005, 1.5 s) on the mp4: no frozen stretch.
- **Stills:** every beat looked at before the video (about 60 stills, then 40 more on the final voice).
  Fixed before rendering: an empty band under the interviewer bubble (now a name → ? → page strip); empty
  lower two-thirds during UDP (all three panels now slide in dim); a stray link under the TTL card; a
  crossing loop in the lookup diagram (the number now rides back down the same curve); "a cat" showing
  mid-typing in YOUR TURN (now shown whole); an empty half during the 8.8.8.8 line (lookup strip added).
- **After the render:** mp4 sheet + 21 frames pulled from the mp4. Fixed and re-rendered to the same file: a
  ~0.5 s near-blank frame between "out of date" and the DNS reveal (scenes now crossfade; green mood 0.45 s
  earlier so the "That's DNS" pill is green); TCP label now "ARRIVE 1, 2, 3 · IN ORDER" (the packets read
  4 3 2 1 because 1 leads). Nothing outside the 70 px margins or the y 230-1410 band; captions never covered.

## Unsure / for a person

- "a resolver anyone can use" (voice) paraphrases the draft's "consumer resolver / consumer DNS service";
  the screen says "a consumer DNS service".
- The 14 ms card counts up (passing ~2, ~10 ms), as S1E01's cards do; it ends exactly on "14".
- UDP/TCP/HTTPS is general background, not the post: tagged OUR READING on screen. "GET /menu" is the draft's
  own example.
- The draft is v0: its checklist (re-trace every claim to the post) is not ticked yet.
- 86.5 s is near the 90 s ceiling; the next trim would be the "4/1" aside or the next-caller loop.

## Kit ideas (not applied: kit/ is shared)

- An unprompted per-line read-back in `voice.py --check` (or a `--strict` flag): the prompted pass hid a
  missing half-sentence's words and invents digits ("8.8.8.8.8"); `_tools/voice_and_check.py` does it under
  the same heavy lock.
- A word inside a line can't be used as a mood/scene anchor unless it's a word: `["name","start",-0.4]` is read
  as the word "start". A numeric anchor works; `at()` could accept `["id","start",off]` explicitly.
- `render.py stills` could accept a page with a temporary voice.js (handy while a voice job waits its turn).

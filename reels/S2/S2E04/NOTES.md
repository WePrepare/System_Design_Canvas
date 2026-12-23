**BACKLOG EPISODE: its sources were opened by an automated fetch and still need a person's read before this reel is published** (draft status "Backlog → proposed for promotion"; checklist unticked; the Pingora post's exact date is still to confirm).

# S2E04 · Who answers when you knock? (Cloudflare: forward and reverse proxies, Pingora)

Draft: `plan_in_depth/Episodes/S2E04_Cloudflare_Reverse_Proxy_Pingora_DRAFT.md` (draft v0, 2026-12-17).
Sources: Cloudflare Learning Center, "What is a reverse proxy?" (undated page, read 17 Dec 2026); Cloudflare Blog,
"How we built Pingora, the proxy that connects Cloudflare to the Internet" (2022; exact date to confirm).
As of: "2022 (post) and Dec 2026 (learning page)" (draft §10, used exactly).

Voice: Kokoro `af_heart`, speed 1.05. 16 lines, 219 caption words.

## Order and how it connects

Hook (you rarely talk to a site's own server; something in between answers first) -> the stat (at Cloudflare that
middleman serves over a trillion requests a day) -> interview question ("why put anything in between?") -> naive
answer (browsers connect straight to the servers) -> where it breaks (every server faces the whole Internet:
attacks, TLS work, repeated requests) -> the concept named (a proxy: whose side is it on?) -> forward vs reverse
(assistant vs receptionist) -> why connection reuse matters (pooled connections skip handshakes) -> how Cloudflare
applied it (NGINX's per-worker pools got worse as workers were added; Pingora in Rust shares one pool across
threads) -> results (87.1% -> 99.92% reuse for one major customer; 434 years of handshake time saved a day) ->
the cost (most upfront engineering effort; owning a permissive HTTP library) -> in your interview -> your turn
(CDN, load balancer, API gateway: which kind of proxy is each? answer not given).
S2E02 (load balancing) is the episode a viewer saw two back; the twist ties back to it without answering.

## Shot list (line id -> what is on screen)

| line | on screen |
|---|---|
| hook | WHO ANSWERS WHEN YOU KNOCK? An address bar types "example.com". "You · YOUR BROWSER" at the top, "The website's own server · THE ORIGIN" below; a knock dot leaves you for the origin; the origin glows on "own server"; on "rarely" a dashed amber "?" box blocks the way and the origin dims; on "Something" it becomes "Something in between · ANSWERS FIRST"; on "answers" a green reply goes back up to you. Tags: CHECKS YOU · MAYBE SERVES A SAVED COPY; "Only then, if it must, does it knock on the server". |
| stat | CLOUDFLARE · PINGORA + tag THE PINGORA POST · 2022. Card "Served by Pingora · Cloudflare's own proxy": "over" on "over", "1 trillion" pops on "trillion", "requests a day". Below: a hub, Pingora in the middle, twelve laptops around it, requests pouring in from every side, a ring sweeping round, "EVERY DAY". |
| ask | THE INTERVIEW. Amber INTERVIEWER bubble types "Why put anything in between?"; four browsers and three servers wait, ghosted; an amber "?" pulses between them on "between". |
| you | Cyan YOU bubble types "Skip it. Browsers can connect straight to the servers."; on "straight" every browser is wired to every server and traffic flows straight in. |
| break | Red mood, WHERE IT BREAKS + tag OUR READING. On "attacks" red hits rain on server 1 (it shakes, turns red, ATTACKS); on "TLS" a lock badge spins on server 2 (TLS WORK); on "same" amber copies of one request keep reaching server 3 (SAME REQUEST, AGAIN); on "again" the YOU bubble is slashed in red. |
| name | Green mood, THIS IS CALLED + "A proxy" (pops on "proxy") + "One place in between."; clients left, servers right, a green Proxy between with traffic through it; on "whose side" the proxy swings left and right, CLIENTS' SIDE / SERVERS' SIDE light in turn; tag WHOSE SIDE IS IT ON? |
| fwd | TWO KINDS OF PROXY + tag ANALOGIES: OURS. Top panel lights: FORWARD PROXY · acts for clients; YOUR SIDE holds three laptops; "Forward proxy · YOUR ASSISTANT" (phone icon) on the boundary; calls go out to two websites; quote "sits in front of a group of client machines". The reverse panel waits, dimmed. |
| rev | Bottom panel lights: REVERSE PROXY · acts for servers; "Reverse proxy · THE RECEPTIONIST" (desk icon) on the edge of THEIR SIDE, three servers behind it; clients' requests flow through it; on "client" one request tries to go around it and is turned back with a red ✕; quote "no client ever communicates directly with that origin server"; chips TLS · CACHING · LOAD BALANCING · ATTACK PROTECTION. **Poster frame** (end of the line, both panels lit). |
| pool | WHY REUSE MATTERS + tag OURS, PLUS THE POST'S. Card A NEW CONNECTION: Proxy and Origin, an amber dot goes back and forth (TCP + TLS HANDSHAKE) before the request; its TIME TO FIRST BYTE bar fills long. Card FROM THE POOL (on "pool"): three open green lines; on "later" requests zip straight across; HANDSHAKE SKIPPED on "skip"; its bar stays short. Tags: LATER REQUESTS: NO NEW HANDSHAKE; "So the first byte comes back sooner". (Bars have no numbers.) |
| ngx | Red mood, WHY NGINX STOPPED FITTING + tag THE POST: "MOST CRITICAL". An NGINX box ("EACH REQUEST → ONE WORKER") with Worker 1 and Worker 2, each with two pool lines to "Origin · A CUSTOMER'S SERVER"; each request lands on one worker and reuses one of its lines (green). Pools glow on "own connection pool". On "more" Workers 3 and 4 slide in with EMPTY POOL; requests that land there go red, NEW HANDSHAKE, a dot bouncing on a dashed red line, then each opens its own amber line. On "worse" the REUSE bar drops to red; tag MORE WORKERS → CONNECTIONS SCATTER → WORSE REUSE. |
| build | Green mood, THREE OPTIONS, WEIGHED EVERY QUARTER: Keep or fork · NGINX / Another · PROXY, E.G. ENVOY / Build · THEIR OWN; on "built" the first two are struck and dimmed, Build lights. A Pingora box with Thread 1-4 above ONE SHARED POOL (lights green on "shared"), four lines to the origin; RUST tag on "Rust"; TOKIO · WORK STEALING; every request on every thread reuses a pooled line; REUSE rises to green; tag ONE POOL, SHARED ACROSS THREADS. |
| res1 | RESULTS · AS THE POST DESCRIBES. Card "One major customer · connection reuse" with BEFORE / AFTER slots; the bar fills to 87.1% as "connection reuse rose from 87.1" is said, "87.1%" pops on "87.1"; on "99.92" it is struck, "99.92%" pops in green and the bar extends; tag 160× FEWER NEW CONNECTIONS. The second card waits dimmed. |
| res2 | Card "Handshake time saved · every day" lights: "434 years" pops on "434", "of TCP and TLS handshakes, for customers and users", a 24 H · EVERY DAY ring sweeping; tags A THIRD AS MANY NEW CONNECTIONS PER SECOND and ABOUT 70% LESS CPU · 67% LESS MEMORY · SAME TRAFFIC. |
| cost | Amber, THE COST: the three options again, Build in amber with badge MOST UPFRONT EFFORT on "most"; quote card (rotating gear) "The post, on building in-house: “requires the most upfront investment in terms of engineering effort”"; card "And they own their HTTP library · It has to accept “bizarre and non-RFC compliant” traffic from the real Internet", odd glyphs drifting under it. |
| intv | IN YOUR INTERVIEW, cards that tick as said: Put a reverse proxy in front (between the Internet and your servers) · Say what it does (TLS · caching · filtering · balancing) · Mention connection pooling (fewer handshakes · faster first byte) · then, unspoken, If asked: forward or reverse (acts for clients · acts for servers). |
| turn | Amber, YOUR TURN: rows CDN / Load balancer / API gateway pop as each is said, each with a tag that keeps flipping FORWARD? / REVERSE? (never settles); "Which kind of proxy is each?", a bobbing "?"; COMMENT YOUR ANSWER; NEXT EPISODE · S2E05 "Rows or documents: how Discord chose". |

## Every number and claim -> draft section

| on screen / in the voice | draft |
|---|---|
| You rarely talk to a website's own server; something in between answers first, checks you, maybe serves a saved copy, and only then, if it must, knocks on the server | §1 Hook |
| "Who answers when you knock?" | draft title |
| At Cloudflare that middleman (Pingora, Cloudflare's own proxy) serves over a trillion requests a day | §2 ("over 1 trillion requests a day served by Pingora"); header (Pingora = Cloudflare's own reverse proxy) |
| The Pingora post · 2022 | header / §10 (2022; exact date not chased, per the brief) |
| "Why put anything in between?" (interviewer) | §8 ("when an interviewer's design faces the Internet"), §1 |
| Naive answer: browsers connect straight to the (application) servers | §3 |
| Every server then faces the whole Internet: attacks, TLS work, the same requests again and again — tag OUR READING | §4 [ours] |
| A proxy: one place in between (to cache, filter, balance) | §4 [ours] ("no single place to cache, filter, balance load"), §5 heading |
| Whose side is the middleman on? | §5 heading |
| Forward proxy "sits in front of a group of client machines", acts for clients, calls websites on their behalf | §5 (learning page) |
| Your assistant making calls for you; the company's receptionist — tag ANALOGIES: OURS | §5 Analogy [ours], §10 |
| Reverse proxy sits in front of (one or more web) servers; "no client ever communicates directly with that origin server" | §5 (learning page) |
| Typical jobs: TLS, caching, load balancing, attack protection | §5 ("load balancing, protection from attacks, caching, and handling TLS") |
| A proxy can pool open connections so later requests skip the TCP and TLS handshakes; the first byte comes back sooner — tag OURS, PLUS THE POST'S | §5 "Why connection reuse matters [ours, plus the post's explanation]" |
| Cloudflare outgrew NGINX ("Why NGINX stopped fitting") | §6 |
| Each request goes to one worker | §6 ("each request is served by a single worker process") |
| Each worker kept its own connection pool; adding workers scattered connections and worsened reuse; "most critical" | §6 |
| Three options weighed every quarter: keep investing in / fork NGINX, move to another proxy (Envoy), build their own; they built | §6 |
| Pingora, written in Rust; pools shared across threads (multithreading); Tokio, work stealing | §6 design choices |
| For one major customer, connection reuse rose from 87.1% to 99.92%; 160× fewer new connections | §6 results |
| 434 years of TCP/TLS handshake time saved for customers and users, every day ("Cloudflare says") | §2 |
| A third as many new connections per second | §2, §6 |
| About 70% less CPU, 67% less memory, for the same traffic | §2 ("~70% / ~67% ... for the same traffic"), §6 |
| Cost: building in-house "requires the most upfront investment in terms of engineering effort" (most of the options weighed) | §7 first bullet |
| They own their HTTP library; it must accept "bizarre and non-RFC compliant" traffic | §7 second bullet, §6 (permissive HTTP library; the real Internet sends non-standard traffic) |
| Interview: put a reverse proxy in front, say what it does (TLS, caching, filtering, balancing), mention connection pooling; forward vs reverse if asked | §8 points 1-3 |
| Your turn: CDN, load balancer, API gateway — which kind of proxy is each? (answer not given) | §8 Canvas link ("all reverse proxies with different jobs") |
| Next: S2E05 "Rows or documents: how Discord chose" | S2E05 draft title |

Placeholders, not claims: "example.com" (the reserved example name); "Origin · a customer's server"; Worker 1-4 and
Thread 1-4 (counts drawn for the picture, not the real numbers of workers or threads); two pool lines per worker;
the REUSE and TIME TO FIRST BYTE bars (no numbers; they show "worse/better" and "long/short" only); the glyphs
under the HTTP-library card; the 24 H ring (a picture of "every day").

Left out on purpose: 5 ms lower median TTFB (§6; one more number in a crowded results beat); "a few hundred
trillion requests" without a crash from service code (§6); C not being memory safe and the retry-with-different-
headers limit (§6); the "life of a request" interface (§6); "years of workarounds first" (§7 third bullet; one
cost beat plus the HTTP library keeps it under 90 s); the list of products the proxy powers (§6).

## The script as voiced (16 lines, 219 caption words)

hook: You open a website, but you rarely talk to its own server. Something in between answers first. ·
stat: At Cloudflare, that middleman serves over a trillion requests a day. · ask: Your interviewer asks: why put
anything in between? · you: You say: skip it. Browsers can connect straight to the servers. · break: Then every
server faces the whole Internet: attacks, TLS work, the same requests again and again. · name: That's a proxy:
one place in between. But whose side is it on? · fwd: A forward proxy sits in front of clients: your assistant,
making calls for you. · rev: A reverse proxy sits in front of servers: the company's receptionist. No client
reaches them directly. · pool: It can also pool open connections, so later requests skip the handshakes. ·
ngx: Cloudflare outgrew NGINX: each worker kept its own connection pool, so more workers meant worse reuse. ·
build: So they built Pingora, in Rust, with pools shared across threads. · res1: For one major customer,
connection reuse rose from 87.1 to 99.92 percent. · res2: Cloudflare says it saves 434 years of handshake time,
every day. · cost: The cost? Building it took the most upfront engineering effort of any option they weighed. ·
intv: In your interview: put a reverse proxy in front, say what it does, and mention connection pooling. ·
turn: A CDN, a load balancer, an API gateway: which kind of proxy is each? Tell me in the comments.

## Checks (23 Dec 2026)

- **Voice** (`_tools/voice_and_check.py`: kit voice.py + an unprompted line-by-line read-back under one lock):
  1. Round 1: 14 of 16 lines read back as written. `turn`: "an A P I gateway" came back "and a PI gateway";
     `cost`: "The cost? Of the options they weighed, …" came back "the cost of the options they weighed" (the
     question ran into the next sentence). Five phrasings tried in isolation (`_tools/try_lines.py`): letting
     Kokoro read "API" itself, and starting the cost sentence with "Building it took…", both read back right.
  2. Round 2: all 16 lines as written, prompted and unprompted; homophones only ("EngineX" for NGINX, said as
     "engine X"; "pingora in rust"; "and API gateway" for "an API gateway"). voice.wav 85.1 s.
- **Stills:** every beat looked at before the video (30 stills), then the changed beats (14 more).
  Fixed before rendering: the address-bar globe icon was unsized and filled the top of the hook; the footer ran
  to three lines (source line shortened); the slash across the YOU bubble ran past the bubble and through its
  label; the MOST UPFRONT EFFORT badge wrapped into a circle; request dots crossed the ONE SHARED POOL label
  (they now enter its top edge and leave from its bottom); clearing an inline colour turned that bar white;
  "over" appeared only with "trillion"; the results card sat blank for 3 s (BEFORE / AFTER slots, and the bar
  reaches 87.1% exactly as it is said); "160× fewer new connections to its origins" lost "to its origins"
  (not in the draft); the option "Switch · to Envoy" became "Another · proxy, e.g. Envoy" (the draft: "move to
  another proxy (the post names Envoy)").
- **After the first render** (mp4 sheet + 13 frames pulled from the mp4 at the scene cuts): cuts are the
  series' short dissolves (windows [line − 0.1 s, next line], top rows handed over just after the cut), no
  blank or stuck frame. Re-rendered once to the same file for the Envoy wording (audio unchanged).
- **Final:** `out/S2E04.mp4`, 1080x1920, 30 fps, h264 + AAC, **85.08 s** (2,552 frames); poster
  `out/S2E04_poster.jpg` = end of `rev` (both panels lit: forward proxy / reverse proxy, the jobs chips);
  `out/sheet.png` from the mp4.
- **Unprompted Whisper on the mp4** (faster-whisper small, no prompt): the whole script word for word;
  homophones only ("You're assistant", "EngineX", "87.1 to 99.92%").
- **Loudness:** ebur128 on the mp4: integrated −15.1 LUFS, LRA 1.8 LU.
- **Frozen picture:** ffmpeg freezedetect (noise 0.0005, 1.5 s): none.
- Nothing outside the 70 px margins or the y 230–1410 band; captions never covered; footer two lines; no
  rolling counter anywhere (every number pops when it is said; the reuse bar shows only 87.1 and 99.92).

## Unsure / for a person

- **Backlog:** both sources were read by an automated fetch on 17 Dec 2026; a person must re-read them and tick
  the draft's checklist (definitions; 1 trillion/day; NGINX limits; three options; Rust, Tokio, shared pools;
  a third as many connections; 87.1% → 99.92%, 160x; 434 years; 70%/67%) before this reel is published.
- The Pingora post's exact date is unconfirmed; the reel says only "2022", as the draft does.
- "Cloudflare says it saves 434 years of handshake time": the draft lists the 434 years among the post's stats
  without tying it to one cause, so the voice credits Pingora as a whole, not the reuse figure before it.
- The NGINX picture (new workers start with EMPTY POOL, their first requests need a NEW HANDSHAKE, then each
  opens its own line) is our drawing of "adding workers scattered connections and worsened reuse"; worker and
  thread counts are not the real ones.
- "At Cloudflare, that middleman serves over a trillion requests a day": "that middleman" is Pingora
  (the screen names it); the hook's middleman is generic.
- The twist's answer (all three are reverse proxies with different jobs, draft §8 Canvas link) is not in the
  reel, and the interview card leaves out §8's "(or CDN/API gateway)" so it doesn't give it away.
- 85.1 s is near the 90 s ceiling; the next trims would be the hook's last tag or the 434-years chips.

## Kit ideas (not applied: kit/ is shared)

- Setting `el.style.borderColor = ""` to undo a highlight drops an inline `border:` shorthand's colour back to
  `currentColor` (white): restore the original value instead. Worth a line in the README's lessons.
- A Kokoro/Whisper phrasing tester (`_tools/try_lines.py`) under the heavy lock saves a full re-voice per
  attempt; it could live in the kit.

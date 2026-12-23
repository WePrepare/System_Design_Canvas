**BACKLOG EPISODE: its sources have not yet been read by a person.** Both pages were opened by an automated fetch, not checked by a person. Publish this reel only after a person re-reads them and ticks the draft's promotion checklist (and approves the anchor change to Instagram + Netflix Eureka).

# S2E03 · Any server can answer (Instagram 2011 and Netflix Eureka: stateless services and sessions)

Draft: `plan_in_depth/Episodes/S2E03_Instagram_Netflix_Stateless_Services_DRAFT.md` (draft v0, 2026-12-17).
Sources (draft §10): Instagram Engineering, "What Powers Instagram: Hundreds of Instances, Dozens of Technologies",
2 Dec 2011; Netflix, "Eureka at a glance", Eureka wiki on GitHub (undated; read 17 Dec 2026).
As of: Dec 2011 (Instagram); wiki as read on 17 Dec 2026 (Netflix).

Not a repeat of S1E04 (same Instagram post, read there for requirements): this reel is only about stateless app
servers, where the session goes (Redis), and how servers that come and go are found (Eureka).

Voice: Kokoro `af_heart`, speed 1.05. 17 lines, 222 caption words, voice.wav 80.6 s (about 2.8 words a second). `say` respells Redis as "Reddiss" (Kokoro reads "Redis" as "Riddies"; S2E01 found the same) and reads 2011, 25, 30, 90 as words.
Links: S2E02 ends on "Next episode · S2E05"; this one's end card also points to S2E05 "Rows or documents: how
Discord chose" (S2E04 is backlog too).

## The script as voiced

hook: You're logged in. Your taps land on different servers. None asks you to log in again. · ask: Your interviewer asks: how do you scale the app tier? · you: You say: keep each session in one server's memory, and send the user back there. · slip: Sticky sessions. Sounds fine, until that server dies. Everyone on it is logged out. · glue: Users glued to servers? Load can't even out. · name: The fix: keep the state somewhere else. · store: Servers keep nothing about you between requests. Sessions go to a shared store. Any server can answer. · ig: Instagram, 2011: its app servers grew from just a few to over 25. · easy: Easy, the post says, because they're stateless. Sessions lived in Redis. · come: But in the cloud, servers come and go. Who keeps track? · eureka: Netflix's Eureka: each service registers, then sends a heartbeat every 30 seconds. · gone: Stop renewing, and it's removed in about 90 seconds. · cache: Clients cache the list, so they work reasonably well even with every Eureka server down. · cost: The cost? An extra hop to Redis. And Redis becomes critical: Instagram ran it in master-replica pairs. · stale: Clients may also briefly try a server that's gone. · intv: In your interview: stateless servers, sessions in Redis or signed tokens, health checks, and how servers are found. · turn: Put the session in a signed token instead. Now how do you log someone out? Tell me in the comments.

## Shot list (line id -> what is on screen)

| line | on screen |
|---|---|
| hook | LOGGED IN · ONE APP. A phone (four feed cards); a LOGGED IN pill pops on "logged"; Server A, B, C wait below; taps ripple and send a dot to A, then C, then B, landing as "taps", "land", "different" are said, then more taps; each server gets a ✓ KNOWS YOU chip when its first dot lands; on "None" an amber card: "How do servers that never saw you know who you are?" (draft §1) |
| ask | Amber INTERVIEWER bubble types "How do you scale the app tier?"; the load balancer (SENDS YOU BACK) and Server A, B, C pop in below as it types |
| you | Cyan YOU bubble types "Keep each session in one server. / Send the user back there."; on "session" six coloured SESS cards fly from the load balancer into the servers, two each; from "send" every user's coloured dot always goes back to the same server |
| slip | Tag STICKY SESSIONS, the balancer's sub-line becomes STICKY. Mood problem on "until": kicker WHERE IT BREAKS + OUR READING, the YOU bubble turns red and both lines are struck through. On "dies" Server B goes red, struck, DOWN; its two cards fall away; B's users' dots bounce back red; LOG IN AGAIN; stamp LOGGED OUT on "logged" |
| glue | "Users glued to servers": seven users, five tied by dotted coloured lines to A, one each to B and C, dots running down each line; load meters fill on "Load" (A red and shaking, B and C low); LOAD CAN'T EVEN OUT on "even" |
| name | Mood fix, THE FIX + OUR SUMMARY. Card "Keep the state somewhere else · STATELESS SERVERS · ONE SHARED STORE"; balancer and A B C with their session cards; on "somewhere" a Session store (SHARED · E.G. REDIS) appears and the six cards fly out of the servers into it |
| store | Servers' sub-lines read KEEPS NOTHING on "nothing"; requests go to any server, each sends a small dot down to the store and back (the session being read glows); the store lights on "shared"; on "Any" Server B goes down (struck, DOWN) and requests just go to A and C; tag ANY SERVER CAN ANSWER · EVEN IF ONE DIES. **Poster frame** (end of this line) |
| ig | INSTAGRAM · 2011 + AS THE DEC 2011 POST DESCRIBES. Card DJANGO APP SERVERS: "Just a few" with 3 lit tiles on "just"; on "over" it is struck, "Over 25" pops, all 25 tiles light and a "+" (1 TILE = 1 APP SERVER). Below: Nginx (BEHIND ELB) → Django (APP SERVERS) with dots, a ghost Redis; tag FAILS A HEALTH CHECK? OUT OF ROTATION |
| easy | Quote card "…easy to horizontally scale as they are stateless" · THE POST, ON ITS APP SERVERS on "Easy"; on "Redis" the Redis node (SESSIONS) lights green, dots go Django → Redis → back, tag "OUR SESSIONS SYSTEM" |
| come | Mood problem, IN THE CLOUD + NETFLIX'S EUREKA WIKI. "“servers come and go”"; a card A FIXED LIST (server-a … server-e) beside RUNNING NOW, a grid of server tiles: on "come" f and g pop in (amber), on "go" a and c vanish and their rows are struck red; "f, g: not on it"; GOES STALE; tiles keep popping in and out; on "Who" "Who keeps track?" |
| eureka | Mood fix, NETFLIX · EUREKA + AS ITS WIKI DESCRIBES. The Eureka registry ("THE REGISTRY · WHO'S LIVE") pops; Service 1-3 pop below; on "registers" each sends a dot up and its row appears (rule card REGISTER · ON START); on "heartbeat" hearts run up the lines and the rows pulse (rule card ♥ EVERY 30 S · A HEARTBEAT RENEWS IT; tag TIME SPED UP · NOT TO SCALE) |
| gone | On "Stop" Service 3's hearts stop, NO HEARTBEAT, it turns to a dashed ghost; its row turns amber and a bar fills until "removed", when the row is struck and goes (rule card SILENT? REMOVED IN ABOUT 90 S). Below, through `eureka` and `gone`, a card HEARTBEATS · TO SCALE: a heart every 30 s on Service 1's line (a "30 s" bracket on "30"); Service 3's line has two hearts, then dashed missed ones under an amber bracket "about 90 s, silent" that grows from "Stop" and ends in a red ✕ REMOVED on "removed" |
| cache | The timeline gives way to a Client (PICKS A SERVER) and a card CACHED COPY OF THE LIST (Service 1, Service 2) on "cache"; from "work" the client sends dots straight to Service 1 and 2; on "every" the registry goes red and struck, ALL EUREKA SERVERS DOWN, the client keeps going (dots turn green); quote "can operate reasonably well, even when all of the eureka servers go down" on "reasonably" |
| cost | Mood amber, THE COST. Card 1 "An extra hop to Redis · Every request that needs the session reads it from Redis, not local memory · OUR READING": an APP box and a REDIS box with a dot bouncing between them, +1 HOP. Card 2 on "And": "Redis becomes critical · Sessions and feeds depend on it · INSTAGRAM: MASTER-REPLICA PAIRS, WITH SNAPSHOTS": MASTER → REPLICA copy dot, snapshot frames stack on "master-replica" |
| stale | Card 3 "A stale list · Clients may briefly try a server that's already gone · EUREKA: REMOVAL TAKES ABOUT 90 S": a client dot goes to a dashed GONE server, a red ✕, then to a live one, which lights green |
| intv | IN YOUR INTERVIEW · "How do you scale the app tier?"; three cards tick as said: Make servers stateless (SESSIONS IN REDIS OR A SIGNED TOKEN) · Health checks (A LOAD BALANCER DROPS SICK SERVERS) · How servers are found (NEW ONES REGISTER · DEAD ONES DROP OFF); below, LB → three Stateless servers → Redis with dots |
| turn | Mood amber, YOUR TURN + PRACTICE QUESTION · NOT FROM THE SOURCE: a phone, a SIGNED TOKEN chip on "signed", TOKEN chips riding every request to three servers that each say STORES NOTHING; "How do you log someone out?" on "Now", a bobbing "?"; COMMENT YOUR ANSWER; NEXT EPISODE · S2E05 "Rows or documents: how Discord chose" |

## Every number and claim -> draft section

| on screen / in the voice | draft |
|---|---|
| Logged in; taps land on different servers; none asks you to log in again; "How do servers that never saw you know who you are?" | §1 Hook |
| "How do you scale the app tier?" | §8 ("When an interviewer asks …") |
| Naive answer: keep each user's session in the memory of one server and send them back there every time = sticky sessions | §3 (naive approach + its diagram: load balancer, three app servers each holding session cards) |
| That server dies: everyone on it is logged out — OUR READING | §4 [ours], bullet 1 |
| Users glued to servers; load can't even out — OUR READING | §4 [ours], bullet 2 |
| The fix: keep the state somewhere else; stateless servers keep nothing about you between requests; sessions in a shared store (e.g. Redis); any server can answer any request, so a server can die without logging anyone out — OUR SUMMARY | §5 heading + "The pattern [ours, summary]" |
| Instagram, 2011 / as the Dec 2011 post describes | header anchor, 2 Dec 2011; §10 as of |
| Django app servers grew from just a few to over 25 ("Just a few" → "Over 25", 25 tiles + "+") | §2 (over 25), §6 (quote: "from just a few of these machines to over 25 of them") |
| Easy, because they're stateless; quote "…easy to horizontally scale as they are stateless" | §6 (quote), §9 Q1 |
| Sessions lived in Redis; "our sessions system" | §2 (1 Redis … its Django session backend), §6 (quote: Redis "powers … our sessions system") |
| Nginx behind ELB; fails a health check → out of rotation | §6 (Amazon ELB in front of NGINX instances "automatically taken out of rotation if they fail a health check") |
| In the cloud, "servers come and go" (Netflix's Eureka wiki); a fixed list goes stale | §4 last line, §6 Netflix bullet 1 |
| Netflix's Eureka: a registry of live services; each service registers | §6 Netflix (REST service "for locating services for the purpose of load balancing and failover of middle-tier servers"; services register) |
| A heartbeat every 30 seconds; the to-scale timeline (hearts 30 s apart, removal about 90 s after the last one) | §2, §6 (the timeline only draws those two numbers to scale) |
| Stop renewing → removed in about 90 seconds ("about" kept in voice and on screen) | §2, §6, §9 Q3 |
| Clients cache the list and pick the server themselves (load balancing in the client); quote "can operate reasonably well, even when all of the eureka servers go down" | §6 Netflix bullet 3 |
| Cost: an extra hop; every request that needs the session reads it from Redis, not local memory — OUR READING | §7 bullet 1 [ours] |
| Redis becomes critical; sessions and feeds depend on it; Instagram ran it in master-replica pairs, with snapshots | §7 bullet 2 (and §6: Redis powers the main feed, activity feed, sessions) |
| Clients may briefly try a server that's already gone; removal takes about 90 s | §7 bullet 3 |
| Interview: stateless servers, sessions in Redis or a signed token; a load balancer with health checks; how new servers are found and dead ones removed | §8 points 1-3 |
| Your turn: put the session in a signed token; how do you log someone out? (PRACTICE QUESTION · NOT FROM THE SOURCE; answer not given) | §8 point 1 (signed token) — the question is ours |
| Next: S2E05 "Rows or documents: how Discord chose" (S2E04 is backlog) | S2E05 draft title |

Placeholders, not claims: Server A/B/C, Service 1-3, server-a … server-e and f, g, the six coloured users and SESS
cards, seven users in the glue beat, the load-meter levels, "+1 HOP", "TOKEN" chips. Heartbeats run on a ~1 s
cycle on screen, labelled TIME SPED UP · NOT TO SCALE.

Left out on purpose: the hotel analogy (§5; no room), "deploys and scaling down mean draining users" (§4 bullet 3: a tag for it was on screen for under a second, so it went), the Sources file's unverified Netflix snippet about
non-sticky load balancing (the draft says not to use it), "Hundreds of instances" and the other Instagram numbers
(S1E04 covers the post), and the Redis replicas' "because" (the voice says only that Redis becomes critical and that
Instagram ran it in master-replica pairs; the screen's "Sessions and feeds depend on it" is §7's line).

## Checks (23 Dec 2026)

- **Voice** (`_tools/voice_and_check.py`: kit voice.py --check + an unprompted line-by-line read-back, one heavy lock).
  Round 1: every line as written except "Redis", heard as "riddies" three times, and "or a signed token" heard as
  "or assigned token". Fixed: `say` "Reddiss" (S2E01's spelling), and the line now says "or signed tokens". Round 2:
  all 17 lines as written, unprompted; only the homophone "cash" for "cache".
- **Stills before video:** 51 beat stills (3 per line, `_tools/beats.py`), then 30 + 6 after fixes. Fixed: an
  unsized icon in the store card rendered at 300x150 and pushed its title onto two lines (sized); a three-line
  footer (shorter source line); the lower band empty during the hook, the question, the glue beat and the first
  9 s of Eureka (bigger phone, diagram arrives with the question, glue layout moved down, and a new HEARTBEATS ·
  TO SCALE timeline card); a tag on screen for under a second (SCALING DOWN…, removed); the Redis tag past the
  right margin and the health-check tag past the left one (R.enter's transform had replaced their centring); a
  bobbing "?" that read as "log?" in the question (moved); rule cards wrapping one word; the "30 s" label on the
  timeline title.
- **After the first render:** mp4 sheet; unprompted Whisper on the mp4 (faster-whisper small, no prompt): the whole
  script word for word ("2011", "25", "30", "90" as digits, "cash" for "cache"). Loudness -15.1 LUFS, LRA 2.1 LU;
  freezedetect (0.0005, 1.5 s): none. The sheet still showed about 3 s of empty band at the start of `eureka` and
  about 7 s under the cost scene's two cards: the timeline card now arrives with "each", and the two cost cards sit
  centred in the band, then slide up just before the third arrives (a still showed card 3 entering over a moving
  card 2; the slide now ends before card 3 enters). Re-rendered to the same file.
- **Final:** `out/S2E03.mp4`, 1080x1920, 30 fps, h264 + AAC, **80.6 s** (2,418 frames), 18.4 MB; poster
  `out/S2E03_poster.jpg` = end of `store` (B down, sessions in the store, ANY SERVER CAN ANSWER · EVEN IF ONE DIES);
  `out/sheet.png` from the final mp4. Loudness -15.1 LUFS, LRA 2.1 LU; freezedetect: none. The audio is the same
  voice.wav as the first render, so the Whisper pass above stands.
- Nothing outside the 70 px margins or the y 230-1410 band in the stills or the sheet; captions never covered;
  footer two lines; something moves in every shot (taps, request dots, fetch dots, hearts, churning tiles, a
  copy dot, a stale try) and the picture changes every 2-4 s.

## Unsure / for a person

- **The sources are unread by a person** (see top). Every fact is as the draft records the two pages. The quotes
  on screen ("…easy to horizontally scale as they are stateless", "our sessions system", "servers come and go",
  "can operate reasonably well, even when all of the eureka servers go down") are copied from the draft, which
  copied them from the fetched pages: a person should check each one word for word.
- The anchor change (Instagram + Eureka instead of an unpinned Netflix post) is not yet approved (draft checklist).
- "Netflix's Eureka … each service registers" — the draft says services register and heartbeat; the reel calls
  Eureka "the registry · who's live", our wording for "locating services".
- "Clients may briefly try a server that's gone" is §7's own inference from the 30 s / about 90 s timings, not a
  quoted line from the wiki; the reel keeps its "may briefly".
- The twist (logging out with signed tokens) is a practice question of ours; neither source discusses tokens.
- The draft is v0: its promotion checklist is not ticked.

## Kit ideas (not applied: kit/ is shared)

- `svg.ico` has no size outside `.node`; an icon dropped into a card renders at the SVG default 300x150. A kit rule
  like `.card .ico { width: 54px; height: 54px }` would prevent it.

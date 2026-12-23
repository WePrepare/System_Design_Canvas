# S3E08 reel: From refreshing the page to live updates (Slack: polling, long-polling, WebSockets)

Draft: `plan_in_depth/Episodes/S3E08_Slack_Realtime_WebSockets_DRAFT.md` (draft v0, 2026-12-17).
Anchor: Sameera Thangudu, "Real-time Messaging", Engineering at Slack, 11 Apr 2023. As of: 11 Apr 2023 (draft §10).
Footer: "Simplified, based on public sources, as of 11 Apr 2023. Sameera Thangudu, “Real-time Messaging”, Engineering
at Slack, 11 Apr 2023."
Voice: Kokoro `af_heart`, speed 1.05. 15 lines, 227 caption words, voice.wav 86.4 s.

## Order and how it connects

Hook (a colleague abroad types "Ready?", it is on your screen almost before they hit Enter, "…is typing" a second
earlier; your app never asked, so how did it know? §1) -> interview question -> the stat (Slack: 500 ms across the
world, tens of millions of connected clients, §2) -> naive answer (poll every few seconds, §3) -> where it breaks
(OUR EXPLANATION, §4: every 10 s = up to 10 s late; every second = almost always "nothing new", times millions;
long-polling waits but must ask again after each message) -> the concept named (keep the line open: WebSocket, §5)
-> how Slack does it (one WebSocket per client to a nearby Gateway Server that tracks your channels; consistent
hashing gives each channel one Channel Server, about 16 million channels per host at peak; the Channel Server pushes
to every subscribed Gateway and down each open line, §6) -> the cost (state in memory; a replacement Channel Server
ready in under 20 s, briefly higher latency, §6/§7) -> in your interview (§8) -> your turn (why is "user is typing"
never stored? = §9 question 3; answer not given) -> next: S3E09.
S3E06 and S3E07 are backlog episodes, so the reel before this one in the series is S3E05.

## The script as voiced

hook1: A colleague abroad types “Ready?” It's on your screen almost before they hit Enter. · hook2: Your app never
asked. So how did it know? · ask: Your interviewer asks: how do messages show up live? · stat: Slack delivers
messages across the world in 500 milliseconds, to tens of millions of connected clients. · you: You say: every few
seconds, the app asks, anything new? · break1: Sounds fine. Ask every 10 seconds? Messages arrive up to 10 seconds
late. · break2: Every second? Almost every answer is “nothing new”, times millions of clients. · longpoll:
Long-polling: the server holds the request until there's news. But after each message, the app must ask again. ·
name: So keep the line open. A WebSocket stays open, and either side can send any time. · slack: At Slack, every
client keeps one WebSocket to a nearby Gateway Server, which tracks your channels. · channel: Consistent hashing
gives each channel one Channel Server. About 16 million channels per host, at peak. · send: Your colleague hits
Enter. The Channel Server pushes it to every subscribed Gateway, then down each open line. · cost: The cost? All
this state lives in memory. Lose a Channel Server, and a replacement is ready in under 20 seconds. · tips: In your
interview: polling or WebSockets, and why. Who holds connections, how messages find them, what happens when one
dies. · twist: Your message is stored. But “user is typing” never touches the database. Why not? Tell me in the
comments.

`say` respellings: numbers only ("five hundred milliseconds", "ten seconds", "sixteen million", "twenty seconds").

## Shot list (line id -> what is on screen)

| line | on screen |
|---|---|
| hook1 | A MESSAGE FROM ABROAD. Top: the colleague's window (COLLEAGUE · ANOTHER COUNTRY, "Shared channel") with a composer; "Ready?" types into it from "types". At the same time "Colleague is typing" with bouncing amber dots shows on YOUR window (bottom right), and a tag "“…is typing” a second earlier" sits at the left. On "It's" the Enter key lights, a dot flies along a dashed arc over a turning globe (our drawing) and "Ready?" pops into your chat; tag ALMOST BEFORE THEY HIT ENTER on "almost". |
| hook2 | Tag swaps to YOUR APP NEVER ASKED; at the left a dashed chip "Your app: “any new messages?”" is struck through in red on "asked"; a big amber "?" pops on "how". |
| ask | THE INTERVIEW (amber). INTERVIEWER bubble types "How do messages show up live?"; below, a chat screen (our drawing) with a pulsing LIVE pill, new message rows sliding in from the bottom every half second. |
| stat | SLACK · REAL-TIME MESSAGING, "As the post describes · Apr 2023". Card: "to deliver messages across the world", a dot crossing a dashed arc between two endpoints over and over; "500 ms" pops on "500". Card: "tens of millions" pops on "tens", "of connected clients", a field of 152 dots lighting at random until "clients", then twinkling (tag NOT TO SCALE). |
| you | YOU bubble types "Every few seconds, the app asks: anything new?". Column: The app (EVERY FEW SECONDS) -> Load balancer -> App service; a cyan request dot runs down and a grey answer dot runs back every 0.9 s; a log card "THE APP ASKS" adds a row per poll: "anything new? no", "no", "no", then "yes!" (green), as in §3's diagram. |
| break1 | "Sounds fine" tag, the YOU line struck through; WHERE IT BREAKS (red) + OUR EXPLANATION. Three lanes appear at once (APP — SERVER each), the two later ones dim. Lane 1 POLLING · EVERY 10 S: an ask goes out on "Ask" and comes back "no"; a "new message" chip drops onto the server on "Messages" just after, turns amber and waits while a WAITING bar fills; the next ask (on the second "10") carries it back; the app turns green; tag UP TO 10 S LATE on "late". Lane 1 keeps polling (grey "no"s) to the end of the scene. |
| break2 | Lane 2 POLLING · EVERY SECOND lights: asks every 0.55 s, a row of "nothing new" chips fills (one green "new!"), tag NOTHING NEW; on "times" the app becomes a grid of 12 small phones firing dots at once, the server turns red and shakes, tag × MILLIONS OF CLIENTS. |
| longpoll | Lane 3 LONG-POLLING lights: a request goes out and is held at the server (amber ring pulses, wire turns amber, "Held open until there's news"); "news" drops in and rides straight back; a new request leaves at once with an "ask again" chip; again on the second message, and on "ask" ("ask again" chip). Tag A NEW REQUEST AFTER EACH UPDATE on "after". |
| name | THE FIX (green). Card "THE IDEA / Keep the line open" becomes "THIS IS CALLED / WebSocket / keep the line open" on "WebSocket". Below: The app and Server; a green pipe draws between them on "keep the line open", its stripes flowing; green messages pushed server -> app; label ONE CONNECTION · STAYS OPEN on "stays"; on "either" cyan dots run app -> server too, tag EITHER SIDE · ANY TIME; then the recap tags POLLING ASKS / LONG-POLLING WAITS / WEBSOCKETS KEEP THE LINE OPEN. Poster frame (end of the line). |
| slack | SLACK · REAL-TIME MESSAGING + AS THE POST DESCRIBES. Title "Every client keeps one WebSocket / to a Gateway Server nearby"; Colleague (laptop) and You (phone) appear; a green WebSocket line grows up from each to a Gateway node (NEAR THEM / NEAR YOU) on "nearby"; "SUBS: #team" appears in both Gateways on "channels"; heartbeat dots run along both lines. |
| channel | Title gives way to CHANNEL SERVERS: CS 1, CS 2, CS 3 pop; a code chip types "hash(#team) → CS 2"; CS 2 turns green on "Channel Server"; "about 16 million / channels per host · at peak" pops on "16". |
| send | "Ready?" appears under the colleague's laptop; a dashed route (tag "via web app API + Admin Server") carries an amber dot up to CS 2 by "server"; CS 2 glows, dashed links to both Gateways light and two green dots fan out to them on "pushes"…"Gateway"; the Gateways turn green; dots run down both WebSockets on "then"…"line"; your phone turns green and "Ready?" pops under it; tag PUSHED, NOT ASKED FOR. |
| cost | WHAT IT COST (amber). Cards Gateway (IN MEMORY: conn · you, conn · them, conn, conn, subs, subs) and Channel Server (IN MEMORY: #team, #design, #help, #launch, #ops, #news: names are illustration) fill in; "All this state lives in memory / connections · subscriptions · channels" from "state"; on "Lose" the Channel Server turns red and shakes, its chips fall away, tag DOWN · STATE LOST; "Users on that server" card, eight users turn amber, tag BRIEFLY HIGHER LATENCY; on "replacement" the card becomes "Replacement", REBUILDING, chips come back one by one while a ring fills; "under 20 s / until a replacement is ready" pops on "20"; the users turn green again. |
| tips | IN YOUR INTERVIEW: three cards tick on "why", "them", "dies": Polling or WebSockets, and why (UPDATE RATE · SCALE · SIMPLICITY) / Who holds the connections, and how a message finds them (SUBSCRIPTIONS · CONSISTENT HASHING) / What happens when one dies (IT LOSES WHAT IT HELD · REBUILD IT); from "Who": ON THE CANVAS strip Client ─ WebSocket → Gateway → Pub/Sub → Channel owner, each box lighting in turn. |
| twist | YOUR TURN (amber). Servers -> (dashed) Database, and a WebSocket line down to your phone. "Ready?" goes down the line while its copy slides into the Database (DB green, tag MESSAGE: STORED on "stored"); "user is typing…" goes down the line, its copy heads for the Database and a red ✕ stops it on "never", tag TYPING: NEVER on "database"; on "Why" the question "Why is “user is typing” never stored?"; COMMENT YOUR ANSWER on "Tell"; NEXT EPISODE · S3E09 "One database is a single point of failure". |

## Every number and claim, with its draft section

| on screen / in the voice | draft |
|---|---|
| A colleague in another country types "Ready?" in a shared channel; it appears almost before they hit Enter; "…is typing" a second earlier; your app never asked "any new messages?" | §1 Hook |
| "How do messages show up live?" (the interviewer's question) | the draft's title / concept line |
| Slack delivers messages across the world in 500 ms | §2 stat table ("500 ms to deliver messages across the world") |
| Tens of millions of connected clients | §2 stat table |
| Every few seconds the app asks "any new messages?" (polling); Client -> Load Balancer -> Application Service, "anything new? … no … no … no … yes" | §3 (text + diagram note) |
| Ask every 10 s -> messages arrive up to 10 s late; ask every second -> almost every answer "nothing new", times millions of clients | §4, marked [ours] -> OUR EXPLANATION tag on the whole scene |
| Long-polling: the server holds the request until there's news; after each message the app must ask again ("a new request after each update") | §4 + §5 table, both [ours] -> OUR EXPLANATION tag |
| Keep the line open; WebSocket: one connection stays open, either side can send any time | §5 heading + table |
| "Polling asks, long-polling waits, WebSockets keep the line open" | §9 recap card |
| Every client keeps one (persistent) WebSocket | §6 first bullet |
| To a nearby Gateway Server (Gateways in multiple regions so clients connect nearby; "near them" / "near you") | §6 second bullet |
| Gateway Servers hold the connection and channel subscriptions ("tracks your channels", "SUBS: #team") | §6 second bullet |
| Channel Servers each own a subset of channels via consistent hashing ("each channel one Channel Server"; "hash(#team) → CS 2") | §6 third bullet; the channel name, the CS numbering and three CSs are illustration |
| About 16 million channels per (Channel Server) host, at peak | §2; §6 third bullet |
| Message path: client -> web app API -> Admin Server -> the CS that owns the channel -> every subscribed Gateway Server -> every connected client subscribed | §6 "Sending a message" (voice names the CS -> Gateway -> client part; the API + Admin hop is the tag on the dashed route) |
| Gateway and Channel Servers hold state in memory; a failed host loses what it held and must be rebuilt | §7 first bullet; §6 ("stateful and in-memory") |
| A replacement Channel Server is ready in under 20 s; affected users see higher latency for less than that ("briefly higher latency") | §2; §6 third bullet; §7 first bullet |
| In your interview: polling / long-polling / WebSockets and why (update rate, scale, simplicity); who holds connections, how a message finds them (subscriptions, consistent hashing), what happens when one dies | §8 items 1 and 2 |
| On the Canvas: Client -- WebSocket --> Gateway -> Pub/Sub -> Channel owner | §8 "Canvas link" |
| Your message is stored; "user is typing" never touches the database (transient events go straight over the WebSocket) | §6 "Events, not just messages"; §8 item 3 ("durable messages (stored)") |
| Why is "user is typing" never stored? | §9 question 3 (answer, "a transient event; it only matters for a moment", not said or drawn) |
| Next episode S3E09 "One database is a single point of failure" | `S3E09_GitHub_MySQL_Replication_DRAFT.md` title |

Not used: Envoy, TLS termination, edge regions by name, draining a bad region, Presence Servers and green dots,
"hundreds of different types" of events, Consul / the hash-ring manager, top-of-the-hour spikes (§6, §7: no time in
86 s), the radio analogy (§5). No logos; Slack in plain type only; our own diagrams. Devices, the chat screens, dot
counts, request rates in the lanes (time is compressed), channel names, CS numbering and the user count in the cost
scene are illustration, not data.

## Checks

- `_tools/voice_and_check.py` (voice.py --check + unprompted Whisper line by line), round 1: one line wrong:
  `send` "hits send" heard "hits end" (and "the channel's server" heard "the channel server"). Rewordings tried in
  isolation (`_tools/try_lines.py`): "hits Enter" (also echoes the hook) + "The Channel Server" both heard right.
  `break1` came back doubled unprompted ("…10 seconds late. Sounds fine. Messages arrive…"); alone it was heard
  once and correctly, so that was Whisper repeating itself, not the audio. Round 2: all 15 lines heard as written,
  prompted and unprompted (only "web socket", "long polling", "10" spelling).
- Stills of every beat (45 frames, `_tools/shots.py beats`, tiled) looked at once before video. Fixed: the break
  scene left 70% of the band empty in break1 (now all three lanes are on screen from the start, taller, the later
  ones dim until their line; APP / SERVER labels added); the "tens of millions" dot field didn't draw (the dots
  were divs, the CSS styled `i`); the ask beat was an empty band for 3 s (a chat screen with messages arriving
  live); the hook's struck-through "any new messages?" wrapped onto two lines so the strike missed it (one line
  now); the cost scene's DOWN tag sat on the IN MEMORY label (moved to the card's foot) and the middle of the band
  was empty for 3 s ("All this state lives in memory" caption); the Slack diagram and the polling log were too
  small (full-size nodes, 140 px devices, 30 px log rows); tips gained the §8 Canvas line; the twist's WebSocket
  label sat under the moving chips (moved left). Changed beats re-checked in a second full pass (45) + 6 stills.
- Video: `out/S3E08.mp4`, 1080x1920, 30 fps, h264 + aac, **86.37 s**, 2591 frames. Loudness -15.1 LUFS integrated,
  LRA 1.9 LU.
- Sheet (`out/sheet.png`, one frame every 2.5 s): no blank or frozen stretch; transitions only at "The cost?" and
  "Your message is stored." (scene cross-fades); captions clear of the scene band everywhere.
- Unprompted Whisper on the mp4: every line as written except the last, heard "Let me know what you think in the
  comments"; the last 6 s transcribed alone read "…Why not? Tell me in the comments.", so that was Whisper's
  usual end-of-video guess, not the audio.
- Counters: no rolling numbers. "500 ms", "tens of millions", "16 million", "under 20 s" are fixed text that pops
  on its spoken word; nothing shows 0 first. The lane titles ("every 10 s") are on screen ~0.4 s before "10" is
  said (titles of the three lanes, which all appear together).

## Unsure / for the coordinator

- "Slack delivers messages across the world in 500 milliseconds": the draft's stat table has no "about" or
  "within", so neither did the reel.
- "A nearby Gateway Server": the draft says clients connect to the nearest edge region (through Envoy) and that
  Gateway Servers are deployed in multiple regions so clients connect nearby; the reel merges these into "nearby".
- The interview checklist card 2 mentions "consistent hashing" (as §8 does); it's said in the voice too, so it isn't
  new to the viewer.
- Kit idea: shots.py (stills tiled 4 x 2 with the time and line id printed on each, at 1/3 scale) made the
  every-beat check cheap; it could live in the kit.

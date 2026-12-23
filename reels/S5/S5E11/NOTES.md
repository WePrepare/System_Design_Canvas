# S5E11 reel: "Trust no network" (zero trust, from Google's BeyondCorp)

Draft: `plan_in_depth/Episodes/S5E11_Google_BeyondCorp_Zero_Trust_DRAFT.md` (draft v0, 2026-12-17, **backlog**: the
full paper was read on 2026-12-17, but a person has not yet re-read it and approved the claims). The reel is made to
the series standard and stays off the page until that check is done.
Source line (draft §10): Rory Ward and Betsy Beyer (Google), "BeyondCorp: A New Approach to Enterprise Security",
;login: Vol. 39 No. 6, Dec 2014. As of Dec 2014. Voice: Kokoro `af_heart`, speed 1.05.

## The script as voiced

hook1: Most companies guard their tools like a castle: a firewall around them, one VPN gate. Inside, you're trusted. ·
hook2: Then staff work from coffee shops, and apps run in the cloud. Where's the wall? ·
ask: The interviewer asks: how do you secure internal apps? ·
you: You say: internal network, firewall outside, VPN for remote staff. Sounds right. ·
breach: Google's paper on BeyondCorp: when that perimeter is breached, an attacker has relatively easy access inside. ·
faith: Its advice: assume the internal network is as dangerous as the public internet. ·
name: This is zero trust. Access depends only on user and device, not on network. ·
stat: BeyondCorp has zero privileged networks. Every request proves two things: device and user. ·
device: The device: managed, in an inventory, with its own certificate. Alone, that grants nothing. ·
user: The user: single sign-on, a second factor, and short-lived tokens. ·
proxy: Every app sits behind an access proxy. Its engine checks every single request. ·
office: Even Google's office network counts as outside. Staff work from any network, no VPN needed. ·
cost: The cost: many parts to keep correct, extra work per request, and unmanaged devices shut out. ·
intv: In your interview: never trust the network. Check user and device, and authorise every request at a proxy. ·
turn: Your turn. A managed laptop is stolen, certificate and all. What stops the thief? Tell me in the comments.

`say` overrides (captions unchanged): "BeyondCorp" -> "Beyond Corp" (twice).

## Shot list (line id -> what is on screen)

| line | on screen |
|---|---|
| hook1 | THE CASTLE-AND-MOAT NETWORK + tag OUR DRAWING. A castle drawn as a network: the moat flows all the time, the crenellated wall draws itself round four tools (Bug tracker, Finance, Code, Docs; label INTERNAL NETWORK). YOU waits outside from "castle". FIREWALL pill on the wall on "firewall"; the drawbridge lowers and VPN GATE pops on "VPN"; YOU walks over the bridge and through the gate, arriving on "Inside": turns green, TRUSTED tag, green lines open to every tool and dots run along them. "Inside the wall = trusted" / "one check at the gate · then every tool is open". |
| hook2 | THEN THE WORK MOVED. The castle, small, in the middle. Coffee shop (on "coffee"), Airport, Phones, own laptops: dashed routes all squeeze to the one gate, dots running along them. On "cloud" a cloud appears and Finance and Docs fly out of the castle into it. On "Where's" the wall breaks into amber dashes and "Where's the wall?" pops. Quote card: “the perimeter is becoming increasingly difficult to enforce” (the BeyondCorp paper). |
| ask | Amber. INTERVIEWER bubble types "How do you secure internal apps?" |
| you | YOU bubble types "Internal network. Firewall outside. VPN for remote staff."; tag THE NAIVE DESIGN; the castle builds in step (tools light on "internal", FIREWALL on "firewall", bridge + VPN GATE on "VPN"); a STAFF member walks in on "remote", turns green, lines open to every tool. SOUNDS RIGHT pill, turns red and struck on "right". |
| breach | Red. WHEN THE PERIMETER IS BREACHED. Quote card: “…when that perimeter is breached, an attacker has relatively easy access to a company’s privileged intranet.” (BeyondCorp paper · Google · Dec 2014). The castle: an ATTACKER walks up to the wall; on "breached" a hole opens in it, the wall pulses red, BREACHED stamp; the attacker walks inside; red lines open to every tool, tools turn red one by one on "easy", red dots run to them; tag INSIDE MEANS TRUSTED. **Poster frame** (1.0 s after "easy"). |
| faith | GOOGLE’S EXPERIENCE. Quote card: “Google’s experience has proven that this faith is misplaced. Rather, one should assume that an internal network is as fraught with danger as the public Internet.” (second sentence turns red on "assume"). Two identical dot networks, INTERNAL NETWORK (with a wall that dissolves on "assume") and PUBLIC INTERNET; on "dangerous" the same three nodes in each turn red and pulse, "=" pops between them; caption OUR DRAWING · RED DOTS: DANGER, ON BOTH SIDES. "Trust no network." pops at the end. |
| name | Green. THIS IS CALLED / "Zero trust" / as Google’s BeyondCorp describes it. Card ACCESS DEPENDS ON: The user (lights on "user") + The device (on "device"); NOT: "where the request comes from", struck on "network". Quote card: “access depends solely on device and user credentials, regardless of a user’s network location”. ALL ACCESS IS: fully authenticated · fully authorized · fully encrypted. |
| stat | BEYONDCORP · AS THE PAPER DESCRIBES IT. Card "0 / privileged internal networks" (the 0 pops on "zero"). Card "2 / things every request must prove" (pops on "two"), chips DEVICE and USER light on their words. Below: EVERY REQUEST · AUTHORISED BY THE ACCESS CONTROL ENGINE: requests run from Any network through an ACCESS CHECK box (device, user lights flash as each passes) to An app. |
| device | HOW BEYONDCORP DECIDES + tag OUR DRAWING · SIMPLIFIED. Card 1 · THE DEVICE: Managed device (procured and managed by Google); ticks "In the device inventory" on "inventory", "Its own certificate" (in a TPM or certificate store) on "certificate". User card, access proxy and apps wait dimmed. On "Alone" an amber certificate-only request travels to the proxy: DEVICE light amber, USER and TRUST LEVEL red, pill ✕ CERTIFICATE ALONE: NO ACCESS; the request is turned back. |
| user | Card 2 · THE USER: Single sign-on (user and group databases tied to HR); ticks "Primary credential" on "single", "Second factor" on "second"; a SHORT-LIVED TOKEN chip with a ring that keeps running out and refilling, on "tokens". |
| proxy | The INTERNET-FACING ACCESS PROXY card lights on "proxy" and the apps undim. From "engine": request after request, a device dot and a user dot reach the proxy, the ACCESS CONTROL ENGINE lights DEVICE, USER, TRUST LEVEL, then a green dot goes on to one app (a different app each time), which flashes. EVERY REQUEST tag on "single". Card RULES CAN BE FINE-GRAINED: "Viewing a bug may need less than updating it." |
| office | FROM ANY NETWORK. Google building (amber on "office", tag COUNTS AS OUTSIDE on "outside"), Coffee shop, Airport: all three send requests down the same paths into one Access proxy ("same checks for everyone"), then on to the apps. Card EVEN INSIDE GOOGLE’S BUILDINGS: Devices join an unprivileged network that “very closely resembles an external network”. "VPN" struck on "VPN", NO VPN NEEDED pops; "Local and remote access: “effectively identical, apart from potential differences in latency”." |
| cost | Amber, THE COST. Card MANY COOPERATING PARTS / all of which must stay correct: seven chips pop on "parts" (Device inventory, Certificates, Single sign-on, Network changes, Access proxy, Access engine, Pipeline feeding it) and flicker amber from "correct". Card EXTRA WORK ON EVERY REQUEST + tag OUR POINT, "more checks · some latency": a request dot stops at each of three checks along a lane. Card MANAGED DEVICES ONLY / unmanaged or unknown devices get no access: "An unknown laptop" ✕ NO ACCESS. |
| intv | Green. IN YOUR INTERVIEW, “Secure our internal services” · “Lock down the admin panel”; rows tick on their words: Never trust the network (“it’s on the internal network” is not a check); Check user and device (SSO + a second factor · a device identity); Authorise every request (at a proxy or gateway · short-lived tokens · least privilege · log every decision). Recap card (draft §9). |
| turn | Amber. YOUR TURN + PRACTICE QUESTION · OURS. Card: a laptop, STOLEN stamp on "stolen"; "A managed laptop", chips ✓ in the device inventory, ✓ its certificate, still on it (on "certificate"), "? the thief" (pulsing, on "thief"). "What stops the thief?" (gently rocking); TELL ME IN THE COMMENTS; source card; NEXT EPISODE · S6E01 "Who's in charge?". |

## Every number and claim -> draft section

| on screen / in the voice | draft |
|---|---|
| Most companies protect internal tools like a castle: a wall (firewall), one gate (VPN); once inside, you're trusted | §1 hook |
| Staff work from airports and coffee shops, on phones and personal laptops; apps run in the cloud; "Where is the wall?" | §1 hook |
| “the perimeter is becoming increasingly difficult to enforce” | §4 second bullet (quote is the draft's) |
| Naive answer: internal apps on the internal network, firewall the outside, remote staff by VPN; castle / moat / drawbridge diagram | §3 (quote and diagram note) |
| “…when that perimeter is breached, an attacker has relatively easy access to a company’s privileged intranet.” (voice: "when that perimeter is breached, an attacker has relatively easy access inside") | §4 first bullet |
| “Google’s experience has proven that this faith is misplaced. Rather, one should assume that an internal network is as fraught with danger as the public Internet.” (voice: "assume the internal network is as dangerous as the public internet") | §4 third bullet |
| Zero trust: “access depends solely on device and user credentials, regardless of a user’s network location” | §5; concept line in the header |
| All access “fully authenticated, fully authorized, and fully encrypted” | §5 second quote |
| 0 privileged internal networks | §2 table |
| 2 things every request must prove: the device and the user | §2 table |
| Every request authorised by the access control engine | §2 table; §6 "Decide per request" |
| Managed devices only, procured and managed by Google; a device inventory; a device certificate in a TPM or certificate store | §6 "Know the device" |
| The certificate alone does not grant access (voice: "Alone, that grants nothing"; screen: "certificate alone: no access") | §6 ("does not single-handedly grant access privileges"); §9 Q2 |
| User and group databases tied to HR; single sign-on checks primary and second-factor credentials; short-lived tokens | §6 "Know the user" |
| Internet-facing access proxy in front of every app; an Access Control Engine in it decides per request using device, user and an inferred trust level | §6 "Put apps behind an access proxy", "Decide per request" |
| Viewing a bug may need less than updating it | §6 fine-grained rules |
| Even inside Google buildings, devices go on an unprivileged network that “very closely resembles an external network” (voice: "Even Google's office network counts as outside") | §6 "Remove trust from the network" |
| Work from any network, no VPN needed | §2 table ("no VPN"); §6 Result ("without the need for a traditional VPN") |
| Local and remote access “effectively identical, apart from potential differences in latency” | §6 Result |
| Cost: many cooperating parts (inventories, certificates, SSO, network changes, access proxy, access engine, a pipeline feeding it), all must stay correct | §7 first bullet |
| Cost: extra work on every request, some latency (tag OUR POINT) | §7 second bullet, marked [ours] in the draft |
| Cost: managed devices only; unmanaged or unknown devices get no access | §7 third bullet |
| Interview rows: don't rely on "it's on the internal network"; authenticate user (SSO, second factor) and device, authorise every request at a proxy or gateway; short-lived tokens, least privilege, log every decision | §8 points 1-3 |
| Recap sentence | §9 recap |
| Twist: a stolen managed laptop, certificate and all: what stops the thief? (no answer given; tagged PRACTICE QUESTION · OURS) | ours, built on §6 / §9 Q2 (the certificate is one input, not the whole decision) |
| Next episode S6E01 "Who's in charge?" (S5E12 is backlog too) | S6E01 draft title, per the brief |

Our own and carrying no claim: the castle drawing and its four tool names (Bug tracker, Finance, Code, Docs: generic
tiles; the draft's §6 examples mention a bug tracker and a finance app), the walking figures, the dot networks and
which dots turn red, the request dots and the apps they go to, the token ring (no lifetime is shown or said), the
lane with three checks (no times). All drawings are tagged OUR DRAWING; the end card says the drawings and the
practice question are ours and simplified.

Left out on purpose: the hospital analogy (§5, [ours]), for time; 802.1x/RADIUS and the guest/remediation network
(§6), public DNS (§6) and the finance-app example (§6), for space; the "Canvas link" (§8), not for the reel.

## Checks

- Voice (`_tools/voice_and_check.py`: kit `voice.py --check`, then an unprompted line-by-line read-back), two rounds.
  Round 1: 214 words, 86.7 s; unprompted Whisper heard "BeyondCorp paper" as "Beyond Court Paper". The line became
  "Google's paper on BeyondCorp:" and a few pauses were cut by 0.05 s. Round 2: **215 caption words, voice 86.4 s**.
  Both the prompted and the unprompted checks heard all 15 lines as written (only homophones: "Its" -> "It's",
  "authorise" -> "authorize").
- Stills: every beat looked at before the video (31 stills), then the changed beats again (11 + 6). Fixed: hook1's
  lower half was empty and "Inside the wall = trusted" showed for under a second (castle moved down, YOU waits
  outside from "castle", trusted lands on "Inside"); the "Sounds right" strike happened during the fade (now on
  "right"); the attacker icon read as a letter A (now a red person) and the crack read as a ">" (now a hole in the
  wall); figure labels sat on the wall (moved above the figures); the "fully authenticated / authorized /
  encrypted" chips arrived after the scene ended (now on "device") and touched each other; the "certificate alone"
  pill ran past the right margin; a request dot ran over COUNTS AS OUTSIDE.
- First render's sheet: the ask -> breach crossfade put the YOU bubble's text over the breach quote for ~0.3 s;
  the hook1 -> hook2 and name -> stat crossfades overlapped too. All three shortened; re-rendered to the same file;
  transition stills and the new sheet are clean.
- Final render: `out/S5E11.mp4`, **86.40 s**, 1080x1920, h264 30 fps (2592 frames), AAC. No page errors.
- `out/sheet.png` looked at: each 2.5 s tile shows a different picture; captions sit on the spoken word; everything
  stays inside the margins and the y 230-1410 band; nothing covers the captions. Sparse moments: the interviewer
  bubble alone for ~2.5 s (as in S5E10), the first ~1 s of "name" (title only) and of "turn" (card, laptop).
  Something moves throughout (moat flow, walking figures, dots on links, the token ring, typing).
- freezedetect (1.5 s, n=0.0005): none.
- Poster `out/S5E11_poster.jpg` (1.0 s after "easy" in breach): the quote, the castle with every tool red, the hole
  in the wall, BREACHED, INSIDE MEANS TRUSTED. It reads on its own.
- Loudness: integrated -15.0 LUFS, LRA 2.3 LU.
- Unprompted Whisper on the mp4 (faster-whisper small, no hint, `_tools/after.sh`): word for word apart from the
  homophones above and "Tell me in the comments" -> "Let me know in the comments". The line-by-line read-backs
  (prompted and unprompted, both rounds) heard "Tell me in the comments", and the captions show it. The Whisper pass
  ran on the first render; the re-render changed only the picture (same voice.wav).
- Counters: nothing counts up. "0" and "2" pop on "zero" and "two" and are hidden before; no running sums.

## Unsure

- "Zero trust" is the draft's concept name (header and §5: "Zero trust, as BeyondCorp describes it"). The screen
  says "as Google's BeyondCorp describes it" rather than implying the 2014 paper coins the term.
- "Even Google's office network counts as outside" is the voice's short form of "an unprivileged network that very
  closely resembles an external network"; the exact words are on screen.
- "as dangerous as the public internet" is the voice's short form of "as fraught with danger as the public
  Internet"; the exact quote is on screen.
- The backlog status stands: every claim is from the draft, but the draft's promotion checklist (a person re-reads
  the paper) is not ticked. The source line gives "Dec 2014" without a day, as the draft does.

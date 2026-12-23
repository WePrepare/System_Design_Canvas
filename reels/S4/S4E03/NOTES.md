# S4E03 reel: Amazon Dynamo, consistency models ("Never lose an item in the cart")

Draft: `plan_in_depth/Episodes/S4E03_Amazon_Dynamo_Consistency_Models_DRAFT.md` (draft v0, 2026-12-17).
Source: G. DeCandia et al., "Dynamo: Amazon's Highly Available Key-value Store", SOSP 2007. As of: 2007 (draft §10).
Voice: Kokoro `af_heart`, speed 1.05. 16 lines.

## Order and how it connects

Hook (busiest shopping day, servers in a data centre can't talk to each other, a shopper taps Add to cart; §1) →
interview question → naive answer, wait for every copy (§3) → "Sounds right. Here's where the round slips away." →
the stat: Dynamo wanted a cart store that never rejects an update, "always writeable" (§2, §4) → where it breaks:
a store that can't reach all (or a majority of) the replicas may reject the write; the paper calls that a poor
customer experience (§4) → the concept named: the CAP trade-off, refuse (consistent) or answer (available), with
strong vs eventual consistency (§5, all [ours], tagged OUR FRAMING) → the shopping-list analogy (§5, [ours], tagged
OUR ANALOGY) → how Dynamo did it: chose availability, new versions, vector clocks, older versions dropped,
concurrent ones returned, the cart merges (§5, §6) → conflicts are rare, 99.94% saw one version (§2, §6) → the cost:
an add to cart is never lost, deleted items can resurface, reads do more work (§7) → in your interview (§8) →
your turn: likes counter vs bank transfer, strong or eventual? (§9 Q3, a practice question, [ours]).

S4E02 (consistent hashing, just before) ends on "a server on the ring dies: whose carts move?" and its Next card
points here. This reel does not repeat S4E02's stats (tens of millions of requests, 3 million checkouts).
Next card: S4E04 "How do you number a billion tweets?" (the S4E04 draft's title).

## Shot list (line id → what is on screen)

| line | on screen |
|---|---|
| hook | BUSIEST SHOPPING DAY OF THE YEAR. Card ONE DATA CENTRE: six SERVER tiles linked in a mesh, cyan packets running along the links, faster from "busiest"; TRAFFIC sparkline (no numbers) climbs in amber. A phone (SHOP, product placeholder, "Add to cart" button) slides in at 1 s. On "can't" a red zigzag cuts the mesh, the three crossing links turn red-dashed with ✕ marks, their packets stop, the two right-hand servers go amber; tag CAN'T REACH EACH OTHER. |
| tap | On "taps" ripples on the button, it turns to a spinner "Adding…", an amber write dot rises to the data centre and a server lights; amber tag ACCEPT IT, OR SAY SORRY? on "cart". |
| ask | THE INTERVIEW (amber). INTERVIEWER bubble types "How do you keep the cart correct?" |
| you | YOU bubble types "Wait till every copy has the update. / Then they always agree." Cart service → Copy A, B, C pop in; a write dot runs down all three links, a green tick lands on each copy, then OK by the service; repeats every 2 s. Tags WAITS FOR EVERY COPY, ALL COPIES AGREE (on "agree"). |
| slip | LOOKS FINE (green) on "Sounds right"; on "slips" both answer lines struck through in red, bubble border red, tag UNTIL A COPY IS CUT OFF. Mood red. |
| stat | AMAZON · DYNAMO PAPER · 2007. Card THE CART STORE'S DESIGN GOAL types “always writeable”; NO UPDATE REJECTED on "never". "+ add item" / "− remove item" chips stream in from the left and merge into a Cart store node; ✓ ACCEPTED pulses as each lands. Quote card "…add and remove items from their shopping cart even amidst network and server failures." THE PAPER. |
| brk1 | WHERE IT BREAKS (red). Card YOUR RULE "OK only once every copy has it". Same three-copy diagram, write dots cycling. On "reach" the link to Copy C is cut (✕, dashed red), C goes grey, UNREACHABLE; spinner + WAITING at the service. On "majority" "… OR A MAJORITY OF THEM" appears in the rule, B is cut too, NO MAJORITY. Quote card SUCH STORES MAY REJECT WRITES "…if the data store cannot reach all (or a majority of) the replicas at a given time." On "reject" a red stamp WRITE REJECTED slams over the diagram. |
| brk2 | The stamp goes, the diagram dims, a red toast "Sorry, try again later" pops on "try"; on "paper" the quote swaps to "…rejecting customer updates could result in a poor customer experience." THE PAPER · ON THE SHOPPING CART. |
| name | THE CONCEPT (green), tag OUR FRAMING. Card THIS IS CALLED / The CAP trade-off / THE PAPER DOESN'T USE THE NAME · THE CHOICE IS ITS SUBJECT, pops on "CAP". On "When" Copy A and Copy B with a link that is cut on "can't" (✕, PARTITION). On "refuse" card REFUSE · C Consistent, toast "Try again later", STRONG CONSISTENCY: EVERY READ SEES THE LATEST WRITE. On "answer" card ANSWER · A Available, "✓ Added", EVENTUAL CONSISTENCY: COPIES MAY DIFFER FOR A WHILE, THEN CONVERGE. |
| list | LIKE THIS, tag OUR ANALOGY. ROOM 1 and ROOM 2, each with a paper list (milk, rice) and a phone; a dashed phone line between them. On "drops" ✕ and LINE DOWN. On "keep" "+ bread" and "+ soap" are written on the two lists, tag BOTH KEEP WRITING. On "merge" one merged list appears below and the two new lines fly into it (milk, rice, bread, soap), tag MERGED. |
| ver | (s6 carries on through "Dynamo chose availability", tag DYNAMO CHOSE: AVAILABILITY.) HOW DYNAMO DID IT: card "Available for writes · PAYS FOR IT AT READ TIME". On "Every" v1 (book, lamp); on "new" v2a (+ mug) and v2b (+ pen) branch off it, a red dashed PARTITION line between them. On "vector" clocks [A:1], [A:1, B:1], [A:1, C:1] pop on each version and a card VECTOR CLOCK · ON EVERY VERSION "[A:1, B:1] changed via A, then via B"; violet lineage dots run down the tree on "track". |
| merge | The clock card goes. On "dropped" v1 dims, tag OLDER · DROPPED. On "concurrent" v2a and v2b turn amber, CONCURRENT. On "back" both edges draw down into a Cart app node, BOTH SENT BACK. On "merges" v3 · merged (book, lamp, mug, pen) pops in green. Poster frame (end of this line). |
| rare | CONFLICTS ARE RARE, tag AS THE PAPER REPORTS. Card CART REQUESTS · OVER 24 HOURS; "99.94%" pops on its word (nothing shown before), "saw exactly one version of the cart", a green bar fills to 99.94%. Three lanes of "🛒 1 version ✓" request chips stream across. Tag A FEW SAW 2, 3 OR 4 VERSIONS. |
| cost | WHAT IT COST THEM (amber). Card "…an 'add to cart' operation is never lost." THE PAPER, ✓ on "ever". Red card "However, deleted items can resurface." THE PAPER: COPY A · LAMP DELETED (lamp struck on "deleted"), COPY B · MISSED IT (book, lamp); AFTER THE MERGE book, lamp, and on "resurface" lamp turns red + BACK AGAIN. Card "Reads do more work · GATHER THE VERSIONS, THEN RECONCILE": dots run from three copies into GATHER + RECONCILE on "reads". |
| tips | IN YOUR INTERVIEW: three cards tick on "ask", "Under", "say": Ask what a stale read costs (FOR THIS FEATURE) / Partition: refuse or answer? (NAME THE CHOICE IN CAP TERMS) / Say how versions merge (MERGE, OR LAST WRITE WINS · WHAT USERS SEE). |
| twist | YOUR TURN, tag PRACTICE QUESTION. Card "A likes counter" (hearts float up) on "likes"; card "A bank transfer" (FROM → TO, a coin arcs across) on "bank"; under each a STRONG / EVENTUAL picker whose amber highlight hops back and forth (no answer chosen). "Strong or eventual, for each?" on "Strong"; COMMENT YOUR ANSWER on "Tell"; NEXT EPISODE · S4E04 "How do you number a billion tweets?" on "comments". |

## Every number and claim, with its draft section

| on screen / in the voice | draft |
|---|---|
| busiest shopping day of the year; in a data centre some servers can't talk to the others; a shopper taps Add to cart | §1 Hook (the draft's own scenario) |
| "Accept it, or say sorry?" (tag) | §1 ("say 'Sorry, try again later'… or accept the item and sort out any mess afterwards?") |
| naive answer: wait till every copy has the update, then they always agree; three copies, OK after all three | §3 (and its diagram note: three copies, a write waits for all three ticks) |
| Amazon · Dynamo paper · 2007 | §10 source |
| the cart store's design goal: "always writeable"; no update rejected; "a cart store that never rejects an update" | §2 ("always writeable": the design goal for the cart store: no update rejected); §6 first bullet ("writes are never rejected") |
| quote "…add and remove items from their shopping cart even amidst network and server failures." | §4 (quoted) |
| your rule: OK only once every copy has it … or a majority of them | §3 ("every copy (or a majority)") |
| such a store may reject the write if it can't reach every copy, or a majority; label SUCH STORES MAY REJECT WRITES + quote "…if the data store cannot reach all (or a majority of) the replicas at a given time." | §4 (the draft's words: such systems may reject writes, and its quoted clause) |
| the shopper sees "Sorry, try again later" | §1, §4 visual note ("the write spinner turns into 'Sorry, try again'") |
| "…rejecting customer updates could result in a poor customer experience." | §4 (quoted) |
| "This is called the CAP trade-off"; tag OUR FRAMING; "the paper doesn't use the name" | §5 vocabulary **[ours]**; header: "The paper does not use the names CAP or PACELC; those framings are [ours]" |
| when copies can't talk (a partition): refuse and stay consistent, or answer and stay available | §5 CAP **[ours]** |
| strong consistency: every read sees the latest write; eventual: copies may differ for a while, then converge | §5 vocabulary **[ours]** |
| one shopping list in two rooms, the phone line drops, both keep writing, then merge; tag OUR ANALOGY | §5 analogy (§10: the analogy is **[ours]**) |
| Dynamo chose availability (for writes), pays for it at read time | §5 ("Dynamo chose availability for writes, and pays at read time") |
| every change is a new (immutable) version; several versions may exist at once | §6 |
| vector clocks track which version came from which | §6 |
| clearly older versions are dropped; truly concurrent ones go back to the app; the cart merges them | §6 |
| version tree v1 → v2a / v2b during a partition → merged v3 | §6 visual note ("v1 splits into v2a and v2b during a partition; the cart app merges them into v3") |
| items (book, lamp, mug, pen) and the clock labels [A:1], [A:1, B:1], [A:1, C:1] | our illustration of §6's mechanism; no claim about real data |
| last write wins (tips card: "merge, or last write wins") | §6 (session information uses last write wins), §8 point 3 |
| 99.94% of cart requests saw exactly one version; over 24 hours; "as the paper reports" | §2, §6 |
| "A few saw 2, 3 or 4 versions" | §6 (0.00057% two, 0.00047% three, 0.00009% four; the shares themselves are not shown, see Unsure) |
| an add to cart is never lost (quote "…an 'add to cart' operation is never lost.") | §7 (quoted) |
| deleted items can resurface (quote "However, deleted items can resurface."); copy A deleted the lamp, copy B missed it, after the merge the lamp is back | §7 (quoted); the lamp example is our illustration |
| reads do more work: gather the versions, then reconcile | §7 ("Reads do more work. Gathering and reconciling versions happens on the read path.") |
| in your interview: ask what a stale read costs (for this feature); under a partition, refuse or answer (CAP terms); say how versions merge (merge or last write wins, what users see) | §8 points 1–3 |
| your turn: a likes counter and a bank transfer, strong or eventual, for each? tag PRACTICE QUESTION | §9 Q3 (a practice question, **[ours]**); answer not given |
| Next episode · S4E04 "How do you number a billion tweets?" | S4E04 draft title |

Left out on purpose: PACELC (§5) and tunable R/W (§6, covered by S6E02) to keep one idea per shot; the 0.06% [ours]
figure (see Unsure); the 99.9th-percentile SLA (§2), which belongs to a latency episode, not this one.

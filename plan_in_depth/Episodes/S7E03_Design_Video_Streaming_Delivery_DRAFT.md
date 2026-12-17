# S7E03: "Design video streaming: the delivery side"

**Status:** draft v0, written 2026-12-17 (a person must re-open the sources and tick the checklist).
**Season 7, Study link:** P8 Interview toolkit.
**Focus:** a walkthrough scoped to delivery: getting video from storage to millions of screens.
**Concept IDs:** `cdn`, `object-storage`, `capacity-estimation`.
**Anchors (READ; re-opened 2026-12-17):** Netflix Open Connect programme page (S2E08); Hotstar's re:Invent
2019 slides (S5E05) for a live-event peak; Dropbox "Inside the Magic Pocket" (S3E02) for blob storage
patterns. Netflix Zuul is **LISTED** only and is **not** used. Uploading, encoding and recommendations are
out of scope. The walkthrough is **[ours]**.
**Review by:** 17 Mar 2027 (Open Connect's page changes).

> Writing notes are in `[brackets]`. Delete them before publishing. Tell the reader the scope up front:
> "delivery only". In a real interview, ask the interviewer to agree that scope.

---

## 1. Hook

"Design Netflix." It's too big for 45 minutes, and good candidates say so, then pick a slice. This episode
takes the slice that decides whether people keep watching: delivery. Press Play, and the video should start
fast and never stall, for millions at once.

## 2. Clarify (4 min) [ours]

- Scope: *delivery of already-encoded video; not upload, encoding or recommendations.*
- On-demand or live? *On-demand, with a note on live peaks.*
- Devices and quality? *Phones to TVs; several bitrates per title.*
- Scale? *Tens of millions of concurrent streams at peak.*
- Where are users? *Many countries, many ISPs.*

## 3. Estimate (3 min) [ours, practice figures]

- Assume **10 million** concurrent streams at an average **5 Mbps** → **50 Tbps** of egress at peak.
- A single 10 Gbps server link (Maglev's line rate, S2E02) carries ~2,000 such streams; **50 Tbps needs
  thousands of serving machines**, and the long-haul links between regions can't carry it all from one place.
- For live events, the spike shape matters: Hotstar's slides show **1M+ viewers added per minute** and a
  **25.3M** concurrent peak (S5E05).

## 4. Design (10 min)

Draw:
1. **Object Store** (origin) holding each title as many small **segments** at several bitrates (S3E02's pattern:
   immutable chunks, indexed, replicated).
2. **A control plane** (Application Service) that, on Play, checks the account and returns a **manifest** plus
   **which edge server** to use.
3. **CDN edge servers** close to users, ideally **inside ISPs**, that serve segments (S2E08).
4. **Client player** that fetches segments over HTTP and switches bitrate based on measured speed **[ours,
   adaptive bitrate as general background]**.
5. **Fill path:** popular content copied to edges ahead of time.

What Netflix publicly describes for Open Connect (S2E08): **embedded appliances inside 1,000+ ISP partners**,
the same appliances in **60+** Netflix data centres, **pre-filled** with content for each location before
shipping, **nightly fills and updates**, and peering at Internet exchanges.

## 5. Scale (6 min)

"10x the subscribers."
- **More edges, deeper in networks [ours]:** put appliances where users are, so most bytes never leave the ISP.
- **Predict and pre-fill:** fill during quiet hours (Open Connect does nightly fills).
- **Live spikes:** pre-warm before the event and scale on concurrency, not CPU (Hotstar, S5E05).

## 6. Failures (4 min)

- **An edge appliance dies:** Open Connect's page shows traffic moving to another site, then to appliances at
  Internet exchanges if both ISP sites fail (S2E08).
- **The control plane is slow [ours]:** streams already playing continue (segments come from edges); only new
  Play presses suffer. Degrade gracefully: start at a low bitrate (S5E06).
- **A spike beats the forecast:** shed non-critical features; keep playback (Hotstar's "P0 services must be
  always up").

## 7. Trade-offs to say out loud [ours]

- Pre-filling uses storage and bandwidth on guesses; misses cost a longer trip.
- Hardware inside partners' networks needs agreements and support (Open Connect lists Netflix's side: design,
  monitoring, support).
- Small segments help switching and caching, but add request overhead.

## 8. Use it yourself

When given a huge product, name a slice, get agreement, and go deep on it. For video, delivery is the slice
where CDN, storage and capacity numbers all matter.

## 9. Recap card and "did it stick?"

**Recap:** store segments at several bitrates; a control plane picks an edge; edges near users serve the bytes;
fill ahead of time; fail over to farther copies.

1. Where does Netflix place embedded Open Connect Appliances? *(Answer: inside ISP networks.)*
2. What does the control plane return on Play, in our design? *(Answer: a manifest and which edge to use.)*
3. 10M streams at 5 Mbps is how much egress? *(Answer: 50 Tbps. A practice figure.)*

## 10. Sources and "as of"

- Netflix, "Open Connect" programme page, read 17 Dec 2026. https://openconnect.netflix.com/en/
- Gaurav Kamboj, "Scaling hotstar.com for 25 million concurrent viewers", AWS re:Invent 2019 (CMY302).
- James Cowling, "Inside the Magic Pocket", Dropbox Tech, 6 May 2016.
- **As of:** the dates above.
- The walkthrough, estimates and adaptive-bitrate description are **[ours]**.
- Simplified, based on public sources.

---

## Checklist

- [ ] Open Connect facts re-checked on the live page.
- [ ] Hotstar and Dropbox facts match S5E05 and S3E02.
- [ ] Estimates visibly marked as practice figures.
- [ ] Time spent writing: ______ h. Diagrams: ______ h.

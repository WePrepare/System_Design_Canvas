# S2E08: "Bringing the video closer"

**Status:** draft v0, written 2026-12-17 (a person must re-open the source and tick the checklist).
**Season 2, Study link:** P2 Core building blocks.
**Concept:** CDN (content delivery network): serving content from near the user, and filling it ahead
of time.
**Concept ID:** `cdn`.
**Anchor:** Netflix Open Connect programme page, openconnect.netflix.com (READ, Sources file row S2E08;
re-opened 2026-12-17). It is a **live web page**, not a dated article: its figures can change, so the
"as of" is the date we read it. Anything marked **[ours]** is our own explanation.
**Review by:** 17 Mar 2027 (sooner than usual, because the page changes).

> Writing notes are in `[brackets]`. Delete them before publishing.

---

## 1. Hook

Friday night, half the city presses Play on the same new show. If every one of those streams travelled
from a data centre on another continent, the long cables in between would choke. Yet the video starts
in a second, sharp and smooth. Where is it really coming from?

## 2. The scale (stat callouts)

| | |
|---|---|
| **over 1,000** | Internet service providers (ISPs) Netflix partners with |
| **60+** | Netflix data centres around the world with Open Connect Appliances |
| **no charge** | for embedded appliances, to qualifying ISP partners |
| **nightly** | content fills and updates to the appliances |

*Source: Netflix Open Connect programme page, read 17 Dec 2026.*

[Show "no charge" in the reader's style; the page says "provided to qualifying ISP partners at no
charge". Don't convert to a money figure.]

## 3. The naive approach

"Put all the videos in one big data centre and stream from there to everyone."

[Diagram, Canvas node kinds: many Client boxes across a map -> long arrows -> one Object Store far away.]

## 4. Where it breaks

**[ours]** Every stream crosses the whole Internet: from the data centre, over long-distance "transit"
links that ISPs pay for, into the ISP, then to your home. Popular shows send the *same* bytes across
those links millions of times. Distance adds delay; shared long links get congested at peak hours; and
someone pays for every repeated byte.

The Open Connect page states the aim directly: to localise Netflix traffic and minimise "the delivery of
traffic that is served over a transit provider".

## 5. The concept, simply: a shop in every neighbourhood

**Analogy:** a bakery with one central oven could deliver bread across the city every morning, but the
vans would be stuck in traffic. Instead it stocks small shops in every neighbourhood overnight. In the
morning, you walk two minutes and the bread is already there.

**What a CDN does [ours]:**
- Keeps **copies of content on servers close to users** (the "edge").
- Sends each user to a nearby copy.
- **Fills** those copies ahead of time, or on the first request.
- Falls back to a farther copy when the near one is down.

[Visual: the central oven, then the city map dotted with small shops; dots (streams) now make short
hops instead of crossing the city.]

## 6. How the company applied it

As the programme page describes Open Connect:

- **Two parts, designed with each ISP:**
  1. **Embedded Open Connect Appliances (OCAs)** placed **inside the ISP's own network**. They have the
     same capabilities as the OCAs in Netflix's **60+** data centres and are provided **at no charge** to
     qualifying ISPs. The ISP gives rack space, power and connectivity, and steers traffic with BGP.
  2. **Settlement-free interconnection (SFI)**: direct peering between the ISP and Netflix's appliances
     at Internet exchange points, which avoids transit costs and congestion.
- **Filled before you press Play:** before shipping, Netflix configures the appliances and **pre-fills
  them with content suited to that location**. Once running, peering is used for **nightly content fills
  and updates**.
- **Failover is designed in:** with appliances at two ISP sites, if one site is down, traffic is served
  from the other; if both are down, from Netflix appliances at Internet exchanges.

[Visual: an ISP network outline with an OCA inside it; dots go from homes to the OCA. At night, a thin
"fill" stream flows from Netflix to the OCA. Then site 1 turns red and traffic moves to site 2, then to
the exchange.]

## 7. What it cost them

- **Hardware in other people's buildings.** Netflix provides the appliances, network design, monitoring
  and support; the page lists all three as Netflix's side of the deal.
- **Not every ISP qualifies.** The page says embedded appliances "are not always deployed, depending on
  your traffic levels, data center limitations, or other factors".
- **Guessing what to stock [ours].** Pre-filling means predicting what each region will watch; a copy
  that is not near you means a longer trip.

## 8. Use it yourself

When an interviewer's design serves large static content (video, images, files) to many users:
1. Put a CDN between the clients and the origin storage.
2. Say how the edge gets filled: ahead of time (push) or on first request (pull).
3. Say what happens on a miss or an edge failure (go to a farther copy or the origin).
4. Say what the CDN saves: latency, long-haul bandwidth, and load on the origin.

**Canvas link:** CDN node between Client and Object Store, with "fill: nightly / on miss" on the edge.

## 9. Recap card and "did it stick?"

**Recap:** copy popular content close to users, fill it ahead of time, and fail over to a farther copy.

1. Where does Netflix place embedded Open Connect Appliances? *(Answer: inside ISPs' own networks.)*
2. When are the appliances filled with new content? *(Answer: before shipping, then nightly fills and
   updates.)*
3. Both embedded appliances at an ISP fail. Where does the video come from? *(Answer: Netflix
   appliances at Internet exchange points.)*

## 10. Sources and "as of"

- Netflix, "Open Connect" programme page. https://openconnect.netflix.com/en/ (read 17 Dec 2026).
- **As of:** 17 Dec 2026. The page is updated over time; re-check figures before publishing.
- The bakery analogy and the general CDN description are **[ours]**.
- Simplified, based on public sources, as of Dec 2026.

---

## Checklist

- [ ] Every claim re-traced to the page (over a thousand ISPs; 60+ data centres; no charge to qualifying
      ISPs; BGP; SFI peering; pre-fill by location; nightly fills; two-site and exchange failover).
- [ ] Figures re-checked on the live page on the publishing date.
- [ ] Time spent writing: ______ h. Diagrams: ______ h.

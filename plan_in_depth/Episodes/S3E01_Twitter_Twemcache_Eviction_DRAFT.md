# S3E01: "When the cache is full, what goes?"

**Status:** draft v0, written 2026-12-17 (a person must re-open the sources and tick the checklist).
**Season 3, Study link:** P2 Core building blocks.
**Concept:** cache eviction policies (and how they differ from invalidation).
**Concept ID:** `caching`.
**Anchors (both READ; re-opened 2026-12-17):**
- Twemcache README, Twitter (GitHub `twitter/twemcache`, now retired; Twitter points to Pelikan).
- For invalidation: Nishtala et al., "Scaling Memcache at Facebook", NSDI 2013 (see S2E07).
Anything marked **[ours]** is our own explanation. Twitter's blog post on Twemcache was **not** read;
don't cite it.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing.

---

## 1. Hook

Your fridge is full. A friend brings a cake. Something has to come out. The oldest leftovers? The thing
nobody has touched in a week? A random shelf? A cache faces this choice millions of times a second, and
a bad rule quietly sends traffic back to the database.

## 2. The scale (stat callouts)

| | |
|---|---|
| **5** | eviction settings Twemcache offers (including "don't evict") |
| **1.4.4** | the memcached version Twemcache was forked from |
| **default: random** | Twemcache's default eviction strategy |
| **"heavily modified"** | for "the large scale production environment at Twitter" |

*Source: Twemcache README. The README gives no traffic figures; don't add any.*

## 3. The naive approach

"Give the cache lots of memory and never worry about it filling up." Or: "When full, refuse new items."

[Diagram: Application Service -> Cache (full, red) -> Relational DB.]

## 4. Where it breaks

**[ours]** Memory always runs out: the set of things people *might* ask for is far bigger than the
memory you can buy. If the cache refuses new items when full, fresh popular data never gets in. If it
throws out the wrong things, hit rates fall and every miss lands on the database (S2E07).

Twemcache's README is precise about when eviction starts: when the cache "reaches full memory capacity",
all items are unexpired, and there is no space for newer items.

## 5. The concept, simply: eviction is not invalidation

**Two different ways an item leaves a cache [ours, summary]:**
- **Invalidation:** the data *changed*, so the cached copy is wrong. Remove it now (Facebook's
  delete-on-write in S2E07). Driven by **correctness**.
- **Eviction:** the data is fine, but you need the space. Remove something *least useful*. Driven by
  **space**.

**Common eviction rules [ours]:**
- **LRU (least recently used):** throw out what nobody has asked for in the longest time.
- **LFU (least frequently used):** throw out what is asked for least often.
- **Random:** throw out something at random; cheap to decide, surprisingly decent.
- **TTL expiry:** items carry an expiry time and leave when it passes.

**Analogy:** the fridge. Invalidation is throwing out milk because it went sour. Eviction is moving the
pickles to make room for the cake.

[Visual: a fridge grid; a "sour" carton is removed (invalidation, red); then a full fridge where the
least-touched jar slides out to make room (eviction, grey).]

## 6. How the company applied it

As the Twemcache README describes it:

- **Memory in slabs.** Memory is organised into fixed-size **slabs**; each slab is carved into equal-size
  items, and slabs of the same item size form a **slab class**. (This is how memcached avoids
  fragmenting memory.)
- **Pluggable eviction strategies**, chosen with `-M`:
  - **No eviction (0):** don't evict; reply with a server error.
  - **Item LRU (1):** evict items in the same slab class, least recently updated first.
  - **Random (2):** evict all items from a randomly chosen slab. **This is the default.**
  - **Slab LRA (4):** evict all items from the least recently *accessed* slab.
  - **Slab LRC (8):** evict all items from the least recently *created* slab; the README recommends it
    "if cache is updated on the write path".
- **Stackable:** strategies can be combined in order; `-M 5` means "try slab LRA, and if that fails,
  item LRU".
- **Built to be watched:** lock-less statistics and a command logger ("klogger") that records requests,
  with sampling, because it can produce "hundreds of MBs of data per minute".

**[ours]** Evicting a *whole slab* (random, LRA, LRC) frees memory that can be reused for any item size,
which matters when the mix of item sizes shifts over time. Item LRU only frees space inside one size
class.

[Visual: a wall of slabs in size classes; item LRU removes one item in a row; slab eviction clears a
whole slab and reassigns it to another size class.]

## 7. What it cost them

- **Whole-slab eviction throws out good items too [ours].** Clearing a slab removes every item in it,
  including popular ones, in exchange for flexible memory reuse.
- **Every rule is a guess about the future [ours].** LRU guesses "recently used will be used again";
  random makes no guess. None is right for every workload, which is why Twemcache made them pluggable.
- **The project was retired.** The README says Twemcache "is no longer actively maintained" and points to
  Pelikan; caching is an area where teams keep rebuilding.

## 8. Use it yourself

When an interviewer asks about your cache:
1. Say how items leave: TTLs, invalidation on writes, and eviction when full.
2. Name the eviction rule and why it fits (LRU for "recent is popular"; LFU for steady favourites).
3. Say what a miss costs, and what happens when the cache is cold or wiped.

## 9. Recap card and "did it stick?"

**Recap:** invalidation removes wrong data; eviction removes data to make room. Choose the eviction rule
to match how your data is reused.

1. What is Twemcache's default eviction strategy? *(Answer: random: evict all items from a randomly
   chosen slab.)*
2. Data changed in the database. Is removing it from the cache eviction or invalidation? *(Answer:
   invalidation.)*
3. A news site's articles are hot for a day, then rarely read. LRU or LFU? *(Answer: LRU suits "recent
   is popular"; LFU could keep yesterday's hits too long. A practice question.)*

## 10. Sources and "as of"

- Twitter, Twemcache README (GitHub, retired), read 17 Dec 2026. https://github.com/twitter/twemcache
- R. Nishtala et al., "Scaling Memcache at Facebook", NSDI 2013 (invalidation; see S2E07).
  https://www.usenix.org/system/files/conference/nsdi13/nsdi13-final170_update.pdf
- **As of:** README as read on 17 Dec 2026 (project retired).
- LRU/LFU/TTL explanations and the slab-vs-item reasoning are **[ours]**.
- Simplified, based on public sources.

---

## Checklist

- [ ] README claims re-traced (fork of 1.4.4; slabs and slab classes; five `-M` options with numbers;
      default 2/random; stacking `-M 5`; LRC recommended on write path; klogger volume; retired, Pelikan).
- [ ] Sources file row S3E01: "five eviction strategies" counts "no eviction" as one of the five.
- [ ] Time spent writing: ______ h. Diagrams: ______ h.

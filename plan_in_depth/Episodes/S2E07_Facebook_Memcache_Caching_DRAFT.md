# S2E07: "Remembering the answer"

**Status:** draft v0, written 2026-12-17 (a person must re-open the source and tick the checklist).
**Season 2, Study link:** P2 Core building blocks.
**Concept:** caching basics: where the cache sits, what goes in, and how stale data gets out.
**Concept ID:** `caching`.
**Anchor:** Nishtala et al., "Scaling Memcache at Facebook", NSDI 2013 (READ, Sources file row S2E07;
re-opened 2026-12-17). Numbers are the paper's, as of 2013. Anything marked **[ours]** is our own
explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing. Eviction policies (what to throw
> out when the cache is full) are S3E01. Keep them out of this one.

---

## 1. Hook

Ask a friend "what's 47 times 23?" and they work it out. Ask again a minute later and they just say
"1,081". They remembered. A website does the same: the same profile, the same post, requested again and
again. Why ask the database every time? And when the answer changes, how does everyone stop using the
old one?

## 2. The scale (stat callouts)

| | |
|---|---|
| **over 1 billion** | requests per second handled by Facebook's memcache system |
| **trillions** | of items stored |
| **17,000 → 1,300** | peak database queries per second for a set of hot keys, without and with "leases" |
| **10 seconds** | how often, per key, a memcached server would hand out a lease by default |

*Source: Nishtala et al., NSDI 2013. The paper calls it, to its authors' knowledge, "the largest
memcached installation in the world".*

## 3. The naive approach

"Every request reads from the database. The database is the truth, so it's always right."

[Diagram: many Application Service boxes -> one Relational DB, arrows thick and red.]

## 4. Where it breaks

**[ours]** Most reads ask for things that were read a moment ago. Answering each one from disk-backed
databases costs far more than answering from memory, and the database becomes the bottleneck for the
whole site. Adding database machines just to repeat the same answers is expensive.

## 5. The concept, simply: a notebook beside the database

**Analogy:** a shopkeeper keeps a notebook of prices for the twenty things people ask about most. A
customer asks; the shopkeeper checks the notebook first, and only walks to the back room ledger if the
item is not there, then writes it in the notebook for next time. When a price changes, the shopkeeper
**crosses out** the notebook line rather than rewriting it, so the next customer forces a fresh look.

**The pattern the paper uses, "demand-filled look-aside cache":**
- **Read:** ask the cache by key. On a miss, read the database, then put the value in the cache.
- **Write:** update the database, then **delete** the key from the cache. The paper says it deletes
  instead of updating "because deletes are idempotent" (doing it twice is harmless).
- The cache is **not** the source of truth, so it may evict items whenever it likes.

**Two problems that appear at scale (named in the paper):**
- **Stale set:** two web servers race; the slower one writes an old value into the cache *after* the
  newer one. The cache now holds old data.
- **Thundering herd:** a hot key is invalidated, and thousands of requests miss at once and all hit the
  database.

[Visual: the notebook; a red X crosses out a line on write; then the herd scene: a key disappears and a
crowd of dots stampedes toward the database.]

## 6. How the company applied it

As the paper describes it:

- **Memcache as a query cache** in front of MySQL and other back ends, using the look-aside pattern
  above.
- **Leases** fix both problems. On a miss, memcached gives the client a **64-bit token** bound to that
  key. The client must show the token to set the value; if the key was deleted in the meantime, the
  token is no longer valid and the stale set is refused.
- **The same leases tame herds:** a server hands out a token for a key only **once every 10 seconds** by
  default. Others asking within that window are told to wait briefly; usually the lease holder has
  filled the cache within milliseconds, so their retry hits. Measured over a week on herd-prone keys:
  peak database queries fell from **17K/s to 1.3K/s**.
- **Separate pools** for workloads with different access patterns, with one default pool ("wildcard"),
  so one workload does not push out another's data.

[Visual: the herd again, but now one dot holds a "lease" ticket; the rest queue for a moment, then all
read the freshly filled value.]

## 7. What it cost them

- **Briefly stale data is allowed.** The paper describes returning values "marked as stale" to
  applications that can make progress with slightly out-of-date data.
- **Waiting instead of reading.** With leases, some requests are told to wait a short time rather than
  go to the database.
- **Complexity at scale.** The paper's subject is everything needed beyond one simple cache: pools,
  replication of hot keys, failure handling and multiple regions. A cache is simple; a cache for a
  billion requests a second is a system in its own right **[ours]**.

## 8. Use it yourself

When an interviewer's design has slow or repeated reads:
1. Put a cache beside the database and say "look-aside: read cache, on miss read DB and fill".
2. On writes: update the database, then delete the cache key. Say why delete, not update.
3. Name the two dangers: stale sets and thundering herds. Mention leases or request coalescing.
4. Say what staleness the product can tolerate.

**Canvas link:** Cache (Redis/Memcached) node beside the database, with a "delete on write" note.

## 9. Recap card and "did it stick?"

**Recap:** read from cache, fill on miss, delete on write. Watch for stale sets and thundering herds;
leases handle both.

1. In Facebook's write path, what happens to the cache after the database is updated? *(Answer: the
   key is deleted, not updated.)*
2. What is a thundering herd? *(Answer: many requests miss the same hot key at once and all hit the
   database.)*
3. Your cache hit rate is 95% and you get 100,000 reads a second. How many reach the database?
   *(Answer: about 5,000 a second. A practice question.)*

## 10. Sources and "as of"

- R. Nishtala et al., "Scaling Memcache at Facebook", NSDI 2013.
  https://www.usenix.org/system/files/conference/nsdi13/nsdi13-final170_update.pdf
- **As of:** 2013 (paper).
- The shopkeeper analogy and practice question are **[ours]**.
- Simplified, based on public sources, as of 2013.

---

## Checklist

- [ ] Every claim re-traced to the paper (over a billion requests/sec; trillions of items; look-aside
      read and delete-on-write; deletes idempotent; leases as 64-bit tokens; one token per key per
      10 s; 17K/s to 1.3K/s; stale values; pools with "wildcard").
- [ ] Time spent writing: ______ h. Diagrams: ______ h.

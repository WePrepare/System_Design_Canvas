# S3E02: "Where do a billion files live?"

**Status:** draft v0, written 2026-12-17 (a person must re-open the source and tick the checklist).
**Season 3, Study link:** P2 Core building blocks.
**Concept:** blob/object storage: storing huge numbers of files as immutable blocks, with an index,
replication and erasure coding.
**Concept ID:** `object-storage`.
**Anchor:** James Cowling, "Inside the Magic Pocket", Dropbox Tech, **6 May 2016** (READ, Sources file
row S3E02; re-opened 2026-12-17, which also captured the date the Sources file was missing). Anything
marked **[ours]** is our own explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing.

---

## 1. Hook

You drop a photo into a shared folder. It appears on your laptop, your phone and your friend's phone in
seconds, and it will still be there in twenty years. Hard drives fail every day. Where does that photo
actually live, so that no single dead disk, or even a whole data centre, can lose it?

## 2. The scale (stat callouts)

| | |
|---|---|
| **multi-exabyte** | Magic Pocket's size, grown from "double-digit-petabyte" prototypes |
| **about 6 months** | the time that growth took |
| **4 MB** | the largest block; a block never changes once written |
| **within 1 second** | each block is written to a second, remote zone |

*Source: Dropbox, 2016.*

## 3. The naive approach

"Store each user's files on a big file server, in folders, and back the server up every night."

[Diagram: Client -> Application Service -> one big disk box labelled "file server", with a tape icon.]

## 4. Where it breaks

**[ours]** One server holds only so many disks, and disks fail constantly at scale. A nightly backup can
lose a day of uploads. Editing files in place means any crash mid-write can corrupt a file. And a single
building can flood or lose power.

The post adds Dropbox's own constraints: much data is read heavily within an hour of upload and rarely
afterwards, yet "you probably don't look at your tax records from 1997 too often, but when you do, you
want them immediately." And durability is "non-negotiable".

## 5. The concept, simply: blocks, an index, and copies in many places

**Analogy:** a giant warehouse that stores parcels, not furniture. Every item is packed into sealed boxes
of a fixed maximum size. Each box gets a label (its fingerprint). A ledger says which shelf each label is
on. Every box is kept in at least two warehouses in different cities. Boxes are never opened or
changed; to "change" an item, you pack a new box and update the ledger.

**The pattern [ours, summary]:**
- **Split files into blocks**, named by a hash of their content.
- **Never modify a block** (immutable); changes create new blocks.
- **Keep an index** from block name to location.
- **Protect blocks** by full copies (replication) while they're new, and by **erasure coding** later
  (splitting data into pieces plus parity pieces, so lost pieces can be rebuilt with less extra space
  than full copies).
- **Spread copies across failure zones.**

[Visual: a file shatters into 4 MB blocks; each gets a hash label; the ledger fills in; the blocks
appear in two zones on a map.]

## 6. How the company applied it

As the post describes Magic Pocket (MP):

- **Immutable blocks:** "encrypted chunks of files up to 4 megabytes"; once written, "it never changes".
  File edits are recorded in a separate system (FileJournal), so mutability lives higher up.
- **Names are hashes:** for most uses, a block's key is the **SHA-256** hash of the block.
- **Buckets and volumes:** blocks are grouped into **1 GB** "buckets"; a bucket lives on a "volume"
  across several machines, either **replicated** or **erasure coded**. New uploads are replicated
  directly; buckets are later "erasure coded for storage efficiency".
- **Zones:** clusters in western, central and eastern US; each block stored in **at least two zones**,
  with cross-zone copies made **within one second** of upload.
- **The index is a database you already know:** the Block Index (hash → cell, bucket, checksum) is "a
  giant sharded MySQL cluster". They had planned a dedicated key-value store, but MySQL was "more than
  capable" and Dropbox already ran thousands of database nodes.
- **Cells:** self-contained storage clusters of "around 50PB of raw data"; to add space, bring up a new
  cell. Storage boxes ("OSDs") hold over a petabyte each, over 8 PB per rack, and are kept deliberately
  "dumb".
- **A master that isn't in the data path:** each cell has one Master that watches disks and triggers
  repairs. "No live traffic flows through it", and the cell keeps serving reads if it is down.
- **Disks for most data:** spinning hard drives for the blocks ("durable, cheap, storage-dense"), SSDs
  kept for databases and caches.

[Visual: zone → cell → rack → OSD zoom; the Block Index ledger on the side; a Master box drawn off to
one side with a dotted line, labelled "not on the data path".]

## 7. What it cost them

- **Building it in-house at speed.** Growing to multi-exabyte in about six months meant designing ahead
  for bottlenecks; the post describes traffic saturating routers between clusters and having to change
  data placement, routing and eventually the inter-cluster network.
- **A size limit by design.** A single Master per cell "does impose a limit on the size of each cell:
  we can support around a hundred petabytes" before it becomes a bottleneck.
- **Choosing simple over clever.** The post says MP avoids quorum-style consensus where possible and
  prefers centralised coordination; that trades some theoretical elegance for easier operations.

## 8. Use it yourself

When an interviewer's design stores files, images or video:
1. Put them in object storage, not a database and not a single file server.
2. Say how objects are named (content hash or ID), and that they are immutable.
3. Say where metadata lives (a database index) and how durability is achieved (replication now, erasure
   coding later, multiple zones).
4. Put a CDN in front for reads (S2E08).

**Canvas link:** Object Store node, with a Relational DB beside it for the index.

## 9. Recap card and "did it stick?"

**Recap:** split files into immutable blocks, name them by hash, index them in a database, and protect
them with copies across zones and erasure coding.

1. How large is a Magic Pocket block, at most? *(Answer: 4 MB.)*
2. Where does Dropbox keep the map from block hash to location? *(Answer: the Block Index, a giant
   sharded MySQL cluster.)*
3. Why can a cell keep serving reads when its Master is down? *(Answer: the Master isn't on the data
   path; no live traffic flows through it.)*

## 10. Sources and "as of"

- James Cowling, "Inside the Magic Pocket", Dropbox Tech, 6 May 2016.
  https://dropbox.tech/infrastructure/inside-the-magic-pocket
- **As of:** 6 May 2016.
- The warehouse analogy and the erasure-coding explanation are **[ours]**.
- Simplified, based on public sources, as of May 2016.

---

## Checklist

- [ ] Every claim re-traced to the post (4 MB immutable blocks; FileJournal; SHA-256; 1 GB buckets;
      replicated then erasure coded; ≥2 zones; within one second; sharded MySQL Block Index; ~50 PB
      cells; >1 PB per OSD, >8 PB per rack; Master off the data path; ~100 PB cell limit; ~6 months
      growth).
- [ ] Sources file row S3E02: add the date 6 May 2016.
- [ ] Time spent writing: ______ h. Diagrams: ______ h.

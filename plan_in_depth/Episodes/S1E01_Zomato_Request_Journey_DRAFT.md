# S1E01: "You tap *Order*. What actually happens?"

**Status:** draft v0, written 2026-12-17 (a person must re-open the source and tick the checklist).
**Season 1, Study link:** P1 Fundamentals.
**Concept:** what system design is; the journey of one request.
**Concept ID:** none in `concepts.json` yet. Proposed: `request-journey`.
**Anchor:** Zomato Engineering, "A Tale of Scale: Behind the Scenes at Zomato Tech for NYE 2023",
29 Feb 2024 (READ, Sources file row S1E01; re-opened 2026-12-17). All company numbers are from that
post and describe **New Year's Eve 2023**. Anything marked **[ours]** is our own arithmetic or reasoning.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing.

---

## 1. Hook

It is 11 p.m. on New Year's Eve. You tap *Order* on a biryani. Two seconds later the app says
"Order placed". In those two seconds, your phone talked to dozens of computers you will never see.
Which ones, and why so many?

## 2. The scale (stat callouts)

| | |
|---|---|
| **8,400** | orders per minute at the peak |
| **80.92 million** | requests per minute at the peak |
| **300+** | microservices |
| **3 million** | orders: the mark the night's order count reached |

*Source: Zomato, 2024, about NYE 2023.*

[The post also says about 2 million orders came from restaurants customers were trying for the
first time. Do not merge the two numbers.]

## 3. The naive approach

"The phone sends the order to a server. The server writes it into a database. Done."

[Diagram, Canvas node kinds: Client (Web/Mobile) -> Application Service -> Relational DB.]

## 4. Where it breaks

Line the two peak numbers up **[ours]**:

- 80,920,000 requests per minute / 8,400 orders per minute = about **9,600 requests for every order**.
- 80,920,000 / 60 = about **1.35 million requests per second**.

Most of those requests are not orders at all. People browse menus, search, refresh the tracking
screen, chat with support. One server and one database would have to answer every one of them,
store every order, tell the restaurant, find a rider and keep the map moving. If that one server
stops, everything stops.

[Visual: a dot leaves the phone and hits the single server. Then the counter starts: 1.35 million
dots a second pile up at the server. It turns red.]

## 5. The concept, simply: a request is a journey, and system design plans the route

**Analogy:** a railway station. You do not walk onto the tracks. You pass the entrance, a ticket
counter, a platform board, a platform, a train. Each stop does one job, and the station can add
more counters or platforms when the crowd grows, without rebuilding the station.

**The journey of one tap [ours, a typical path; the post does not draw Zomato's]:**
1. **Find the address.** The phone turns the app's domain name into a machine address (DNS, S1E02).
2. **Get in the door.** A load balancer picks one of many identical servers to take the request (S2E02).
3. **Do the work.** A service checks the cart, the price and the restaurant. Often it asks
   *other* services, each owning one job (menus, payments, delivery).
4. **Remember things fast.** Data asked for again and again is read from a cache (S2E07).
5. **Store the truth.** The order is written to a database.
6. **Tell everyone else later.** The service drops an "order placed" message on a stream, and
   other services (restaurant tablet, rider matching, notifications) pick it up in their own time (S3E03).

System design is choosing those stops, how many of each, and what happens when one fails.

[Visual: the station map. The dot walks the six stops; each stop lights up with its Canvas node:
DNS, Load Balancer, Application Service, Cache, Relational DB / NoSQL DB, Event Stream.]

## 6. How the company applied it

What the post says Zomato ran on the night (as publicly described):

- **Many small services:** "300+ microservices", run as about **40,000 ECS tasks** on about
  **11,000 EC2 instances**, scaled up before the night ("prescaled").
- **A cache in front of the databases:** ElastiCache clusters totalling **35 TB** in memory, handling
  about **1 billion GET** and about **100 million SET** operations per minute at peak.
- **Several kinds of database:** "a mix of DynamoDB, Aurora RDS and MongoDB". The RDS clusters handled
  **610k select queries** and **16,000 write transactions per second**.
- **A message backbone:** Kafka, "the backbone of our event-driven architecture", at **450+ million
  messages per minute**.

Read the cache line against the database line **[ours]**: about 1 billion cache reads a minute is
about 16.7 million a second, against 610,000 database selects a second. Most reads never reach a
database. That is stop 4 doing its job.

[Visual: the naive diagram's single server splits into many service boxes; a cache appears in front
of three database shapes; a long Kafka pipe runs underneath with arrows dropping into it.]

## 7. What it cost them

- **More moving parts to watch.** The post describes war rooms, kill-switch reviews, chaos tests and
  benchmarking across 100+ services before the night. A one-box system needs none of that; a
  300-service system cannot run without it.
- **Capacity bought in advance.** The SRE team prescaled to 11,000 instances for one night. Paying
  for machines before the crowd arrives is part of the price of not falling over.
- **Not everything is "done" when the app says so [ours].** With step 6, the restaurant and the rider
  hear about the order a moment *after* you see "Order placed". That is a choice, not a bug.

## 8. Use it yourself

When an interviewer says "walk me through what happens when a user places an order":
1. Start at the phone, end at the database, and name every stop in between.
2. For each stop, say *why* it exists (find, enter, work, remember, store, tell).
3. Say which stops must answer before the user sees "done", and which can happen later.

**Canvas link:** draw the six stops as your first diagram in any Canvas problem. [Deep link once
the Canvas Studio exists.]

## 9. Recap card and "did it stick?"

**Recap:** one tap is many requests across many services. System design picks the stops on that
journey, how many of each, and what can happen later.

1. At peak, Zomato served about how many requests for every order placed? *(Answer: about 9,600,
   from 80.92 million requests and 8,400 orders per minute.)*
2. Why put a cache in front of a database? *(Answer: most reads are repeats; answering them from
   memory keeps them off the database.)*
3. Name one step of placing an order that can happen *after* the user sees "Order placed".
   *(Answer: telling the restaurant, finding a rider or sending a notification.)*

## 10. Sources and "as of"

- Zomato Engineering, "A Tale of Scale: Behind the Scenes at Zomato Tech for NYE 2023", 29 Feb 2024.
  https://www.zomato.com/blog/a-tale-of-scale-behind-the-scenes-at-zomato-tech-for-nye-2023
- **As of:** 31 Dec 2023 (the night described). Zomato's systems today may differ.
- The six-stop journey is a general pattern **[ours]**; the post names the components, not the path.
- Simplified, based on public sources, as of 31 Dec 2023.

---

## Checklist

- [ ] Every company number re-traced to the post (8,400/min; 80.92M/min; 300+; 3 million mark;
      ~40,000 tasks; 11,000 instances; 35 TB; 1B GET and ~100M SET per minute; 610k selects and
      16,000 writes per second; 450+ million messages per minute).
- [ ] Every **[ours]** line labelled in the published version.
- [ ] Forward links (S1E02, S2E02, S2E07, S3E03) still point at live or "coming soon" episodes.
- [ ] Time spent writing: ______ h. Diagrams: ______ h.

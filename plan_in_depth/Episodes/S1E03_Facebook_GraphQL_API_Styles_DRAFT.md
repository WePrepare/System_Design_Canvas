# S1E03: "Why three ways to ask for the same data?"

**Status:** draft v0, written 2026-12-17 (a person must re-open the source and tick the checklist).
**Season 1, Study link:** P1 Fundamentals.
**Concept:** API styles: REST, GraphQL, and (briefly) gRPC.
**Concept ID:** `api-design`.
**Anchor:** Lee Byron, "GraphQL: A data query language", Engineering at Meta, 14 Sep 2015 (READ,
Sources file row S1E03; re-opened 2026-12-17). Company numbers are from that post and are **2015
figures**. Anything marked **[ours]** is our own explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing.

---

## 1. Hook

Your phone opens a social feed. On one screen: a post, its author's name and photo, the first few
comments, and who liked it. That is five different things. Does the phone ask five times, or once?
And who decides what "once" returns?

## 2. The scale (stat callouts)

| | |
|---|---|
| **2012** | the year Facebook started rebuilding its mobile apps natively, and built GraphQL |
| **hundreds of billions** | GraphQL API calls a day |
| **nearly 1,000** | shipped app versions served by the same API |
| **3 years** | of released apps still supported on one version of the GraphQL API |

*Source: Byron, 2015.*

## 3. The naive approach

"Make one URL per thing: `/posts/42`, `/users/7`, `/posts/42/comments`. The phone calls each one."
This is the REST style, and it is a good default.

[Diagram, Canvas node kinds: Client (Web/Mobile) -> Application Service, with four separate arrows
going out and four coming back.]

## 4. Where it breaks

The post describes the moment it broke for Facebook:

- In 2012 the iOS and Android apps were thin wrappers around the mobile website. As they grew more
  complex they "suffered poor performance and frequently crashed".
- Rebuilding them natively meant that, for the first time, News Feed was needed as **data**, not as
  HTML.
- The team tried RESTful resources and FQL (Facebook's SQL-like API) and found a gap between "the data
  we wanted to use in our apps and the server queries they required", plus a lot of code on both sides
  to prepare and parse it.
- Following relationships with REST "may require multiple round-trips", which the post calls
  "resource-intensive on mobile networks".

**[ours]** Each round trip on a phone network adds a wait you can feel. Four trips in a row is four
waits. And every new screen needs either new URLs or extra fields nobody asked for.

[Visual: the four arrows animate one after another, with a stopwatch adding time for each.]

## 5. The concept, simply: who chooses the shape of the answer?

**Analogy:** a restaurant. **REST** is a fixed menu: each dish (URL) comes as the kitchen plates it.
**GraphQL** is a form where you tick exactly what you want on one plate. **gRPC [ours]** is the
kitchen's own order slip between stations: fast and strict, written in a shared format, meant for
staff rather than diners.

**The three styles [ours, summary; the Study track covers each in full]:**

| Style | You ask for | Good at | Watch out for |
|---|---|---|---|
| REST | resources by URL (`/users/7`) | simple, cacheable, widely understood | many round trips, or answers bigger than you need |
| GraphQL | a query that mirrors the answer's shape | one trip per screen, client picks the fields | one flexible endpoint is harder to cache and to protect from expensive queries |
| gRPC | a typed function call (`GetUser(7)`) | fast, typed service-to-service calls | less natural for browsers; both sides share a schema |

[gRPC is not in the anchor post. Keep it to this table and say so in the published text, or drop
it and cover it in the Study track only.]

[Visual: the same feed screen filled three ways: four REST trips, one GraphQL trip, and gRPC shown
between two back-end services, not from the phone.]

## 6. How the company applied it

As the post describes GraphQL:

- **A query is a string sent to the server, and JSON comes back in the same shape.** "GraphQL queries
  mirror their response."
- **Hierarchical:** one query follows relationships (post, then author, then comments), instead of
  several REST round trips.
- **Strongly typed:** each level has a type with a set of fields, so errors can be reported before
  the query runs.
- **Protocol, not storage:** each field is backed by any function, so GraphQL sat on top of Facebook's
  existing feed ranking, databases and business logic instead of replacing them.
- **Introspective:** the server can be asked which types it supports, which powers tools such as the
  in-browser GraphiQL.
- **Version free:** new fields are added without breaking old clients; old fields are deprecated but
  keep working. That is how one API version served three years of released apps.

By 2015 the post says GraphQL powered "almost all data-fetching" in the mobile apps, at millions of
requests per second from nearly 1,000 shipped app versions.

[Visual: the four REST arrows merge into one GraphQL arrow; the answer animates in already shaped
like the screen.]

## 7. What it cost them

The post is enthusiastic and does not list costs. **[ours, clearly labelled]**:

- **The server does more thinking.** One query can ask for a lot; the server has to resolve every
  field, so a single careless query can be expensive.
- **Caching is harder.** REST URLs cache neatly; one flexible endpoint with many query shapes does not.
- **A schema to maintain.** Strong types and introspection mean the schema is a product in its own right.

[If B finds a Meta source that discusses these costs, cite it and drop the [ours] label.]

## 8. Use it yourself

When an interviewer asks "REST or GraphQL?":
1. Ask who the clients are. Many screens with changing data needs, on slow networks: GraphQL earns its keep.
2. Public, cacheable, simple resources: REST.
3. Service-to-service inside the back end, where speed and strict types matter: mention gRPC.
4. Name one cost of your choice out loud.

**Canvas link:** label the Client -> API Gateway edge with the style you chose and why.

## 9. Recap card and "did it stick?"

**Recap:** REST lets the server shape each answer, GraphQL lets the client shape it, gRPC is typed
calls between services. Pick by who the clients are and how far away they sit.

1. Why did REST hurt Facebook's mobile apps? *(Answer: following relationships took several round
   trips, which is slow on mobile networks, and the server's resources did not match what the app
   wanted.)*
2. How did GraphQL avoid version numbers? *(Answer: clients pick fields; new fields are added and old
   ones deprecated but kept working.)*
3. Your service calls another service 10,000 times a second inside one data centre. Which style would
   you reach for first? *(Answer: gRPC, typed and fast for service-to-service calls. A practice
   question, not from the source.)*

## 10. Sources and "as of"

- Lee Byron, "GraphQL: A data query language", Engineering at Meta, 14 Sep 2015.
  https://engineering.fb.com/2015/09/14/core-infra/graphql-a-data-query-language/
- **As of:** 14 Sep 2015.
- The gRPC row and section 7 are **[ours]**; the anchor post covers REST, FQL and GraphQL only.
- Simplified, based on public sources, as of 14 Sep 2015.

---

## Checklist

- [ ] Every claim re-traced to the post (2012; thin-wrapper apps crashing; REST and FQL evaluated;
      multiple round-trips; the six properties; hundreds of billions of calls a day; three years of
      apps; nearly 1,000 app versions; millions of requests per second).
- [ ] Section 7 stays labelled **[ours]** unless a Meta source is found.
- [ ] Time spent writing: ______ h. Diagrams: ______ h.

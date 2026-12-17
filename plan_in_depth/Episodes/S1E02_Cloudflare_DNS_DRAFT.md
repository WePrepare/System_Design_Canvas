# S1E02: "How does a name become a machine?"

**Status:** draft v0, written 2026-12-17 (a person must re-open the source and tick the checklist).
**Season 1, Study link:** P1 Fundamentals.
**Concept:** DNS (resolver and authoritative), and where TCP/UDP and HTTP/HTTPS fit around it.
**Concept ID:** none in `concepts.json` yet. Proposed: `dns-http`.
**Anchor:** Matthew Prince, "Announcing 1.1.1.1: the fastest, privacy-first consumer DNS service",
Cloudflare Blog, launched 1 Apr 2018 (READ, Sources file row S1E02; re-opened 2026-12-17).
Anything marked **[ours]** is our own explanation, not the post's.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing.

---

## 1. Hook

You type a website's name. Computers do not know names; they know numbers. Somewhere between your
keyboard and the page, a name turns into the number of one machine. Who does that, and who gets to
watch you do it?

## 2. The scale (stat callouts)

| | |
|---|---|
| **2 sides** | of DNS: *authoritative* (the content side) and *resolver* (the consumer side) |
| **about 14 ms** | 1.1.1.1's average global lookup time, as ranked by DNSPerf at launch |
| **24 hours** | the most Cloudflare said it would keep resolver logs |
| **4/1** | launch date chosen because the address has four 1s |

*Source: Cloudflare, 2018. Speed figures were true at launch and change over time.*

[This episode's numbers are small on purpose. The scale here is "every click", not a big count.
Do not add query-volume numbers: the post gives none.]

## 3. The naive approach

"Every computer keeps a list of every website's name and its number."

[Diagram, Canvas node kinds: Client (Web/Mobile) with a long list attached, then -> Application Service.]

## 4. Where it breaks

**[ours]** New sites appear every minute and old ones move to new machines. No single list on your
laptop could stay correct, and no single list anywhere could answer every device on the Internet.

The post names the two jobs that solve this:

- Every domain has an **authoritative** DNS provider: the place that *knows* the answer for that name.
- Every device has a **resolver**: the place it *asks*, which goes and finds the answer.

And it names the catch: your resolver is usually picked for you by whatever network you join, an
ISP, a coffee-shop Wi-Fi, a mobile network. Even when the site itself is encrypted (the lock in the
browser), **the resolver still learns the name of every site you visit.**

[Visual: the long list on the laptop goes grey and crosses out; two new boxes appear: "Resolver
(asks)" and "Authoritative (knows)".]

## 5. The concept, simply: DNS is a directory with two kinds of desk

**Analogy:** a city directory enquiry. You ring the enquiry desk (the **resolver**). It does not know
every number, but it knows who to ask, and it rings the office that keeps that street's register
(the **authoritative** server). Then it calls you back with the number, and remembers it for a while
so the next caller is answered at once.

**Where the other protocols sit [ours, the Study track covers each in full]:**
- **DNS** answers "which machine?". Classic DNS questions are small and are usually sent over **UDP**,
  which sends a single packet without first setting up a connection.
- **TCP** sets up a reliable, ordered connection to that machine, so nothing in a page arrives missing
  or shuffled.
- **HTTP** is the language spoken over that connection ("give me /menu"). **HTTPS** is HTTP inside
  encryption (TLS), which is the lock in the browser.

The lock protects *what* you say to the site. It does not hide *which* site you looked up, unless the
DNS question is encrypted too.

[Visual: the dot leaves the laptop, visits the Resolver, the Resolver visits the Authoritative box,
an address comes back, then a thick TCP pipe opens to the site, and an HTTPS padlock wraps it.]

## 6. How the company applied it

What the post says Cloudflare built (as publicly described):

- **A resolver on its global network.** Cloudflare already ran an authoritative DNS service (since
  September 2010). It added a consumer resolver and, in its testing, found it faster than the other
  consumer resolvers, including Google's 8.8.8.8.
- **An address people can remember.** A resolver cannot have a catchy domain name, because you need
  it *before* you can look names up. So it needed a memorable number: 1.1.1.1 and 1.0.0.1, held by
  APNIC's research group. Cloudflare offered to absorb and study the "garbage traffic" those
  addresses attract, in exchange for running the resolver on them.
- **Privacy as a design rule:** never writing the querying IP addresses to disk, wiping logs within
  24 hours, and an annual KPMG audit of those promises.
- **Encrypted DNS:** support for DNS-over-TLS and DNS-over-HTTPS from launch, so the question itself is
  no longer readable by whoever watches the network.
- **Speed from sitting next to the answers:** for sites using Cloudflare's authoritative DNS, the
  resolver and the authoritative service run on the same network and hardware, so those answers are
  fast and updates do not wait for TTLs (how long an answer may be remembered) to expire.

[Visual: Resolver and Authoritative boxes slide together under one "Cloudflare network" outline.]

## 7. What it cost them

- **Taking on the garbage.** The post says APNIC could not announce these addresses before because the
  flood of junk traffic would overwhelm a conventional network. Cloudflare had to carry that flood.
- **Giving up data on purpose.** Keeping logs for at most 24 hours limits what can be debugged later;
  the post says some logging is still needed to prevent abuse and debug issues.
- **Remembering answers means stale answers [ours].** A cached DNS answer is fast because it is
  reused; if the site moves machines, a resolver may hand out the old address until the TTL runs out.

## 8. Use it yourself

When an interviewer asks "what happens when I type a URL?":
1. Name resolution first: resolver, then authoritative, with caching and TTLs.
2. Then the connection (TCP, and TLS for HTTPS).
3. Then the HTTP request and response.
4. If privacy comes up: HTTPS hides the content, not the DNS lookup, unless DNS is encrypted too.

**Canvas link:** the DNS node sits before the CDN or Load Balancer in every Canvas diagram.

## 9. Recap card and "did it stick?"

**Recap:** a resolver asks, an authoritative server knows. Answers are cached for a TTL. HTTPS
encrypts the conversation, not the lookup.

1. Which side of DNS does your phone talk to directly? *(Answer: the resolver.)*
2. Why can't a DNS resolver be reached by a friendly name? *(Answer: you need a resolver to turn names
   into numbers, so it must be reached by number.)*
3. A site moved to a new machine an hour ago and some users still reach the old one. Why?
   *(Answer: resolvers are still serving a cached answer whose TTL has not expired.)*

## 10. Sources and "as of"

- Matthew Prince, "Announcing 1.1.1.1: the fastest, privacy-first consumer DNS service", Cloudflare
  Blog, 1 Apr 2018. https://blog.cloudflare.com/announcing-1111/
- **As of:** 1 Apr 2018. Speed rankings and features have changed since.
- TCP/UDP and HTTP/HTTPS explanations are general background **[ours]**; the post covers DNS only.
- Simplified, based on public sources, as of 1 Apr 2018.

---

## Checklist

- [ ] Every claim re-traced to the post (two sides of DNS; Sep 2010 authoritative launch; 8.8.8.8
      comparison; APNIC and garbage traffic; never writing IPs to disk; 24-hour logs; KPMG; DoT and
      DoH; ~14 ms per DNSPerf; TTL updates for Cloudflare customers).
- [ ] The post's date (1 Apr 2018) confirmed on the page.
- [ ] Every **[ours]** line labelled in the published version.
- [ ] Time spent writing: ______ h. Diagrams: ______ h.

# Backlog review pack

For whoever reviews the 18 Backlog episodes. Made on 2026-12-18. It covers 15 episodes and 270 claims; the other 3 follow from
them (last section).

The series rule is that an episode joins its season only after **a person** has read its source in a normal browser
and recorded what it confirms. This pack makes that quick; it doesn't replace it.

## How to review one episode

1. Open the draft, then each source.
2. For each row, click the link. Most web pages jump to the sentence and highlight it (Chrome and Edge). On PDFs and
   **archived copies** (web.archive.org), search for the phrase with Ctrl+F. The NPCI circulars are scans, so
   look at the page and point given.
3. If the source says what the claim says, change ☐ to ☑. If not, change it to ✗ and write why under the table.
4. Fill in the reviewer line. When every row is ☑, the episode can move into its season.

The rows don't repeat the source's sentence on purpose: read it in the source, not here.

## What was already checked by script

- Each row's phrase was found in the downloaded text of its source (the NPCI rows were read from the page images).
- Quotations of four words or more in 17 drafts were compared with the sources word for word (S7E06 has no source of
  its own). Four had altered wording and were fixed (S1E04, S5E12, S6E05, S6E10).
- Publication dates of the web posts come from each page's own data.

## Splitting it three ways

| Reviewer | Episodes | Claims |
|---|---|---|
| A | [S2E04](#s2e04), [S3E10](#s3e10), [S4E06](#s4e06), [S6E06](#s6e06), [S6E09](#s6e09) | 93 |
| B | [S1E04](#s1e04), [S2E03](#s2e03), [S3E06](#s3e06), [S5E11](#s5e11), [S5E12](#s5e12) | 89 |
| C | [S3E04](#s3e04), [S3E07](#s3e07), [S5E08](#s5e08), [S6E05](#s6e05), [S6E08](#s6e08) | 88 |

---

## S1E04

**What are we actually building?** · [draft](S1E04_Instagram_Requirements_First_DRAFT.md)

**Source:** [Instagram Engineering, "What Powers Instagram"](https://medium.com/instagram-engineering/what-powers-instagram-hundreds-of-instances-dozens-of-technologies-adf2e22da2ad), 2 Dec 2011

| ☐ | Claim in the draft | Find it |
|---|---|---|
| ☐ | 14 million+ users in a little over a year | [14 million+ users in a little over a year](https://medium.com/instagram-engineering/what-powers-instagram-hundreds-of-instances-dozens-of-technologies-adf2e22da2ad#:~:text=14%20million%2B%20users%20in%20a%20little%20over%20a%20year) |
| ☐ | 3 engineers | [only got 3 engineers, and our](https://medium.com/instagram-engineering/what-powers-instagram-hundreds-of-instances-dozens-of-technologies-adf2e22da2ad#:~:text=only%20got%203%20engineers%2C%20and%20our) |
| ☐ | 100+ instances | [With 100+ instances, it’s important to](https://medium.com/instagram-engineering/what-powers-instagram-hundreds-of-instances-dozens-of-technologies-adf2e22da2ad#:~:text=With%20100%2B%20instances%2C%20it%E2%80%99s%20important%20to) |
| ☐ | Over 25 app servers, up from just a few | [just a few of these machines to over 25](https://medium.com/instagram-engineering/what-powers-instagram-hundreds-of-instances-dozens-of-technologies-adf2e22da2ad#:~:text=just%20a%20few%20of%20these%20machines%20to%20over%2025) |
| ☐ | App servers are stateless | [horizontally scale as they are stateless)](https://medium.com/instagram-engineering/what-powers-instagram-hundreds-of-instances-dozens-of-technologies-adf2e22da2ad#:~:text=horizontally%20scale%20as%20they%20are%20stateless%29) |
| ☐ | App servers are CPU-bound | [very CPU-bound rather than memory-bound, so](https://medium.com/instagram-engineering/what-powers-instagram-hundreds-of-instances-dozens-of-technologies-adf2e22da2ad#:~:text=very%20CPU%2Dbound%20rather%20than%20memory%2Dbound%2C%20so) |
| ☐ | EBS doesn't give enough disk seeks | [doesn’t support enough disk seeks per second](https://medium.com/instagram-engineering/what-powers-instagram-hundreds-of-instances-dozens-of-technologies-adf2e22da2ad#:~:text=doesn%E2%80%99t%20support%20enough%20disk%20seeks%20per%20second) |
| ☐ | Gearman, about 200 workers | [about 200 workers (all written in](https://medium.com/instagram-engineering/what-powers-instagram-hundreds-of-instances-dozens-of-technologies-adf2e22da2ad#:~:text=about%20200%20workers%20%28all%20written%20in) |
| ☐ | Feed fan-out runs in Gearman | [feed fan-out in Gearman, so posting](https://medium.com/instagram-engineering/what-powers-instagram-hundreds-of-instances-dozens-of-technologies-adf2e22da2ad#:~:text=feed%20fan%2Dout%20in%20Gearman%2C%20so%20posting) |
| ☐ | Photos go straight to S3 | [go straight to Amazon S3, which](https://medium.com/instagram-engineering/what-powers-instagram-hundreds-of-instances-dozens-of-technologies-adf2e22da2ad#:~:text=go%20straight%20to%20Amazon%20S3%2C%20which) |
| ☐ | CloudFront as the CDN | [CloudFront as our CDN, which helps](https://medium.com/instagram-engineering/what-powers-instagram-hundreds-of-instances-dozens-of-technologies-adf2e22da2ad#:~:text=CloudFront%20as%20our%20CDN%2C%20which%20helps) |
| ☐ | Master-replica with EBS snapshots | [master-replica setup using Streaming Replication, and](https://medium.com/instagram-engineering/what-powers-instagram-hundreds-of-instances-dozens-of-technologies-adf2e22da2ad#:~:text=master%2Dreplica%20setup%20using%20Streaming%20Replication%2C%20and) |
| ☐ | Principle: keep it very simple | [Keep it very simple](https://medium.com/instagram-engineering/what-powers-instagram-hundreds-of-instances-dozens-of-technologies-adf2e22da2ad#:~:text=Keep%20it%20very%20simple) |
| ☐ | Principle: don't re-invent the wheel | [Don’t re-invent the wheel](https://medium.com/instagram-engineering/what-powers-instagram-hundreds-of-instances-dozens-of-technologies-adf2e22da2ad#:~:text=Don%E2%80%99t%20re%2Dinvent%20the%20wheel) |
| ☐ | Principle: proven and solid technologies | [proven and solid technologies when you](https://medium.com/instagram-engineering/what-powers-instagram-hundreds-of-instances-dozens-of-technologies-adf2e22da2ad#:~:text=proven%20and%20solid%20technologies%20when%20you) |
| ☐ | Published 2 Dec 2011 | date at the top of the post |

Reviewer: ____  Date: ____  Notes:

## S2E03

**Any server can answer** · [draft](S2E03_Instagram_Netflix_Stateless_Services_DRAFT.md)

**Source 1:** [Instagram Engineering, "What Powers Instagram"](https://medium.com/instagram-engineering/what-powers-instagram-hundreds-of-instances-dozens-of-technologies-adf2e22da2ad), 2 Dec 2011

| ☐ | Claim in the draft | Find it |
|---|---|---|
| ☐ | Over 25 Instagram app servers, stateless | [horizontally scale as they are stateless)](https://medium.com/instagram-engineering/what-powers-instagram-hundreds-of-instances-dozens-of-technologies-adf2e22da2ad#:~:text=horizontally%20scale%20as%20they%20are%20stateless%29) |
| ☐ | Sessions in Redis (Django session backend) | [our sessions system (here’s our Django](https://medium.com/instagram-engineering/what-powers-instagram-hundreds-of-instances-dozens-of-technologies-adf2e22da2ad#:~:text=our%20sessions%20system%20%28here%E2%80%99s%20our%20Django) |
| ☐ | Instagram post published 2 Dec 2011 | date at the top of the post |

**Source 2:** [Netflix, "Eureka at a glance" (wiki)](https://github.com/Netflix/eureka/wiki/Eureka-at-a-glance), undated

| ☐ | Claim in the draft | Find it |
|---|---|---|
| ☐ | Eureka: heartbeats renew leases every 30 seconds | [renew their leases every 30 seconds](https://github.com/Netflix/eureka/wiki/Eureka-at-a-glance#:~:text=renew%20their%20leases%20every%2030%20seconds) |
| ☐ | Eureka: removed in about 90 seconds | [registry in about 90 seconds](https://github.com/Netflix/eureka/wiki/Eureka-at-a-glance#:~:text=registry%20in%20about%2090%20seconds) |
| ☐ | Eureka is a REST service for locating services | [REST (Representational State Transfer) based service](https://github.com/Netflix/eureka/wiki/Eureka-at-a-glance#:~:text=REST%20%28Representational%20State%20Transfer%29%20based%20service) |
| ☐ | Clients cache the registry, so they survive Eureka outages | [registry cache information in them, they](https://github.com/Netflix/eureka/wiki/Eureka-at-a-glance#:~:text=registry%20cache%20information%20in%20them%2C%20they) |
| ☐ | No sticky sessions; session data in an external cache | [need for sticky sessions and load](https://github.com/Netflix/eureka/wiki/Eureka-at-a-glance#:~:text=need%20for%20sticky%20sessions%20and%20load) |

Reviewer: ____  Date: ____  Notes:

## S2E04

**Who answers when you knock?** · [draft](S2E04_Cloudflare_Reverse_Proxy_Pingora_DRAFT.md)

**Source 1:** [Cloudflare, "What is a reverse proxy?"](https://www.cloudflare.com/learning/cdn/glossary/reverse-proxy/), undated

| ☐ | Claim in the draft | Find it |
|---|---|---|
| ☐ | A reverse proxy sits in front of web servers | [server that sits in front of web servers](https://www.cloudflare.com/learning/cdn/glossary/reverse-proxy/#:~:text=server%20that%20sits%20in%20front%20of%20web%20servers) |

**Source 2:** [Cloudflare, "How we built Pingora"](https://blog.cloudflare.com/how-we-built-pingora-the-proxy-that-connects-cloudflare-to-the-internet/), 14 Sep 2022

| ☐ | Claim in the draft | Find it |
|---|---|---|
| ☐ | Pingora serves over 1 trillion requests a day | [trillion requests a day, boosts our](https://blog.cloudflare.com/how-we-built-pingora-the-proxy-that-connects-cloudflare-to-the-internet/#:~:text=trillion%20requests%20a%20day%2C%20boosts%20our) |
| ☐ | NGINX worker (process) model hurts performance | [NGINX worker (process) architecture has operational](https://blog.cloudflare.com/how-we-built-pingora-the-proxy-that-connects-cloudflare-to-the-internet/#:~:text=NGINX%20worker%20%28process%29%20architecture%20has%20operational) |
| ☐ | NGINX connection pool is per worker | [connection pool is per worker](https://blog.cloudflare.com/how-we-built-pingora-the-proxy-that-connects-cloudflare-to-the-internet/#:~:text=connection%20pool%20is%20per%20worker) |
| ☐ | Three choices evaluated | [three choices](https://blog.cloudflare.com/how-we-built-pingora-the-proxy-that-connects-cloudflare-to-the-internet/#:~:text=three%20choices) |
| ☐ | Rust chosen for memory safety | [chose Rust as the language of](https://blog.cloudflare.com/how-we-built-pingora-the-proxy-that-connects-cloudflare-to-the-internet/#:~:text=chose%20Rust%20as%20the%20language%20of) |
| ☐ | Multithreading to share connection pools | [multithreading over multiprocessing in order to](https://blog.cloudflare.com/how-we-built-pingora-the-proxy-that-connects-cloudflare-to-the-internet/#:~:text=multithreading%20over%20multiprocessing%20in%20order%20to) |
| ☐ | Tokio async runtime | [Tokio async runtime turned out to](https://blog.cloudflare.com/how-we-built-pingora-the-proxy-that-connects-cloudflare-to-the-internet/#:~:text=Tokio%20async%20runtime%20turned%20out%20to) |
| ☐ | A third as many new connections per second | [only a third as many new connections per second](https://blog.cloudflare.com/how-we-built-pingora-the-proxy-that-connects-cloudflare-to-the-internet/#:~:text=only%20a%20third%20as%20many%20new%20connections%20per%20second) |
| ☐ | Reuse 87.1% to 99.92% | [87.1% to 99.92%, which reduced new](https://blog.cloudflare.com/how-we-built-pingora-the-proxy-that-connects-cloudflare-to-the-internet/#:~:text=87.1%25%20to%2099.92%25%2C%20which%20reduced%20new) |
| ☐ | 160x fewer new connections | [160x](https://blog.cloudflare.com/how-we-built-pingora-the-proxy-that-connects-cloudflare-to-the-internet/#:~:text=160x) |
| ☐ | 434 years of handshake time saved per day | [434 years of handshake time every day](https://blog.cloudflare.com/how-we-built-pingora-the-proxy-that-connects-cloudflare-to-the-internet/#:~:text=434%20years%20of%20handshake%20time%20every%20day) |
| ☐ | 5 ms lower median TTFB | [5ms reduction on median TTFB and](https://blog.cloudflare.com/how-we-built-pingora-the-proxy-that-connects-cloudflare-to-the-internet/#:~:text=5ms%20reduction%20on%20median%20TTFB%20and) |
| ☐ | About 70% less CPU and 67% less memory | [70% less CPU and 67% less memory](https://blog.cloudflare.com/how-we-built-pingora-the-proxy-that-connects-cloudflare-to-the-internet/#:~:text=70%25%20less%20CPU%20and%2067%25%20less%20memory) |
| ☐ | No crash due to service code | [yet to crash due to our service code](https://blog.cloudflare.com/how-we-built-pingora-the-proxy-that-connects-cloudflare-to-the-internet/#:~:text=yet%20to%20crash%20due%20to%20our%20service%20code) |
| ☐ | Published 14 Sep 2022 | date at the top of the post |

Reviewer: ____  Date: ____  Notes:

## S3E04

**One message, many listeners** · [draft](S3E04_LinkedIn_Kafka_PubSub_Delivery_DRAFT.md)

**Source 1:** [Kreps, Narkhede, Rao, "Kafka", NetDB 2011 (PDF, Microsoft Research)](https://www.microsoft.com/en-us/research/wp-content/uploads/2017/09/Kafka.pdf), 12 Jun 2011

| ☐ | Claim in the draft | Find it |
|---|---|---|
| ☐ | Hundreds of gigabytes of new data a day | [hundreds of gigabytes of new data each day](https://www.microsoft.com/en-us/research/wp-content/uploads/2017/09/Kafka.pdf#page=1) (page 1) |
| ☐ | Real-time uses need delays of no more than a few seconds | [delays of no more than a few seconds](https://www.microsoft.com/en-us/research/wp-content/uploads/2017/09/Kafka.pdf#page=1) (page 1) |
| ☐ | Traditional messaging: delivery guarantees are overkill for logs | [delivery guarantees are often overkill for](https://www.microsoft.com/en-us/research/wp-content/uploads/2017/09/Kafka.pdf#page=1) (page 1) |
| ☐ | A topic is a stream of messages | [defined by a topic](https://www.microsoft.com/en-us/research/wp-content/uploads/2017/09/Kafka.pdf#page=2) (page 2) |
| ☐ | Messages are stored on servers called brokers | [servers called brokers](https://www.microsoft.com/en-us/research/wp-content/uploads/2017/09/Kafka.pdf#page=2) (page 2) |
| ☐ | A topic is divided into partitions | [divided into multiple partitions and each](https://www.microsoft.com/en-us/research/wp-content/uploads/2017/09/Kafka.pdf#page=2) (page 2) |
| ☐ | Consumers pull | [find the “pull” model more suitable](https://www.microsoft.com/en-us/research/wp-content/uploads/2017/09/Kafka.pdf#page=2) (page 2) |
| ☐ | Each message is addressed by its offset | [addressed by its logical offset in](https://www.microsoft.com/en-us/research/wp-content/uploads/2017/09/Kafka.pdf#page=3) (page 3) |
| ☐ | Segment files of about 1 GB | [segment files of approximately the same size](https://www.microsoft.com/en-us/research/wp-content/uploads/2017/09/Kafka.pdf#page=2) (page 2) |
| ☐ | Uses the sendfile API | [sendfile API [5] that can directly](https://www.microsoft.com/en-us/research/wp-content/uploads/2017/09/Kafka.pdf#page=3) (page 3) |
| ☐ | Stateless broker | [Stateless broker: Unlike most other messaging](https://www.microsoft.com/en-us/research/wp-content/uploads/2017/09/Kafka.pdf#page=3) (page 3) |
| ☐ | Messages kept typically 7 days | [typically 7 days](https://www.microsoft.com/en-us/research/wp-content/uploads/2017/09/Kafka.pdf#page=3) (page 3) |
| ☐ | Consumers can rewind | [easy to rewind a consumer and](https://www.microsoft.com/en-us/research/wp-content/uploads/2017/09/Kafka.pdf#page=2) (page 2) |
| ☐ | Consumer groups | [concept of consumer groups](https://www.microsoft.com/en-us/research/wp-content/uploads/2017/09/Kafka.pdf#page=3) (page 3) |
| ☐ | At-least-once delivery | [only guarantees at-least-once delivery](https://www.microsoft.com/en-us/research/wp-content/uploads/2017/09/Kafka.pdf#page=4) (page 4) |
| ☐ | Order within a partition only | [single partition are delivered to a consumer in order](https://www.microsoft.com/en-us/research/wp-content/uploads/2017/09/Kafka.pdf#page=4) (page 4) |

**Source 2:** [Jay Kreps, "The Log" (archived copy)](https://web.archive.org/web/20150203061524/http://engineering.linkedin.com/distributed-systems/log-what-every-software-engineer-should-know-about-real-time-datas-unifying), 16 Dec 2013

| ☐ | Claim in the draft | Find it |
|---|---|---|
| ☐ | "The Log": records appended to the end | [Records are appended to the end of the log](https://web.archive.org/web/20150203061524/http://engineering.linkedin.com/distributed-systems/log-what-every-software-engineer-should-know-about-real-time-datas-unifying#:~:text=Records%20are%20appended%20to%20the%20end%20of%20the%20log) |
| ☐ | "The Log": unique sequential entry number | [unique sequential log entry number](https://web.archive.org/web/20150203061524/http://engineering.linkedin.com/distributed-systems/log-what-every-software-engineer-should-know-about-real-time-datas-unifying#:~:text=unique%20sequential%20log%20entry%20number) |
| ☐ | "The Log": the log as a buffer | [acts as a buffer that makes data production asynchronous](https://web.archive.org/web/20150203061524/http://engineering.linkedin.com/distributed-systems/log-what-every-software-engineer-should-know-about-real-time-datas-unifying#:~:text=acts%20as%20a%20buffer%20that%20makes%20data%20production%20asynchronous) |
| ☐ | "The Log": a subscriber can crash and catch up | [can crash or go down for maintenance and catch](https://web.archive.org/web/20150203061524/http://engineering.linkedin.com/distributed-systems/log-what-every-software-engineer-should-know-about-real-time-datas-unifying#:~:text=can%20crash%20or%20go%20down%20for%20maintenance%20and%20catch) |
| ☐ | "The Log": why "log" and not "pub sub" | [guarantee very different things, and most](https://web.archive.org/web/20150203061524/http://engineering.linkedin.com/distributed-systems/log-what-every-software-engineer-should-know-about-real-time-datas-unifying#:~:text=guarantee%20very%20different%20things%2C%20and%20most) |
| ☐ | "The Log": posted 16 Dec 2013 | [Posted on 12/16/2013](https://web.archive.org/web/20150203061524/http://engineering.linkedin.com/distributed-systems/log-what-every-software-engineer-should-know-about-real-time-datas-unifying#:~:text=Posted%20on%2012%2F16%2F2013) |

Reviewer: ____  Date: ____  Notes:

## S3E06

**One front door for a thousand devices** · [draft](S3E06_Netflix_Zuul_API_Gateway_DRAFT.md)

**Source:** [Netflix, "Announcing Zuul"](https://netflixtechblog.com/announcing-zuul-edge-service-in-the-cloud-ab3af5be08ee), 12 Jun 2013

| ☐ | Claim in the draft | Find it |
|---|---|---|
| ☐ | Over 1,000 device types | [over 1,000 different device types and](https://netflixtechblog.com/announcing-zuul-edge-service-in-the-cloud-ab3af5be08ee#:~:text=over%201%2C000%20different%20device%20types%20and) |
| ☐ | Over 50,000 requests per second at peak | [50,000 requests per second during peak hours](https://netflixtechblog.com/announcing-zuul-edge-service-in-the-cloud-ab3af5be08ee#:~:text=50%2C000%20requests%20per%20second%20during%20peak%20hours) |
| ☐ | UI teams continuously push changes | [continuously push changes to server-side client](https://netflixtechblog.com/announcing-zuul-edge-service-in-the-cloud-ab3af5be08ee#:~:text=continuously%20push%20changes%20to%20server%2Dside%20client) |
| ☐ | Needs a robust edge service | [robust edge service that enables rapid development](https://netflixtechblog.com/announcing-zuul-edge-service-in-the-cloud-ab3af5be08ee#:~:text=robust%20edge%20service%20that%20enables%20rapid%20development) |
| ☐ | Filters have type, order, criteria, action | [Criteria: the conditions required in order](https://netflixtechblog.com/announcing-zuul-edge-service-in-the-cloud-ab3af5be08ee#:~:text=Criteria%3A%20the%20conditions%20required%20in%20order) |
| ☐ | Standard type PRE | [PRE filters execute before routing to](https://netflixtechblog.com/announcing-zuul-edge-service-in-the-cloud-ab3af5be08ee#:~:text=PRE%20filters%20execute%20before%20routing%20to) |
| ☐ | Standard type ROUTING | [ROUTING filters handle routing the request](https://netflixtechblog.com/announcing-zuul-edge-service-in-the-cloud-ab3af5be08ee#:~:text=ROUTING%20filters%20handle%20routing%20the%20request) |
| ☐ | Standard type POST | [POST filters execute after the request](https://netflixtechblog.com/announcing-zuul-edge-service-in-the-cloud-ab3af5be08ee#:~:text=POST%20filters%20execute%20after%20the%20request) |
| ☐ | Standard type ERROR | [ERROR filters execute when an error](https://netflixtechblog.com/announcing-zuul-edge-service-in-the-cloud-ab3af5be08ee#:~:text=ERROR%20filters%20execute%20when%20an%20error) |
| ☐ | Custom STATIC type | [STATIC type that generates a response](https://netflixtechblog.com/announcing-zuul-edge-service-in-the-cloud-ab3af5be08ee#:~:text=STATIC%20type%20that%20generates%20a%20response) |
| ☐ | Filters compiled into the running server | [dynamically compiled into the running server](https://netflixtechblog.com/announcing-zuul-edge-service-in-the-cloud-ab3af5be08ee#:~:text=dynamically%20compiled%20into%20the%20running%20server) |
| ☐ | Filters share state via RequestContext | [share state through a RequestContext which](https://netflixtechblog.com/announcing-zuul-edge-service-in-the-cloud-ab3af5be08ee#:~:text=share%20state%20through%20a%20RequestContext%20which) |
| ☐ | Uses list (section heading) | [How We Use Zuul](https://netflixtechblog.com/announcing-zuul-edge-service-in-the-cloud-ab3af5be08ee#:~:text=How%20We%20Use%20Zuul) |
| ☐ | Delay for a malfunctioning device | [delays requests from a malfunctioning device](https://netflixtechblog.com/announcing-zuul-edge-service-in-the-cloud-ab3af5be08ee#:~:text=delays%20requests%20from%20a%20malfunctioning%20device) |
| ☐ | SurgicalDebugFilter | [we call a “SurgicalDebugFilter”](https://netflixtechblog.com/announcing-zuul-edge-service-in-the-cloud-ab3af5be08ee#:~:text=we%20call%20a%20%E2%80%9CSurgicalDebugFilter%E2%80%9D) |
| ☐ | Stress testing a small cluster | [steadily increases the traffic routed to a small cluster](https://netflixtechblog.com/announcing-zuul-edge-service-in-the-cloud-ab3af5be08ee#:~:text=steadily%20increases%20the%20traffic%20routed%20to%20a%20small%20cluster) |
| ☐ | Hystrix wraps calls to origins | [Hystrix is used to wrap calls to our origins](https://netflixtechblog.com/announcing-zuul-edge-service-in-the-cloud-ab3af5be08ee#:~:text=Hystrix%20is%20used%20to%20wrap%20calls%20to%20our%20origins) |
| ☐ | Ribbon for outbound requests | [Ribbon is our client for all outbound requests](https://netflixtechblog.com/announcing-zuul-edge-service-in-the-cloud-ab3af5be08ee#:~:text=Ribbon%20is%20our%20client%20for%20all%20outbound%20requests) |
| ☐ | Turbine for real-time metrics | [Turbine aggregates fine-grained metrics in real-time](https://netflixtechblog.com/announcing-zuul-edge-service-in-the-cloud-ab3af5be08ee#:~:text=Turbine%20aggregates%20fine%2Dgrained%20metrics%20in%20real%2Dtime) |
| ☐ | Archaius for dynamic configuration | [Archaius handles configuration and gives the](https://netflixtechblog.com/announcing-zuul-edge-service-in-the-cloud-ab3af5be08ee#:~:text=Archaius%20handles%20configuration%20and%20gives%20the) |
| ☐ | Published 12 Jun 2013 | date at the top of the post |

Reviewer: ____  Date: ____  Notes:

## S3E07

**Find any tweet from ten seconds ago** · [draft](S3E07_Twitter_Earlybird_Search_Index_DRAFT.md)

**Source 1:** [Busch et al., "Earlybird", ICDE 2012 (PDF, University of Waterloo)](https://cs.uwaterloo.ca/~jimmylin/publications/Busch_etal_ICDE2012.pdf), 2012

| ☐ | Claim in the draft | Find it |
|---|---|---|
| ☐ | 100M+ active users (Fall 2011) | [over 100 million active users worldwide](https://cs.uwaterloo.ca/~jimmylin/publications/Busch_etal_ICDE2012.pdf#page=1) (page 1) |
| ☐ | 250M+ tweets a day | [over 250 million tweets per day](https://cs.uwaterloo.ca/~jimmylin/publications/Busch_etal_ICDE2012.pdf#page=1) (page 1) |
| ☐ | 2B+ queries a day | [over two billion queries a day](https://cs.uwaterloo.ca/~jimmylin/publications/Busch_etal_ICDE2012.pdf#page=1) (page 1) |
| ☐ | 50 ms average query latency | [average query latency of 50 ms](https://cs.uwaterloo.ca/~jimmylin/publications/Busch_etal_ICDE2012.pdf#page=1) (page 1) |
| ☐ | Searchable within 10 seconds | [searchable within 10 seconds after creation](https://cs.uwaterloo.ca/~jimmylin/publications/Busch_etal_ICDE2012.pdf#page=1) (page 1) |
| ☐ | Built on Lucene | [built on top of the open-source Lucene](https://cs.uwaterloo.ca/~jimmylin/publications/Busch_etal_ICDE2012.pdf#page=3) (page 3) |
| ☐ | Tweets hash partitioned across Earlybird servers | [tweets are hash partitioned across Earlybird](https://cs.uwaterloo.ca/~jimmylin/publications/Busch_etal_ICDE2012.pdf#page=3) (page 3) |
| ☐ | Blenders (front end) | [serve front-end “Blenders”](https://cs.uwaterloo.ca/~jimmylin/publications/Busch_etal_ICDE2012.pdf#page=3) (page 3) |
| ☐ | 12 index segments per instance | [each instance of Earlybird manages multiple index segments (currently](https://cs.uwaterloo.ca/~jimmylin/publications/Busch_etal_ICDE2012.pdf#page=4) (page 4) |
| ☐ | About 8.4M tweets per segment | [8.4 million tweets)](https://cs.uwaterloo.ca/~jimmylin/publications/Busch_etal_ICDE2012.pdf#page=4) (page 4) |
| ☐ | Single writer, multiple readers | [single-writer, multiple-reader concurrency model and the](https://cs.uwaterloo.ca/~jimmylin/publications/Busch_etal_ICDE2012.pdf#page=1) (page 1) |
| ☐ | Reverse chronological order | [reverse chronological order (initial implementation of](https://cs.uwaterloo.ca/~jimmylin/publications/Busch_etal_ICDE2012.pdf#page=2) (page 2) |

**Source 2:** [Twitter, "The Engineering Behind Twitter's New Search Experience" (archived copy)](https://web.archive.org/web/20231129130752/https://blog.twitter.com/engineering/en_us/a/2011/the-engineering-behind-twitter-s-new-search-experience), 31 May 2011

| ☐ | Claim in the draft | Find it |
|---|---|---|
| ☐ | Blog: Rails front end, MySQL back end before | [Ruby on Rails for the front-end and MySQL for](https://web.archive.org/web/20231129130752/https://blog.twitter.com/engineering/en_us/a/2011/the-engineering-behind-twitter-s-new-search-experience#:~:text=Ruby%20on%20Rails%20for%20the%20front%2Dend%20and%20MySQL%20for) |
| ☐ | Blog: 20 TPS / 200 QPS in 2008 | [In 2008, Twitter search handled an](https://web.archive.org/web/20231129130752/https://blog.twitter.com/engineering/en_us/a/2011/the-engineering-behind-twitter-s-new-search-experience#:~:text=In%202008%2C%20Twitter%20search%20handled%20an) |
| ☐ | Blog: 1,000 TPS / 12,000 QPS in October 2010 | [By October 2010, when we replaced MySQL with Earlybird](https://web.archive.org/web/20231129130752/https://blog.twitter.com/engineering/en_us/a/2011/the-engineering-behind-twitter-s-new-search-experience#:~:text=By%20October%202010%2C%20when%20we%20replaced%20MySQL%20with%20Earlybird) |
| ☐ | Blog: order of magnitude faster than MySQL, half the memory | [order of magnitude better performance than MySQL](https://web.archive.org/web/20231129130752/https://blog.twitter.com/engineering/en_us/a/2011/the-engineering-behind-twitter-s-new-search-experience#:~:text=order%20of%20magnitude%20better%20performance%20than%20MySQL) |
| ☐ | Blog: Blender, April 2011, 3x latency, 10x throughput | [In April 2011, we launched a replacement, called Blender](https://web.archive.org/web/20231129130752/https://blog.twitter.com/engineering/en_us/a/2011/the-engineering-behind-twitter-s-new-search-experience#:~:text=In%20April%202011%2C%20we%20launched%20a%20replacement%2C%20called%20Blender) |
| ☐ | Blog: 2,200 TPS, 18,000 QPS, 1.6B queries a day | [indexing an average of 2,200 TPS](https://web.archive.org/web/20231129130752/https://blog.twitter.com/engineering/en_us/a/2011/the-engineering-behind-twitter-s-new-search-experience#:~:text=indexing%20an%20average%20of%202%2C200%20TPS) |

Reviewer: ____  Date: ____  Notes:

## S3E10

**Capstone, "Design a notification system** · [draft](S3E10_Capstone_Notification_System_DRAFT.md)

**Source 1:** [Netflix, "Rapid Event Notification System"](https://netflixtechblog.com/rapid-event-notification-system-at-netflix-6deb1d2b57d1), 18 Feb 2022

| ☐ | Claim in the draft | Find it |
|---|---|---|
| ☐ | 220M+ members | [more than 220 million active members](https://netflixtechblog.com/rapid-event-notification-system-at-netflix-6deb1d2b57d1#:~:text=more%20than%20220%20million%20active%20members) |
| ☐ | ~150k events per second at peak | [about 150k events per second](https://netflixtechblog.com/rapid-event-notification-system-at-netflix-6deb1d2b57d1#:~:text=about%20150k%20events%20per%20second) |
| ☐ | Manhattan | [computation framework called Manhattan (you can](https://netflixtechblog.com/rapid-event-notification-system-at-netflix-6deb1d2b57d1#:~:text=computation%20framework%20called%20Manhattan%20%28you%20can) |
| ☐ | Priority-based SQS queues | [Amazon SQS queues that are populated by priority-based](https://netflixtechblog.com/rapid-event-notification-system-at-netflix-6deb1d2b57d1#:~:text=Amazon%20SQS%20queues%20that%20are%20populated%20by%20priority%2Dbased) |
| ☐ | Hybrid push and pull (heading) | [Hybrid Communication Model](https://netflixtechblog.com/rapid-event-notification-system-at-netflix-6deb1d2b57d1#:~:text=Hybrid%20Communication%20Model) |
| ☐ | Targeted delivery (heading) | [Targeted Delivery](https://netflixtechblog.com/rapid-event-notification-system-at-netflix-6deb1d2b57d1#:~:text=Targeted%20Delivery) |
| ☐ | Staleness filter | [staleness filter is applied as a](https://netflixtechblog.com/rapid-event-notification-system-at-netflix-6deb1d2b57d1#:~:text=staleness%20filter%20is%20applied%20as%20a) |
| ☐ | Online devices via Zuul's registry | [registry that is kept up-to-date by Zuul](https://netflixtechblog.com/rapid-event-notification-system-at-netflix-6deb1d2b57d1#:~:text=registry%20that%20is%20kept%20up%2Dto%2Ddate%20by%20Zuul) |
| ☐ | Scale-up more aggressive than scale-down | [scale-up policies are configured to be more aggressive](https://netflixtechblog.com/rapid-event-notification-system-at-netflix-6deb1d2b57d1#:~:text=scale%2Dup%20policies%20are%20configured%20to%20be%20more%20aggressive) |
| ☐ | De-duplication | [incoming events are deduplicated in RENO](https://netflixtechblog.com/rapid-event-notification-system-at-netflix-6deb1d2b57d1#:~:text=incoming%20events%20are%20deduplicated%20in%20RENO) |
| ☐ | Bulkheaded delivery to APNS and FCM | [Bulkheaded Delivery](https://netflixtechblog.com/rapid-event-notification-system-at-netflix-6deb1d2b57d1#:~:text=Bulkheaded%20Delivery) |
| ☐ | RENO post published 18 Feb 2022 | date at the top of the post |

**Source 2:** [Swiggy, "Kabootar" (archived copy)](https://web.archive.org/web/20230426183530/https://bytes.swiggy.com/kabootar-swiggys-communication-platform-e5a43cc25629?gi=88405f384d1a), 31 May 2017

| ☐ | Claim in the draft | Find it |
|---|---|---|
| ☐ | Swiggy: each team had its own logic | [communication engine was a decentralized system](https://web.archive.org/web/20230426183530/https://bytes.swiggy.com/kabootar-swiggys-communication-platform-e5a43cc25629?gi=88405f384d1a#:~:text=communication%20engine%20was%20a%20decentralized%20system) |
| ☐ | Swiggy: transactional and marketing, different priorities | [but with different priorities](https://web.archive.org/web/20230426183530/https://bytes.swiggy.com/kabootar-swiggys-communication-platform-e5a43cc25629?gi=88405f384d1a#:~:text=but%20with%20different%20priorities) |
| ☐ | Swiggy: fallback and retry was a must | [support for fallback and retry was must](https://web.archive.org/web/20230426183530/https://bytes.swiggy.com/kabootar-swiggys-communication-platform-e5a43cc25629?gi=88405f384d1a#:~:text=support%20for%20fallback%20and%20retry%20was%20must) |
| ☐ | Swiggy: RabbitMQ backbone | [through a RabbitMq backbone](https://web.archive.org/web/20230426183530/https://bytes.swiggy.com/kabootar-swiggys-communication-platform-e5a43cc25629?gi=88405f384d1a#:~:text=through%20a%20RabbitMq%20backbone) |
| ☐ | Swiggy: 8 microservices | [built out of 8 microservices with](https://web.archive.org/web/20230426183530/https://bytes.swiggy.com/kabootar-swiggys-communication-platform-e5a43cc25629?gi=88405f384d1a#:~:text=built%20out%20of%208%20microservices%20with) |
| ☐ | Swiggy: push (HTTP) and pull (queues) | [Push based(HTTP) and Pull based(Queues) integration](https://web.archive.org/web/20230426183530/https://bytes.swiggy.com/kabootar-swiggys-communication-platform-e5a43cc25629?gi=88405f384d1a#:~:text=Push%20based%28HTTP%29%20and%20Pull%20based%28Queues%29%20integration) |
| ☐ | Swiggy: router picks the gateway | [pushes it to the right gateway](https://web.archive.org/web/20230426183530/https://bytes.swiggy.com/kabootar-swiggys-communication-platform-e5a43cc25629?gi=88405f384d1a#:~:text=pushes%20it%20to%20the%20right%20gateway) |
| ☐ | Swiggy: Samay scheduler | [standalone system called Samay](https://web.archive.org/web/20230426183530/https://bytes.swiggy.com/kabootar-swiggys-communication-platform-e5a43cc25629?gi=88405f384d1a#:~:text=standalone%20system%20called%20Samay) |
| ☐ | Swiggy: built on Quartz | [quartz scheduling as the underlying technology](https://web.archive.org/web/20230426183530/https://bytes.swiggy.com/kabootar-swiggys-communication-platform-e5a43cc25629?gi=88405f384d1a#:~:text=quartz%20scheduling%20as%20the%20underlying%20technology) |
| ☐ | Swiggy: 1 million messages in 15 minutes | [1 million messages in a 15 minute window](https://web.archive.org/web/20230426183530/https://bytes.swiggy.com/kabootar-swiggys-communication-platform-e5a43cc25629?gi=88405f384d1a#:~:text=1%20million%20messages%20in%20a%2015%20minute%20window) |
| ☐ | Swiggy: 4-node m4.xlarge test | [4 node machine (m4.xlarge) with one](https://web.archive.org/web/20230426183530/https://bytes.swiggy.com/kabootar-swiggys-communication-platform-e5a43cc25629?gi=88405f384d1a#:~:text=4%20node%20machine%20%28m4.xlarge%29%20with%20one) |
| ☐ | Swiggy: published 31 May 2017 | date at the top of the post |

**Source 3:** [Razorpay, "How Razorpay's Notification Service Handles Increasing Load" (archived copy)](https://web.archive.org/web/20220517125154/https://engineering.razorpay.com/how-razorpays-notification-service-handles-increasing-load-f787623a490f?gi=388948a4b98d), 16 May 2022

| ☐ | Claim in the draft | Find it |
|---|---|---|
| ☐ | Razorpay: up to 2K TPS | [handle a load of up to 2K TPS](https://web.archive.org/web/20220517125154/https://engineering.razorpay.com/how-razorpays-notification-service-handles-increasing-load-f787623a490f?gi=388948a4b98d#:~:text=handle%20a%20load%20of%20up%20to%202K%20TPS) |
| ☐ | Razorpay: peak up to 1k TPS | [peak load of up to 1k TPS](https://web.archive.org/web/20220517125154/https://engineering.razorpay.com/how-razorpays-notification-service-handles-increasing-load-f787623a490f?gi=388948a4b98d#:~:text=peak%20load%20of%20up%20to%201k%20TPS) |
| ☐ | Razorpay: p99 ~2 s to ~4 s | [p99 increases from ~2 secs to](https://web.archive.org/web/20220517125154/https://engineering.razorpay.com/how-razorpays-notification-service-handles-increasing-load-f787623a490f?gi=388948a4b98d#:~:text=p99%20increases%20from%20~2%20secs%20to) |
| ☐ | Razorpay: festival, IPL and quarter-closing spikes | [World Cup, IPL etc](https://web.archive.org/web/20220517125154/https://engineering.razorpay.com/how-razorpays-notification-service-handles-increasing-load-f787623a490f?gi=388948a4b98d#:~:text=World%20Cup%2C%20IPL%20etc) |
| ☐ | Razorpay: database scaled 2x to 8x.large | [from 2x.large to 4x.large to 8x.large](https://web.archive.org/web/20220517125154/https://engineering.razorpay.com/how-razorpays-notification-service-handles-increasing-load-f787623a490f?gi=388948a4b98d#:~:text=from%202x.large%20to%204x.large%20to%208x.large) |
| ☐ | Razorpay: P0 exclusive queue | [P0: All the critical events with](https://web.archive.org/web/20220517125154/https://engineering.razorpay.com/how-razorpays-notification-service-handles-increasing-load-f787623a490f?gi=388948a4b98d#:~:text=P0%3A%20All%20the%20critical%20events%20with) |
| ☐ | Razorpay: P1 default queue | [P1: This is a default queue](https://web.archive.org/web/20220517125154/https://engineering.razorpay.com/how-razorpays-notification-service-handles-increasing-load-f787623a490f?gi=388948a4b98d#:~:text=P1%3A%20This%20is%20a%20default%20queue) |
| ☐ | Razorpay: P2 burst events | [P2: All burst events (very high](https://web.archive.org/web/20220517125154/https://engineering.razorpay.com/how-razorpays-notification-service-handles-increasing-load-f787623a490f?gi=388948a4b98d#:~:text=P2%3A%20All%20burst%20events%20%28very%20high) |
| ☐ | Razorpay: rate limiter for rogue events | [we introduced Rate Limiter to these](https://web.archive.org/web/20220517125154/https://engineering.razorpay.com/how-razorpays-notification-service-handles-increasing-load-f787623a490f?gi=388948a4b98d#:~:text=we%20introduced%20Rate%20Limiter%20to%20these) |
| ☐ | Razorpay: stream between workers and DB writes | [introduced a stream between DB writes and workers](https://web.archive.org/web/20220517125154/https://engineering.razorpay.com/how-razorpays-notification-service-handles-increasing-load-f787623a490f?gi=388948a4b98d#:~:text=introduced%20a%20stream%20between%20DB%20writes%20and%20workers) |
| ☐ | Razorpay: DB write rate stays constant | [number of messages written to the DB remains constant](https://web.archive.org/web/20220517125154/https://engineering.razorpay.com/how-razorpays-notification-service-handles-increasing-load-f787623a490f?gi=388948a4b98d#:~:text=number%20of%20messages%20written%20to%20the%20DB%20remains%20constant) |
| ☐ | Razorpay: lower a slow customer's priority | [say 5 mins, we decrease the priority](https://web.archive.org/web/20220517125154/https://engineering.razorpay.com/how-razorpays-notification-service-handles-increasing-load-f787623a490f?gi=388948a4b98d#:~:text=say%205%20mins%2C%20we%20decrease%20the%20priority) |
| ☐ | Razorpay: published 16 May 2022 | date at the top of the post |

Reviewer: ____  Date: ____  Notes:

## S4E06

**Building a feed for millions of followers** · [draft](S4E06_Yahoo_Feed_Fanout_Push_vs_Pull_DRAFT.md)

**Source:** [Silberstein et al., "Feeding Frenzy", SIGMOD 2010 (PDF, co-author's copy)](http://jeffterrace.com/docs/feeding-frenzy-sigmod10-web.pdf), 2010

| ☐ | Claim in the draft | Find it |
|---|---|---|
| ☐ | Push and pull definitions | [two strategies for managing events: •](http://jeffterrace.com/docs/feeding-frenzy-sigmod10-web.pdf#page=2) (page 2) |
| ☐ | Decision per producer/consumer pair by update rate vs view rate | [local decisions about each producer/consumer pair](http://jeffterrace.com/docs/feeding-frenzy-sigmod10-web.pdf#page=1) (page 1) |
| ☐ | Hybrid gives lowest system load (PNUTS) | [hybrid strategy results in the lowest system load](http://jeffterrace.com/docs/feeding-frenzy-sigmod10-web.pdf#page=1) (page 1) |
| ☐ | 4.6 million followers (March 2010) | [over 4.6 million followers (as of](http://jeffterrace.com/docs/feeding-frenzy-sigmod10-web.pdf#page=2) (page 2) |
| ☐ | Digg: tens of GB to 3 TB | [from tens of GB to 3 TB](http://jeffterrace.com/docs/feeding-frenzy-sigmod10-web.pdf#page=1) (page 1) |
| ☐ | Facebook "reportedly" mixes strategies | [Facebook, for example, reportedly employs different](http://jeffterrace.com/docs/feeding-frenzy-sigmod10-web.pdf#page=2) (page 2) |

Reviewer: ____  Date: ____  Notes:

## S5E08

**How do you know it's working?** · [draft](S5E08_Google_SRE_Monitoring_SLOs_DRAFT.md)

**Source 1:** [Google SRE book, ch. 4, "Service Level Objectives"](https://sre.google/sre-book/service-level-objectives/), 2016 book

| ☐ | Claim in the draft | Find it |
|---|---|---|
| ☐ | SLI definition | [An SLI is a service level indicator](https://sre.google/sre-book/service-level-objectives/#:~:text=An%20SLI%20is%20a%20service%20level%20indicator) |
| ☐ | SLO definition | [An SLO is a service level objective](https://sre.google/sre-book/service-level-objectives/#:~:text=An%20SLO%20is%20a%20service%20level%20objective) |
| ☐ | SLA definition | [SLAs are service level agreements: an](https://sre.google/sre-book/service-level-objectives/#:~:text=SLAs%20are%20service%20level%20agreements%3A%20an) |
| ☐ | SLA vs SLO test | [what happens if the SLOs aren’t met?"](https://sre.google/sre-book/service-level-objectives/#:~:text=what%20happens%20if%20the%20SLOs%20aren%E2%80%99t%20met%3F%22) |
| ☐ | 99.95% GCE availability | [three and a half nines”—99.95% availability](https://sre.google/sre-book/service-level-objectives/#:~:text=three%20and%20a%20half%20nines%E2%80%9D%E2%80%9499.95%25%20availability) |
| ☐ | 100 ms search latency example | [less than 100 milliseconds](https://sre.google/sre-book/service-level-objectives/#:~:text=less%20than%20100%20milliseconds) |
| ☐ | Distributions, not averages | [better thought of as distributions rather than averages](https://sre.google/sre-book/service-level-objectives/#:~:text=better%20thought%20of%20as%20distributions%20rather%20than%20averages) |
| ☐ | Too many indicators | [Choosing too many indicators makes it](https://sre.google/sre-book/service-level-objectives/#:~:text=Choosing%20too%20many%20indicators%20makes%20it) |
| ☐ | Chubby planned outage each quarter | [In any given quarter, if a true failure has](https://sre.google/sre-book/service-level-objectives/#:~:text=In%20any%20given%20quarter%2C%20if%20a%20true%20failure%20has) |

**Source 2:** [Google SRE book, ch. 6, "Monitoring Distributed Systems"](https://sre.google/sre-book/monitoring-distributed-systems/), 2016 book

| ☐ | Claim in the draft | Find it |
|---|---|---|
| ☐ | Four golden signals | [four golden signals of monitoring are latency](https://sre.google/sre-book/monitoring-distributed-systems/#:~:text=four%20golden%20signals%20of%20monitoring%20are%20latency) |
| ☐ | Error latency tracked separately | [latency of failed requests](https://sre.google/sre-book/monitoring-distributed-systems/#:~:text=latency%20of%20failed%20requests) |
| ☐ | Symptoms vs causes | [what’s broken, and why?](https://sre.google/sre-book/monitoring-distributed-systems/#:~:text=what%E2%80%99s%20broken%2C%20and%20why%3F) |
| ☐ | White-box definition | [Monitoring based on metrics exposed by the internals](https://sre.google/sre-book/monitoring-distributed-systems/#:~:text=Monitoring%20based%20on%20metrics%20exposed%20by%20the%20internals) |
| ☐ | Black-box definition | [Testing externally visible behavior as a](https://sre.google/sre-book/monitoring-distributed-systems/#:~:text=Testing%20externally%20visible%20behavior%20as%20a) |
| ☐ | Simple paging rules | [as simple, predictable, and reliable as possible](https://sre.google/sre-book/monitoring-distributed-systems/#:~:text=as%20simple%2C%20predictable%2C%20and%20reliable%20as%20possible) |

Reviewer: ____  Date: ____  Notes:

## S5E11

**Trust no network** · [draft](S5E11_Google_BeyondCorp_Zero_Trust_DRAFT.md)

**Source:** [Ward and Beyer, "BeyondCorp", ;login: (PDF, USENIX)](https://www.usenix.org/system/files/login/articles/login_dec14_02_ward.pdf), Dec 2014

| ☐ | Claim in the draft | Find it |
|---|---|---|
| ☐ | Perimeter critique | [uses firewalls to enforce perimeter security](https://www.usenix.org/system/files/login/articles/login_dec14_02_ward.pdf#page=1) (page 1) |
| ☐ | Breach gives easy access to the intranet | [when that perimeter is breached, an](https://www.usenix.org/system/files/login/articles/login_dec14_02_ward.pdf#page=1) (page 1) |
| ☐ | Internal network as dangerous as the Internet | [as fraught with danger as the public Internet](https://www.usenix.org/system/files/login/articles/login_dec14_02_ward.pdf#page=1) (page 1) |
| ☐ | Device inventory: managed devices | [BeyondCorp uses the concept of a “managed device,”](https://www.usenix.org/system/files/login/articles/login_dec14_02_ward.pdf#page=2) (page 2) |
| ☐ | Device certificates | [To receive a certificate, a device must be both](https://www.usenix.org/system/files/login/articles/login_dec14_02_ward.pdf#page=2) (page 2) |
| ☐ | User and group databases | [BeyondCorp also tracks and manages all users](https://www.usenix.org/system/files/login/articles/login_dec14_02_ward.pdf#page=2) (page 2) |
| ☐ | SSO system | [An externalized, single sign-on (SSO) system](https://www.usenix.org/system/files/login/articles/login_dec14_02_ward.pdf#page=2) (page 2) |
| ☐ | Unprivileged network | [BeyondCorp defines and deploys an unprivileged network](https://www.usenix.org/system/files/login/articles/login_dec14_02_ward.pdf#page=2) (page 2) |
| ☐ | 802.1x with RADIUS | [Google uses RADIUS servers to assign devices](https://www.usenix.org/system/files/login/articles/login_dec14_02_ward.pdf#page=3) (page 3) |
| ☐ | Internet-facing access proxy | [All enterprise applications at Google are exposed](https://www.usenix.org/system/files/login/articles/login_dec14_02_ward.pdf#page=3) (page 3) |
| ☐ | Public DNS | [All of Google’s enterprise applications are exposed externally and](https://www.usenix.org/system/files/login/articles/login_dec14_02_ward.pdf#page=3) (page 3) |
| ☐ | Trust inference | [The level of access given to a single user](https://www.usenix.org/system/files/login/articles/login_dec14_02_ward.pdf#page=3) (page 3) |
| ☐ | Access Control Engine, per request | [Control Engine within the access proxy provides service-level authorization](https://www.usenix.org/system/files/login/articles/login_dec14_02_ward.pdf#page=3) (page 3) |
| ☐ | Example check made on every request | [This authorization check is made on every request](https://www.usenix.org/system/files/login/articles/login_dec14_02_ward.pdf#page=4) (page 4) |
| ☐ | No VPN | [without the need for a traditional VPN](https://www.usenix.org/system/files/login/articles/login_dec14_02_ward.pdf#page=1) (page 1) |

Reviewer: ____  Date: ____  Notes:

## S5E12

**Capstone, "A payments system that never charges twice** · [draft](S5E12_Capstone_Payments_System_DRAFT.md)

**Source 1:** [Airbnb, "Avoiding double payments"](https://medium.com/airbnb-engineering/avoiding-double-payments-in-a-distributed-payments-system-2981f6b070bb), 16 Apr 2019

| ☐ | Claim in the draft | Find it |
|---|---|---|
| ☐ | SOA as a distributed transaction | [equivalent to executing a complex distributed transaction](https://medium.com/airbnb-engineering/avoiding-double-payments-in-a-distributed-payments-system-2981f6b070bb#:~:text=equivalent%20to%20executing%20a%20complex%20distributed%20transaction) |
| ☐ | Orpheus is a library | [general-purpose idempotency library, across multiple payments](https://medium.com/airbnb-engineering/avoiding-double-payments-in-a-distributed-payments-system-2981f6b070bb#:~:text=general%2Dpurpose%20idempotency%20library%2C%20across%20multiple%20payments) |
| ☐ | Sharded master database | [sharded master database (for consistency)](https://medium.com/airbnb-engineering/avoiding-double-payments-in-a-distributed-payments-system-2981f6b070bb#:~:text=sharded%20master%20database%20%28for%20consistency%29) |
| ☐ | Java lambdas | [using Java lambdas](https://medium.com/airbnb-engineering/avoiding-double-payments-in-a-distributed-payments-system-2981f6b070bb#:~:text=using%20Java%20lambdas) |
| ☐ | Three phases: Pre-RPC, RPC, Post-RPC | [three distinct phases: Pre-RPC, RPC, and](https://medium.com/airbnb-engineering/avoiding-double-payments-in-a-distributed-payments-system-2981f6b070bb#:~:text=three%20distinct%20phases%3A%20Pre%2DRPC%2C%20RPC%2C%20and) |
| ☐ | No network calls in Pre/Post-RPC | [No service interaction over networks in Pre and Post-RPC](https://medium.com/airbnb-engineering/avoiding-double-payments-in-a-distributed-payments-system-2981f6b070bb#:~:text=No%20service%20interaction%20over%20networks%20in%20Pre%20and%20Post%2DRPC) |
| ☐ | No database in the RPC phase | [No database interactions in the RPC phases](https://medium.com/airbnb-engineering/avoiding-double-payments-in-a-distributed-payments-system-2981f6b070bb#:~:text=No%20database%20interactions%20in%20the%20RPC%20phases) |
| ☐ | Lease with an expiration | [A lease comes with an expiration](https://medium.com/airbnb-engineering/avoiding-double-payments-in-a-distributed-payments-system-2981f6b070bb#:~:text=A%20lease%20comes%20with%20an%20expiration) |
| ☐ | Lease expiry higher than the RPC timeout | [higher lease expiration than the RPC timeout](https://medium.com/airbnb-engineering/avoiding-double-payments-in-a-distributed-payments-system-2981f6b070bb#:~:text=higher%20lease%20expiration%20than%20the%20RPC%20timeout) |
| ☐ | Retryable vs non-retryable | [classified as “](https://medium.com/airbnb-engineering/avoiding-double-payments-in-a-distributed-payments-system-2981f6b070bb#:~:text=classified%20as%20%E2%80%9C) |
| ☐ | Payload never mutated | [request payloads for each request remain the same](https://medium.com/airbnb-engineering/avoiding-double-payments-in-a-distributed-payments-system-2981f6b070bb#:~:text=request%20payloads%20for%20each%20request%20remain%20the%20same) |
| ☐ | Request-level vs entity-level keys | [request-level idempotency or entity-level idempotency based](https://medium.com/airbnb-engineering/avoiding-double-payments-in-a-distributed-payments-system-2981f6b070bb#:~:text=request%2Dlevel%20idempotency%20or%20entity%2Dlevel%20idempotency%20based) |
| ☐ | Airbnb published 16 Apr 2019 | date at the top of the post |

**Source 2:** [Stripe, "Designing robust and predictable APIs with idempotency"](https://stripe.com/blog/idempotency), 22 Feb 2017

| ☐ | Claim in the draft | Find it |
|---|---|---|
| ☐ | Stripe: idempotency keys | [This is where idempotency keys come into play](https://stripe.com/blog/idempotency#:~:text=This%20is%20where%20idempotency%20keys%20come%20into%20play) |
| ☐ | Stripe published 22 Feb 2017 | date at the top of the post |

**Source 3:** [NPCI circular OC 215 (scanned PDF, archived copy)](https://web.archive.org/web/20250914050013/https://www.npci.org.in/PDF/npci/upi/circular/2025/UPI-OC-No-215-FY-2025-26-Streamlining-the-initiation-of-Check-Transaction-in-UPI-and-misuse-of-APIs.pdf), 26 Apr 2025

| ☐ | Claim in the draft | Find it |
|---|---|---|
| ☐ | Why it was issued: too many "Check Transaction Status" calls, repeatedly, at very high TPS | page 1, first paragraph |
| ☐ | First status check after 90 seconds; 45 to 60 seconds once the timers change | page 1, point 3 |
| ☐ | At most 3 status checks, preferably within 2 hours | page 1, point 4 |
| ☐ | No batch processing of non-financial APIs | page 1, point 2 |
| ☐ | On an Annexure 1 error: treat as failed, stop checking | page 1, point 6 |
| ☐ | NPCI may add rate limiters | page 1, point 9 |
| ☐ | Annexure 1 lists connection timeout, HTTP 429, and success/failure confirmation | page 3, items 1, 12, 15 |

**Source 4:** [NPCI circular OC 214 (scanned PDF, archived copy)](https://web.archive.org/web/20250915195259/https://www.npci.org.in/PDF/npci/upi/circular/2025/UPI-OC-No-214-FY-2025-26-Reduction-in-response-time-of-UPI-Transaction.pdf), 26 Apr 2025

| ☐ | Claim in the draft | Find it |
|---|---|---|
| ☐ | Request Pay / Response Pay: 30 s to 15 s | page 1, table row 1 |
| ☐ | Check Transaction Status and Reversal: 30 s to 10 s | page 1, table rows 2 and 3 |
| ☐ | In force from 16 June 2025 | page 1, last paragraph |

**Source 5:** [NPCI circular OC 215A (scanned PDF, archived copy)](https://web.archive.org/web/20250603030811/https://www.npci.org.in/PDF/npci/upi/circular/2025/UPI-OC-No-215-A-FY-2025-26-Guidelines-on-usage-of-UPI-APIs.pdf), 21 May 2025

| ☐ | Claim in the draft | Find it |
|---|---|---|
| ☐ | Balance enquiry: 50 per app per customer per day | page 1, table row 1 |
| ☐ | Autopay: 1 attempt and 3 retries per mandate | page 2, table row 5 |
| ☐ | Peak hours 10:00 to 13:00 and 17:00 to 21:30 | page 4, point 3 |
| ☐ | PSP systems are not a pass-through for back-end generated calls | page 4, point 2 |

Reviewer: ____  Date: ____  Notes:

## S6E05

**Remember every change, not just the latest** · [draft](S6E05_Netflix_Downloads_Event_Sourcing_DRAFT.md)

**Source 1:** [Netflix, "Scaling Event Sourcing", Episode 1](https://netflixtechblog.com/scaling-event-sourcing-for-netflix-downloads-episode-1-6bc1595c5595), 11 Sep 2017

| ☐ | Claim in the draft | Find it |
|---|---|---|
| ☐ | Early 2016: what would it take? | [Early in 2016, several Netflix teams were asked](https://netflixtechblog.com/scaling-event-sourcing-for-netflix-downloads-episode-1-6bc1595c5595#:~:text=Early%20in%202016%2C%20several%20Netflix%20teams%20were%20asked) |
| ☐ | Launched late November 2016, nine months later | [In late November 2016, nine short months](https://netflixtechblog.com/scaling-event-sourcing-for-netflix-downloads-episode-1-6bc1595c5595#:~:text=In%20late%20November%202016%2C%20nine%20short%20months) |
| ☐ | All members worldwide at the same time | [launched simultaneously to all Netflix members around the world](https://netflixtechblog.com/scaling-event-sourcing-for-netflix-downloads-episode-1-6bc1595c5595#:~:text=launched%20simultaneously%20to%20all%20Netflix%20members%20around%20the%20world) |
| ☐ | Stateless to stateful | [needed to be stateful, when all of our existing](https://netflixtechblog.com/scaling-event-sourcing-for-netflix-downloads-episode-1-6bc1595c5595#:~:text=needed%20to%20be%20stateful%2C%20when%20all%20of%20our%20existing) |
| ☐ | No fallbacks for licensing | [If licensing goes down, there is no playback](https://netflixtechblog.com/scaling-event-sourcing-for-netflix-downloads-episode-1-6bc1595c5595#:~:text=If%20licensing%20goes%20down%2C%20there%20is%20no%20playback) |
| ☐ | Maze of restrictions (heading) | [A Maze of Restrictions](https://netflixtechblog.com/scaling-event-sourcing-for-netflix-downloads-episode-1-6bc1595c5595#:~:text=A%20Maze%20of%20Restrictions) |
| ☐ | Episode 1 published 11 Sep 2017 | date at the top of the post |

**Source 2:** [Netflix, "Scaling Event Sourcing", Episode 2](https://netflixtechblog.com/scaling-event-sourcing-for-netflix-downloads-episode-2-ce1b54d46eec), 18 Sep 2017

| ☐ | Claim in the draft | Find it |
|---|---|---|
| ☐ | Event Sourcing definition | [In short, Event Sourcing is an architectural pattern](https://netflixtechblog.com/scaling-event-sourcing-for-netflix-downloads-episode-2-ce1b54d46eec#:~:text=In%20short%2C%20Event%20Sourcing%20is%20an%20architectural%20pattern) |
| ☐ | Commands, events and aggregates | [three different service layers: commands, events](https://netflixtechblog.com/scaling-event-sourcing-for-netflix-downloads-episode-2-ce1b54d46eec#:~:text=three%20different%20service%20layers%3A%20commands%2C%20events) |
| ☐ | Replay to any point in time | [ability to replay events to any point in time](https://netflixtechblog.com/scaling-event-sourcing-for-netflix-downloads-episode-2-ce1b54d46eec#:~:text=ability%20to%20replay%20events%20to%20any%20point%20in%20time) |
| ☐ | Episode 2 published 18 Sep 2017 | date at the top of the post |

Reviewer: ____  Date: ____  Notes:

## S6E06

**What if a whole region goes dark?** · [draft](S6E06_Netflix_Active_Active_Multi_Region_DRAFT.md)

**Source 1:** [Netflix, "Active-Active" (Medium repost)](https://netflixtechblog.com/active-active-for-multi-regional-resiliency-c47719f6685b), repost

| ☐ | Claim in the draft | Find it |
|---|---|---|
| ☐ | 99.99% availability goal | [internal availability goals are 99.99% —](https://netflixtechblog.com/active-active-for-multi-regional-resiliency-c47719f6685b#:~:text=internal%20availability%20goals%20are%2099.99%25%20%E2%80%94) |
| ☐ | US-East-1 (Virginia) and US-West-2 (Oregon) | [US-East-1 in Virginia and US-West-2 in Oregon](https://netflixtechblog.com/active-active-for-multi-regional-resiliency-c47719f6685b#:~:text=US%2DEast%2D1%20in%20Virginia%20and%20US%2DWest%2D2%20in%20Oregon) |
| ☐ | "Several requirements" (the draft counts four) | [several requirements must be satisfied](https://netflixtechblog.com/active-active-for-multi-regional-resiliency-c47719f6685b#:~:text=several%20requirements%20must%20be%20satisfied) |
| ☐ | Rule: stateless | [Services must be stateless — all](https://netflixtechblog.com/active-active-for-multi-regional-resiliency-c47719f6685b#:~:text=Services%20must%20be%20stateless%20%E2%80%94%20all) |
| ☐ | Rule: local resources in-Region | [They must access any resource locally in-Region](https://netflixtechblog.com/active-active-for-multi-regional-resiliency-c47719f6685b#:~:text=They%20must%20access%20any%20resource%20locally%20in%2DRegion) |
| ☐ | Rule: no cross-regional calls; async replication | [there should not be any cross-regional calls](https://netflixtechblog.com/active-active-for-multi-regional-resiliency-c47719f6685b#:~:text=there%20should%20not%20be%20any%20cross%2Dregional%20calls) |
| ☐ | 50/50 geo-DNS split | [rough split of 50/50%](https://netflixtechblog.com/active-active-for-multi-regional-resiliency-c47719f6685b#:~:text=rough%20split%20of%2050%2F50%25) |
| ☐ | UltraDNS + Route53, Denominator | [combination of UltraDNS and Route53 entries](https://netflixtechblog.com/active-active-for-multi-regional-resiliency-c47719f6685b#:~:text=combination%20of%20UltraDNS%20and%20Route53%20entries) |
| ☐ | Zuul fronts all edge services | [All of Netflix Edge services are fronted with the](https://netflixtechblog.com/active-active-for-multi-regional-resiliency-c47719f6685b#:~:text=All%20of%20Netflix%20Edge%20services%20are%20fronted%20with%20the) |
| ☐ | 1M records written, read 500 ms later | [wrote 1 million records in one region](https://netflixtechblog.com/active-active-for-multi-regional-resiliency-c47719f6685b#:~:text=wrote%201%20million%20records%20in%20one%20region) |
| ☐ | EvCache invalidation via SQS | [via SQS) to invalidate the corresponding](https://netflixtechblog.com/active-active-for-multi-regional-resiliency-c47719f6685b#:~:text=via%20SQS%29%20to%20invalidate%20the%20corresponding) |
| ☐ | Chaos Gorilla takes out a zone | [It takes out a whole Availability Zone](https://netflixtechblog.com/active-active-for-multi-regional-resiliency-c47719f6685b#:~:text=It%20takes%20out%20a%20whole%20Availability%20Zone) |
| ☐ | Split-brain severs regions | [severed the connectivity between Regions](https://netflixtechblog.com/active-active-for-multi-regional-resiliency-c47719f6685b#:~:text=severed%20the%20connectivity%20between%20Regions) |
| ☐ | Chaos Kong: 24+ hours in the west | [over 24 hours, and then gradually](https://netflixtechblog.com/active-active-for-multi-regional-resiliency-c47719f6685b#:~:text=over%2024%20hours%2C%20and%20then%20gradually) |
| ☐ | Real-life failover (heading) | [Real-life failover](https://netflixtechblog.com/active-active-for-multi-regional-resiliency-c47719f6685b#:~:text=Real%2Dlife%20failover) |
| ☐ | Environments two to four (2012) | [from two to four: Test and](https://netflixtechblog.com/active-active-for-multi-regional-resiliency-c47719f6685b#:~:text=from%20two%20to%20four%3A%20Test%20and) |
| ☐ | Environments to six | [increased deployment environments to six —](https://netflixtechblog.com/active-active-for-multi-regional-resiliency-c47719f6685b#:~:text=increased%20deployment%20environments%20to%20six%20%E2%80%94) |
| ☐ | Next steps (heading) | [Next steps in availability](https://netflixtechblog.com/active-active-for-multi-regional-resiliency-c47719f6685b#:~:text=Next%20steps%20in%20availability) |
| ☐ | Zuul opened in June 2013 (dates the post) | [opened this component to the community in June 2013](https://netflixtechblog.com/active-active-for-multi-regional-resiliency-c47719f6685b#:~:text=opened%20this%20component%20to%20the%20community%20in%20June%202013) |

**Source 2:** [Netflix, "Active-Active" (archived original, shows the date)](https://web.archive.org/web/20140101202919/http://techblog.netflix.com/2013/12/active-active-for-multi-regional.html), 2 Dec 2013

| ☐ | Claim in the draft | Find it |
|---|---|---|
| ☐ | Published Monday, December 2, 2013 (archived original) | [December 2, 2013](https://web.archive.org/web/20140101202919/http://techblog.netflix.com/2013/12/active-active-for-multi-regional.html#:~:text=December%202%2C%202013) |

Reviewer: ____  Date: ____  Notes:

## S6E08

**Do you really need microservices?** · [draft](S6E08_Shopify_Modular_Monolith_vs_Microservices_DRAFT.md)

**Source 1:** [Shopify, "Deconstructing the Monolith"](https://shopify.engineering/deconstructing-monolith-designing-software-maximizes-developer-productivity), 21 Feb 2019

| ☐ | Claim in the draft | Find it |
|---|---|---|
| ☐ | Over a decade, more than a thousand developers | [over a decade by more than a thousand developers](https://shopify.engineering/deconstructing-monolith-designing-software-maximizes-developer-productivity#:~:text=over%20a%20decade%20by%20more%20than%20a%20thousand%20developers) |
| ☐ | Outgrown in 2016 | [This occurred at Shopify in 2016](https://shopify.engineering/deconstructing-monolith-designing-software-maximizes-developer-productivity#:~:text=This%20occurred%20at%20Shopify%20in%202016) |
| ☐ | Onboarding burden | [the amount of information they needed to take in](https://shopify.engineering/deconstructing-monolith-designing-software-maximizes-developer-productivity#:~:text=the%20amount%20of%20information%20they%20needed%20to%20take%20in) |
| ☐ | Microservices cost: network latency and reliability | [crossing the network, which adds latency](https://shopify.engineering/deconstructing-monolith-designing-software-maximizes-developer-productivity#:~:text=crossing%20the%20network%2C%20which%20adds%20latency) |
| ☐ | Modular monolith definition | [A modular monolith is a system where all of](https://shopify.engineering/deconstructing-monolith-designing-software-maximizes-developer-productivity#:~:text=A%20modular%20monolith%20is%20a%20system%20where%20all%20of) |
| ☐ | Survey of developers | [a survey was sent out to all the developers](https://shopify.engineering/deconstructing-monolith-designing-software-maximizes-developer-productivity#:~:text=a%20survey%20was%20sent%20out%20to%20all%20the%20developers) |
| ☐ | Team formed early 2017 | [In early 2017, a small but mighty team](https://shopify.engineering/deconstructing-monolith-designing-software-maximizes-developer-productivity#:~:text=In%20early%202017%2C%20a%20small%20but%20mighty%20team) |
| ☐ | Around 6,000 classes labelled by hand | [around 6000 in total) in a](https://shopify.engineering/deconstructing-monolith-designing-software-maximizes-developer-productivity#:~:text=around%206000%20in%20total%29%20in%20a) |
| ☐ | Shopify published 21 Feb 2019 | date at the top of the post |

**Source 2:** [Envoy docs, "What is Envoy"](https://www.envoyproxy.io/docs/envoy/latest/intro/what_is_envoy), undated

| ☐ | Claim in the draft | Find it |
|---|---|---|
| ☐ | Envoy: out-of-process architecture | [Out of process architecture: Envoy is](https://www.envoyproxy.io/docs/envoy/latest/intro/what_is_envoy#:~:text=Out%20of%20process%20architecture%3A%20Envoy%20is) |
| ☐ | Envoy: L3/L4 filter architecture | [L3/L4 filter architecture: At its core](https://www.envoyproxy.io/docs/envoy/latest/intro/what_is_envoy#:~:text=L3%2FL4%20filter%20architecture%3A%20At%20its%20core) |
| ☐ | Envoy: first-class HTTP/2 | [First class HTTP/2 support: When operating](https://www.envoyproxy.io/docs/envoy/latest/intro/what_is_envoy#:~:text=First%20class%20HTTP%2F2%20support%3A%20When%20operating) |

**Source 3:** [Prime Video Tech, "Scaling up the … monitoring service" (archived copy)](https://web.archive.org/web/20230323220106/https://www.primevideotech.com/video-streaming/scaling-up-the-prime-video-audio-video-monitoring-service-and-reducing-costs-by-90), 22 Mar 2023

| ☐ | Claim in the draft | Find it |
|---|---|---|
| ☐ | Prime Video: serverless first version | [distributed system using serverless components (for](https://web.archive.org/web/20230323220106/https://www.primevideotech.com/video-streaming/scaling-up-the-prime-video-audio-video-monitoring-service-and-reducing-costs-by-90#:~:text=distributed%20system%20using%20serverless%20components%20%28for) |
| ☐ | Prime Video: hard limit at about 5% of expected load | [around 5% of the expected load](https://web.archive.org/web/20230323220106/https://www.primevideotech.com/video-streaming/scaling-up-the-prime-video-audio-video-monitoring-service-and-reducing-costs-by-90#:~:text=around%205%25%20of%20the%20expected%20load) |
| ☐ | Prime Video: multiple state transitions per second | [multiple state transitions for every second](https://web.archive.org/web/20230323220106/https://www.primevideotech.com/video-streaming/scaling-up-the-prime-video-audio-video-monitoring-service-and-reducing-costs-by-90#:~:text=multiple%20state%20transitions%20for%20every%20second) |
| ☐ | Prime Video: Step Functions charges per transition | [charges users per state transition](https://web.archive.org/web/20230323220106/https://www.primevideotech.com/video-streaming/scaling-up-the-prime-video-audio-video-monitoring-service-and-reducing-costs-by-90#:~:text=charges%20users%20per%20state%20transition) |
| ☐ | Prime Video: expensive S3 Tier-1 calls | [high number of Tier-1 calls to](https://web.archive.org/web/20230323220106/https://www.primevideotech.com/video-streaming/scaling-up-the-prime-video-audio-video-monitoring-service-and-reducing-costs-by-90#:~:text=high%20number%20of%20Tier%2D1%20calls%20to) |
| ☐ | Prime Video: packed into a single process | [packed all of the components into a single process](https://web.archive.org/web/20230323220106/https://www.primevideotech.com/video-streaming/scaling-up-the-prime-video-audio-video-monitoring-service-and-reducing-costs-by-90#:~:text=packed%20all%20of%20the%20components%20into%20a%20single%20process) |
| ☐ | Prime Video: over 90% cheaper | [reduced our infrastructure cost by over 90%](https://web.archive.org/web/20230323220106/https://www.primevideotech.com/video-streaming/scaling-up-the-prime-video-audio-video-monitoring-service-and-reducing-costs-by-90#:~:text=reduced%20our%20infrastructure%20cost%20by%20over%2090%25) |
| ☐ | Prime Video: detectors only scale vertically | [only scale vertically because they all](https://web.archive.org/web/20230323220106/https://www.primevideotech.com/video-streaming/scaling-up-the-prime-video-audio-video-monitoring-service-and-reducing-costs-by-90#:~:text=only%20scale%20vertically%20because%20they%20all) |
| ☐ | Prime Video: case-by-case | [case-by-case basis](https://web.archive.org/web/20230323220106/https://www.primevideotech.com/video-streaming/scaling-up-the-prime-video-audio-video-monitoring-service-and-reducing-costs-by-90#:~:text=case%2Dby%2Dcase%20basis) |
| ☐ | Prime Video: published 22 Mar 2023 | date at the top of the post |

Reviewer: ____  Date: ____  Notes:

## S6E09

**Process it tonight, or process it now?** · [draft](S6E09_LinkedIn_Batch_vs_Stream_Processing_DRAFT.md)

**Source:** [Jay Kreps, "Questioning the Lambda Architecture"](https://www.oreilly.com/radar/questioning-the-lambda-architecture/), 2 Jul 2014

| ☐ | Claim in the draft | Find it |
|---|---|---|
| ☐ | Lambda definition | [The Lambda Architecture is an approach to building stream](https://www.oreilly.com/radar/questioning-the-lambda-architecture/#:~:text=The%20Lambda%20Architecture%20is%20an%20approach%20to%20building%20stream) |
| ☐ | Immutable input fed to batch and stream | [immutable sequence of records is captured](https://www.oreilly.com/radar/questioning-the-lambda-architecture/#:~:text=immutable%20sequence%20of%20records%20is%20captured) |
| ☐ | Good: input kept unchanged | [emphasizes retaining the input data unchanged](https://www.oreilly.com/radar/questioning-the-lambda-architecture/#:~:text=emphasizes%20retaining%20the%20input%20data%20unchanged) |
| ☐ | Good: highlights reprocessing | [highlights the problem of reprocessing data](https://www.oreilly.com/radar/questioning-the-lambda-architecture/#:~:text=highlights%20the%20problem%20of%20reprocessing%20data) |
| ☐ | Bad: same result in two systems | [maintaining code that needs to produce the same result](https://www.oreilly.com/radar/questioning-the-lambda-architecture/#:~:text=maintaining%20code%20that%20needs%20to%20produce%20the%20same%20result) |
| ☐ | Rejects "inherently lossy" | [real-time processing is inherently approximate, less](https://www.oreilly.com/radar/questioning-the-lambda-architecture/#:~:text=real%2Dtime%20processing%20is%20inherently%20approximate%2C%20less) |
| ☐ | Rejects "beats CAP" | [The CAP theorem, sadly, remains intact](https://www.oreilly.com/radar/questioning-the-lambda-architecture/#:~:text=The%20CAP%20theorem%2C%20sadly%2C%20remains%20intact) |
| ☐ | Kappa | [could call this the Kappa Architecture](https://www.oreilly.com/radar/questioning-the-lambda-architecture/#:~:text=could%20call%20this%20the%20Kappa%20Architecture) |
| ☐ | 30 days of retention to reprocess 30 days | [reprocess up to 30 days of data](https://www.oreilly.com/radar/questioning-the-lambda-architecture/#:~:text=reprocess%20up%20to%2030%20days%20of%20data) |
| ☐ | Kafka and Samza at LinkedIn | [using Kafka and Samza, I often](https://www.oreilly.com/radar/questioning-the-lambda-architecture/#:~:text=using%20Kafka%20and%20Samza%2C%20I%20often) |
| ☐ | Offsets | [maintains an “offset,” which is the](https://www.oreilly.com/radar/questioning-the-lambda-architecture/#:~:text=maintains%20an%20%E2%80%9Coffset%2C%E2%80%9D%20which%20is%20the) |
| ☐ | Output can still go to HDFS | [doesn’t mean your data can’t go to HDFS](https://www.oreilly.com/radar/questioning-the-lambda-architecture/#:~:text=doesn%E2%80%99t%20mean%20your%20data%20can%E2%80%99t%20go%20to%20HDFS) |
| ☐ | More than a petabyte of Kafka storage online | [more than a petabyte of Kafka storage online](https://www.oreilly.com/radar/questioning-the-lambda-architecture/#:~:text=more%20than%20a%20petabyte%20of%20Kafka%20storage%20online) |
| ☐ | Published 2 Jul 2014 | date at the top of the post |

Reviewer: ____  Date: ____  Notes:

---

## The three that follow

- **S6E10** (capstone, a global system) uses S6E06 and S6E07. S6E07 is already verified, so S6E10 is ready once S6E06 is.
- **S7E05** (design a payments flow) uses S5E12's sources and Uber's post from S5E07 (verified). It's ready once S5E12 is.
- **S7E06** (what every company gave up) compiles earlier episodes. The plan says to wait until more are published.

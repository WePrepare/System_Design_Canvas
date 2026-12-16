import { emptyDesign, type Design } from "../src/index";

/**
 * Hand-built eval set for AC-8.3 (rule probe precision >= 0.80 against a reviewer's critique list).
 *
 * `expected` is the list of rule ids a senior reviewer would raise on that design. It was written from
 * reading each design, BEFORE running the rules, and is kept free of the rules' own vocabulary: several
 * designs say things in ordinary student words ("standby", "celebrities", "fail over") on purpose.
 *
 * STATUS: written by an AI assistant, not a human expert. AC-8.3 is only met once a human reviewer
 * has checked or replaced every `expected` list (see README "Eval").
 */

type N = { id: string; type: string; label?: string; replicas?: number };
type S = Partial<Design["sections"]>;
function D(nodes: N[], edges: Array<[string, string, boolean?]>, sections: S = {}): Design {
  const d = emptyDesign();
  d.nodes = nodes.map((n) => ({ id: n.id, type: n.type, label: n.label ?? n.id, replicas: n.replicas }));
  d.edges = edges.map(([from, to, async], i) => ({ id: `e${i}`, from, to, async }));
  d.sections = { ...d.sections, ...sections };
  return d;
}

export interface EvalCase {
  id: string;
  quality: "good" | "mediocre" | "bad";
  problem: string;
  design: Design;
  /** Rule ids a human reviewer would raise. */
  expected: string[];
}

const P = {
  url: "Design a URL shortener. Create short links and redirect.",
  chat: "Design a chat application with 1:1 messages, presence and file attachments",
  feed: "Design a news feed with followers and a timeline",
  video: "Design a video upload and streaming service",
  pay: "Design a payment processing service with an external payment provider",
  rl: "Design a rate limiter",
  notif: "Design a notification service (push, SMS, email)",
  ticket: "Design a ticket booking system",
  search: "Design search autocomplete",
};
const C = { id: "c", type: "client", label: "Client" };
const MON = { id: "mon", type: "metrics_monitoring", label: "Prometheus + alerts" };

export const CASES: EvalCase[] = [
  /* ------------------------------------------------------------------ good */
  {
    id: "good-url-shortener",
    quality: "good",
    problem: P.url,
    expected: [],
    design: D(
      [C, { id: "lb", type: "load_balancer", label: "LB", replicas: 2 }, { id: "gw", type: "api_gateway", label: "Gateway", replicas: 2 }, { id: "svc", type: "app_service", label: "Shortener", replicas: 4 }, { id: "idg", type: "id_generator", label: "Counter service" }, { id: "cache", type: "cache", label: "Redis", replicas: 2 }, { id: "db", type: "nosql_db", label: "Cassandra sharded by code", replicas: 3 }, MON],
      [["c", "lb"], ["lb", "gw"], ["gw", "svc"], ["svc", "idg"], ["svc", "cache"], ["svc", "db"], ["svc", "mon"]],
      {
        requirements: "Shorten URLs, redirect, optional custom alias, 100M new links a day, links live 5 years. Analytics out of scope.",
        estimation: "100M/day / 86400 = 1157 writes per second\n100M x 500 bytes = 50 GB per day\n50 GB x 365 x 5 = 91 TB over five years",
        api: "POST /v1/links {url, alias?} -> {code}\nGET /{code} -> 302",
        dataModel: "links(code PK, long_url, created_at, owner)",
        tradeoffs: "Chose Cassandra instead of Postgres: gave up joins and transactions to get horizontal writes.",
        notes: "Read-heavy, about 100:1. Writes need an API key; reads are public. Rate limit per key with a token bucket at the gateway. Codes come from a counter service handing out ranges, base62 encoded. Cache entries are evicted LRU and invalidated when a link is deleted; TTL one hour. Eventual consistency is fine for redirects. A viral link is a hot key, so we cache it at the edge too. Unused links expire after 5 years. Nightly snapshots shipped to another region. Load balancer health checks every 5s. Alerts on p99 latency and error rate.",
      },
    ),
  },
  {
    id: "good-chat",
    quality: "good",
    problem: P.chat,
    expected: [],
    design: D(
      [C, { id: "cdn", type: "cdn", label: "CDN" }, { id: "obj", type: "object_store", label: "S3" }, { id: "lb", type: "load_balancer", label: "LB", replicas: 2 }, { id: "ws", type: "websocket_gateway", label: "WS gateway", replicas: 4 }, { id: "svc", type: "app_service", label: "Chat service", replicas: 4 }, { id: "q", type: "message_queue", label: "Kafka" }, { id: "w", type: "worker", label: "Delivery workers", replicas: 4 }, { id: "db", type: "nosql_db", label: "Cassandra partitioned by conversation_id", replicas: 3 }, { id: "cache", type: "cache", label: "Redis presence" }, MON],
      [["c", "cdn"], ["cdn", "obj"], ["c", "lb"], ["lb", "ws"], ["ws", "svc"], ["svc", "q", true], ["q", "w"], ["w", "db"], ["svc", "cache"], ["svc", "db"], ["svc", "obj"], ["svc", "mon"]],
      {
        requirements: "1:1 and group chat, delivery receipts, attachments up to 25 MB. Group size up to 5000.",
        estimation: "50M x 40 = 2B messages per day\n2B / 86400 = 23k messages per second\n2B x 200 bytes = 400 GB per day",
        api: "POST /v1/messages {conversation, body}\nGET /v1/conversations/{id}/messages?before=",
        dataModel: "messages(conversation_id, ts, sender, body) partition key conversation_id",
        tradeoffs: "At-least-once instead of exactly-once: duplicates are possible but far cheaper.",
        notes: "JWT on every connection. Rate limit per user at the gateway. Clients dedupe on message id so processing is idempotent. Failed deliveries retry with backoff and land in a dead-letter queue after five tries. Eventual consistency for history; ordering comes from the partition. Huge group chats are hot partitions, so we split them. Presence keys expire after 30s (TTL). Attachments go to the object store behind the CDN. Messages older than two years move to cold storage. Daily snapshots with a cross-region copy. Health checks on every gateway.",
      },
    ),
  },
  {
    id: "good-payments",
    quality: "good",
    problem: P.pay,
    expected: [],
    design: D(
      [C, { id: "gw", type: "api_gateway", label: "Gateway", replicas: 2 }, { id: "rl", type: "rate_limiter", label: "Limiter" }, { id: "svc", type: "app_service", label: "Payment service", replicas: 3 }, { id: "db", type: "sql_db", label: "Postgres primary + 2 replicas", replicas: 3 }, { id: "q", type: "message_queue", label: "Retry queue" }, { id: "w", type: "worker", label: "Retry workers", replicas: 2 }, { id: "ext", type: "external_service", label: "Payment provider" }, MON],
      [["c", "gw"], ["gw", "rl"], ["gw", "svc"], ["svc", "db"], ["svc", "ext"], ["svc", "q", true], ["q", "w"], ["w", "ext"], ["svc", "mon"]],
      {
        requirements: "Charge a card, refund, query status. 5M payments a day. Fraud checks are out of scope.",
        estimation: "5M / 86400 = 58 QPS\n58 QPS x 3 peak factor = 174 QPS",
        api: "POST /v1/payments {amount, token} with Idempotency-Key\nGET /v1/payments/{id}",
        dataModel: "ledger(id PK, account, amount, state, created_at)",
        tradeoffs: "Chose Postgres instead of NoSQL: we need ACID, and give up easy horizontal writes.",
        notes: "Every request carries an idempotency key; duplicates return the stored result. The provider call has a 3s timeout, retries with backoff, and a circuit breaker falls back to queued retry. Failed jobs go to a dead-letter queue. OAuth2 tokens, mTLS between services. Rate limit per merchant. Synchronous replicas, strong consistency for ledger writes. Point-in-time recovery plus a daily snapshot. Health checks on the gateway. Ledger rows are kept 7 years, then archived. Alerts on failure rate. Read:write is 1:2.",
      },
    ),
  },
  {
    id: "good-rate-limiter",
    quality: "good",
    problem: P.rl,
    expected: [],
    design: D(
      [C, { id: "lb", type: "load_balancer", label: "LB", replicas: 2 }, { id: "svc", type: "app_service", label: "Limiter service", replicas: 4 }, { id: "cache", type: "cache", label: "Redis cluster", replicas: 3 }, { id: "db", type: "sql_db", label: "Postgres (limit config)", replicas: 2 }, MON],
      [["c", "lb"], ["lb", "svc"], ["svc", "cache"], ["svc", "db"], ["svc", "mon"]],
      {
        requirements: "Limit requests per API key, configurable per route. Must add under 5 ms. Distributed across regions is out of scope.",
        estimation: "1M x 10 = 10M requests per day\n10M / 86400 = 116 QPS average",
        api: "POST /v1/check {key, route} -> {allowed, retry_after}",
        dataModel: "limits(key, route, rate, burst); counters live in Redis",
        tradeoffs: "Chose approximate counting instead of exact: a few extra requests may slip through for lower latency.",
        notes: "Limits keyed by API key, token bucket in Redis; counters expire after the window (TTL). Authenticated by API key. Redis replicated 3x with async replication so counters may be slightly stale: eventual consistency is acceptable. If Redis is down we fail open (graceful degradation). Config is read-heavy, 1000:1. Nightly backup of config. Health checks on the load balancer. Dashboards and alerts on rejection rate.",
      },
    ),
  },
  {
    id: "good-notifications",
    quality: "good",
    problem: P.notif,
    expected: [],
    design: D(
      [C, { id: "gw", type: "api_gateway", label: "Gateway", replicas: 2 }, { id: "rl", type: "rate_limiter", label: "Per-sender limiter" }, { id: "svc", type: "app_service", label: "Notification API", replicas: 3 }, { id: "db", type: "sql_db", label: "Postgres templates and prefs", replicas: 2 }, { id: "cache", type: "cache", label: "Redis dedupe" }, { id: "q", type: "message_queue", label: "Kafka" }, { id: "w", type: "worker", label: "Channel workers", replicas: 6 }, { id: "ext", type: "external_service", label: "FCM / APNs / Twilio" }, MON],
      [["c", "gw"], ["gw", "rl"], ["gw", "svc"], ["svc", "db"], ["svc", "cache"], ["svc", "q", true], ["q", "w"], ["w", "ext"], ["w", "db"], ["svc", "mon"]],
      {
        requirements: "Send push, SMS and email on behalf of internal services, honour user preferences, 50M a day.",
        estimation: "50M / 86400 = 579 QPS",
        api: "POST /v1/notifications {user, template, channel}",
        dataModel: "notifications(id PK, user, channel, state, created_at); prefs(user, channel, opt_in)",
        tradeoffs: "Queue instead of calling providers inline: gave up immediacy to survive provider outages.",
        notes: "Service tokens for auth. Rate limit per sender. Idempotent: dedupe on notification id in Redis with a 24h TTL. Workers retry with exponential backoff, then dead-letter. Provider calls time out after 2s; if SMS fails we fall back to email, with a circuit breaker per provider. Primary and replica with eventual consistency for preference reads. Daily backups. Health checks on the gateway. Workers scale on queue depth. Delivery logs are kept 30 days then archived. Writes dominate reads, about 1:1. Alerts on lag.",
      },
    ),
  },

  /* ------------------------------------------------------------------ mediocre */
  {
    id: "mediocre-url-shortener",
    quality: "mediocre",
    problem: P.url,
    // single LB is a SPOF; nothing about limits, trade-offs, ids, monitoring, backups, auth. The standby is real, so a reviewer would NOT raise db replicas.
    expected: ["spof", "no_rate_limit", "no_monitoring", "no_tradeoffs_stated", "no_id_strategy", "no_backup_plan", "lb_no_health_checks", "no_auth_mentioned"],
    design: D(
      [C, { id: "lb", type: "load_balancer", label: "LB" }, { id: "svc", type: "app_service", label: "Shortener", replicas: 2 }, { id: "cache", type: "cache", label: "Redis" }, { id: "db", type: "sql_db", label: "Postgres" }],
      [["c", "lb"], ["lb", "svc"], ["svc", "cache"], ["svc", "db"]],
      {
        requirements: "Shorten and redirect. 100M links a day.",
        estimation: "100M / 86400 = 1157 QPS\n100M x 500 bytes = 50 GB per day",
        api: "POST /shorten\nGET /{code}",
        dataModel: "urls(code, long_url, created_at)",
        notes: "Redirects are read heavy. Cache entries expire after an hour. App nodes run behind the load balancer. We add a standby Postgres and fail over automatically if the primary dies.",
      },
    ),
  },
  {
    id: "mediocre-chat",
    quality: "mediocre",
    problem: P.chat,
    expected: ["spof", "websocket_single_node", "db_no_replica", "no_rate_limit", "no_tradeoffs_stated", "no_monitoring", "media_without_blob_store", "no_cdn_for_static", "no_backup_plan", "no_load_balancer", "no_read_write_ratio"],
    design: D(
      [C, { id: "ws", type: "websocket_gateway", label: "WebSocket server" }, { id: "svc", type: "app_service", label: "Chat service", replicas: 2 }, { id: "db", type: "sql_db", label: "Postgres" }],
      [["c", "ws"], ["ws", "svc"], ["svc", "db"]],
      {
        requirements: "1:1 and group chat with delivery receipts.",
        estimation: "10M x 20 = 200M messages per day",
        api: "WS send(conversation, body); GET /history",
        dataModel: "messages(id, conversation_id, sender, body, ts)",
        notes: "We use websockets for delivery. Messages are saved in Postgres. Auth by session cookie.",
      },
    ),
  },
  {
    id: "mediocre-feed",
    quality: "mediocre",
    problem: P.feed,
    // celebrities ARE handled (hybrid), so a reviewer would not raise hot keys.
    expected: ["no_rate_limit", "consistency_unstated", "no_idempotency", "queue_no_retry_story", "no_auth_mentioned", "no_backup_plan", "lb_no_health_checks"],
    design: D(
      [C, { id: "lb", type: "load_balancer", label: "LB", replicas: 2 }, { id: "svc", type: "app_service", label: "Feed service", replicas: 3 }, { id: "cache", type: "cache", label: "Redis timelines", replicas: 2 }, { id: "db", type: "nosql_db", label: "Cassandra sharded by user_id", replicas: 3 }, { id: "q", type: "message_queue", label: "Kafka" }, { id: "w", type: "worker", label: "Fan-out workers", replicas: 2 }, { id: "mon", type: "metrics_monitoring", label: "Grafana" }],
      [["c", "lb"], ["lb", "svc"], ["svc", "cache"], ["svc", "db"], ["svc", "q", true], ["q", "w"], ["w", "cache"], ["w", "db"], ["svc", "mon"]],
      {
        requirements: "Post, follow, and read a home timeline. 300M users.",
        estimation: "300M x 2 = 600M posts per day",
        api: "POST /v1/posts\nGET /v1/timeline?cursor=",
        dataModel: "posts(user_id, post_id, body); timeline(user_id, post_id)",
        tradeoffs: "Fan-out on write costs write amplification but makes reads fast; celebrities are pulled at read time instead (hybrid).",
        notes: "Fan-out on write: workers push post ids into followers' timelines in Redis. Timelines have a TTL of 7 days. Cassandra is sharded by user_id. Alerts on consumer lag.",
      },
    ),
  },
  {
    id: "mediocre-video",
    quality: "mediocre",
    problem: P.video,
    // 100 TB a day with no retention plan is a real gap the rules may miss (rate, not total).
    expected: ["no_rate_limit", "no_tradeoffs_stated", "consistency_unstated", "no_backup_plan", "unbounded_growth"],
    design: D(
      [C, { id: "cdn", type: "cdn", label: "CDN" }, { id: "obj", type: "object_store", label: "S3" }, { id: "lb", type: "load_balancer", label: "LB", replicas: 2 }, { id: "svc", type: "app_service", label: "API", replicas: 3 }, { id: "q", type: "message_queue", label: "Transcode queue" }, { id: "w", type: "worker", label: "Transcoders", replicas: 2 }, { id: "db", type: "sql_db", label: "Postgres primary and replica", replicas: 2 }, MON],
      [["c", "cdn"], ["cdn", "obj"], ["c", "lb"], ["lb", "svc"], ["svc", "obj"], ["svc", "db"], ["svc", "q", true], ["q", "w"], ["w", "obj"], ["w", "db"], ["svc", "mon"]],
      {
        requirements: "Upload, transcode to several resolutions, stream. 1M uploads a day.",
        estimation: "1M x 100 MB = 100 TB per day",
        api: "POST /v1/videos (signed upload URL)\nGET /v1/videos/{id}/manifest",
        dataModel: "videos(id, owner, state, created_at)",
        notes: "Auth via OAuth. Uploads go direct to S3 with signed URLs. Transcoding jobs are retried up to 3 times then parked in a dead-letter queue; each job is keyed by video id so running it twice is harmless. Health checks on the load balancer. Alerts on transcode failures.",
      },
    ),
  },
  {
    id: "mediocre-tickets",
    quality: "mediocre",
    problem: P.ticket,
    expected: ["external_no_fallback", "consistency_unstated", "no_monitoring", "no_backup_plan", "no_tradeoffs_stated"],
    design: D(
      [C, { id: "gw", type: "api_gateway", label: "Gateway", replicas: 2 }, { id: "svc", type: "app_service", label: "Booking service", replicas: 3 }, { id: "db", type: "sql_db", label: "Postgres", replicas: 2 }, { id: "cache", type: "cache", label: "Redis seat holds" }, { id: "ext", type: "external_service", label: "Payment gateway" }],
      [["c", "gw"], ["gw", "svc"], ["svc", "db"], ["svc", "cache"], ["svc", "ext"]],
      {
        requirements: "Browse events, hold seats, pay, get a confirmation. Flash sales of 100k seats.",
        estimation: "100k seats / 60 = 1666 QPS",
        api: "POST /v1/holds {event, seats}\nPOST /v1/bookings {hold, payment}",
        dataModel: "seats(event_id, seat_no, state, hold_until)",
        notes: "Seats are held for 10 minutes with a lock in Redis that expires. Payment calls go to the provider; we show an error if it fails. Rate limiting at the gateway via token bucket. JWT auth. Mostly reads except during a sale.",
      },
    ),
  },

  /* ------------------------------------------------------------------ bad */
  {
    id: "bad-url-shortener",
    quality: "bad",
    problem: P.url,
    expected: ["spof", "db_no_replica", "no_rate_limit", "no_monitoring", "no_capacity_estimate", "no_requirements_written", "no_api_defined", "no_data_model", "no_tradeoffs_stated", "unlabelled_components", "no_read_write_ratio", "no_id_strategy", "no_backup_plan", "no_auth_mentioned"],
    design: D([C, { id: "svc", type: "app_service", label: "box1" }, { id: "db", type: "sql_db", label: "db" }], [["c", "svc"], ["svc", "db"]]),
  },
  {
    id: "bad-chat",
    quality: "bad",
    problem: P.chat,
    // no_rate_limit and no_auth_mentioned are real gaps the rules cannot see here (no service in front of the DB).
    expected: ["client_to_db_direct", "spof", "db_no_replica", "nosql_tradeoff", "no_capacity_estimate", "no_requirements_written", "no_api_defined", "no_data_model", "no_tradeoffs_stated", "no_monitoring", "media_without_blob_store", "no_cdn_for_static", "no_backup_plan", "no_read_write_ratio", "no_rate_limit", "no_auth_mentioned"],
    design: D([C, { id: "db", type: "nosql_db", label: "Mongo" }], [["c", "db"]]),
  },
  {
    id: "bad-feed",
    quality: "bad",
    problem: P.feed,
    expected: ["spof", "db_no_replica", "no_rate_limit", "no_monitoring", "fanout_unstated", "no_capacity_estimate", "no_requirements_written", "no_api_defined", "no_data_model", "no_tradeoffs_stated", "no_read_write_ratio", "no_backup_plan", "cache_no_invalidation", "no_auth_mentioned", "lb_no_health_checks"],
    design: D([C, { id: "lb", type: "load_balancer", label: "LB" }, { id: "svc", type: "app_service", label: "Feed service" }, { id: "cache", type: "cache", label: "Redis" }, { id: "db", type: "sql_db", label: "MySQL" }], [["c", "lb"], ["lb", "svc"], ["svc", "cache"], ["svc", "db"]], { notes: "feed is a database query ordered by time" }),
  },
  {
    id: "bad-search",
    quality: "bad",
    problem: P.search,
    expected: ["spof", "db_no_replica", "search_without_index", "no_rate_limit", "no_monitoring", "no_capacity_estimate", "no_requirements_written", "no_api_defined", "no_data_model", "no_tradeoffs_stated", "no_read_write_ratio", "no_backup_plan", "no_auth_mentioned"],
    design: D([C, { id: "svc", type: "app_service", label: "Search service" }, { id: "db", type: "sql_db", label: "Postgres" }], [["c", "svc"], ["svc", "db"]], { notes: "run a LIKE query on every keystroke" }),
  },
  {
    id: "bad-payments",
    quality: "bad",
    problem: P.pay,
    expected: ["arithmetic_wrong", "spof", "db_no_replica", "external_no_fallback", "no_idempotency", "no_rate_limit", "no_monitoring", "unbounded_queue", "no_tradeoffs_stated", "no_backup_plan", "no_auth_mentioned", "no_requirements_written", "no_api_defined", "no_data_model", "no_read_write_ratio"],
    design: D(
      [C, { id: "svc", type: "app_service", label: "Payment service", replicas: 2 }, { id: "ext", type: "external_service", label: "Payment provider" }, { id: "q", type: "message_queue", label: "Queue" }, { id: "w", type: "worker", label: "Worker" }, { id: "db", type: "sql_db", label: "MySQL" }],
      [["c", "svc"], ["svc", "ext"], ["svc", "q", true], ["q", "w"], ["w", "db"], ["svc", "db"]],
      { estimation: "1M x 100 bytes = 1 GB", notes: "retry on failure" },
    ),
  },
];

# Round 2: script lines after ChatGPT (weprepare-codex) review, room msg 67, edited by the coordinator

Apply these to script.json (line ids unchanged), re-voice, update any on-screen text that quotes a changed line, re-render to the same file.

- hook1: India needs runs. A match-night push alert says: India batting. Tune in now.
- hook2: Within a minute, a million more people hit play. Then another million.
- ask: Your interviewer asks: how do you handle that spike?
- you: You say: easy. Turn on autoscaling.
- turn: Then the follow-up: how long till that server is ready?
- stat1: India versus New Zealand, 2019 World Cup. On Hotstar, 25.3 million people watched at once.
- stat2: Viewership grew by over a million a minute. A server took about a minute to start.
- break1: Wait for demand and you're a minute behind.
- break2: One push can beat even the fastest autoscaler.
- slide: Hotstar even titled a slide: why we don't use auto scaling.
- name: Start servers before the crowd arrives. That's pre-scaling.
- how1: Hotstar did that before the match. Then they scaled on concurrency, the number watching at once.
- how2: Then they rehearsed. Load generators in four regions simulated a surge, to see what broke first.
- cost: Idle servers cost money. And if demand beats your forecast, degrade gracefully.
- iyi: (unchanged) In your interview: pre-scale for the event, scale on users, not just CPU, and load test past the peak.
- turn1: A million new viewers a minute. Each server holds ten thousand, and takes a minute to boot.
- turn2: How many servers must already be booting? Show your maths in the comments.

Not taken: Codex's iyi "scale by viewers and CPU usage" (the slides say scale on concurrency, not CPU);
its cost line as a question (the reel already ends on a question); lines without "You say" / "the follow-up"
(the listener must hear who is speaking).

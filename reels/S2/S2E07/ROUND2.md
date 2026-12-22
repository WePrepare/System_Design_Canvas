# Round 2: script lines after ChatGPT (weprepare-codex) review, room msg 67, edited by the coordinator

Apply these to script.json (line ids unchanged), re-voice, update on-screen text that quotes a changed line,
re-render to the same file.

- hook1: What's 47 times 23? Your friend works it out.
- hook2: Ask again. 1,081. Straight from memory.
- ask: Your interviewer asks: how do you serve the same post, over and over?
- you: You say: read it from the database.
- slip: Then the follow-up: every time?
- stat: As of 2013, Facebook's cache handled over a billion requests a second, and held trillions of items.
- break: Most reads ask for data you just fetched. The database slows everything down.
- name: Give the app a notebook. That's a look-aside cache.
- read: Check it first. No post? That's a miss. Fetch it from the database, and cache a copy.
- write: Edit the post? Update the database. Then delete the post's cache key. Deleting twice is harmless.
- herd: Delete a popular post's cached copy. Thousands of requests miss at once, and hit the database. That's a thundering herd.
- lease: Facebook used leases. On a miss, one client gets a token to cache that post.
- wait: By default, one token per key every ten seconds. Others wait briefly, and retry.
- result: On those keys, peak database queries fell from 17,000 a second to 1,300.
- cost: Some requests wait. Some apps accept slightly outdated data.
- tips: In your interview: cache on a miss, delete on an edit, and watch for a herd.
- twist: Two servers race to cache a post. The slower one writes old data last. What stops it? Tell me in the comments.

Not taken: "How could a lease stop that?" (gives the answer away); "Tell me below" (series close).

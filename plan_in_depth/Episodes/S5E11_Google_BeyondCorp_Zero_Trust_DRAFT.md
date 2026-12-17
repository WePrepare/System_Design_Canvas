# S5E11: "Trust no network"

**Status:** draft v0, written 2026-12-17. **Backlog → proposed for promotion.** The full BeyondCorp paper (not
just its abstract) was opened and read on 2026-12-17. A person must re-read it, record the claims and approve.
**Season 5, Study link:** P6 Reliability and operations.
**Concept:** security architecture: perimeter ("castle and moat") vs zero trust: authenticate and authorise every
request by user and device, wherever it comes from.
**Concept ID:** none in `concepts.json` yet. Proposed: `zero-trust-security`.
**Anchor:** Rory Ward and Betsy Beyer (Google), "BeyondCorp: A New Approach to Enterprise Security", *;login:*,
Vol. 39 No. 6, **December 2014**. Anything marked **[ours]** is our own explanation.
**Review by:** 17 Jun 2027.

> Writing notes are in `[brackets]`. Delete them before publishing.

---

## 1. Hook

Most companies protect their internal tools like a castle: a strong wall (firewall), one gate (VPN), and once
you're inside, you're trusted. Then employees work from airports and coffee shops, use phones and personal
laptops, and run apps in the cloud. Where is the wall now? And what happens when one attacker gets inside it?

## 2. The scale (stat callouts)

| | |
|---|---|
| **0** | privileged internal networks in the BeyondCorp model |
| **every request** | authorised by the access control engine |
| **no VPN** | needed to reach internal apps from any network |
| **2** | things every request must prove: the device and the user |

*Source: BeyondCorp, ;login:, Dec 2014.*

## 3. The naive approach

"Put internal apps on the internal network. Firewall the outside. Remote staff connect by VPN."

[Diagram: a castle (internal network) with apps inside; a moat (firewall); a drawbridge (VPN); users outside.]

## 4. Where it breaks

As the paper puts it:
- Perimeter security "is problematic because, when that perimeter is breached, an attacker has relatively easy
  access to a company's privileged intranet".
- With mobile workers, many device types and cloud services, "the perimeter is becoming increasingly difficult
  to enforce" and key assumptions "no longer hold".
- "Google's experience has proven that this faith is misplaced. Rather, one should assume that an internal
  network is as fraught with danger as the public Internet."

## 5. The concept, simply: check ID at every door, not just the gate

**Analogy:** a hospital where every ward checks your badge and asks why you're there, every time, instead of a
single security desk at the entrance that lets anyone through once.

**Zero trust, as BeyondCorp describes it:** "access depends solely on device and user credentials, regardless of a
user's network location". "All access to enterprise resources is fully authenticated, fully authorized, and fully
encrypted based upon device state and user credentials."

## 6. How the company applied it

As the paper describes BeyondCorp's components:
- **Know the device:** only "managed devices" (procured and managed by Google) can reach corporate apps. A **device
  inventory** (a meta-inventory combining several sources) tracks each one; each has a **device certificate** stored
  in a TPM or qualified certificate store. The certificate identifies the device but "does not single-handedly grant
  access privileges".
- **Know the user:** **user and group databases** tied to HR processes; a **single sign-on** system checks primary
  and second-factor credentials and issues **short-lived tokens**.
- **Remove trust from the network:** even inside Google buildings, client devices go on an **unprivileged network**
  that "very closely resembles an external network". 802.1x with RADIUS assigns managed devices to it and unknown
  devices to a guest or remediation network.
- **Put apps behind an access proxy:** every enterprise app is reached through an **Internet-facing access proxy**
  that enforces encryption, and is registered in **public DNS** pointing at the proxy.
- **Decide per request:** an **Access Control Engine** in the proxy authorises "on a per-request basis", using the
  user, groups, device certificate, inventory data and an inferred **trust level** that can change over time. Rules
  can be fine-grained: viewing a bug may need less than updating it; a finance app can be limited to finance staff
  on managed non-engineering devices.
- **Result:** employees "can work successfully from any network, and without the need for a traditional VPN"; local
  and remote access are "effectively identical, apart from potential differences in latency".

[Visual: the castle dissolves; every app gets its own guard (access proxy) who checks a device badge and a user
token on every request, whether the user sits in the office or a café.]

## 7. What it cost them

- **Many cooperating parts.** Inventories, certificates, SSO, network changes, an access proxy, an access engine and
  a pipeline feeding it, all of which must stay correct.
- **Every request does more work [ours].** Per-request authorisation adds checks and some latency (the paper notes
  latency as the only difference between local and remote).
- **Managed devices only.** Unmanaged or unknown devices get no access to corporate apps.

## 8. Use it yourself

When an interviewer asks about securing internal services or an admin panel:
1. Don't rely on "it's on the internal network".
2. Authenticate the user (SSO, second factor) and the device; authorise every request at a proxy or gateway.
3. Use short-lived tokens and least privilege; log every decision.

**Canvas link:** API Gateway as an access proxy in front of internal Application Services.

## 9. Recap card and "did it stick?"

**Recap:** stop trusting the network. Identify the device and the user, and authorise every request at a proxy,
from anywhere.

1. What's wrong with perimeter security, per the paper? *(Answer: once breached, attackers get easy access to the
   intranet; the perimeter is hard to enforce with mobile and cloud.)*
2. Does a BeyondCorp device certificate alone grant access? *(Answer: no; it identifies the device and is one input to
   the access decision.)*
3. Where does BeyondCorp make the access decision? *(Answer: in the Access Control Engine inside the access proxy,
   on every request.)*

## 10. Sources and "as of"

- R. Ward and B. Beyer, "BeyondCorp: A New Approach to Enterprise Security", ;login:, Vol. 39 No. 6, Dec 2014.
  https://www.usenix.org/system/files/login/articles/login_dec14_02_ward.pdf
- **As of:** Dec 2014.
- The hospital analogy and section 7's latency point are **[ours]**.
- Simplified, based on public sources.

---

## Checklist (promotion)

- [ ] A person re-reads the paper and records: perimeter critique; internal network as dangerous as the Internet;
      device inventory and certificates; user/group DBs and SSO tokens; unprivileged network and 802.1x; access
      proxy; public DNS; per-request Access Control Engine; trust inference; fine-grained examples; no VPN.
- [ ] Move S5E11 from the Backlog into Season 5.

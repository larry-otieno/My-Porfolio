---
title: "Shipping RBAC and MFA for a live platform"
summary: "Six roles, 31 guarded resources, and why hiding a button is not access control."
published: 2026-03-20
tags: ['Full-Stack', 'Security', 'Authentication']
tracks: ['software-engineering', 'cybersecurity']
readingTime: 6
---

Here is a quick test for any admin dashboard. Log in as a low-privilege user, open the developer tools, and call the endpoint behind a button you cannot see.

If it works, you do not have access control. You have interior design.

While building the Oasis of Peace platform, a live system for a children's home, the security model had to cover six roles and 31 guarded resources. At that size, `if (user.isAdmin)` scattered across files stops being manageable.

## Think in a matrix

Six roles across 31 resources is 186 role-resource pairs, before you even separate read, create, update and delete. Every cell is a decision. The ones you never decide are where bugs live.

So the rule is **deny by default**, with permissions declared in one place:

```ts
// Illustrative names, not the production schema
const permissions = {
  finance: { donations: ["read", "export"] },
  editor:  { pages: ["read", "update"] },
} as const;

function can(role: string, resource: string, action: string) {
  const grants = (permissions as any)[role]?.[resource] ?? [];
  return grants.includes(action);
}
```

A role or resource that is missing gets nothing. Forgetting a line produces a support ticket, not a breach.

## Two checks, two jobs

| Layer | Job | Can the user bypass it? |
| --- | --- | --- |
| Frontend | Show only relevant actions | Yes |
| Backend | Decide whether the action happens | Not by editing the browser |

The frontend check is user experience. The backend check is security. You want both, but only one of them counts.

Role checks are also not enough on their own. "Can this role read records?" differs from "Can this user read *this* record?" Skipping the second question gives you the classic insecure direct object reference.

## MFA: a second door, with a caveat

The platform uses an email one-time passcode as its second step. It is approachable: no extra app, no hardware.

It is also not the strongest option. If an attacker controls the mailbox, they receive the code, and often the password reset too. NIST SP 800-63B does not accept email for out-of-band authentication. For high-privilege accounts, TOTP is a step up, and passkeys add phishing resistance.

Whatever the method, an OTP needs a short lifetime, single use, an attempt limit, rate-limited resending and hashed storage.

## Sessions: the part after login

MFA protects the moment of entry. Tokens decide what happens for days afterwards.

With **refresh-token rotation**, each refresh retires the old token and issues a new one. The valuable addition is reuse detection: if a retired token reappears, someone has a copy, so revoke the whole token family.

Also decide what happens when a role changes. A demoted user should not keep old powers until a token happens to expire.

## CSP nonces: planning for the bug you missed

A Content Security Policy with a per-request nonce tells the browser to run only scripts carrying that response's random value:

```http
Content-Security-Policy: script-src 'nonce-{random}' 'strict-dynamic'; object-src 'none'; base-uri 'none'
```

It does not fix an injection flaw. It makes one much harder to exploit. The nonce must be unpredictable and new for every response.

## Test the refusals

Happy-path tests prove that the right people get in. Security tests prove that everyone else stays out. Turn the matrix into table-driven tests and call the API directly, without the UI. The most useful assertion in the suite is a boring one: `expect(response.status).toBe(403)`.

---
title: "Building a secure download chain: why the last check matters"
summary: "A login is not a licence to download. Following one exam paper from request to browser."
published: 2026-07-31
tags: ['Security', 'Full-Stack', 'Forensics']
tracks: ['software-engineering', 'cybersecurity']
readingTime: 6
---

A user signs in with a password and a second factor. The dashboard shows a file. They click **Download**.

The tempting code is three lines: check the session, fetch the object, send the bytes. In the Secure Examination Management System (SEMS), my final-year capstone, that would undo most of the point. An exam paper can be perfectly encrypted at rest and still leak through a careless delivery path.

So I treat a download as a chain. Each link answers a different question.

## The chain

```
request → time-lock → policy → decrypt → watermark → safe response
             │          │         │          │             │
           when?     who/why?  intact?   traceable?   how is it read?
```

### 1. Time-lock: is it too early?

An authorised person at the wrong time is still unauthorised. The release time has to be judged by the server's clock. A disabled button or a browser countdown is decoration.

### 2. Policy: may *this* user take *this* file *now*?

SEMS combines role-based and attribute-based access control. A role says what kind of user you are. Attributes narrow it to the particular resource and circumstances.

The check belongs at the moment of download, not only when the list was rendered. Permissions can change between those two events.

```ts
// Illustrative sketch of the ordering, not the SEMS source
const user = await requireSession(req);
const doc = await findDocument(id);

if (!doc || !policy.canDownload(user, doc)) return notFound();
if (serverNow() < doc.releaseAt) return forbidden("Not yet released");

const plaintext = await decryptAndVerify(doc);
const marked = await watermark(plaintext, { userId: user.id, docId: doc.id });
```

Returning the same "not found" for missing and forbidden files avoids confirming that a guessed ID exists.

### 3. Decrypt: has the ciphertext been tampered with?

SEMS uses AES-256-GCM, which provides confidentiality *and* integrity. There is a trap here. In Node.js, `decipher.update()` hands you plaintext **before** the authentication tag has been checked. The verdict only arrives at `decipher.final()`.

Pipe that output straight to the client and you may ship tampered data, then discover the problem afterwards. Verify first, release second.

### 4. Watermark: if it leaks, whose copy was it?

Access control stops the wrong people. It does nothing about an authorised person who shares the file. SEMS embeds a forensic watermark using DWT-DCT-QIM, hiding identifying bits in the frequency domain of the page image.

In testing, extraction recovered 512 of 512 bits, with a PSNR of 52.24 dB against a target of at least 44 dB. Those numbers describe the test conditions. They are not a promise that the mark survives every screenshot, photograph or deliberate attack.

A watermark also does not prove who leaked a file. It points to which copy escaped. The investigation still has to establish how.

### 5. Delivery: what will the browser do with it?

The final link is the response itself:

```http
Content-Type: application/pdf
Content-Disposition: attachment; filename="paper.pdf"
X-Content-Type-Options: nosniff
Cache-Control: private, no-store
```

A MIME allowlist limits what the system will serve. `attachment` asks the browser to save rather than render. `nosniff` stops it second-guessing the type. `no-store` tells caches not to keep a copy. Never build the filename header from unsanitised user input.

## Then write it down

Allowed or denied, the attempt should be recorded. SEMS uses an HMAC hash-chained audit log, where each entry depends on the one before it. Editing history breaks the chain.

It has limits. Someone holding the HMAC key can forge a chain, and cutting entries off the end is hard to detect without an external record of the latest hash.

## The takeaway

Security is not one gate at the front door. Ask five questions at the exit: *when, who, intact, traceable and safe to open?* If any link has no answer, that is where I would look first.

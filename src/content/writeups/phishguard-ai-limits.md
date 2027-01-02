---
title: "What my PhishGuard-AI model could, and couldn't, tell me"
summary: "A URL classifier returns a score, not the truth. What sits between the two."
published: 2026-09-15
tags: ['AI', 'Security', 'Machine Learning']
tracks: ['cybersecurity']
readingTime: 6
---

Paste in a URL. Get back *phishing* or *legitimate*. It feels like an answer.

It is really an opinion formed from a very small keyhole. PhishGuard-AI was a group project I led, where I contributed to the Python backend: the prediction pipeline, feature extraction and scikit-learn integration.

## The pipeline

```
URL → normalise → 11 heuristic features → scale → model → verdict
```

**Normalisation** matters because the same address can be written many ways. If training and prediction treat it differently, the model is answering a different question from the one it learned.

**Heuristic features** turn text into numbers. In URL analysis, typical signals are properties like length, unusual characters or how the hostname is built. They are cheap to compute and need no visit to a potentially hostile page.

**Persisting the scaler with the model** is easy to overlook. A model trained on scaled values needs exactly the same transformation at prediction time. Fit the scaler on training data only, save it, and version the two together.

## What it can't see

A URL-only check does not read the page, inspect the login form, or know who sent the link. That leaves two kinds of error.

**False negatives:** a phishing page hosted on a compromised, ordinary-looking domain can offer very few clues in its address.

**False positives:** a legitimate link full of long tracking parameters can look suspicious.

Attackers adapt, too. A heuristic that is public or guessable is a heuristic someone can design around.

## The accuracy trap

Imagine a detector that catches 99% of phishing links and wrongly flags just 1% of safe ones. These are hypothetical numbers, not PhishGuard-AI results. Now run 100,000 URLs through it where only 1 in 1,000 is malicious:

| | Count | Flagged |
| --- | --- | --- |
| Phishing | 100 | 99 |
| Legitimate | 99,900 | 999 |

Of 1,098 alerts, only 99 are real. That is about 9%.

A model can sound excellent and still bury an analyst in noise. This is why precision, recall and the realistic mix of traffic matter more than a single accuracy figure.

## Demo mode is not a detector

The project includes a graceful demo fallback, so the application stays usable for demonstration when it cannot run as intended. That is good engineering, with one condition: the user must be able to tell.

A fallback result that looks like a real prediction is worse than an error. Label it loudly, and never log it as a genuine verdict.

## A better answer than "phishing"

A useful result would say:

- what the verdict is, and how strong the score is;
- which signals contributed;
- which model version produced it;
- what was **not** checked;
- what to do next.

A score is not automatically a calibrated probability, so "0.92" should not be sold as "92% certain" without testing that claim.

## The takeaway

I would use a model like this to **prioritise**, not to **pronounce**. Pair it with domain reputation, content analysis, user reporting and human judgement. "No phishing detected" must never be read as "safe".

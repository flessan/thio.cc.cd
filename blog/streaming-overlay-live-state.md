---
title: "A streaming overlay needs a clear live state"
author:
  name: M. Thio Saputra
date: "2026-12-12"
description: "Design notes for a small OBS community-share tool: separate submission and overlay surfaces, explicit live and offline states, and a hosting stack that stays simple."
image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1600&h=840&q=85"
imageAlt: "Stage lighting at a live music event"
inLanguage: "en"
keywords:
  - "OBS Studio"
  - "streaming overlay"
  - "Cloudflare Pages"
  - "community moderation"
  - "live state"
---

<BlogCover src="https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1600&h=840&q=85" alt="Stage lighting at a live music event" credit="Image via Unsplash" license-url="https://unsplash.com/license" />

# A streaming overlay needs a clear live state

<PostMeta date="2026-12-12" locale="en-US"></PostMeta>
<PostTools></PostTools>

When I started shaping a small community-share tool for OBS, the first important question was not how to make the overlay look good. It was deciding **when people should be allowed to send something to the stream**.

A submission page can be technically reachable all day, but that does not mean it should accept content all day. The streamer needs a clear boundary between being live and being offline.

## Two pages, two different jobs

The idea has two surfaces:

- `/share/` is for viewers who want to submit something.
- `/overlay/` is the browser source that the streamer places inside OBS.

Keeping those jobs separate makes the experience easier to understand. The submission page should explain what a viewer can do. The overlay should focus on what the audience needs to see. Neither page needs to expose the controls that belong to the streamer.

That separation also makes the state visible. When the streamer chooses **Live stream now**, submissions can become available. When the stream ends, a **Stop** action should close the intake and replace the active presentation with an offline message.

I do not want the offline state to be an empty page or a mysterious error. A viewer should be able to tell that submissions are closed because the stream is offline, not because the site broke.

## The streamer owns the switch

A useful overlay is not automatically a good moderation workflow. The person broadcasting should decide when the community can participate.

That means the live/offline switch needs to be explicit and predictable. It should not depend on whether someone happens to have the submission URL, and it should not silently reopen just because the page is refreshed.

The simplest version of the feature is often the strongest: one action to open submissions, one action to close them, and a clear state on both sides.

## Pages first, infrastructure second

I also wanted to keep the project on a free stack. The first deployment question was whether it needed a separate Cloudflare Worker or whether Cloudflare Pages could host the site and its small server-side pieces.

I would rather start with Pages and add the smallest necessary function than introduce a separate service before the requirements justify it. A dedicated Worker can still make sense later, but architecture should follow an actual need instead of becoming a prerequisite by habit.

## A small feature with a real boundary

This project is still evolving, so these are design constraints rather than a claim that every part is finished. They give the next implementation step a clearer target: separate the viewer and streamer experiences, make live state deliberate, and make offline behavior understandable.

For a stream-facing tool, that boundary is not an implementation detail. It is part of the product.

<PostNav></PostNav>

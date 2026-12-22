---
title: "The QR code is the main action, not the whole screen"
author:
  name: M. Thio Saputra
date: "2026-12-16"
description: "A follow-up to a streaming overlay design: making the QR code easy to scan, keeping its instructions visible, and avoiding controls viewers do not need."
image: "https://images.unsplash.com/photo-1595079676339-1534801ad6cf?auto=format&fit=crop&w=1600&h=840&q=85"
imageAlt: "A QR code printed on a small card"
inLanguage: "en"
keywords:
  - "OBS overlay design"
  - "QR code"
  - "streaming UX"
  - "responsive design"
  - "community tools"
---

<BlogCover src="https://images.unsplash.com/photo-1595079676339-1534801ad6cf?auto=format&fit=crop&w=1600&h=840&q=85" alt="A QR code printed on a small card" credit="Image via Unsplash" license-url="https://unsplash.com/license" />

# The QR code is the main action, not the whole screen

<PostMeta date="2026-12-16" locale="en-US"></PostMeta>
<PostTools></PostTools>

After deciding that a streaming tool needs an explicit live/offline state, I returned to a smaller question: **what should the audience actually see while the stream is live?**

The QR code is the main action. It needs to be large enough to scan from a stream preview, but making it consume every pixel is not automatically better.

## Give the code room, then explain it

The layout I wanted was deliberately simple: a large, responsive QR code with a short instruction underneath.

The code should be the first thing viewers notice. The supporting text should remain visible without competing with it. That small line matters because not everyone arrives knowing what the code is for or what happens after scanning it.

This is a hierarchy problem more than a decoration problem. Increasing the QR size helps only until the instruction, surrounding space, or safe area becomes difficult to read.

## Keep the audience view quiet

The overlay is a broadcast surface, not an administration dashboard. It does not need settings, queue management, or streamer-only controls in the frame. Those things belong somewhere else.

I also wanted playback behavior to be a single deliberate choice: automatic playback without turning the overlay into a queue interface. When a feature has one clear job, adding controls that describe a different workflow makes the screen harder to read.

A viewer should be able to understand the next step at a glance. The streamer should be able to manage the state without exposing that management interface to the audience.

## Design for the actual screen

An OBS browser source can appear at different sizes and in different layouts. The QR code should stay legible when the overlay is resized, while the instruction should not be pushed into an awkward corner or cut off on a narrow frame.

That is why I prefer a responsive composition over a fixed, oversized graphic. The goal is not to fill the screen. The goal is to preserve the action and its explanation at every useful size.

## Less UI can mean more clarity

This is still a design direction for the project, not a release announcement. The decisions are small, but they are connected: one obvious action for viewers, a separate place for streamer controls, and an overlay that communicates without asking people to study it.

A good broadcast overlay should disappear into the experience until someone needs it. The QR code can be prominent without making everything around it noisy.

<PostNav></PostNav>

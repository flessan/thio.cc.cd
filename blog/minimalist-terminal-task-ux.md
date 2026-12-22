---
title: "A terminal task manager should make the next action obvious"
author:
  name: M. Thio Saputra
date: "2026-12-21"
description: "Notes from refining a keyboard-first Todoist TUI on Linux: clearer focus, faster task actions, trustworthy sync, and settings that belong in the interface."
image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1600&h=840&q=85"
imageAlt: "A laptop screen displaying source code"
inLanguage: "en"
keywords:
  - "Linux TUI"
  - "Todoist"
  - "keyboard navigation"
  - "terminal UX"
  - "Hyprland"
---

<BlogCover src="https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1600&h=840&q=85" alt="A laptop screen displaying source code" credit="Image via Unsplash" license-url="https://unsplash.com/license" />

# A terminal task manager should make the next action obvious

<PostMeta date="2026-12-21" locale="en-US"></PostMeta>
<PostTools></PostTools>

A terminal interface can be keyboard-driven and still feel slow. The number of available shortcuts is not the same as the quality of the interaction. What matters is whether the next useful action is obvious and whether it takes a reasonable amount of effort.

That has been the focus while revisiting **minimalist**, my Todoist-oriented terminal task manager on Linux.

## Keyboard support needs a clear rhythm

Moving between tasks, opening a task, and changing its status should feel like parts of one consistent workflow. If Tab and Shift+Tab behave unpredictably, or if the selected row is difficult to distinguish, the interface makes the user spend attention on navigation instead of the task itself.

Focus needs enough contrast to survive a busy terminal theme. A thin outline can technically be present and still be too easy to miss. The selected item, focused control, and completed task should each communicate a different state.

The same principle applies to task completion. A small action such as marking a task done should not require a long detour through menus when the current context already makes the target clear.

## Sync is part of the interaction

A local task list is not trustworthy if it keeps showing tasks that were already removed or completed in Todoist. The interface has to reconcile remote changes, not merely upload local actions and assume everything else stayed the same.

That makes sync behavior a user-experience concern as much as a networking concern. A successful local toggle should not create a false impression that the remote state is already settled. Refreshing, merging, and communicating the latest state are part of making the list dependable.

## Settings should not require a detour

A terminal application can keep a configuration file for advanced users, but everyday preferences should still be discoverable from the application. Keyboard shortcuts for settings are useful only when the settings screen itself is clear and changes take effect in a predictable way.

The same goes for starting the app with a Wayland session such as Hyprland. Autostart should be easy to understand, easy to disable, and should not surprise the user when they open a terminal for something else.

## The terminal is not an excuse for friction

I am treating these points as ongoing work rather than declaring the interface finished. The direction is simple: make focus visible, keep common task actions close, make synchronization honest, and let the application explain its own settings.

A good TUI should feel fast because it removes unnecessary decisions, not because it hides them behind a pile of shortcuts.

<PostNav></PostNav>

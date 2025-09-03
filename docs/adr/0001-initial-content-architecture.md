---
id: ADR-0001
title: Initial content architecture
status: Superseded
date: 2025-08-07
deciders: [@dorianvp]
tags: [content, blogs, information-architecture]
supersedes: []
supersededBy: "ADR-0002"
---

## Context
We needed a simple, consistent way to present projects and updates while keeping authoring lightweight (Markdown).

## Decision
Adopt a single website with:
- A page per project, editable in Markdown.
- A blog for each project.
- A general organization blog used as source of truth for interviews, vision, and similar long-form pieces.
- Content strategy: prioritize **quality over quantity** across social and posts.

## Options Considered
- Multiple microsites (rejected for overhead).
- Single site with no blogs (rejected—insufficient update cadence/communication).
- Single site with per-project blogs **and** an org blog (**chosen**).

## Consequences

**Positive**
- Clear place for each project’s updates.
- Markdown authoring lowers friction.

**Negative/Tradeoffs**
- Overlap between announcements and per-project blog posts can fragment the message.
- Readers may miss key announcements if they only follow a project blog.
---
id: ADR-0002
title: Centralize announcements on main blog; rename per-project blogs to Changelog
status: Accepted
date: 2025-09-01
deciders: [@dorianvp, _ (redacted for privacy)]
tags: [content, information-architecture, blogs, announcements]
supersedes: ["ADR-0001"]
supersededBy: ""
---

## Context

The original model split attention between the org blog and per-project blogs. Announcements sometimes appeared in project blogs, sometimes in the main blog, creating duplication and uncertainty for readers about the canonical source.

## Decision

- **All announcements live under the main blog** (single canonical feed).
- **Per-project blogs become “Changelog” (or “News”)** focused on release notes, shipped changes, and project-specific updates.
- The “quality over quantity” principle remains in effect.

## Options Considered

- **A) Keep status quo.**
  - Pros: No migration.
  - Cons: Fragmented announcements; unclear canonical source.
- **B) Centralize all announcements on the main blog; project areas = changelogs. (Chosen)**
  - Pros: One authoritative place for announcements; clearer reader mental model; easier social amplification.
  - Cons: Requires content migration/redirects; discipline to avoid cross-posting.
- **C) Announcements per project only; no main announcements.**
  - Pros: Maximum project autonomy.
  - Cons: Hard for org-level followers; scattered narrative.

## Consequences

**Positive**
- One canonical announcements feed simplifies discovery and social sharing.
- Project changelogs become narrowly focused and scannable.
- Better SEO for announcements via a consolidated /blog.

**Negative/Tradeoffs**
- Editors must decide if a change is “announcement” vs “changelog.”
- Potential perceived “distance” between project teams and public narrative if not cross-linked well.


**Follow-ups / Implementation**
1. **Information Architecture & Labels**
   - Rename per-project “Blog” nav item to **Changelog** (or **News**) on each project page.
   - Keep **/blog** for org announcements.

2. **URLs & Redirects**
   - Redirect old per-project blog URLs (e.g., `/<project>/blog/*`) → `/<project>/changelog/*`.
   - If any announcement previously lived in a project blog, either:
     - Republish on `/blog/...` and redirect the old URL **or**
     - Keep the old URL but add a conspicuous banner pointing to the canonical `/blog/...` post.

3. **Taxonomy**
   - Add optional tags like `project:<slug>` on main blog announcements to enable filtered views and feeds.

4. **Feeds**
   - Provide RSS/Atom:
     - `/blog/rss.xml` (all announcements)
     - `/projects/<slug>/changelog/rss.xml` (per-project)
     - Optional filtered `/blog/rss.xml?tag=project:<slug>` for subscribers who want announcements scoped to a project.

5. **Editorial Guidelines**
   - Announcement = launches, org-level decisions, major milestones, calls for participation.
   - Changelog = release notes, iterations, fixes, incremental progress.
   - No cross-posting full content. Instead: write once (canonical on `/blog`), then link from the relevant changelog entry if needed.

6. **Navigation & Surfacing**
   - From each project page, surface the **latest 1–3 announcements** (filtered by `project:<slug>`) below the “Changelog” list.

7. **Migration Checklist**
   - Audit existing posts; label as **Announcement** or **Changelog**.
   - Move/republish announcement posts under `/blog`.
   - Set up redirects; update nav labels; regenerate sitemaps; verify analytics annotations.

# Implementation Plan: Reliable provider system

## Overview

Replace the current hardcoded provider list with a typed, observable provider
system that can distinguish iframe and direct-stream sources, expose language
metadata, retry or skip failed providers, and add verified Latin American
sources incrementally. The existing playback flow remains usable after every
phase; unavailable third-party hosts are disabled or reported rather than
hidden behind a proxy or bypass.

## Architecture Decisions

- Keep provider definitions in StreamCore and normalize every source into one
  internal contract before rendering.
- Treat provider availability as runtime data with bounded timeouts, explicit
  failure reasons, and a temporary client-side failure cache.
- Keep iframe playback separate from direct media playback; do not assume a
  direct `.m3u8`/`.mp4` URL can be rendered by an iframe.
- Reimplement only the integration behavior needed from external repositories;
  do not copy GPL provider source into StreamCore without a license decision and
  attribution review.
- Do not add a proxy or scraper intended to evade CAPTCHA, geoblocking,
  iframe restrictions, or access controls.
- Preserve the current TMDB and authentication flows while provider work is
  introduced behind the existing player components.

## Task List

### Phase 1: Provider foundation

- [ ] Task 1: Define the normalized provider contract and registry
- [ ] Task 2: Add provider URL builders and metadata for current movie/TV sources
- [ ] Task 3: Add focused provider contract tests and a provider inventory report

### Checkpoint: Foundation

- [ ] `bun run build` succeeds
- [ ] Existing movie and TV player routes render the same source selector
- [ ] No provider is silently removed without an explicit status or reason

### Phase 2: Reliability and recovery

- [ ] Task 4: Add bounded source loading, timeout, and failure classification
- [ ] Task 5: Add retry/next-provider UX and temporary failure persistence
- [ ] Task 6: Correct or disable dead provider definitions based on verified probes

### Checkpoint: Reliability

- [ ] DNS, HTTP, timeout, blocked, and invalid-response states are distinguishable
- [ ] A failed source can be retried or replaced without leaving the player stuck
- [ ] The player remains usable when every external source fails

### Phase 3: Language-aware Latin sources

- [ ] Task 7: Audit candidate Latin providers from the referenced repositories
- [ ] Task 8: Integrate verified Latin adapters with attribution and license records
- [ ] Task 9: Add language filtering and provider health visibility to source selection

### Checkpoint: Latin sources

- [ ] Movie and TV providers expose accurate language metadata
- [ ] Each integrated provider has a reproducible movie and episode test case
- [ ] Blocked or unavailable providers are disabled without breaking the selector

### Phase 4: Direct streams and advanced extractors

- [ ] Task 10: Define a direct-stream contract and capability detection
- [ ] Task 11: Add a controlled HTML5/HLS playback path for authorized sources
- [ ] Task 12: Add extractor isolation, timeout limits, and security validation

### Checkpoint: Direct playback

- [ ] Iframe and direct-stream sources use separate rendering paths
- [ ] Unsupported formats and unsafe URLs are rejected explicitly
- [ ] No extractor requires bypassing an access control or third-party protection

### Phase 5: Anime and tracking improvements

- [ ] Task 13: Add AniList-backed anime metadata and episode mapping
- [ ] Task 14: Add anime history using the existing authenticated history model
- [ ] Task 15: Add episode progress and tracker error handling

### Checkpoint: Anime

- [ ] Anime features are optional and do not affect movie/TV builds
- [ ] Authenticated users can save and resume episode progress
- [ ] Tracker failures do not block playback

### Phase 6: Provider operations and polish

- [ ] Task 16: Add provider configuration and safe enable/disable controls
- [ ] Task 17: Add health summaries, diagnostics, and manual refresh controls
- [ ] Task 18: Document provider maintenance, licensing, and release procedure

### Checkpoint: Complete

- [ ] Build, lint/type checks, and focused tests pass
- [ ] Provider diagnostics identify the failing layer and source
- [ ] Website and APK consume the same verified provider contract
- [ ] No secrets, bypass logic, or unreviewed third-party code are committed

## Risks and Mitigations

| Risk | Impact | Mitigation |
|------|--------|------------|
| Third-party domains change or disappear | High | Health states, disabled defaults, and a maintainable registry |
| Providers block iframe embedding | High | Detect and report blocked sources; do not bypass restrictions |
| GPL provider code is copied into the app | High | Reimplement adapters, record attribution, and perform license review |
| Direct stream URLs require headers or tokens | High | Explicit capability contract and allowlisted playback headers only |
| Anime work destabilizes movie/TV playback | Medium | Optional modules, independent tests, and phase checkpoints |
| Browser/WebView behavior differs | Medium | Test website and APK paths separately before publishing artifacts |

## Open Questions

- Which third-party providers are authorized for StreamCore to integrate and
  distribute as links?
- Should provider configuration be local-only, stored in Supabase, or managed
  through a separate signed manifest?
- Should direct streams be limited to sources that StreamCore controls or has
  explicit permission to consume?

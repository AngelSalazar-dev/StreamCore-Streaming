# Provider system tasks

## Phase 1: Provider foundation

- [ ] Task 1: Define the normalized provider contract and registry
  - Acceptance: movie and TV builders return typed provider definitions with
    language, priority, media type, playback mode, and URL builder metadata.
  - Verification: focused type/build check and representative URL assertions.
  - Dependencies: None.
- [ ] Task 2: Add provider URL builders and metadata for current movie/TV sources
  - Acceptance: current sources are represented without changing the existing
    player selection behavior.
  - Verification: compare generated URLs for one movie and one TV episode.
  - Dependencies: Task 1.
- [ ] Task 3: Add focused provider contract tests and a provider inventory report
  - Acceptance: malformed URLs, missing TV parameters, and duplicate provider
    IDs are rejected.
  - Verification: focused test command plus `bun run build`.
  - Dependencies: Task 2.

## Phase 2: Reliability and recovery

- [ ] Task 4: Add bounded source loading, timeout, and failure classification
- [ ] Task 5: Add retry/next-provider UX and temporary failure persistence
- [ ] Task 6: Correct or disable dead provider definitions based on verified probes

## Phase 3: Language-aware Latin sources

- [ ] Task 7: Audit candidate Latin providers from the referenced repositories
- [ ] Task 8: Integrate verified Latin adapters with attribution and license records
- [ ] Task 9: Add language filtering and provider health visibility to source selection

## Phase 4: Direct streams and advanced extractors

- [ ] Task 10: Define a direct-stream contract and capability detection
- [ ] Task 11: Add a controlled HTML5/HLS playback path for authorized sources
- [ ] Task 12: Add extractor isolation, timeout limits, and security validation

## Phase 5: Anime and tracking improvements

- [ ] Task 13: Add AniList-backed anime metadata and episode mapping
- [ ] Task 14: Add anime history using the existing authenticated history model
- [ ] Task 15: Add episode progress and tracker error handling

## Phase 6: Provider operations and polish

- [ ] Task 16: Add provider configuration and safe enable/disable controls
- [ ] Task 17: Add health summaries, diagnostics, and manual refresh controls
- [ ] Task 18: Document provider maintenance, licensing, and release procedure

## Checkpoints

- [ ] After Tasks 1-3: build passes and existing player behavior is preserved.
- [ ] After Tasks 4-6: failed sources are recoverable and accurately classified.
- [ ] After Tasks 7-9: verified Latin sources are selectable by language.
- [ ] After Tasks 10-12: direct streams are isolated from iframe playback.
- [ ] After Tasks 13-15: anime tracking is optional and non-blocking.
- [ ] After Tasks 16-18: website/APK provider maintenance is documented.

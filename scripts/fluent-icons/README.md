# MoreFusion visual reference & icon provenance
The object icons are Microsoft's Fluent Emoji 3D, pinned in manifest.json under MIT. The label badges distinguish developer utilities. See public/licenses/fluent-emoji.txt. All art is bundled into a local transparent WebP atlas; no third-party request at runtime. The previous Lucide-based Blender tube icons were retired.
Visual decisions:
- [Malewicz: Fixed an AI website in 5 steps](https://www.youtube.com/watch?v=nX3S6_wGu_Q), 4:21–9:20: make deliberate color/graphics/typography decisions.
- [The Futur: How to Apply a Color Palette](https://www.youtube.com/watch?v=eXcKOqviLE0): 60/30/10 color balance.
- [DesignCode: How to Avoid AI Slop](https://www.youtube.com/watch?v=M4DNgmI7MIM), 9:40 onward: distinct brand direction and specific UI corrections.
- [iLovePDF](https://www.ilovepdf.com/): task-oriented tool directory with legible tool names and direct actions.
MoreFusion uses white and charcoal as the dominant surfaces, light gray for grouping, deep blue for actions, restrained coral for secondary emphasis, and colorful objects to communicate each task. No heavy graphics engine.

- [Flux Academy: The details that make or break your web design](https://www.youtube.com/watch?v=Ncpr1QKChL4), 0:28, 2:47, 4:34, 5:18: use necessary space, an 8px grid, tonal contrast, and cohesive iconography.

Regenerate the atlas: from the repository root, run `python scripts/fluent-icons/fetch.py` and `python scripts/fluent-icons/pack.py` (Pillow required). The prior sprite remains available for cached pages; new pages use tool-objects-v2.webp.
- [Flux Academy: How to Choose Colors](https://www.youtube.com/watch?v=KMS3VwGh3HY), 0:39, 2:00, 4:12: assign dominant and secondary colors purposefully, then apply them with consistent roles. The two workspaces reserve navy for orientation and use distinct hues for operation types.

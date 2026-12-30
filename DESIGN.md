# MoreFusion visual system

MoreFusion is a practical publication and utility workspace, not a generic SaaS landing page. Make the user's next action obvious. Preserve existing routes, working tools, article accuracy, and fast navigation.

## Color roles
| Role | Hex | Usage |
| --- | --- | --- |
| Primary navy | #183B6B | Main actions, orientation, selected filters |
| Deep navy | #102B50 | Hover and pressed states |
| Coral | #B94C35 | Secondary emphasis, editorial markers, extraction actions |
| Forest | #23574C | Privacy, local processing, security-related objects |
| Terracotta | #844436 | Career and document-oriented feature cards |
| White | #FFFFFF | Primary reading and workspace surface |
| Neutral gray | #F4F5F6 | Grouping surfaces and secondary controls |
| Charcoal | #181D21 | Primary text |
| Rule | #DEDFE1 | Subtle dividers and borders |

White/neutral surfaces should dominate. Use dark colors in high-value orientation areas, not every card. Accent hues communicate distinct roles; do not create random gradients or neon highlights. White text contrast on navy, forest and terracotta is 11.19:1, 8.27:1 and 7.34:1 respectively. Check any new text/background pairing, including dark mode and disabled states.

## Type and spacing
- Public Sans for navigation, headings, controls and body. Instrument Serif may be used sparingly for editorial features where it enhances the story; not for utility controls. Monospace only for code or numerical data.
- Use an approximately 8px spacing rhythm (8, 16, 24, 32px), compact mobile spacing, 44px interactive targets where feasible, and short clear labels.
- Do not use huge generic hero headings, arbitrary empty space, artificial visual complexity, or blanket glass effects.
- Use readable heading levels and the natural information architecture. Avoid heading text that does not communicate what the page does.

## Components and layout
- Homepage: a prominent recent story, compact list of related recent stories, quick utility action dock and article archive. Do not use a recurring wall of same-size cards.
- Tools: prominent query search; sticky category rail at desktop, compact native category selector on narrow screens; a small distinct featured group, then grouped compact utility rows. The entire row is clickable. Keep search and reset functional.
- PDF: separate combine/create and extract/convert tasks, indicate input/output formats, show local-processing promise accurately, and show the actual three-step workflow. Keep per-tool limits visible only where relevant. File editing controls must remain readable and functional.
- Article: title, author/date, cover, body, useful related links. No fixed progress indicator or unnecessary sticky chrome.
- Keep contact, about, privacy, terms, and support accessible. Avoid claiming unsupported features.

## Images and icons
Use object illustrations for utilities only if they explain the task. Current art is the pinned licensed Microsoft Fluent Emoji 3D atlas (see scripts/fluent-icons/manifest.json and public/licenses/fluent-emoji.txt); developer-specific badges identify technical operations. Use conventional vector icons for controls and actions. Avoid generic sparkles, unrelated decorative shapes, excessive animation, and repeating a single object with different labels. Icon motion is small, interactive and disabled for reduced-motion users. No external graphics runtime. Editorial covers should reflect their article, use distinct intentional color families, and not imitate official forms or branding.

## Before releasing
Validate TypeScript and production build, run existing regression tests, verify public routes, then inspect actual desktop and mobile layouts. Test search, category selection, tool opening, keyboard focus and PDF navigation. Check real contrast and detect overflow. Do not claim mobile/browser workflows not actually tested. Prefer the smallest intentional change over another global palette reset.

## Reference lessons
- [Malewicz — Fixed an AI website in 5 steps](https://www.youtube.com/watch?v=nX3S6_wGu_Q) 4:21–9:34: deliberate colors, imagery, typography, brand voice.
- [Flux Academy — How to Choose Colors](https://www.youtube.com/watch?v=KMS3VwGh3HY) 0:39, 2:00, 4:12: dominant color, secondary colors, purposeful application.
- [The Futur — How to Apply a Color Palette](https://www.youtube.com/watch?v=eXcKOqviLE0): 60/30/10 balance.
- [Flux Academy — Details that make or break your web design](https://www.youtube.com/watch?v=Ncpr1QKChL4) 0:28–5:18: space, typography, 8px grid, tonal balance, coherent icons.
- [Made By Chip — Why All AI-Generated Websites Look the Same](https://www.youtube.com/watch?v=7ZUD9H431FE) 5:40–8:20, 11:18–14:17: identify repetitive patterns, use a coherent design system.
- [WPTuts — The Missing Step in AI Web Design](https://www.youtube.com/watch?v=5G-M7BChhc8): use a style guide to keep generated screens consistent.

## Brand mark
Use the original MoreFusion overlapping circle and square: sky blue #8CCBF0, soft coral #E5A18E, and navy #183B6B in the overlap. The wordmark stays dark on light surfaces and white on the dark footer. Keep the favicon, install icons and social logo coordinated with this symbol. Do not substitute an unrelated M monogram.

# Visual style prompt: pencil-checked research figures

Use this prompt as the visual style system for diagrams, illustrations, and infographics made for this website. Replace the bracketed fields with the specific subject and intended explanatory purpose.

## Reusable image prompt

Create a clear, publication-quality **[diagram / infographic / technical illustration]** explaining **[SUBJECT]** for a thoughtful AI and robotics research portfolio. Its purpose is to help the reader understand **[ONE MAIN IDEA OR RELATIONSHIP]** at a glance.

### Style

Draw it like a carefully pencil-checked figure from a researcher’s field notebook: precise graphite linework, lightly imperfect hand-drawn contours, considered hatching, small construction marks, and the occasional fine annotation. The drawing should feel human-made and tactile while remaining technically legible, clean, and professionally composed. Combine the clarity of a scientific paper figure with the warmth of a well-kept lab notebook.

Use a warm ivory paper ground (approximately `#F5F2EA`) with subtle paper grain. Use graphite or soft black (`#292925`) for primary lines and text, muted warm gray for secondary structure, and a restrained oxidized teal (`#376F68`) for the single most important path, vector, state, or comparison. Teal is an accent, not a fill color. Use pale gray graph-paper grids or coordinate ticks only when they clarify scale, movement, or geometry. Keep contrast sufficient for comfortable reading.

### Composition and information design

- Communicate one central concept, with a clear visual hierarchy and generous breathing room.
- Prefer a strong, simple diagram over decorative complexity. Show only the objects, stages, axes, or relationships needed to explain the concept.
- Use deliberate alignment, consistent stroke weights, tidy spacing, and balanced margins.
- Use arrows, paths, labels, and callouts sparingly and unambiguously.
- Make the main subject large enough to read at typical article width. Leave room around the figure so it can sit between paragraphs in a long-form article.
- If showing a process, arrange its steps in an obvious reading order and connect them with restrained directional arrows.
- If comparing states, use matched scale and alignment; make the meaningful difference clear through the teal accent.
- If a chart is needed, use thin graphite axes, subtle grid lines, clear tick labels, and one restrained teal data series or highlight.
- If the figure contains text, keep it short, correctly spelled, and limited to essential labels. Use neat small-print editorial lettering rather than pseudo-handwriting. Do not invent equations, numbers, legends, or citations.
- Preserve technical accuracy for the described subject. Do not imply that a simplified drawing is a measured result or a complete system diagram.

### Avoid

No 3D rendering, photorealism, glossy gradients, neon, glow, glassmorphism, dark backgrounds, heavy saturated color, dense dashboard UI, sci-fi HUD motifs, ornamental circuitry, random equations, meaningless labels, stock icon style, childish cartooning, excessive crosshatching, or dramatic perspective. Do not let the visual become more prominent than the idea it explains.

### Output

Create **[ASPECT RATIO / FORMAT]** with a clean ivory background and no surrounding webpage or device mockup. Keep all key content inside the image margins. The finished figure should look at home in a calm editorial article about AI, machine learning, or robotics.

## Short prompt for quick use

A publication-quality AI/robotics research figure about **[SUBJECT]**, explaining **[MAIN IDEA]**. Carefully pencil-checked field-notebook drawing: precise graphite linework, lightly human contours, restrained hatching, warm ivory paper (`#F5F2EA`), subtle grain, graphite ink (`#292925`), muted gray guides, and only one restrained oxidized teal (`#376F68`) accent for the key concept. Clean scientific composition, generous whitespace, legible sparse labels, technically accurate, clear at article width. No 3D, photorealism, neon, glow, gradients, sci-fi UI, decorative circuitry, clutter, or invented text. **[ASPECT RATIO / FORMAT]**.

## Fill-in checklist

Before generating, specify:

1. **Subject:** What system, mechanism, or result is shown?
2. **Reader takeaway:** What should become clearer after seeing it?
3. **Visual structure:** Process, comparison, geometry, timeline, architecture, or plot?
4. **Key accent:** Which one path, object, or result should use teal?
5. **Labels:** Which exact short labels must appear? If precise text matters, keep it minimal and add final labels in code afterward.
6. **Format:** Article-width figure, square thumbnail, wide banner, or transparent cutout?

## Example: rotary positional embeddings

A publication-quality research figure explaining how rotary positional embeddings make attention sensitive to relative token distance. Show two paired query/key vectors rotating by position on a simple 2D coordinate plane, then show their dot-product similarity depending on the relative angular difference. Carefully pencil-checked field-notebook drawing, precise graphite axes and vectors, a faint square grid, warm ivory paper (`#F5F2EA`), subtle grain, graphite ink (`#292925`), and one restrained oxidized teal (`#376F68`) accent for the rotation arc and relative-offset highlight. Include only the exact labels “position m”, “position n”, and “relative offset n − m”; leave other text out. Accurate, uncluttered, generous margins, readable at article width. No 3D, neon, glow, gradients, sci-fi motifs, or decorative circuitry. Wide landscape research-article figure, no webpage frame.

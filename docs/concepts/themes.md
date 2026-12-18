# Themes

One parameter restyles the whole app — components are built on Tailwind + shadcn/ui design tokens,
so a theme is just a palette swap. Dark mode included, no CSS to write.

## Procedural apps: 20 shadcn palettes

```python
import pydataui as pdu

pdu.set_page_config(title="Dashboard", theme="zinc", dark_mode=True)
```

Palettes: `zinc` (default), `slate`, `stone`, `neutral`, `gray`, `emerald`, `green`, `teal`,
`cyan`, `sky`, `blue`, `indigo`, `violet`, `purple`, `fuchsia`, `pink`, `rose`, `red`,
`orange`, `amber` — plus your own hex/dict palette (see below).

Let users switch live with `pdu.theme_toggle()` (light/dark) or `pdu.theme_picker()` (palette picker).

## Declarative apps: 32 curated themes

```python
app = App(title="Data Hub", theme="arc")   # or "claude", "linear", "vercel", "stripe", …
```

Curated names: `arc`, `aurora_glass`, `bauhaus`, `catppuccin`, `claude`, `claude_retro`, `cursor`,
`cyber_neo`, `dracula`, `espresso`, `figma`, `gitdiagram`, `lavender`, `linear`, `matcha`,
`midnight_ink`, `mintlify`, `monokai`, `neo_amber`, `neo_lime`, `neo_sky`, `nordic`, `notion`,
`openai`, `paperback`, `perplexity`, `raycast`, `stripe`, `sunset_retro`, `supabase`,
`tokyo_night`, `vercel`. Each ships hand-tuned light **and** dark tokens.

## Custom palette

Palettes are plain dicts — override any token (`primary`, `dark_bg`, `accent`, …):

```python
pdu.set_page_config(theme={"primary": "#7c3aed", "dark_bg": "#0b0714"})
```

## Surface styles

On top of color, curated themes carry a *surface profile* (default, neo-brutalist ink borders,
elevated fintech, frosted glass). You don't select these separately — they come with the theme.
For token-level customization (CSS variables, fonts, spacing), see the reference:
[`pydataui.styling.theme`](../reference/components.md).

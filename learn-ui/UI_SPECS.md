# UI Design Specifications: Cyberpunk/Futuristic

## 1. Color Palette (Neon & Dark)

| Name | Hex | CSS Variable | Usage |
|------|-----|--------------|-------|
| **Neon Cyan** | `#00f3ff` | `--neon-cyan` | Primary accents, buttons, glowing borders |
| **Neon Pink** | `#ff00ff` | `--neon-pink` | Secondary accents, warnings, gradients |
| **Neon Purple** | `#bc13fe` | `--neon-purple` | Tertiary accents, shadows |
| **Neon Green** | `#0aff00` | `--neon-green` | Success states, system status |
| **Cyber Black** | `#0a0a0a` | `--cyber-black` | Main background |
| **Dark Overlay** | `rgba(0,0,0,0.5)` | N/A | Input backgrounds, modals |

## 2. Typography

- **Headings**: `Orbitron` (Google Fonts) - Geometric, futuristic sans-serif.
- **Body/Code**: `Fira Code` (Google Fonts) - Monospace, tech-oriented.

## 3. Component Styles

### Glassmorphism Panel
- Background: `rgba(255, 255, 255, 0.05)`
- Backdrop Filter: `blur(10px)`
- Border: `1px solid rgba(255, 255, 255, 0.1)`

### Neon Button
- Default State: Transparent bg, 2px border (Cyan/Pink), Text color matches border.
- Hover State: Filled bg (Cyan/Pink), Text black, Glow effect (`box-shadow: 0 0 20px color`).
- Animation: `scale(1.05)` on hover.

### Glitch Text
- Uses CSS `@keyframes glitch` with `clip-path` or `transform` skewing.
- Duplicated layers with Cyan/Pink offsets on hover.

## 4. Layout & Grid
- **Background**: Dynamic moving grid lines (`linear-gradient` animation).
- **Responsive**: 
  - Mobile: Sidebar becomes hamburger menu.
  - Desktop: Permanent sidebar.

## 5. Performance Goals
- **First Contentful Paint (FCP)**: < 1.5s
- **Time to Interactive (TTI)**: < 2.0s
- **Lighthouse Score**: > 90 (Performance, Accessibility, Best Practices, SEO)

# CCL - Component Component Library

A modern, customizable React component library for Next.js projects with both standard primitives and rich visual effects.

## Features

- 🎨 **Primitive Components**: Standard, accessible UI components built on Radix UI
- ✨ **Rich Components**: Wild, custom visual effects (dripping buttons, liquid morphs, etc.)
- 🎭 **Tailwind-based**: Highly customizable with Tailwind CSS
- 📦 **TypeScript**: Full type safety
- ⚡ **Tree-shakeable**: Import only what you need
- 🔄 **Framer Motion**: Smooth animations for rich components

## Installation

### Step 1: Authenticate with GitHub Packages

Create `.npmrc` in your project root:

```
@ilja.petrovs:registry=https://npm.pkg.github.com
//npm.pkg.github.com/:_authToken=YOUR_GITHUB_PAT
```

Generate a GitHub Personal Access Token with `read:packages` scope.

### Step 2: Install the package

```bash
npm install @ilja.petrovs/ccl
```

### Step 3: Configure Tailwind

Add to your `tailwind.config.js`:

```javascript
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    // Add this line
    './node_modules/@ilja.petrovs/ccl/dist/**/*.{js,mjs}',
  ],
  theme: {
    extend: {
      // Add CSS variables to your globals.css:
      // --primary, --secondary, --destructive, etc.
    }
  },
}
```

### Step 4: Add CSS Variables

Add to your `globals.css`:

```css
@layer base {
  :root {
    /* Layout */
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;

    /* Brand Colors */
    --primary: 222.2 47.4% 11.2%;
    --primary-foreground: 210 40% 98%;
    --primary-hover: 222.2 47.4% 20%;
    --primary-active: 222.2 47.4% 15%;

    --secondary: 210 40% 96.1%;
    --secondary-foreground: 222.2 47.4% 11.2%;
    --secondary-hover: 210 40% 90%;
    --secondary-active: 210 40% 85%;

    --tertiary: 280 40% 60%;
    --tertiary-foreground: 0 0% 100%;
    --tertiary-hover: 280 40% 52%;
    --tertiary-active: 280 40% 48%;

    /* Feedback Colors */
    --positive: 142 76% 36%;
    --positive-foreground: 0 0% 100%;
    --positive-hover: 142 76% 30%;
    --positive-active: 142 76% 26%;

    --negative: 0 84.2% 60.2%;
    --negative-foreground: 210 40% 98%;
    --negative-hover: 0 84.2% 52%;
    --negative-active: 0 84.2% 48%;

    --warning: 38 92% 50%;
    --warning-foreground: 0 0% 100%;
    --warning-hover: 38 92% 44%;
    --warning-active: 38 92% 40%;

    /* UI Elements */
    --accent: 210 40% 96.1%;
    --accent-foreground: 222.2 47.4% 11.2%;
    --accent-hover: 210 40% 90%;
    --accent-active: 210 40% 85%;

    --muted: 210 40% 96.1%;
    --muted-foreground: 215.4 16.3% 46.9%;

    --border: 214.3 31.8% 91.4%;
    --input: 214.3 31.8% 91.4%;
    --ring: 222.2 84% 4.9%;
    --radius: 0.5rem;
  }
}
```

**See [TOKENS.md](./packages/ui/TOKENS.md) for complete token documentation and customization guide.**

## Usage

### Basic Button (Primitive)

```tsx
import { Button } from '@ilja.petrovs/ccl';

export function MyComponent() {
  return (
    <div>
      {/* Brand variants */}
      <Button>Default</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="tertiary">Tertiary</Button>

      {/* Feedback variants */}
      <Button variant="positive">Success</Button>
      <Button variant="negative">Error</Button>
      <Button variant="warning">Warning</Button>

      {/* Other variants */}
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>

      {/* Sizes */}
      <Button size="sm">Small</Button>
      <Button size="lg">Large</Button>
    </div>
  );
}
```

### Drip Button (Rich)

```tsx
import { DripButton } from '@ilja.petrovs/ccl';

export function MyComponent() {
  return (
    <div>
      <DripButton>Hover me!</DripButton>
      <DripButton dripColor="rgba(59, 130, 246, 0.6)">
        Custom drip color
      </DripButton>
    </div>
  );
}
```

### Using the Hook Directly

```tsx
import { useDripEffect } from '@ilja.petrovs/ccl';

export function MyCustomComponent() {
  const { drips, handleHover } = useDripEffect();

  return (
    <div
      className="relative"
      onMouseEnter={handleHover}
    >
      Your custom content
      {/* Render drips */}
    </div>
  );
}
```

## Component API

### Button

**Props:**
- `variant`: `'default' | 'secondary' | 'tertiary' | 'positive' | 'negative' | 'warning' | 'outline' | 'ghost' | 'link' | 'destructive'`
- `size`: `'default' | 'sm' | 'lg' | 'icon'`
- `asChild`: `boolean` - Use with Radix's Slot component
- All standard HTML button attributes

**Variant Guide:**
- `default` - Primary actions (uses `--primary` token)
- `secondary` - Secondary actions (uses `--secondary` token)
- `tertiary` - Tertiary actions (uses `--tertiary` token)
- `positive` - Success/confirmation (uses `--positive` token)
- `negative` - Errors/destructive actions (uses `--negative` token)
- `warning` - Warnings/caution (uses `--warning` token)
- `outline` - Outlined buttons with border
- `ghost` - Transparent buttons with hover states
- `link` - Text-style links
- `destructive` - Legacy alias for `negative`

### DripButton

**Props:**
- `dripColor`: `string` - Color of the drip effect (default: `'rgba(255, 255, 255, 0.5)'`)
- All Button props

### useDripEffect

**Returns:**
- `drips`: Array of active drip points
- `handleHover`: Function to trigger drip effect

## Development

### Setup

```bash
# Install dependencies
npm install

# Build the package
npm run build

# Watch mode
npm run dev
```

### Project Structure

```
ccl/
├── packages/
│   └── ui/
│       ├── src/
│       │   ├── primitives/   # Standard components
│       │   ├── rich/          # Custom visual effects
│       │   ├── hooks/        # Shared hooks
│       │   └── utils/        # Utilities
│       └── package.json
├── .github/
│   └── workflows/            # CI/CD
└── package.json
```

### Release Process

```bash
# Bump version
cd packages/ui
npm version patch  # or minor/major

# Push with tags (triggers GitHub Action)
git push origin main --follow-tags

# Package automatically published to GitHub Packages
```

## Roadmap

### Phase 1: Foundation ✅
- [x] Button
- [ ] Typography
- [ ] Input
- [ ] Card
- [ ] Layout components

### Phase 2: Interactive (Coming Soon)
- [ ] Dialog/Modal
- [ ] Dropdown Menu
- [ ] Select
- [ ] Checkbox/Radio
- [ ] Tooltip
- [ ] Toast

### Phase 3: Data Display
- [ ] Table
- [ ] Badge
- [ ] Avatar
- [ ] Tabs
- [ ] Accordion

### Phase 4: Advanced
- [ ] Form system
- [ ] Combobox
- [ ] Date Picker

### Phase 5: Rich Showcase
- [x] Drip Button
- [ ] Liquid Card
- [ ] Morph Input
- [ ] Particle Effects
- [ ] 3D Transforms

## License

MIT

## Contributing

This is a personal component library, but feedback and suggestions are welcome!

---

**Built with:**
- [Radix UI](https://www.radix-ui.com/) - Accessible primitives
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Framer Motion](https://www.framer.com/motion/) - Animations
- [CVA](https://cva.style/docs) - Variant management

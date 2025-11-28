# Design Tokens

CCL uses CSS variables for theming, allowing consuming applications to easily customize colors and styles.

## Token Architecture

All color tokens follow a semantic naming pattern with state variants:
- **Base token**: `--token-name` (e.g., `--primary`)
- **Foreground**: `--token-name-foreground` (text/icon color on top of base)
- **Hover state**: `--token-name-hover` (interactive hover state)
- **Active state**: `--token-name-active` (pressed/clicked state)

## Available Tokens

### Brand Colors

#### Primary
Main brand color for primary actions and key UI elements.

```css
--primary: 222.2 47.4% 11.2%;
--primary-foreground: 210 40% 98%;
--primary-hover: 222.2 47.4% 20%;
--primary-active: 222.2 47.4% 15%;
```

**Usage:** Primary buttons, main CTAs, key navigation items

---

#### Secondary
Supporting brand color for secondary actions.

```css
--secondary: 210 40% 96.1%;
--secondary-foreground: 222.2 47.4% 11.2%;
--secondary-hover: 210 40% 90%;
--secondary-active: 210 40% 85%;
```

**Usage:** Secondary buttons, alternative actions

---

#### Tertiary
Additional brand color for tertiary actions.

```css
--tertiary: 280 40% 60%;
--tertiary-foreground: 0 0% 100%;
--tertiary-hover: 280 40% 52%;
--tertiary-active: 280 40% 48%;
```

**Usage:** Tertiary buttons, accent elements

---

### Feedback Colors

#### Positive (Success)
Indicates successful completion, confirmation, or positive outcomes.

```css
--positive: 142 76% 36%;
--positive-foreground: 0 0% 100%;
--positive-hover: 142 76% 30%;
--positive-active: 142 76% 26%;
```

**Usage:** Success messages, confirm buttons, completed states

---

#### Negative (Error)
Indicates errors, destructive actions, or critical issues.

```css
--negative: 0 84.2% 60.2%;
--negative-foreground: 210 40% 98%;
--negative-hover: 0 84.2% 52%;
--negative-active: 0 84.2% 48%;
```

**Usage:** Error messages, delete buttons, destructive actions

**Alias:** `--destructive` maps to `--negative` (legacy support)

---

#### Warning
Indicates caution, pending actions, or items requiring attention.

```css
--warning: 38 92% 50%;
--warning-foreground: 0 0% 100%;
--warning-hover: 38 92% 44%;
--warning-active: 38 92% 40%;
```

**Usage:** Warning messages, caution buttons, pending states

---

### UI Colors

#### Accent
Interactive UI elements like hover states and subtle highlights.

```css
--accent: 210 40% 96.1%;
--accent-foreground: 222.2 47.4% 11.2%;
--accent-hover: 210 40% 90%;
--accent-active: 210 40% 85%;
```

**Usage:** Hover backgrounds, subtle highlights, ghost button states

---

#### Muted
Subdued elements and secondary information.

```css
--muted: 210 40% 96.1%;
--muted-foreground: 215.4 16.3% 46.9%;
```

**Usage:** Placeholder text, disabled states, secondary text

---

### Layout

#### Background & Foreground
Base page colors.

```css
--background: 0 0% 100%;
--foreground: 222.2 84% 4.9%;
```

---

### Form Elements

```css
--border: 214.3 31.8% 91.4%;
--input: 214.3 31.8% 91.4%;
--ring: 222.2 84% 4.9%;
```

---

### Border Radius

```css
--radius: 0.5rem;
```

Computed variants available in Tailwind:
- `rounded-lg`: `var(--radius)`
- `rounded-md`: `calc(var(--radius) - 2px)`
- `rounded-sm`: `calc(var(--radius) - 4px)`

---

## Customization Guide

### Method 1: Override in Consumer App (Recommended)

Add to your `globals.css` or equivalent:

```css
@layer base {
  :root {
    /* Override brand colors */
    --primary: 210 100% 50%;
    --primary-foreground: 0 0% 100%;
    --primary-hover: 210 100% 45%;
    --primary-active: 210 100% 40%;

    /* Override feedback colors */
    --positive: 120 60% 50%;
    --warning: 45 100% 60%;
    --negative: 0 70% 55%;
  }
}
```

### Method 2: Per-Component Override

Apply custom CSS variables to specific elements:

```tsx
<Button
  style={{
    '--primary': '280 100% 50%',
    '--primary-hover': '280 100% 45%',
  } as React.CSSProperties}
>
  Custom Purple Button
</Button>
```

### Method 3: Dark Mode

CCL includes dark mode tokens. Override the `.dark` class:

```css
.dark {
  --primary: 210 90% 60%;
  --background: 222 84% 5%;
  /* ... other dark mode overrides */
}
```

---

## Token Format

All color tokens use HSL values **without** the `hsl()` wrapper:

✅ **Correct:** `--primary: 222.2 47.4% 11.2%;`
❌ **Incorrect:** `--primary: hsl(222.2, 47.4%, 11.2%);`

This format allows Tailwind to apply opacity modifiers like `bg-primary/50`.

---

## Tailwind Usage

Access tokens directly in Tailwind classes:

```tsx
// Base colors
<div className="bg-primary text-primary-foreground" />

// Hover/active states
<button className="bg-primary hover:bg-primary-hover active:bg-primary-active" />

// Feedback states
<div className="bg-positive text-positive-foreground" />
<div className="bg-negative text-negative-foreground" />
<div className="bg-warning text-warning-foreground" />

// With opacity
<div className="bg-primary/50" />
```

---

## Component Variant Mapping

| Button Variant | Base Token | Hover Token | Active Token |
|---------------|------------|-------------|--------------|
| `default` | `primary` | `primary-hover` | `primary-active` |
| `secondary` | `secondary` | `secondary-hover` | `secondary-active` |
| `tertiary` | `tertiary` | `tertiary-hover` | `tertiary-active` |
| `positive` | `positive` | `positive-hover` | `positive-active` |
| `negative` | `negative` | `negative-hover` | `negative-active` |
| `warning` | `warning` | `warning-hover` | `warning-active` |
| `outline` | `background` | `accent-hover` | `accent-active` |
| `ghost` | transparent | `accent-hover` | `accent-active` |

---

## Migration from Opacity Modifiers

Previous versions used opacity modifiers (`/90`, `/80`). Now use explicit state tokens:

**Old:**
```tsx
hover:bg-primary/90
```

**New:**
```tsx
hover:bg-primary-hover
```

This provides more control and allows precise state colors.

---

## TypeScript Support

All tokens are type-safe through Tailwind config. IntelliSense will suggest available color tokens:

```tsx
import { Button } from '@ilja.petrovs/ccl';

<Button variant="positive" />  // ✅ Type-safe
<Button variant="invalid" />   // ❌ TypeScript error
```

---

## Best Practices

1. **Use semantic tokens, not colors directly**: Use `--primary` instead of hardcoding `#blue`
2. **Provide hover/active states**: Always define state variants for interactive elements
3. **Test in dark mode**: Ensure your overrides work in both light and dark themes
4. **Maintain contrast ratios**: Keep WCAG AA compliance (4.5:1 for text)
5. **Document custom tokens**: If adding new tokens, document their purpose

---

## Questions?

See the [README](./README.md) for installation and usage examples.

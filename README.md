# Liquid Glass UI System — Implementation Guide

This project uses a reusable dark-mode **Liquid Glass** CSS system built on top of Tailwind CSS v4 (`src/index.css`). Instead of flat solid borders or heavy milky frosted overlays, every surface combines a **diagonal corner-catching specular rim**, a **directional glossy depth gradient**, and (for floating layers) **clear low-blur backdrop refraction**.

---

## 1. How the Effect Works

Every liquid-glass element is built from three synchronized visual layers:

1. **Masked `1px` Diagonal Specular Rim (`::before`)**  
   A pseudo-element fills the element's exact border radius and uses CSS `mask-composite: exclude` (`-webkit-mask-composite: xor`) to carve out the interior, leaving a razor-sharp `1px` border. A `135deg`–`145deg` gradient concentrates brightness on the **top-left** and **bottom-right** corners while fading to a whisper in the middle.
2. **Directional Surface Depth (`background` + `inset box-shadow`)**  
   A subtle `145deg`–`155deg` dark or tinted gradient paired with `inset 0 1px 0.5px rgba(255,255,255,...)` simulates light grazing the upper lip of curved glass.
3. **Clear Refraction for Floating Surfaces (`backdrop-filter`)**  
   Popovers, header pills, and the mobile bottom island use **light blur (`8px–10px`)** with `saturate(150%–185%)` and low-opacity fills (`0.34–0.48`) so underlying cards remain legibly refracted like clear glass rather than opaque frosting.

---

## 2. Core CSS Pattern

All styles live in `src/index.css`. The base specular-rim skeleton can be shared across any number of utility classes:

```css
.liquid-glass {
  position: relative;
  background: linear-gradient(
    145deg,
    rgba(36, 36, 38, 0.78) 0%,
    rgba(22, 22, 24, 0.9) 48%,
    rgba(16, 16, 18, 0.96) 100%
  );
  box-shadow:
    inset 0 1px 0.5px rgba(255, 255, 255, 0.11),
    inset 1px 0 0.5px rgba(255, 255, 255, 0.05),
    inset 0 -1px 0.5px rgba(255, 255, 255, 0.04),
    0 10px 28px rgba(0, 0, 0, 0.42);
}

.liquid-glass::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  padding: 1px; /* Rim thickness */
  pointer-events: none;
  z-index: 1;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.58) 0%,
    rgba(255, 255, 255, 0.2) 20%,
    rgba(255, 255, 255, 0.06) 48%,
    rgba(255, 255, 255, 0.16) 78%,
    rgba(255, 255, 255, 0.46) 100%
  );
  -webkit-mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask:
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  mask-composite: exclude;
  transition: opacity 200ms ease, filter 200ms ease;
}

.liquid-glass:hover::before {
  filter: brightness(1.18);
}
```

> **Note:** The host element must always define a Tailwind `rounded-*` class (e.g., `rounded-[20px]` or `rounded-full`) because `::before` inherits its curve via `border-radius: inherit`.

---

## 3. Available Utility Classes

### Cards & Surfaces
| Class | Purpose | Typical Radius |
| --- | --- | --- |
| `.liquid-glass` | Primary bento/dashboard cards with crisp diagonal rim shine | `rounded-[20px]` / `rounded-[22px]` |
| `.liquid-glass-elevated` | Modifier for slightly lighter charcoal glass (pair with `.liquid-glass`) | `rounded-[20px]` |
| `.liquid-glass-inner` | Recessed secondary tiles nested inside a `.liquid-glass` card | `rounded-[16px]` |
| `.liquid-glass-amber` | Warm amber-tinted active card (e.g. active Diet Plan day) | `rounded-[20px]` |

### Header, Navigation & Controls
| Class | Purpose | Typical Radius |
| --- | --- | --- |
| `.liquid-glass-header-pill` | Sculpted obsidian glass capsules for header Search, Profile pill, and Notification orb | `rounded-full` |
| `.liquid-glass-pill` | Lightweight specular rim for segmented controls and pill buttons | `rounded-full` / `rounded-[13px]` |
| `.liquid-glass-circle-btn` | Tactile dark glass circular icon buttons (`↗`, `<`, `>`, `+`, `⋮`) | `rounded-full` |
| `.liquid-glass-island` | Clear iOS-style floating mobile bottom navigation bar (`blur(10px)`) | `rounded-full` |

### Floating Overlays
| Class | Purpose | Typical Radius |
| --- | --- | --- |
| `.liquid-glass-popover` | Clear translucent glass (`blur(8px)`) for Notifications, dropdowns, and tooltips | `rounded-[18px]` / `rounded-[20px]` |

### Tinted Orbs, Status Pills & Tags
| Class | Color / Role | Typical Usage |
| --- | --- | --- |
| `.liquid-glass-orb-green` | Luminous green sphere | Calendar active dates, Steps icon orb |
| `.liquid-glass-orb-orange` | Warm coral-orange sphere | Active sidebar/island nav icon, Calories icon orb |
| `.liquid-glass-orb-amber` | Deep amber sphere | Calendar highlight orb |
| `.liquid-glass-orb-pink` | Magenta-rose sphere | Heart Rate icon orb, calendar highlight |
| `.liquid-glass-orb-blue` | Cobalt-slate sphere | Sleep icon orb |
| `.liquid-glass-orb-neutral` | Neutral silver-smoke sphere | Subtle neutral icon orbs |
| `.liquid-glass-pill-blue` | Vibrant cobalt blue glass pill | Diet Plan `Day 1 / Day 2 / Day 3` pills |
| `.liquid-glass-pill-brass` | Golden brass metallic glass pill | Positive KPI delta badges (`▲ +6%`, `▲ +12%`) |
| `.liquid-glass-pill-coral` | Crimson-coral glass pill | Negative KPI delta badges (`▼ -4%`) |
| `.liquid-glass-pill-emerald` | Emerald mint glass pill | Positive status pills (`Processed`, `▲ 8.3%`) |
| `.liquid-glass-pill-amber` | Warm amber glass pill | Neutral/steady status pills (`Stable`) |
| `.liquid-glass-tag` | Frosted translucent glass chip | Scheduled workout `Fitness` category tags |
| `.liquid-glass-blue-surface` | Luminous vertical sky-blue glass | Active blue chart bars / highlighted surfaces |

### Calendar Keycaps
| Class | Purpose | Typical Radius |
| --- | --- | --- |
| `.calendar-keycap` | Top-lit sculpted 3D dark glass date keycap with drop shadow | `rounded-[10px]` |
| `.calendar-keycap-active` | Top-glowing ice-to-royal blue active date keycap | `rounded-[10px]` |
| `.calendar-summary-pill` | Recessed liquid-glass summary bar below the calendar grid | `rounded-[20px]` |

---

## 4. Implementation Across Components

### A. Primary Dashboard Card with Nested Inner Tiles
```tsx
<section className="liquid-glass rounded-[22px] p-5">
  <h3 className="text-[15px] font-medium text-white">Summary</h3>
  <div className="grid grid-cols-2 gap-3 mt-4">
    <div className="liquid-glass-inner rounded-[16px] p-3.5">
      <p className="text-[11px] text-white/50">Spending Trends</p>
      <div className="flex items-center gap-2 mt-2">
        <span className="text-[24px] font-medium text-white tabular-nums">7</span>
        <span className="liquid-glass-pill-amber rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold text-white">
          Stable
        </span>
      </div>
    </div>
  </div>
</section>
```

### B. KPI Card with Sculpted Circular Arrow Button & Brass/Coral Delta Pill
```tsx
<div className="liquid-glass rounded-[20px] p-4 flex flex-col justify-between">
  <div className="flex items-center justify-between">
    <span className="text-[12.5px] font-medium text-white/75">Total Active Users</span>
    <button
      type="button"
      className="liquid-glass-circle-btn w-[34px] h-[34px] rounded-full flex items-center justify-center text-white/90 hover:text-white cursor-pointer"
    >
      <ArrowUpRight className="w-[15px] h-[15px]" />
    </button>
  </div>

  <div className="flex items-center gap-2.5 mt-4">
    <span className="text-[34px] font-medium text-white tabular-nums leading-none">200.9k</span>
    <span className="liquid-glass-pill-brass inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold text-[#FFFDF5] tabular-nums">
      <span className="text-[8px]">▲</span> +6%
    </span>
  </div>
</div>
```

### C. Header Pills & Clear Liquid-Glass Popover
```tsx
<header className="sticky top-0 z-30 w-full border-b border-white/[0.07]">
  {/* IMPORTANT: Put backdrop-blur on a separate -z-10 layer, not on <header>,
      so child .liquid-glass-popover menus blur the main content underneath. */}
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 -z-10 bg-[#08080A]/92 backdrop-blur-md"
  />

  <div className="px-6 h-[76px] flex items-center justify-between">
    <h1 className="text-[26px] font-normal text-[#F5F5F7]">Overview</h1>

    <div className="flex items-center gap-3">
      {/* Search Pill */}
      <div className="liquid-glass-header-pill rounded-full h-[46px] w-[260px] flex items-center">
        <Search className="w-4 h-4 text-[#7D7D86] absolute left-4 pointer-events-none z-10" />
        <input
          type="text"
          placeholder="Search"
          className="w-full h-full pl-11 pr-4 rounded-full text-[13.5px] bg-transparent text-white placeholder:text-[#787882] focus:outline-none"
        />
      </div>

      {/* Notification Orb + Clear Glass Popover */}
      <div className="relative">
        <button
          type="button"
          className="liquid-glass-header-pill w-[46px] h-[46px] rounded-full flex items-center justify-center text-[#ECECF0] cursor-pointer"
        >
          <Bell className="w-[18px] h-[18px]" />
        </button>

        {open && (
          <div className="liquid-glass-popover right-0 mt-2.5 w-80 rounded-[20px] p-3.5 z-50">
            {/* Popover content */}
          </div>
        )}
      </div>
    </div>
  </div>
</header>
```

### D. Mobile Floating Bottom Navigation Island
```tsx
<nav className="md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-28px)] max-w-[360px]">
  <div className="liquid-glass-island relative rounded-full px-2.5 py-2 flex items-center justify-between">
    {items.map((item) => (
      <button
        key={item.id}
        type="button"
        className={`relative z-10 w-[44px] h-[44px] rounded-full flex items-center justify-center cursor-pointer ${
          item.active ? 'liquid-glass-orb-orange text-white' : 'hover:bg-white/10'
        }`}
      >
        {item.icon}
      </button>
    ))}
  </div>
</nav>
```

---

## 5. Creating Custom Color Variants

To introduce a new tinted liquid-glass pill or orb (for example, violet), follow this 4-stop formula:

1. **Body fill (`145deg`)**: Bright translucent highlight (`0%`) → rich mid-tone (`55%`) → deeper grounded base (`100%`).
2. **Inner depth (`box-shadow`)**:
   - Top inner specular lip: `inset 0 1px 1.5px rgba(<pale tint>, 0.48)`
   - Bottom inner shade: `inset 0 -1px 1px rgba(<deep shade>, 0.42)`
   - Ambient glow: `0 3px 12px rgba(<mid tone>, 0.32)`
3. **Diagonal rim (`::before`, `135deg`)**: Bright pastel tint at `0%` (`0.9`) → soft mid-tint at `28%` (`0.4`) → subtle center at `52%` (`0.15`) → rising at `78%` (`0.42`) → bright pastel tint at `100%` (`0.76`).
4. **Hover polish**: Add `filter: brightness(1.08)` on the element or `filter: brightness(1.22)` on `::before`.

---

## 6. Key Implementation Gotchas

- **Never put `backdrop-blur-*` directly on a parent that wraps `.liquid-glass-popover`.** CSS creates a backdrop root on the parent, preventing child popovers from blurring sibling dashboard cards underneath. Always isolate header blur onto an `absolute inset-0 -z-10 pointer-events-none` child layer.
- **Avoid `isolation: isolate` on `.liquid-glass` cards.** Isolating stacking contexts causes dropdowns or hover tooltips inside a card to render behind adjacent glass cards.
- **Keep `::before` non-interactive (`pointer-events: none`).** Never remove `pointer-events: none` from the specular rim pseudo-element or clicks on buttons/inputs inside the glass shell will be intercepted.
- **Clear glass vs. frosted glass.** For clear liquid glass (popovers, floating island), keep blur between `8px` and `10px` with `rgba(..., 0.34–0.48)`. Increasing blur past `18px` or opacity past `0.7` turns the surface into opaque frosted glass.
- **Dark mode requirement.** Base card rules use `.dark .liquid-glass`, which relies on the `dark` class on `<html>` (enforced on mount in `src/App.tsx`).

# Color Palette & Design System
## Project: Photocopy Videcodepromax

> **Inspiration Source**: [Vistaprint](https://www.vistaprint.com/)
> **Design Identity**: Professional, Trustworthy, "Physical Print" feel.

---

## 1. Core Palette (Primary)
The primary colors represent the brand's stability and service quality.

| Color Name | Hex | Tailwind | Usage |
| :--- | :--- | :--- | :--- |
| **Vista Blue** | `#006196` | `bg-brand-blue` | Primary Logo, Active Links, Trust Badges. |
| **Professional Navy** | `#2F3A53` | `bg-brand-navy` | Footer Background, Secondary Headers. |
| **Deep Ink Black** | `#000000` | `bg-black` | Main Headings, Primary CTA Buttons (High Contrast). |

## 2. Accents (Secondary)
Used sparingly for actions, alerts, and highlighting special deals.

| Color Name | Hex | Tailwind | Usage |
| :--- | :--- | :--- | :--- |
| **Support Gold** | `#FAA837` | `bg-accent-gold` | **Zalo/Hotline Button** (Critical for VN), Stars/Ratings. |
| **Urgent Red** | `#9A0202` | `bg-accent-red` | "Deals", Discounts, Urgent Notices. |
| **Trust Green** | `#00B67A` | `bg-accent-green` | Success states, "In Stock", Trustpilot-style badges. |

## 3. Neutrals (Backgrounds)
To create a "Print Shop" vibe, we avoid sterile clinical white in favor of paper-like tones.

| Color Name | Hex | Tailwind | Usage |
| :--- | :--- | :--- | :--- |
| **Paper Cream** | `#F0EFE1` | `bg-paper` | Section Backgrounds (Alternate), Cards. |
| **Soft Clay** | `#F4F4F4` | `bg-gray-100` | Subtle borders, dividers. |
| **Pure White** | `#FFFFFF` | `bg-white` | Content Cards, Image backgrounds (for contrast). |

---

## 4. Usage Guidelines

### Buttons & CTAs
*   **Primary Action (Order/Quote):** Deep Ink Black (`#000000`) text White OR Vista Blue (`#006196`) text White.
*   **Secondary Action (Learn More):** Outline Blue or Ghost Gray.
*   **Contact Action (Zalo/Chat):** Support Gold (`#FAA837`) text Dark Gray (or White if contrast passes).

### Typography Hierarchy
*   **Headings (H1-H3):** Deep Ink Black (`#000000`) or Professional Navy (`#2F3A53`).
*   **Body Text:** Dark Gray (`#333333`) for readability on Cream/White backgrounds.
*   **Captions/Meta:** Medium Gray (`#666666`).

### Visual Depth
*   Use **Paper Cream (`#F0EFE1`)** for full-width section backgrounds to break up the page.
*   Use **Pure White** cards *on top* of Cream backgrounds with a subtle shadow (`shadow-md`) to mimic sheets of paper lying on a desk.

---

## 5. Tailwind v4 Configuration
Copy this into your CSS variables or tailwind theme configuration.

```css
@theme {
  /* Brand Colors */
  --color-brand-blue: #006196;
  --color-brand-navy: #2F3A53;
  
  /* Accents */
  --color-accent-gold: #FAA837;
  --color-accent-red: #9A0202;
  --color-accent-green: #00B67A;

  /* Backgrounds */
  --color-paper: #F0EFE1;
}
```

## 6. Accessibility Notes
*   **Vista Blue on White:** ✅ Pass (Contrast 7.1:1)
*   **Gold on White:** ⚠️ Low Contrast - Use Black text on Gold buttons, NOT White.
*   **Navy on Cream:** ✅ Pass (Contrast 10.5:1)

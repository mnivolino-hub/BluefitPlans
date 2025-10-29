# BlueFit Web Application - Design Guidelines

## Design Approach
**Selected Approach**: Reference-Based (Fitness/Subscription Industry Leaders)  
Drawing inspiration from premium fitness apps like ClassPass, Peloton, and modern SaaS payment flows like Stripe, while maintaining BlueFit's minimalist Brazilian aesthetic.

**Core Principle**: Clean, conversion-focused design that removes friction from the plan selection to payment journey.

---

## Typography System

**Primary Font**: Poppins (via Google Fonts CDN)  
**Alternative**: Inter

**Hierarchy**:
- **Hero Headline**: 4xl to 6xl (font-semibold to font-bold)
- **Section Headers**: 3xl to 4xl (font-semibold)
- **Plan Titles**: xl to 2xl (font-semibold)
- **Body Text**: base to lg (font-normal)
- **Captions/Labels**: sm to base (font-medium)
- **CTA Buttons**: base to lg (font-semibold)

---

## Layout System

**Spacing Scale**: Tailwind units of **4, 6, 8, 12, 16, 20, 24** (e.g., p-4, gap-8, my-12, py-20)

**Container Strategy**:
- Full-width sections with inner `max-w-7xl mx-auto px-6`
- Plan cards: `max-w-sm` for individual cards
- Payment modal: `max-w-lg` centered

**Grid System**:
- Plans section: `grid-cols-1 md:grid-cols-2 lg:grid-cols-2` (max 2 columns for emphasis)
- Feature/benefits: `grid-cols-1 md:grid-cols-3` for icons/stats

**Vertical Rhythm**:
- Section padding: `py-16 md:py-24`
- Component spacing: `gap-8 md:gap-12`
- Card internal padding: `p-6 md:p-8`

---

## Component Library

### Navigation
- Fixed top navigation with blur backdrop (`backdrop-blur-md bg-white/90`)
- Logo left, CTA button right
- Mobile: Hamburger menu (optional if simple enough to keep visible)

### Hero Section
- Height: `min-h-[600px] md:min-h-[700px]`
- Full-width background image with dark overlay (40-50% opacity)
- Centered content with headline, subtitle, primary CTA
- CTA button: Blurred glass background (`backdrop-blur-md bg-white/20 border border-white/30`)

### Plan Cards
- White background with subtle shadow (`shadow-lg hover:shadow-xl`)
- Border radius: `rounded-2xl`
- Padding: `p-8`
- Structure: 
  - Plan type badge at top (pill shape, colored)
  - Plan name (font-semibold, text-2xl)
  - Duration subtitle (text-gray-600)
  - Description (text-gray-700, leading-relaxed)
  - Price (large, bold - text-4xl font-bold with "R$" prefix)
  - CTA button at bottom (full-width)

**Card Hover State**: Lift effect with `transform hover:-translate-y-2 transition-all duration-300`

### PIX Payment Modal
- Overlay: Dark backdrop (`bg-black/60 backdrop-blur-sm`)
- Modal: White card, centered, `rounded-3xl`, `max-w-lg`
- QR Code: Centered, with border/padding
- Elements:
  - Close button (top-right, X icon)
  - Plan summary (name, duration, price)
  - QR Code display area (`bg-white p-8 rounded-xl border-2 border-gray-200`)
  - PIX code string (monospace font, `font-mono text-xs`, in copyable box)
  - "Copy PIX Code" button (secondary style)
  - "Confirm Payment" button (primary style)
  - Timer/status indicator

### Buttons

**Primary CTA** (e.g., "Assinar Agora", "Gerar PIX"):
- Background: Blue gradient (`bg-gradient-to-r from-[#007BFF] to-[#00AEEF]`)
- Text: White, font-semibold
- Padding: `px-8 py-4`
- Border radius: `rounded-full`
- Hover: Brightness increase (`hover:brightness-110`)

**Secondary** (e.g., "Copiar Código"):
- Background: White with blue border (`border-2 border-[#007BFF]`)
- Text: Blue (#007BFF)
- Same padding/radius as primary
- Hover: Light blue background (`hover:bg-blue-50`)

**Glass Buttons** (Hero section only):
- Background: `backdrop-blur-md bg-white/20`
- Border: `border border-white/30`
- Text: White with text shadow
- No hover state (as specified)

### Confirmation/Success State
- Green checkmark icon (Heroicons or similar)
- Success message with `text-green-600`
- Subtle animation (fade-in or scale)

---

## Page Structure

### 1. Hero Section
**Height**: 80vh minimum  
**Content**: 
- Background: Full-width motivational gym image (people training, energetic atmosphere)
- Overlay gradient: Dark blue to transparent (`bg-gradient-to-b from-black/60 to-black/30`)
- Centered content: BlueFit logo/name, tagline, primary CTA
- Scroll indicator at bottom (subtle chevron)

### 2. Plans Section
**Layout**: 2-column grid (desktop), stacked (mobile)  
**Content**:
- Section header: "Escolha Seu Plano"
- Two cards: Musculação plan + Lutas plan
- Each card fully detailed with all info needed to decide

### 3. Benefits/Features Section (Optional but Recommended)
**Layout**: 3-column icon grid  
**Content**: Quick benefits (e.g., "Sem Fidelidade", "Pagamento Fácil", "Acesso Total")

### 4. Footer
**Content**:
- BlueFit branding/logo
- Contact info (phone, email, address)
- Social media links (icons)
- Copyright notice
- Background: Light gray (`bg-gray-50`)

---

## Images

### Hero Image
**Description**: High-energy gym environment showing people actively training. Bright, motivational, diverse participants. Shot with natural lighting, slight motion blur to convey energy.  
**Placement**: Full-width background of hero section  
**Treatment**: Dark overlay to ensure text readability

### Plan Card Icons (Optional)
Small decorative icons representing plan types (dumbbell for musculação, boxing glove for lutas) - use from Heroicons or Font Awesome

---

## Animations

**Use Sparingly** - Only where they enhance UX:
- Card hover lift (transform + shadow)
- Button hover brightness/background
- Modal fade-in/out
- QR Code appearance (subtle scale or fade)
- Success checkmark (scale bounce)

**No animations on**: Hero section, text elements, navigation

---

## Accessibility
- Maintain 4.5:1 contrast ratio for all text
- Focus states for all interactive elements (blue ring)
- Semantic HTML structure
- ARIA labels for modal, buttons
- Keyboard navigation support

---

## Icon Library
**Font Awesome** (CDN) for: Close (X), Checkmark, Copy, Social media icons
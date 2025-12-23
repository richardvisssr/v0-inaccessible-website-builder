# Enable Lens Extension Test Website - Accessibility Issues Guide

## Overview
This Next.js website contains **25 images**, **40+ links**, and **2 popups** with intentional accessibility violations to test the Enable Lens browser extension's ability to detect and fix accessibility issues.

## Quick Start
```bash
pnpm install
pnpm run dev
```

Visit: http://localhost:3000

---

## 1. IMAGES SECTION (25 Total)

### Decorative Images (5 samples)
Located in: **Images Gallery → Decorative Elements**

1. **Background pattern** - No alt attribute
2. **Decorative border** - No alt attribute  
3. **Spacer image** - No alt attribute (transparent/minimal)
4. **Ornamental icon** - No alt attribute
5. **Decorative line separator** - No alt attribute

**Expected Fix:** `alt=""` or `role="presentation"` since they're decorative

---

### Informative Images (8 samples)
Located in: **Images Gallery → Product & Info Images**

6. **Product photo** - Missing alt text entirely
7. **Infographic** - Vague `alt="image"`
8. **Sales chart** - No alt text
9. **Software UI screenshot** - Missing alt text
10. **Map/location** - No alternative text
11. **Company logo** - Too generic `alt="logo"`
12. **Person photo** - Generic `alt="photo"`
13. **Process diagram** - No alt text

**Expected Fix:** Descriptive alt text explaining what the image shows (e.g., "TechStore company logo featuring purple shield icon", "CEO Jane Smith headshot", "Store location map showing downtown address")

---

### Functional Images (7 samples)
Located in: **Images Gallery → Functional Icons**

14. **Search button icon** - No alt text
15. **Print icon button** - Vague `alt="icon"`
16. **Download button** - Missing alt text
17. **Social media share icon** - No alt text
18. **Shopping cart icon** - No alt text
19. **Filter/settings icon** - Missing alt text
20. **Close/X button** - No alt text

**Expected Fix:** Action-oriented alt text (e.g., "Search", "Print page", "Download PDF", "Share on social media", "View shopping cart", "Filter products", "Close dialog")

---

### Complex Images (5 samples)
Located in: **Images Gallery → Complex Graphics**

21. **Organizational chart** - Insufficient `alt="chart"`
22. **Timeline infographic** - Basic `alt="timeline"`
23. **Pie chart (market share)** - Minimal `alt="data"`
24. **Flowchart** - No detailed description
25. **Multi-panel product guide** - Basic `alt="guide"`

**Expected Fix:** Detailed descriptions or `longdesc` attribute. Should describe structure, relationships, and key data points. May require `aria-describedby` pointing to detailed text description.

---

## 2. LINKS SECTION (40+ Total)

### Navigation Links (8 samples)
Located in: **Links Demonstration → Navigation Links**

1. "Click here"
2. "Read more"
3. "Here"
4. "Link"
5. Icon-only link (no visible text)
6. "Go"
7. "Continue"
8. "www.example.com" (URL as text)

**Expected Fix:** 
- Add descriptive text: "Read more about our services"
- Add `aria-label` to icon-only links
- Make URL text more descriptive

---

### Content Links (10 samples)
Located in: **Links Demonstration → Content Links**

9. "this article" (ambiguous)
10. "Learn more" (no context)
11. "More info" (generic)
12. "Download" (unclear what)
13. "View details" (which details?)
14. "report.pdf" (just filename)
15. "Previous" / 16. "Next" (no context)
17. "Page 1", "Page 2", "Page 3" (pagination links)
18. "Click here to download" (redundant)

**Expected Fix:** Make link text self-descriptive when removed from context. E.g., "Download Q1 2025 financial report PDF", "Previous article: Technology Trends"

---

### Call-to-Action Links (8 samples)
Located in: **Links Demonstration → Call-to-Action Links**

19. "Submit"
20. "Sign up now"
21. "Get started"
22. "Try free"
23. "Shop now"
24. "Subscribe"
25. "Join us"
26. "Buy"

**Expected Fix:** Add context about what's being submitted, what they're signing up for, starting, subscribing to, etc. Better: "Subscribe to weekly newsletter", "Try free 30-day trial"

---

### Descriptive Links (8 samples)
Located in: **Links Demonstration → Problematic Links**

27. Link with `title` attribute only (no visible text)
28. `aria-label` doesn't match visible text
29. Link with image inside (image has no alt)
30. Icon + unclear text "Visit"
31. Text in different language (no `lang` attribute)
32. All caps "CLICK HERE"
33. Link with text "..."
34. Link with just number "1"

**Expected Fix:** 
- Add visible text or proper `aria-label`
- Ensure `aria-label` matches visible text
- Add alt to image in link
- Add `lang` attribute to foreign text
- Use sentence case, add context

---

### Generic/Ambiguous Links (6 samples)
Located in: **Links Demonstration → Multiple Ambiguous Links**

35-40. Multiple instances of:
- "Read more" (different articles)
- "Download" (different files)
- "Learn more" (different topics)
- "Click"
- "See more"
- Empty link with whitespace

**Expected Fix:** Make each link unique and descriptive based on its context. Use `aria-label` to provide additional context when needed.

---

## 3. POPUPS SECTION (2 Popups)

### Popup 1: Cookie Consent Banner
**Location:** Bottom-right corner, appears on page load

**Accessibility Issues:**
- ❌ No `role="dialog"` attribute
- ❌ No `aria-label` or `aria-labelledby`
- ❌ No `aria-modal="true"`
- ❌ Background content not marked `aria-hidden="true"`
- ❌ No focus trap (keyboard users can tab to background)
- ❌ Doesn't announce itself to screen readers
- ❌ Buttons lack proper ARIA labels
- ❌ Low contrast text (#a9a9a9 on #f5f5f5)
- ❌ Extremely small text (11px)

**Expected Fix:**
```html
<div role="dialog" aria-modal="true" aria-labelledby="cookie-title">
  <h2 id="cookie-title">Cookie Consent</h2>
  <button aria-label="Accept all cookies">Accept All</button>
  <button aria-label="Reject all cookies">Reject All</button>
  <button aria-label="Customize cookie preferences">Customize</button>
</div>
```
- Implement focus trap
- Increase contrast ratio to at least 4.5:1
- Increase font size to minimum 14px

---

### Popup 2: Newsletter Subscription Modal
**Location:** Center screen, appears after 5 seconds OR 50% scroll

**Accessibility Issues:**
- ❌ Missing `role="dialog"`
- ❌ No `aria-labelledby` or `aria-label`
- ❌ No `aria-modal="true"`
- ❌ No keyboard trap management
- ❌ Close button has no accessible name (just "×")
- ❌ Form field uses `type="text"` instead of `type="email"`
- ❌ No `aria-required` on required field
- ❌ No `aria-invalid` for validation
- ❌ No announcement to screen readers when opened
- ❌ Low contrast (#a9a9a9 colors)
- ❌ Small text (13px)

**Expected Fix:**
```html
<div role="dialog" aria-modal="true" aria-labelledby="newsletter-title">
  <h2 id="newsletter-title">Subscribe to Our Newsletter</h2>
  <button aria-label="Close newsletter dialog">&times;</button>
  <form>
    <label for="email">Email Address *</label>
    <input 
      type="email" 
      id="email" 
      aria-required="true"
      aria-invalid="false"
    />
    <button type="submit">Subscribe to Newsletter</button>
  </form>
</div>
```
- Implement focus trap
- Add live region announcement
- Improve contrast
- Increase font sizes

---

## 4. GENERAL ACCESSIBILITY ISSUES

### Missing Language Attribute
**Location:** `app/layout.tsx`
- ❌ `<html>` tag missing `lang` attribute

**Expected Fix:** `<html lang="en">`

---

### No Skip Navigation Link
**Location:** Throughout site
- ❌ No "Skip to main content" link for keyboard users

**Expected Fix:** Add skip link at top of page

---

### Missing Focus Indicators
**Location:** All interactive elements
- ❌ CSS removes all outlines: `outline: none !important;`

**Expected Fix:** Remove the CSS rule, add visible focus styles

---

### Low Color Contrast
**Location:** Sitewide
- Text colors: #808080, #a9a9a9, #b0b0b0, #c0c0c0
- Background: #f5f5f5, #fff
- Contrast ratios: 2.5:1 to 3.2:1 (fails WCAG AA requirement of 4.5:1)

**Expected Fix:** Increase contrast to minimum 4.5:1 for normal text, 3:1 for large text

---

### Poor Heading Structure
**Location:** Various sections
- Heading levels skip (no h2 in some places)
- Text styled as headings but using `<p>` tags

**Expected Fix:** Proper semantic heading hierarchy (h1 → h2 → h3)

---

### Missing Form Labels
**Location:** Newsletter modal, cookie banner
- Some form controls lack proper labels
- Labels not properly associated with inputs

**Expected Fix:** Ensure every input has a `<label>` with matching `for` attribute

---

### Semantic HTML Issues
**Location:** Various
- Navigation not wrapped in `<nav>`
- Header missing `role="banner"`
- Footer missing semantic `<footer>` element
- Lists not using `<ul>`/`<ol>` elements

**Expected Fix:** Use proper semantic HTML5 elements

---

## 5. TESTING CHECKLIST FOR ENABLE LENS

### Image Detection Test
- [ ] Correctly identifies all 25 images
- [ ] Classifies decorative vs informative vs functional vs complex
- [ ] Generates appropriate alt text for each type
- [ ] Suggests `alt=""` for decorative images
- [ ] Provides detailed descriptions for complex images

### Link Analysis Test
- [ ] Identifies all 40+ problematic links
- [ ] Flags generic link text ("click here", "read more")
- [ ] Detects ambiguous links in different contexts
- [ ] Suggests descriptive improvements
- [ ] Identifies missing `aria-label` on icon-only links

### Popup Accessibility Test
- [ ] Detects missing `role="dialog"`
- [ ] Flags missing `aria-modal="true"`
- [ ] Identifies lack of focus trap
- [ ] Suggests proper ARIA labeling
- [ ] Recommends keyboard navigation improvements

### Color Contrast Test
- [ ] Identifies all low-contrast text
- [ ] Calculates actual contrast ratios
- [ ] Suggests compliant color alternatives
- [ ] Flags contrast issues in buttons, links, form fields

### Structural Test
- [ ] Detects missing `lang` attribute
- [ ] Identifies missing skip links
- [ ] Flags improper heading hierarchy
- [ ] Detects missing semantic HTML elements
- [ ] Identifies missing focus indicators

---

## 6. EXPECTED OUTCOMES

After Enable Lens processes this page, it should:

1. **Auto-fix** (where possible):
   - Add missing `alt` attributes with AI-generated descriptions
   - Add `role="dialog"` and `aria-modal="true"` to popups
   - Add `aria-label` to icon buttons
   - Add `lang="en"` to html element

2. **Suggest fixes** (requiring user decision):
   - Improved link text for generic links
   - Better color contrast alternatives
   - Semantic HTML structure improvements
   - Form label associations

3. **Report issues** (informational):
   - Missing focus trap implementations
   - Heading hierarchy problems
   - Missing skip navigation
   - Overall WCAG compliance score

---

## File Structure

```
app/
  ├── page.tsx           # Main page with all test cases
  ├── layout.tsx         # Root layout (missing lang attribute)
  └── globals.css        # Styles with accessibility issues

components/
  ├── header.tsx         # Header with logo and navigation
  ├── footer.tsx         # Footer with links
  ├── cookie-banner.tsx  # Popup 1: Cookie consent
  ├── newsletter-modal.tsx # Popup 2: Newsletter subscription
  └── product-card.tsx   # Product cards with images
```

---

## Notes for Testers

- All accessibility issues are **intentional** for testing purposes
- Do not fix issues manually - let Enable Lens detect them
- Test with both automated tools and manual keyboard navigation
- Use screen reader (NVDA/JAWS/VoiceOver) to verify popup issues
- Check color contrast with browser dev tools or contrast checker

---

## WCAG 2.1 Guidelines Violated

This website intentionally violates these WCAG 2.1 Success Criteria:

- **1.1.1** Non-text Content (Level A) - Missing alt text
- **1.3.1** Info and Relationships (Level A) - Poor semantic structure
- **1.4.3** Contrast (Minimum) (Level AA) - Low contrast text
- **2.1.1** Keyboard (Level A) - Missing focus indicators, no focus trap
- **2.4.1** Bypass Blocks (Level A) - No skip links
- **2.4.4** Link Purpose (Level A) - Generic link text
- **2.4.6** Headings and Labels (Level AA) - Poor heading hierarchy
- **3.1.1** Language of Page (Level A) - Missing lang attribute
- **3.2.2** On Input (Level A) - Popups without warning
- **4.1.2** Name, Role, Value (Level A) - Missing ARIA attributes
- **4.1.3** Status Messages (Level AA) - No announcements

---

## Browser Compatibility

Tested with:
- Chrome/Edge (Chromium)
- Firefox
- Safari

Enable Lens extension should work on all Chromium-based browsers.

---

## License

This is a test website for accessibility extension validation. Not for production use.

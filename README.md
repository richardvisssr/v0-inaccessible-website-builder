# Enable Lens Extension Test Website

A comprehensive Next.js website designed to test the **Enable Lens** browser extension's ability to detect and fix accessibility issues.

[![Built with Next.js](https://img.shields.io/badge/Built%20with-Next.js%2016-black?style=for-the-badge&logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)

## 🎯 Purpose

This website contains **intentional accessibility violations** across:
- **25 Images** with various alt text issues
- **40+ Links** with problematic text and structure
- **2 Popups** missing proper ARIA attributes and focus management
- **Multiple color contrast violations**
- **Missing semantic HTML and ARIA landmarks**

## 🚀 Quick Start

```bash
# Install dependencies
pnpm install

# Run development server
pnpm run dev

# Open browser
# Visit: http://localhost:3000
```

## 📋 What's Included

### 1. Images Section (25 samples)
- **5 Decorative images** - Missing alt attributes
- **8 Informative images** - Missing or inadequate alt text
- **7 Functional images** - Icon buttons without proper labels
- **5 Complex images** - Charts/diagrams without detailed descriptions

### 2. Links Section (40+ samples)
- **8 Navigation links** - Generic text like "Click here", "Read more"
- **10 Content links** - Ambiguous in-text links
- **8 CTA links** - Unclear call-to-action buttons
- **8 Problematic links** - Icon-only, title attribute only, mismatched aria-labels
- **6+ Generic/ambiguous links** - Multiple "Read more" in different contexts

### 3. Popups Section (2 modals)
- **Cookie Consent Banner** - Missing role="dialog", aria-modal, focus trap
- **Newsletter Modal** - Missing ARIA attributes, improper form labels

### 4. General Issues
- Missing `lang` attribute on `<html>`
- No skip navigation links
- Removed focus indicators (outline: none)
- Extremely low color contrast throughout
- Poor heading hierarchy
- Missing semantic HTML elements

## 📖 Documentation

See **[ACCESSIBILITY_TEST_GUIDE.md](./ACCESSIBILITY_TEST_GUIDE.md)** for:
- Complete list of all 67+ accessibility issues
- Expected fixes for each issue
- Testing checklist for Enable Lens
- WCAG 2.1 guidelines violated
- File structure and implementation details

## 🧪 Testing the Enable Lens Extension

1. **Install Enable Lens** browser extension
2. **Open this website** at http://localhost:3000
3. **Activate Enable Lens** on the page
4. **Verify detection** of all intentional issues
5. **Apply fixes** and validate improvements
6. **Check the test guide** to ensure all 67+ issues were found

## 📁 Project Structure

```
app/
  ├── page.tsx              # Main test page with all issues
  ├── layout.tsx            # Root layout (missing lang attribute)
  ├── globals.css           # Styles with low contrast
  └── about/page.tsx        # Additional test pages
      cart/page.tsx
      products/page.tsx

components/
  ├── header.tsx            # Navigation with accessibility issues
  ├── footer.tsx            # Footer with generic links
  ├── cookie-banner.tsx     # Popup #1: Cookie consent
  ├── newsletter-modal.tsx  # Popup #2: Newsletter subscription
  └── product-card.tsx      # Product cards with missing alt text
```

## ⚠️ Important Notes

- **All accessibility issues are intentional** for testing purposes
- **Do not manually fix issues** - let Enable Lens detect and fix them
- This is **NOT** a production-ready website
- Use with screen readers (NVDA/JAWS/VoiceOver) for comprehensive testing

## 🔍 WCAG Violations Included

This website intentionally violates:
- 1.1.1 Non-text Content
- 1.3.1 Info and Relationships
- 1.4.3 Contrast (Minimum)
- 2.1.1 Keyboard
- 2.4.1 Bypass Blocks
- 2.4.4 Link Purpose
- 2.4.6 Headings and Labels
- 3.1.1 Language of Page
- 4.1.2 Name, Role, Value
- 4.1.3 Status Messages

## 🛠️ Built With

- **Next.js 16.0.0** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling (with intentional low contrast)
- **React 19** - UI library

## 📝 License

This is a test website for accessibility extension validation. Not for production use.

---

**Created for testing the Enable Lens browser extension**
# Customisation Guide — Vize Footer

Follow these straightforward steps to customize text, colors, and assets:

1. **Brand Name & Titles**: Open `index.html` in any text editor and search for `Vize Footer` to replace with your brand.
2. **Background Video / Images**: Search for video tags with `src=` to replace with your own MP4 files.
3. **Accent Colors**: Look for CSS variables or color values in the `<style>` block.
4. **Navigation Links**: Update anchor `href` links in the header section.
5. **Contact Actions**: Change email links or CTA buttons to your booking/contact URL.


### Current UI palette

Ordinary accent and heading UI uses `--vize-blue: #6B3FA0` and `--slate-900: #1E1730` across `.logo-icon-box`, `.pillar-btn:hover/.is-active`, `.social-btn:hover`, and `.nav-col a:hover` (preserving exact `0.25` shadow alpha). Keep the `#F0F1F3` canvas behind `.glass-wordmark`, `<filter id="glass-effect">`, and `.liquid-glass` unchanged.

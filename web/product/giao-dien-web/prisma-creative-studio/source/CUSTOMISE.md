# Customisation Guide — Prisma Creative Studio

Follow these straightforward steps to customize text, colors, and assets:

1. **Brand Name & Titles**: Open `index.html` in any text editor and search for `Prisma Creative Studio` to replace with your brand.
2. **Background Video / Images**: Search for video tags with `src=` to replace with your own MP4 files.
3. **Accent Colors**: Look for CSS variables or color values in the `<style>` block.
4. **Navigation Links**: Update anchor `href` links in the header section.
5. **Contact Actions**: Change email links or CTA buttons to your booking/contact URL.


### Current UI palette

Ordinary page/about/card UI uses `--prisma-bg: #281a14`, `--prisma-about: #130f0d`, `--prisma-card: #26201b`, `--prisma-ink: #cee3e3`, `--prisma-gray: #c496a6`, and `--prisma-dim: #BBA79A`. Keep the hero black frame, Prisma LUT dataset, `--prisma-video-filter`, and media/noise operators separate from ordinary UI tokens.

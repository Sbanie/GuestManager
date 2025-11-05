# Image Management Guide

This document explains how to add and update images for the GBVF Event Management System.

## Current Images on the Site

The landing page currently displays images for:

1. **Gala Dinner Panelists** (2 portrait images)
   - His Majesty King Misuzulu kaZwelithini
   - His Excellency Deputy President Paul Mashatile

2. **Men Unite March** (1 hero/banner image)
   - March event promotional image

3. **Legacy Project** (1 banner image)
   - Safety tracking device demonstration

## How to Update Images

All image URLs are centrally managed in: `src/lib/images.ts`

### Method 1: Using External Image URLs (Easiest)

1. Host your images on a service like:
   - Pexels (free stock photos)
   - Unsplash (free stock photos)
   - Imgur
   - Any image hosting service

2. Open `src/lib/images.ts`

3. Replace the URL values with your image URLs:

```typescript
export const eventImages = {
  kingMisuzulu: 'YOUR_IMAGE_URL_HERE',
  deputyPresident: 'YOUR_IMAGE_URL_HERE',
  safetyDevice: 'YOUR_IMAGE_URL_HERE',
  marchHero: 'YOUR_IMAGE_URL_HERE',
};
```

### Method 2: Using Supabase Storage (Recommended for Production)

1. **Upload images to Supabase Storage:**
   ```bash
   # Using Supabase Dashboard:
   # 1. Go to Storage in your Supabase Dashboard
   # 2. Create a bucket called "event-images" (make it public)
   # 3. Upload your images
   ```

2. **Get the public URL:**
   - After uploading, click on the image
   - Copy the public URL
   - Format: `https://[project-ref].supabase.co/storage/v1/object/public/event-images/[filename]`

3. **Update `src/lib/images.ts`:**
   ```typescript
   export const eventImages = {
     kingMisuzulu: 'https://your-project.supabase.co/storage/v1/object/public/event-images/king-misuzulu.jpg',
     deputyPresident: 'https://your-project.supabase.co/storage/v1/object/public/event-images/deputy-president.jpg',
     // ... etc
   };
   ```

### Method 3: Using Local Files

1. **Place images in the public folder:**
   ```bash
   mkdir -p public/images
   cp your-image.jpg public/images/
   ```

2. **Update `src/lib/images.ts` with relative paths:**
   ```typescript
   export const eventImages = {
     kingMisuzulu: '/images/king-misuzulu.jpg',
     deputyPresident: '/images/deputy-president.jpg',
     safetyDevice: '/images/safety-device.jpg',
     marchHero: '/images/march-hero.jpg',
   };
   ```

3. **Rebuild the project:**
   ```bash
   npm run build
   ```

## Image Specifications

### Recommended Sizes

| Image Type | Recommended Size | Aspect Ratio | Format |
|-----------|-----------------|--------------|--------|
| Panelist Portraits | 400 x 500 px | 4:5 (Portrait) | JPG/PNG |
| Banner/Hero Images | 800 x 450 px | 16:9 (Landscape) | JPG/PNG |
| Safety Device | 800 x 450 px | 16:9 (Landscape) | JPG/PNG |

### Optimization Tips

1. **Compress images before uploading:**
   - Use tools like TinyPNG, ImageOptim, or Squoosh
   - Target file size: < 200KB per image

2. **Use appropriate formats:**
   - JPG for photos
   - PNG for images with transparency
   - WebP for best compression (modern browsers)

3. **Responsive images:**
   - The site automatically handles responsive display
   - Upload high-quality originals, they'll be scaled appropriately

## Adding New Image Types

If you want to add additional images to the landing page:

1. **Add the image URL to `src/lib/images.ts`:**
   ```typescript
   export const eventImages = {
     // ... existing images
     newImage: 'YOUR_IMAGE_URL',
   };
   ```

2. **Use the image in `src/components/LandingPage.tsx`:**
   ```tsx
   <img
     src={eventImages.newImage}
     alt="Descriptive alt text"
     className="w-full h-full object-cover"
   />
   ```

## Image Placeholders

Currently using placeholder images from Pexels. These are:
- **Professional quality** stock photos
- **Royalty-free** for use
- **Should be replaced** with actual event photos

## Testing Your Images

After updating image URLs:

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Check the landing page to verify images load correctly

3. Test on different screen sizes:
   - Desktop (1920px+)
   - Tablet (768px-1024px)
   - Mobile (320px-767px)

## Troubleshooting

### Images Not Loading?

1. **Check the URL is publicly accessible**
   - Open the URL in a browser to verify

2. **Check for CORS issues**
   - Some image hosts may block cross-origin requests
   - Use Supabase Storage or local files to avoid CORS

3. **Verify file paths**
   - For local files, ensure they're in the `public/` directory
   - Paths should start with `/` (e.g., `/images/photo.jpg`)

4. **Check image formats**
   - Supported: JPG, PNG, WebP, GIF, SVG
   - Avoid: TIFF, BMP (not web-optimized)

### Images Loading Slowly?

1. **Compress your images** - Large files slow down page load
2. **Use a CDN** - Services like Cloudflare, Supabase, or Vercel Edge
3. **Check image dimensions** - Don't use 4K images for small displays

## Security Notes

- Never commit sensitive images to the repository
- Use environment variables for private image URLs
- Keep Supabase Storage buckets private if images contain sensitive content
- Use signed URLs for temporary access to private images

## Quick Reference

```typescript
// File: src/lib/images.ts

export const eventImages = {
  kingMisuzulu: 'URL_HERE',        // Portrait 400x500
  deputyPresident: 'URL_HERE',      // Portrait 400x500
  safetyDevice: 'URL_HERE',         // Landscape 800x450
  marchHero: 'URL_HERE',            // Landscape 800x450
  galaVenue: 'URL_HERE',            // Optional - not yet used
  community: 'URL_HERE',            // Optional - not yet used
};
```

## Need Help?

- Check the console for error messages
- Verify your Supabase project URL and storage bucket settings
- Ensure images are publicly accessible
- Test URLs in a browser before adding to the site

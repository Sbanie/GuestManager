/**
 * Image URLs for the GBVF Events
 *
 * IMPORTANT: Replace these placeholder URLs with actual event images
 * To use custom images:
 * 1. Upload images to your hosting service or use Supabase Storage
 * 2. Replace the URLs below with your actual image URLs
 * 3. Ensure images are optimized for web (compressed, appropriate sizes)
 */

export const eventImages = {
  // Gala Dinner Panelists
  kingMisuzulu: 'https://www.redefined-itgroup.co.za/wp-content/uploads/2025/11/King-MisiZulu.png?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop',
  deputyPresident: 'https://www.redefined-itgroup.co.za/wp-content/uploads/2025/11/Paul-Mashatile.png?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop',

  // Legacy Project
  safetyDevice: 'https://images.pexels.com/photos/4350178/pexels-photo-4350178.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',

  // Men Unite March
  marchHero: 'https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',

  // Additional placeholder images for future use
  galaVenue: 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
  community: 'https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&fit=crop',
};

/**
 * Helper function to get image URL
 * @param key - The image key from eventImages
 * @returns The image URL
 */
export function getEventImage(key: keyof typeof eventImages): string {
  return eventImages[key];
}

/**
 * Instructions for updating images:
 *
 * Method 1: Using external URLs (Pexels, Unsplash, etc.)
 * - Simply replace the URL strings above
 * - Ensure images are publicly accessible
 *
 * Method 2: Using Supabase Storage
 * 1. Upload images to Supabase Storage bucket
 * 2. Make the bucket public or generate signed URLs
 * 3. Replace URLs above with Supabase Storage URLs
 *    Format: https://[project-ref].supabase.co/storage/v1/object/public/[bucket-name]/[file-path]
 *
 * Method 3: Using local assets
 * 1. Place images in /public/images/ folder
 * 2. Replace URLs with relative paths like: '/images/king-misuzulu.jpg'
 *
 * Recommended image sizes:
 * - Panelist portraits: 400x500px (portrait orientation)
 * - Hero/banner images: 800x450px (landscape orientation)
 * - Safety device: 800x450px
 * - Compress images to reduce file size while maintaining quality
 */

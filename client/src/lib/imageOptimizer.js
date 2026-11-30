/**
 * Image URL Optimization Utility
 * Leverages Cloudinary's on-the-fly transformation API to serve the right size
 * in the right format (WebP/AVIF) with zero extra storage cost.
 *
 * Three tiers:
 *   thumb    – 400 px wide  (~40–60 KB)   → catalog grid cards
 *   standard – 1000 px wide (~120–180 KB) → main bike detail page
 *   hires    – 1800 px wide (~300–450 KB) → zoom / lightbox
 */

const TIERS = {
  thumb:    { w: 400,  q: 'auto:low'  },
  standard: { w: 1000, q: 'auto:good' },
  hires:    { w: 1800, q: 'auto:best' },
};

/** Build a single Cloudinary URL at the requested width + quality. */
function buildCloudinaryUrl(url, width, quality = 'auto:good') {
  // Strip any existing transformation block so we don't double-inject
  const clean = url.replace(/\/upload\/[^/]*\//, '/upload/');
  return clean.replace('/upload/', `/upload/f_auto,q_${quality},w_${width},c_limit/`);
}

/**
 * Returns one optimised URL for the given width.
 * Falls back gracefully for Unsplash and plain URLs.
 *
 * @param {string} url   - Raw Cloudinary / Unsplash / other URL
 * @param {number} width - Desired pixel width (default 800)
 */
export function optimizeImageUrl(url, width = 800) {
  if (!url || typeof url !== 'string') return url;

  if (url.includes('cloudinary.com') && url.includes('/upload/')) {
    return buildCloudinaryUrl(url, width);
  }

  if (url.includes('images.unsplash.com')) {
    if (url.includes('auto=format')) return url;
    return `${url}${url.includes('?') ? '&' : '?'}auto=format&fit=crop&w=${width}&q=80`;
  }

  return url;
}

/**
 * Returns a { src, srcSet, sizes } object for use in <img> tags.
 *
 * Usage in JSX:
 *   const imgs = buildSrcSet(vehicle.thumbnail || vehicle.images?.[0]?.url);
 *   <img src={imgs.src} srcSet={imgs.srcSet} sizes={imgs.sizes} ... />
 *
 * @param {string} url        - Raw image URL
 * @param {'thumb'|'standard'|'hires'} defaultTier - Which tier is the default src
 */
export function buildSrcSet(url, defaultTier = 'standard') {
  if (!url || typeof url !== 'string') {
    return { src: url, srcSet: undefined, sizes: undefined };
  }

  const isCloudinary = url.includes('cloudinary.com') && url.includes('/upload/');

  if (!isCloudinary) {
    // For non-Cloudinary URLs just return the URL as-is
    return { src: optimizeImageUrl(url, TIERS[defaultTier].w), srcSet: undefined, sizes: undefined };
  }

  const thumb    = buildCloudinaryUrl(url, TIERS.thumb.w,    TIERS.thumb.q);
  const standard = buildCloudinaryUrl(url, TIERS.standard.w, TIERS.standard.q);
  const hires    = buildCloudinaryUrl(url, TIERS.hires.w,    TIERS.hires.q);

  return {
    src: defaultTier === 'thumb' ? thumb : defaultTier === 'hires' ? hires : standard,
    srcSet: `${thumb} 400w, ${standard} 1000w, ${hires} 1800w`,
    // Catalog cards ≤ 640 px get thumb; detail page & wider get standard
    sizes: '(max-width: 640px) 400px, (max-width: 1280px) 1000px, 1800px',
  };
}

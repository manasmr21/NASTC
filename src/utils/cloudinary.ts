/**
 * NASTC Cloudinary Asset Integration
 * Folder-wise cloud media resolver with automatic fallback to local public assets.
 */

const CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME || "";

export interface CloudinaryTransformOptions {
  width?: number;
  height?: number;
  crop?: "fill" | "fit" | "limit" | "thumb" | "scale";
  quality?: "auto" | number | string;
  format?: "auto" | "webp" | "avif" | "png" | "jpg";
}

/**
 * Builds an optimized Cloudinary delivery URL with automatic format and quality negotiation.
 * Falls back to local asset path if NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME is not configured.
 */
export function getCloudinaryUrl(
  publicId: string,
  fallbackLocalPath: string,
  options?: CloudinaryTransformOptions
): string {
  if (!CLOUD_NAME) {
    return fallbackLocalPath;
  }

  const transforms: string[] = ["f_auto", "q_auto"];

  if (options?.width) transforms.push(`w_${options.width}`);
  if (options?.height) transforms.push(`h_${options.height}`);
  if (options?.crop) transforms.push(`c_${options.crop}`);
  if (options?.quality && options.quality !== "auto") transforms.push(`q_${options.quality}`);
  if (options?.format && options.format !== "auto") transforms.push(`f_${options.format}`);

  const transformString = transforms.join(",");
  const cleanPublicId = publicId.replace(/^\//, "");

  return `https://res.cloudinary.com/${CLOUD_NAME}/image/upload/${transformString}/${cleanPublicId}`;
}

/**
 * Folder-wise Cloudinary Asset Registry for NASTC
 * - Only gallery pictures and gallery milestone items are fetched from Cloudinary.
 * - Branding (logo), Hero graphics, About artwork, and cell morphologies are served from local assets.
 */
export const CLOUDINARY_ASSETS = {
  // 1. Branding & Logo (Always Local)
  logo: {
    official: "/images/logo.png",
    emblem: "/images/nastc-emblem.png",
  },

  // 2. Hero Section (Always Local)
  hero: {
    fluidWaveBg: "/images/new-bg-hero.png",
    flowBg: "/images/hero-flow-bg.jpg",
    rbcBlur: "/images/cells/rbc_blur.png",
    sickleBlur: "/images/cells/sickle_blur.png",
  },

  // 3. About Section (Always Local)
  about: {
    cellularComposite: "/images/about-composite-art-trans.png",
  },

  // 4. Diseases & Cell Morphology Section (Always Local)
  diseases: {
    sickleCell: "/images/cells/sickle_cell_arch.png",
    sickleCellClassic: "/images/cells/sickle-cell.png",
    thalassemiaCell: "/images/cells/thalassemia-cell.png",
    normalRbc: "/images/cells/rbc_biconcave.png",
    erythrocyte: "/images/cells/erythrocyte.png",
    neutrophil: "/images/cells/wbc_neutrophil.png",
    lymphocyte: "/images/cells/wbc_lymphocyte.png",
  },

  // 5. Gallery Section & Dedicated Gallery Page (Fetched from Cloudinary 'Gallery' folder)
  gallery: {
    r1_1: getCloudinaryUrl("IMG-20260927-WA0025.jpg.jpg", "/images/gallery/gallery_r1_1.jpg"),
    r1_2: getCloudinaryUrl("IMG-20261109-WA0031.jpg.jpg", "/images/gallery/gallery_r1_2.jpg"),
    r1_3: getCloudinaryUrl("IMG-20260927-WA0036_1.jpg.jpg", "/images/gallery/gallery_r1_3.jpg"),
    r2_1: getCloudinaryUrl("IMG-20260927-WA0027_1.jpg.jpg", "/images/gallery/gallery_r2_1.jpg"),
    r2_2: getCloudinaryUrl("IMG-20261109-WA0028.jpg.jpg", "/images/gallery/gallery_r2_2.jpg"),
    r2_3: getCloudinaryUrl("IMG-20261109-WA0027.jpg.jpg", "/images/gallery/gallery_r2_3.jpg"),
    r2_4: getCloudinaryUrl("IMG-20261109-WA0033.jpg.jpg", "/images/gallery/gallery_r2_4.jpg"),
    r3_1: getCloudinaryUrl("IMG-20260927-WA0034.jpg.jpg", "/images/gallery/gallery_r3_1.jpg"),
    r3_2: getCloudinaryUrl("IMG-20261109-WA0023.jpg.jpg", "/images/gallery/gallery_r3_2.jpg"),
    r3_3: getCloudinaryUrl("1000467086.jpg", "/images/gallery/gallery_r3_3.jpg"),
  },

  // 6. Achievements Section (Fetched from Cloudinary gallery photos)
  achievements: {
    udidMilestoneHero: getCloudinaryUrl("IMG-20261109-WA0027.jpg.jpg", "/images/gallery/gallery_r2_3.jpg"),
    symposiumHero: getCloudinaryUrl("IMG-20260927-WA0036_1.jpg.jpg", "/images/gallery/gallery_r1_3.jpg"),
  },

  // 7. Leadership & Members
  members: {
    drArpita: getCloudinaryUrl("president.jpg", ""),
    drRkJena: getCloudinaryUrl("rk-jena.jpg", ""),
    drDinabandhu: getCloudinaryUrl("dinabandhu.jpg", ""),
    drMadhusmita: getCloudinaryUrl("madhusmita.jpg", ""),
  },
} as const;

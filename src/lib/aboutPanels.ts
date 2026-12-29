export interface CutoutPosition {
  top?: string;
  left?: string;
  right?: string;
  bottom?: string;
  width: string;
}

export interface PanelPhoto {
  /** Real photo path. Omit for a placeholder frame. */
  src?: string;
  alt: string;
  /** Shown inside the frame when src is omitted. */
  placeholderLabel?: string;
  /** Optional cutout figure layered on top of this photo (transparent PNG). */
  cutoutSrc?: string;
  cutoutAlt?: string;
  cutoutWidth?: number;
  cutoutHeight?: number;
  /** Size/position for this specific cutout — independent per panel. */
  cutoutPosition?: CutoutPosition;
}

export interface AboutPanelData {
  heading: string;
  paragraph: string;
  /** Single Polaroid-style photo for the left slot. Omit if using photoStrip instead. */
  photoLeft?: PanelPhoto;
  /** A stacked 3-photo strip for the left slot, used instead of photoLeft. */
  photoStrip?: { src: string; alt: string }[];
  /** Size/position for the strip — independent per panel, same shape as CutoutPosition. */
  photoStripPosition?: CutoutPosition;
  /** Rotation in degrees for the strip. Defaults to -6 if omitted. */
  photoStripRotation?: number;
  photoRight: PanelPhoto;
  stickers: {
    starNearLeftPolaroid: string;
    starOrange: string;
    flowerBottomLeft: string;
    starPink: string;
    starRed: string;
    starWhiteRight1: string;
    starWhiteRight2: string;
  };
}

const stickerBase = '/images/stickers';

export const aboutPanels: AboutPanelData[] = [
  {
    heading: 'Code & Craft',
    paragraph:
      "I graduated from Oregon State with a degree in Computer Science and an unreasonable amount of enthusiasm for well-made interfaces. I led engineering at OPEnS Lab until December 2026, and now I'm looking for what's next.",
    photoLeft: {
      src: '/images/about/id-card.jpg',
      alt: 'Tess holding her Oregon State University College of Engineering ID card',
    },
    photoRight: {
      src: '/images/about/grad-crowd.jpg',
      alt: 'Rows of graduates in caps and gowns',
      cutoutSrc: '/images/about/grad-cutout.png',
      cutoutAlt: 'Tess at graduation, wearing honor cords',
      cutoutWidth: 868,
      cutoutHeight: 1200,
      cutoutPosition: {
        bottom: '-20%',
        right: '-19%',
        width: '64%',
      },
    },
    stickers: {
      starNearLeftPolaroid: `${stickerBase}/star-cream-blue.png`,
      starOrange: `${stickerBase}/star-pink-washi.png`,
      flowerBottomLeft: `${stickerBase}/flower-lavender-black.png`,
      starPink: `${stickerBase}/sparkle-orange.png`,
      starRed: `${stickerBase}/star-green-washi.png`,
      starWhiteRight1: `${stickerBase}/star-cream-blue.png`,
      starWhiteRight2: `${stickerBase}/sparkle-orange.png`,
    },
  },
  {
    heading: 'Roots',
    paragraph:
      "Born in New Mexico, raised in Alamos, a tiny pueblo on the skirts of the Madre Occidental mountain range in Sonora. I've spent my life traveling, and that cross-cultural upbringing shapes how I approach the world and my work.",
    photoLeft: {
      src: '/images/about/papel-picado.jpg',
      alt: 'Colorful papel picado banners at a market',
      cutoutSrc: '/images/about/dress-cutout.png',
      cutoutAlt: 'Tess as a child in traditional Mexican dress',
      cutoutWidth: 595,
      cutoutHeight: 1018,
      cutoutPosition: {
        top: '-1%',
        left: '3%',
        width: '25%',
      },
    },
    photoRight: {
      src: '/images/about/desert-sunset.jpg',
      alt: 'High desert sagebrush at sunset',
      cutoutSrc: '/images/about/beach-cutout.png',
      cutoutAlt: 'Tess as a toddler on a beach at sunset',
      cutoutWidth: 692,
      cutoutHeight: 811,
      cutoutPosition: {
        bottom: '-6.5%',
        right: '12%',
        width: '26%',
      },
    },
    stickers: {
      starNearLeftPolaroid: `${stickerBase}/star-cream-blue.png`,
      starOrange: `${stickerBase}/star-orange-black.png`,
      flowerBottomLeft: `${stickerBase}/flower-lavender-black.png`,
      starPink: `${stickerBase}/splash-cream-pink.png`,
      starRed: `${stickerBase}/star-green-washi.png`,
      starWhiteRight1: `${stickerBase}/star-pink-washi.png`,
      starWhiteRight2: `${stickerBase}/sparkle-orange.png`,
    },
  },
  {
    heading: 'Beyond the Screen',
    paragraph:
      'Outside of the office, I enjoy spending my time outdoors, playing guitar, and exploring new cultures through travel. These experiences inspire my work and fuel my creativity.',
    photoStrip: [
      { src: '/images/about/beyond-kimono.jpg', alt: 'Tess and a friend walking a street in Japan wearing kimonos' },
      { src: '/images/about/beyond-hiking.jpg', alt: 'Tess overlooking mountains from a lookout platform' },
      { src: '/images/about/beyond-guitar.jpg', alt: 'A younger Tess holding an electric guitar' },
    ],
    photoStripPosition: {
      top: '-11%',
      left: '5%',
      width: '25%',
    },
    photoStripRotation: -11,
    photoRight: {
      src: '/images/about/beyond-birthday.jpg',
      alt: 'Tess smiling at a graduation cake with a lit candle',
    },
    stickers: {
      starNearLeftPolaroid: `${stickerBase}/star-orange-black.png`,
      starOrange: `${stickerBase}/star-green-washi.png`,
      flowerBottomLeft: `${stickerBase}/flower-lavender-black.png`,
      starPink: `${stickerBase}/star-pink-washi.png`,
      starRed: `${stickerBase}/splash-cream-pink.png`,
      starWhiteRight1: `${stickerBase}/star-cream-blue.png`,
      starWhiteRight2: `${stickerBase}/sparkle-orange.png`,
    },
  },
];
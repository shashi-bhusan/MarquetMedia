// Cloudinary video optimization configurations

/** Same account as `asset-mapping.json` poster URLs — mirrors prod when `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` is unset (e.g. staging). */
export const DEFAULT_CLOUDINARY_CLOUD_NAME = 'dhiqzdvm3';

export function getPublicCloudinaryCloudName(): string {
  const fromEnv = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME?.trim();
  return fromEnv || DEFAULT_CLOUDINARY_CLOUD_NAME;
}

type VideoOptimizationType = 'hero' | 'portfolio' | 'bts' | 'poster';

interface TransformationConfig {
  width?: number;
  height?: number;
  crop?: string;
  gravity?: string;
  quality?: string;
  format?: string;
  fetch_format?: string;
}

interface VideoConfig {
  quality: string;
  format: string;
  flags?: string[];
  transformation: TransformationConfig[];
}

interface VideoOptimizations {
  [key: string]: VideoConfig;
}

export const videoOptimizations: VideoOptimizations = {
  hero: {
    quality: 'auto:best',
    format: 'mp4',
    flags: ['progressive:semi', 'immutable_cache'],
    transformation: [
      {
        width: 1920,
        height: 1080,
        crop: 'fill',
        gravity: 'center',
      }
    ]
  },

  portfolio: {
    quality: 'auto:best',
    format: 'mp4',
    flags: ['progressive:semi'],
    transformation: [
      {
        width: 1080,
        height: 1920,
        crop: 'fill',
        gravity: 'center',
      }
    ]
  },

  bts: {
    quality: 'auto:best',
    format: 'mp4',
    flags: ['progressive:semi'],
    transformation: [
      {
        width: 1080,
        height: 1920,
        crop: 'fill',
        gravity: 'center',
      }
    ]
  },

  poster: {
    quality: 'auto:best',
    format: 'jpg',
    transformation: [
      {
        width: 1920,
        height: 1080,
        crop: 'fill',
        gravity: 'center',
      }
    ]
  }
};

// Generate optimized video URL
export const getOptimizedVideoUrl = (publicId: string, type: VideoOptimizationType = 'portfolio'): string => {
  const config = videoOptimizations[type] || videoOptimizations.portfolio;
  
  // Build transformation string
  const transformations = config.transformation.map((t: TransformationConfig) => {
    return Object.entries(t)
      .map(([key, value]) => `${key}_${value}`)
      .join(',');
  }).join('/');

  const flags = config.flags ? `fl_${config.flags.join(',fl_')}` : '';
  const quality = config.quality ? `q_${config.quality}` : '';
  const format = config.format ? `f_${config.format}` : '';

  const params = [transformations, flags, quality, format]
    .filter(Boolean)
    .join('/');

  return `https://res.cloudinary.com/${getPublicCloudinaryCloudName()}/video/upload/${params}/${publicId}`;
};

// Generate optimized poster URL
export const getOptimizedPosterUrl = (publicId: string): string => {
  const config = videoOptimizations.poster;
  
  const transformations = config.transformation.map((t: TransformationConfig) => {
    return Object.entries(t)
      .map(([key, value]) => `${key}_${value}`)
      .join(',');
  }).join('/');

  const quality = config.quality ? `q_${config.quality}` : '';
  const format = config.format ? `f_${config.format}` : '';

  const params = [transformations, quality, format]
    .filter(Boolean)
    .join('/');

  return `https://res.cloudinary.com/${getPublicCloudinaryCloudName()}/video/upload/${params}/${publicId}.jpg`;
};

// Responsive video sources for different screen sizes
export const getResponsiveVideoSources = (publicId: string, type: VideoOptimizationType = 'portfolio') => {
  const baseConfig = videoOptimizations[type] || videoOptimizations.portfolio;
  
  return [
    // Desktop - High quality
    {
      src: getOptimizedVideoUrl(publicId, type),
      media: '(min-width: 1024px)',
      type: 'video/mp4'
    },
    // Tablet - Medium quality, same type as requested
    {
      src: getOptimizedVideoUrl(publicId, type),
      media: '(min-width: 768px)',
      type: 'video/mp4'
    },
    // Mobile - Good quality at smaller dimensions
    {
      src: getOptimizedVideoUrl(publicId, 'bts'),
      media: '(max-width: 767px)',
      type: 'video/mp4'
    }
  ];
};

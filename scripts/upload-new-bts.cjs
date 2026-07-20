/**
 * Upload the new staging BTS clips to Cloudinary and print mapping entries.
 * Usage: node scripts/upload-new-bts.cjs
 */
require('dotenv').config({ path: '.env.local' });

const cloudinary = require('cloudinary').v2;
const path = require('path');
const fs = require('fs');

cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const FILES = [
  { local: 'public/bts/client-bts-new-4.mp4', key: 'client-bts-new-4' },
  { local: 'public/bts/client-bts-new-5.mp4', key: 'client-bts-new-5' },
  { local: 'public/bts/client-bts-new-6.mp4', key: 'client-bts-new-6' },
  { local: 'public/bts/client-bts-new-7.mp4', key: 'client-bts-new-7' },
];

async function uploadOne({ local, key }) {
  const filePath = path.join(process.cwd(), local);
  if (!fs.existsSync(filePath)) {
    throw new Error(`Missing file: ${filePath}`);
  }
  console.log(`Uploading ${local} → marquet-media/marquet-media/${key} …`);
  const result = await cloudinary.uploader.upload(filePath, {
    resource_type: 'video',
    public_id: `marquet-media/marquet-media/${key}`,
    overwrite: true,
    invalidate: true,
  });
  const posterUrl = cloudinary.url(result.public_id, {
    resource_type: 'video',
    transformation: [
      { width: 800, height: 600, crop: 'fill', quality: 'auto' },
      { start_offset: '2' },
    ],
  });
  return {
    key,
    publicId: result.public_id,
    url: result.secure_url,
    posterUrl: posterUrl.startsWith('http') ? posterUrl : `https:${posterUrl}`,
    bytes: result.bytes,
    duration: result.duration,
  };
}

async function main() {
  if (!process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
    throw new Error('Missing Cloudinary credentials in .env.local');
  }
  const uploaded = [];
  for (const file of FILES) {
    uploaded.push(await uploadOne(file));
  }
  console.log('\n=== RESULTS ===');
  console.log(JSON.stringify(uploaded, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

/**
 * Script to download Figma assets from MCP server
 * This script downloads all images and SVG icons from the Figma design
 * 
 * Environment Variables:
 * - FIGMA_ASSET_SERVER: URL of the asset server (default: ${ASSET_SERVER})
 * - NODE_ENV: Set to 'production' to enforce non-localhost URLs
 */

import fs from 'fs';
import path from 'path';
import https from 'https';
import http from 'http';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Get asset server URL from environment or use default
const ASSET_SERVER = process.env.FIGMA_ASSET_SERVER || '${ASSET_SERVER}';

// Validate asset server URL in production
if (process.env.NODE_ENV === 'production' && ASSET_SERVER.includes('localhost')) {
  console.error('ERROR: Cannot use localhost URL in production environment');
  console.error('Please set FIGMA_ASSET_SERVER environment variable to a production URL');
  process.exit(1);
}

console.log(`Using asset server: ${ASSET_SERVER}`);

// Asset URLs from Figma MCP
const assets = {
  images: [
    { url: `${ASSET_SERVER}/assets/01eefd24a8aa07432237436878715846cd38a35f.png`, name: 'image-8.png' },
    { url: `${ASSET_SERVER}/assets/b67dedd59765b31b26fb533b95b7b43e636201e6.png`, name: 'image-7.png' },
    { url: `${ASSET_SERVER}/assets/3c0a6c983f9e66e49766034d57360d64e957ff6a.png`, name: 'image-6.png' },
    { url: '${ASSET_SERVER}/assets/50f312dca7c05024ab4e27374edb12195b6559e2.png', name: 'image-10.png' },
    { url: '${ASSET_SERVER}/assets/b149c7bb61fda449be51835298d4949489bb48ca.png', name: 'image-4.png' },
    { url: '${ASSET_SERVER}/assets/208499f37c62fb49f7d4a1a6a5dc5959b40150ed.png', name: 'image-3.png' },
    { url: '${ASSET_SERVER}/assets/3ed353edbdb0310fb379a6b1828809d2c0652533.png', name: 'image-2.png' },
    { url: '${ASSET_SERVER}/assets/4491a0ea43eebd52ea72d60650f31030ec4bf7e6.png', name: 'image-1.png' },
    { url: '${ASSET_SERVER}/assets/2727769ba74736d502746301ed573ed8940fc322.png', name: 'meubel-house-logo.png' },
    { url: '${ASSET_SERVER}/assets/98fb219fa11f805aade2224f1d6658764a2395df.png', name: 'hero-bg.png' },
    { url: '${ASSET_SERVER}/assets/5d5bc0a53955a248508269d19cf26f56b5e5adf5.png', name: 'image-82.png' },
    { url: '${ASSET_SERVER}/assets/37408e444bdba3a6bef9d68df2d9a06e32e96c61.png', name: 'image-106.png' },
    { url: '${ASSET_SERVER}/assets/dde613f1dafb67c4e654c2e6f8f21a92f8354bbe.png', name: 'image-77.png' },
    { url: '${ASSET_SERVER}/assets/cc8ee62dd2ee058546b4be8375f52bc6f537bd34.png', name: 'image-99.png' },
    { url: '${ASSET_SERVER}/assets/b7e392a7f3961ca2b1edab00f7a7640b3c2ed666.png', name: 'image-100.png' },
    { url: '${ASSET_SERVER}/assets/19cccd0f64cd762e08e97b4f211ef59412e77241.png', name: 'image-84.png' },
    { url: '${ASSET_SERVER}/assets/77e4946eec6e291e21c9694ce22e6c5b50d777fe.png', name: 'image-101.png' },
    { url: '${ASSET_SERVER}/assets/1f73e5634a5dbc0c29efbae1beca6ab40dd9b598.png', name: 'product-respira.png' },
    { url: '${ASSET_SERVER}/assets/b6096926ea43a4c55f9e28aa3592f17ff47a4303.png', name: 'product-muggo.png' },
    { url: '${ASSET_SERVER}/assets/8d34199de77ede2f478b2f26210bd264978981f6.png', name: 'product-pingky.png' },
    { url: '${ASSET_SERVER}/assets/6028dfe03d98b27fb98ee49958d7089f10d39dfe.png', name: 'product-potty.png' },
    { url: '${ASSET_SERVER}/assets/f89a66d94961c3801f4c07439f27b13468e5e545.png', name: 'inspiration-1.png' },
    { url: '${ASSET_SERVER}/assets/acc48179d1b18b523420e79dda1e92951ecde49b.png', name: 'inspiration-2.png' },
    { url: '${ASSET_SERVER}/assets/70655e8b25a06a33769af9bf5fe8f8ed81ce75d8.png', name: 'inspiration-3.png' },
    { url: '${ASSET_SERVER}/assets/99544b251da1dc5c1c4cd5091a6369784c3b3366.png', name: 'share-1.png' },
    { url: '${ASSET_SERVER}/assets/e8ee1dc9413c23f2d7371be94a52ea9020db45cc.png', name: 'share-2.png' },
    { url: '${ASSET_SERVER}/assets/b1670f9040560e3b59b4fd3c2538107c6fa70736.png', name: 'share-3.png' },
    { url: '${ASSET_SERVER}/assets/057c3babf9de6c6ff643cd2e7661215ad26aed46.png', name: 'share-4.png' },
    { url: '${ASSET_SERVER}/assets/394a75bc77d8a98d7cff3b010ba29ad5b60844d7.png', name: 'share-5.png' },
    { url: '${ASSET_SERVER}/assets/6b7db8c494f946a8fffd305fbd1dafe75395cc6f.png', name: 'share-6.png' },
    { url: '${ASSET_SERVER}/assets/9532f812360b02673b349021a24f23d4184b4e15.png', name: 'share-7.png' },
    { url: '${ASSET_SERVER}/assets/784384ee37569bf147f74d2ca44831a4a6ef3ee5.png', name: 'share-8.png' },
    { url: '${ASSET_SERVER}/assets/a4bb28142f4aae4edaceced4645de9ad49216504.png', name: 'share-9.png' },
    // Shop page assets
    { url: '${ASSET_SERVER}/assets/1461f3d6ff74c027a1888544144abe4be6e02cbf.png', name: 'shop-banner-bg.png' },
  ],
  icons: [
    { url: '${ASSET_SERVER}/assets/e619c6753864ee243980e0915c26103be112a786.svg', name: 'line-2.svg' },
    { url: '${ASSET_SERVER}/assets/0e67409fbca2f07a824cd09745c406a413ec9314.svg', name: 'line-3.svg' },
    { url: '${ASSET_SERVER}/assets/0a0bbd9a12c35cd12a1420ed27ba03872e03742f.svg', name: 'line-4.svg' },
    { url: '${ASSET_SERVER}/assets/3905e0817c8546371703ae31b92e7c2e2ac4e780.svg', name: 'heart-vector.svg' },
    { url: '${ASSET_SERVER}/assets/4a82e52bef8e1977bba6d73590ffc36852d02f88.svg', name: 'image-9-mask.svg' },
    { url: '${ASSET_SERVER}/assets/6efcf3d4a4947d1d7258539fa5f91d85d209d769.svg', name: 'discount-badge.svg' },
    { url: '${ASSET_SERVER}/assets/d373c2039773caa44bb01d21efc74e177d31c623.svg', name: 'account-icon.svg' },
    { url: '${ASSET_SERVER}/assets/ee6a171bf867eb7fd23ca2f598fde1d3f61f49e2.svg', name: 'search-icon.svg' },
    { url: '${ASSET_SERVER}/assets/b0130bfae1d989e2d8f87e9eb824fbe904d50a58.svg', name: 'heart-icon.svg' },
    { url: '${ASSET_SERVER}/assets/37f67300938ceace5be7c843e9b0b92e82823f5c.svg', name: 'cart-icon.svg' },
    { url: '${ASSET_SERVER}/assets/379c44a99fe7cadfd72b0fb94302d82677f63b9d.svg', name: 'image-81-mask.svg' },
    { url: '${ASSET_SERVER}/assets/8874c9a4b456adc84724363c048924cd55593d9f.svg', name: 'image-76-mask.svg' },
    { url: '${ASSET_SERVER}/assets/831c2474347e82eab941fac6aaa703697ad834a4.svg', name: 'image-83-mask.svg' },
    { url: '${ASSET_SERVER}/assets/9508c215147acea19410b6d2f5e8d1c280b020cc.svg', name: 'share-icon.svg' },
    { url: '${ASSET_SERVER}/assets/4dfd6de2920971b14d1f98c1000ad9af0c53987b.svg', name: 'compare-icon.svg' },
    { url: '${ASSET_SERVER}/assets/290182c7bf2109603f5aaf32c8e47dacaba704ea.svg', name: 'new-badge.svg' },
    { url: '${ASSET_SERVER}/assets/a79875c13a8200ef6b4765cf9f47e284f94582d1.svg', name: 'arrow-right-16.svg' },
    { url: '${ASSET_SERVER}/assets/13dd799e7548cbfdf35459449db9afc405659088.svg', name: 'vector-1.svg' },
    { url: '${ASSET_SERVER}/assets/0f2f9461b517c0a9b40ad2420554a052b571bf45.svg', name: 'carousel-indicator.svg' },
    { url: '${ASSET_SERVER}/assets/2d430dc123220fe307233e781f3cbccc26db1481.svg', name: 'ellipse-4.svg' },
    { url: '${ASSET_SERVER}/assets/58ce10f8dc01bdc63046d073f809c54808827984.svg', name: 'arrow-right-24.svg' },
    // Shop page icons
    { url: '${ASSET_SERVER}/assets/1bde1e1f412ee72352b1e4132e8fa497d97fc22f.svg', name: 'arrow-down-alt2.svg' },
    { url: '${ASSET_SERVER}/assets/e609f845ca2a431e40c39c8563d29bbaf34fd8dd.svg', name: 'filter-icon.svg' },
    { url: '${ASSET_SERVER}/assets/76b279c59b151fc02a8f57e225895fcb7ff21c80.svg', name: 'list-view-icon.svg' },
    { url: '${ASSET_SERVER}/assets/24ad7f8814746698d9525245f9f01d51daebb4b3.svg', name: 'grid-view-icon.svg' },
    { url: '${ASSET_SERVER}/assets/7978afcb4d59ee5631a798e44ddc297c4891c79d.svg', name: 'trophy-icon.svg' },
    { url: '${ASSET_SERVER}/assets/06a367f56b080c50a22cd6c984d2537c71ef50a5.svg', name: 'guarantee-icon.svg' },
    { url: '${ASSET_SERVER}/assets/b815d1069afa5bae5dc28aad31354c27b6088d9d.svg', name: 'shipping-icon.svg' },
    { url: '${ASSET_SERVER}/assets/75bddcb481269af433891fd636b6796248dbdc71.svg', name: 'customer-support-icon.svg' },
    // Contact page icons
    { url: '${ASSET_SERVER}/assets/b6bc3e6fc700a4460044237b9284a410e791a5a0.svg', name: 'location-icon.svg' },
    { url: '${ASSET_SERVER}/assets/26dc0ad2ef28bab7985d0c9468504b4ebeff8983.svg', name: 'phone-icon.svg' },
    { url: '${ASSET_SERVER}/assets/2f733fd15340727f15948c9a30fcc094a57241e8.svg', name: 'clock-icon.svg' },
  ]
};

// Download function
function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    const file = fs.createWriteStream(dest);
    
    protocol.get(url, (response) => {
      if (response.statusCode !== 200) {
        reject(new Error(`Failed to download ${url}: ${response.statusCode}`));
        return;
      }
      
      response.pipe(file);
      
      file.on('finish', () => {
        file.close();
        console.log(`✓ Downloaded: ${path.basename(dest)}`);
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

// Main download function
async function downloadAssets() {
  console.log('Starting Figma asset download...\n');
  
  // Create directories if they don't exist
  const imagesDir = path.join(__dirname, '..', 'public', 'assets', 'images');
  const iconsDir = path.join(__dirname, '..', 'public', 'assets', 'icons');
  
  if (!fs.existsSync(imagesDir)) {
    fs.mkdirSync(imagesDir, { recursive: true });
  }
  if (!fs.existsSync(iconsDir)) {
    fs.mkdirSync(iconsDir, { recursive: true });
  }
  
  // Download images
  console.log('Downloading images...');
  for (const asset of assets.images) {
    const dest = path.join(imagesDir, asset.name);
    try {
      await downloadFile(asset.url, dest);
    } catch (error) {
      console.error(`✗ Failed to download ${asset.name}:`, error.message);
    }
  }
  
  console.log('\nDownloading icons...');
  // Download icons
  for (const asset of assets.icons) {
    const dest = path.join(iconsDir, asset.name);
    try {
      await downloadFile(asset.url, dest);
    } catch (error) {
      console.error(`✗ Failed to download ${asset.name}:`, error.message);
    }
  }
  
  console.log('\n✓ Asset download complete!');
  console.log(`Images saved to: ${imagesDir}`);
  console.log(`Icons saved to: ${iconsDir}`);
}

// Run the download
downloadAssets().catch(console.error);

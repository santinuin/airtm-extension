import sharp from 'sharp';
import { readFile, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const sizes = [16, 32, 48, 96, 128];
const svgPath = path.join(__dirname, '../public/favicon.svg');
const iconsDir = path.join(__dirname, '../public/icons');

async function generateIcons() {
  console.log('📦 Generating icons from favicon.svg...');
  
  // Create icons directory if it doesn't exist
  if (!existsSync(iconsDir)) {
    await mkdir(iconsDir, { recursive: true });
  }
  
  // Read SVG file
  const svgBuffer = await readFile(svgPath);
  
  // Generate PNG icons for each size
  for (const size of sizes) {
    const outputPath = path.join(iconsDir, `${size}.png`);
    await sharp(svgBuffer)
      .resize(size, size)
      .png()
      .toFile(outputPath);
    console.log(`✓ Generated ${size}x${size} icon`);
  }
  
  console.log('✅ All icons generated successfully!');
}

generateIcons().catch(console.error);

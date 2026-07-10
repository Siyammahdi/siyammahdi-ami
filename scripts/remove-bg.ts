import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';

async function removeBackground() {
  const zai = await ZAI.create();
  
  // Read the image and convert to base64 data URL
  const imageBuffer = fs.readFileSync('/home/z/my-project/public/images/misc/headshot.png');
  const base64Image = imageBuffer.toString('base64');
  const dataUrl = `data:image/png;base64,${base64Image}`;
  
  console.log('Sending image edit request...');
  
  const response = await zai.images.generations.edit({
    prompt: 'Remove the background completely, make it fully transparent. Keep only the person — their head, face, hair, body, and clothing. Create a clean professional headshot cutout with smooth edges. Output as PNG with alpha channel transparency. The background should be completely gone, not replaced with another background.',
    images: [{ url: dataUrl }],
    size: '768x1344',
  });
  
  const imageBase64 = response.data[0].base64;
  const outputBuffer = Buffer.from(imageBase64, 'base64');
  fs.writeFileSync('/home/z/my-project/public/images/misc/headshot-nobg.png', outputBuffer);
  
  console.log('Saved headshot-nobg.png');
  console.log('File size:', outputBuffer.length, 'bytes');
}

removeBackground().catch(console.error);

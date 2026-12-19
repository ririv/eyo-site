import sharp from 'sharp';
import type { APIRoute } from 'astro';

export const GET: APIRoute = async () => {
  // 页签中的 SVG 不能依赖外部图片，内嵌原图并让猫咪朝右留白。
  const thumbnail = await sharp('public/eyo.png').resize(128).png({ palette: true }).toBuffer();
  const cat = thumbnail.toString('base64');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">
    <clipPath id="disc"><circle cx="50" cy="50" r="50"/></clipPath>
    <g clip-path="url(#disc)">
      <rect width="100" height="100" fill="white"/>
      <image x="9" y="-13" width="114" height="114" href="data:image/png;base64,${cat}"/>
    </g>
  </svg>`;
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml' } });
};

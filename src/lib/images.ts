const CDN_BASE =
  "https://img1.wsimg.com/isteam/ip/b0ec8f0f-8b7f-4b24-8f37-68d5d4779f5e";

export function imageUrl(filename: string, width = 1600, height = 1067) {
  const encoded = filename.includes("%") ? filename : encodeURIComponent(filename);
  return `${CDN_BASE}/${encoded}/:/cr=t:0%25,l:0%25,w:100%25,h:100%25/rs=w:${width},h:${height},cg:true`;
}

export function thumbUrl(filename: string) {
  return imageUrl(filename, 800, 533);
}

export function imageUrl(filename: string, _width = 1600, _height = 1067) {
  if (filename.startsWith("/")) return filename;
  return `/photos/${encodeURIComponent(filename)}`;
}

export function thumbUrl(filename: string) {
  return imageUrl(filename, 800, 533);
}

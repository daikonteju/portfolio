// Turns 'yearbook.png' into the right URL for files in public/images,
// so images work both locally and on GitHub Pages.
export function imagePath(fileName: string): string {
  return `${import.meta.env.BASE_URL}images/${fileName}`
}

// Placeholder photography until real brand photos are provided.
// picsum.photos seeds keep each image stable across reloads.
export function placeholderPhoto(seed, width = 800, height = 600) {
  return `https://picsum.photos/seed/${seed}/${width}/${height}`;
}

// pravatar.cc generates consistent placeholder headshots per seed.
export function placeholderAvatar(seed, size = 150) {
  return `https://i.pravatar.cc/${size}?u=${seed}`;
}

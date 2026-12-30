const files = import.meta.glob('../assets/photos/*.webp', { eager: true, query: '?url', import: 'default' })

// { room: [[960, url], [1600, url]] }, smallest first
const photos = {}
for (const [path, url] of Object.entries(files)) {
  const [, name, width] = path.match(/([^/]+)-(\d+)\.webp$/)
  ;(photos[name] ??= []).push([Number(width), url])
}
for (const set of Object.values(photos)) set.sort((a, b) => a[0] - b[0])

export default function Photo({ name, alt, sizes, position, eager = false, className = 'h-full w-full object-cover' }) {
  const set = photos[name]
  return (
    <img
      src={set.at(-1)[1]}
      srcSet={set.map(([w, url]) => `${url} ${w}w`).join(', ')}
      sizes={sizes}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      draggable="false"
      style={{ objectPosition: position }}
      className={className}
    />
  )
}

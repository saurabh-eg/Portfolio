import { useState } from 'react'

function ImageWithFallback({ src, alt = '', className = '', fallbackSeed = 'fallback', ...rest }) {
  const [error, setError] = useState(false)
  const effectiveSrc = error ? `https://picsum.photos/seed/${encodeURIComponent(fallbackSeed)}/800/600` : src
  return (
    <img
      src={effectiveSrc}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setError(true)}
      {...rest}
    />
  )
}

export default ImageWithFallback


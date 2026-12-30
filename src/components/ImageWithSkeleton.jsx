import { useEffect, useRef, useState } from 'react';

/**
 * Image wrapper that displays an animated skeleton placeholder until the image finishes loading.
 */
export default function ImageWithSkeleton({
  src,
  alt,
  className = 'h-full w-full object-cover',
  containerClassName = 'relative h-full w-full overflow-hidden',
  skeletonClassName = 'bg-slate-200',
  loading = 'lazy',
}) {
  const imgRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(Boolean(imgRef.current?.complete && imgRef.current?.naturalWidth > 0));
  }, [src]);

  return (
    <div className={containerClassName}>
      {!loaded && (
        <div
          aria-hidden="true"
          className={`absolute inset-0 animate-pulse ${skeletonClassName}`}
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={`${className} transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}

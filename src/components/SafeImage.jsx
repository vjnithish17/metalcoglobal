import { useEffect, useState } from 'react';
import { FACILITY_IMAGES } from '../data/imageRegistry';

export default function SafeImage({
  src,
  alt,
  className = '',
  style,
  loading = 'lazy',
  fallback = FACILITY_IMAGES.heroFallback,
  ...rest
}) {
  const [imgSrc, setImgSrc] = useState(src);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setImgSrc(src);
  }, [src]);

  return (
    <img
      src={imgSrc}
      alt={alt}
      loading={loading}
      className={className}
      style={{
        ...style,
        opacity: loaded ? 1 : 0.82,
        transition: `${style?.transition ? `${style.transition}, ` : ''}opacity 0.3s ease`,
      }}
      onLoad={() => setLoaded(true)}
      onError={() => {
        if (imgSrc !== fallback) {
          setImgSrc(fallback);
        }
        setLoaded(true);
      }}
      {...rest}
    />
  );
}

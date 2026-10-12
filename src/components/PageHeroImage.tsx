import { useEffect, useRef, useState } from 'react';

interface PageHeroImageProps {
  src: string;
  alt: string;
}

/** Background photo for page header sections (parent must be `relative overflow-hidden`).
 *  Text renders immediately; the photo fades in once it has loaded. */
const PageHeroImage = ({ src, alt }: PageHeroImageProps) => {
  const imgRef = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) setLoaded(true);
  }, [src]);

  return (
    <div className="absolute inset-0" aria-hidden="true">
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        width={1600}
        height={640}
        decoding="async"
        fetchPriority="high"
        onLoad={() => setLoaded(true)}
        className={`w-full h-full object-cover transition-all duration-1000 ease-out ${loaded ? 'opacity-40 scale-100' : 'opacity-0 scale-105'}`}
      />
      <div
        className="absolute inset-0"
        style={{ background: 'linear-gradient(to right, hsl(218,42%,10%,0.92) 0%, hsl(218,42%,10%,0.65) 55%, hsl(218,42%,10%,0.15) 100%)' }}
      />
    </div>
  );
};

export default PageHeroImage;

interface PageHeroImageProps {
  src: string;
  alt: string;
}

/** Faded background photo for page header sections (parent must be `relative overflow-hidden`). */
const PageHeroImage = ({ src, alt }: PageHeroImageProps) => (
  <div className="absolute inset-0 opacity-20" aria-hidden="true">
    <img src={src} alt={alt} width={1600} height={640} decoding="async" className="w-full h-full object-cover" />
    <div
      className="absolute inset-0"
      style={{ background: 'linear-gradient(to right, hsl(218,42%,10%) 0%, hsl(218,42%,10%,0.7) 70%, transparent 100%)' }}
    />
  </div>
);

export default PageHeroImage;

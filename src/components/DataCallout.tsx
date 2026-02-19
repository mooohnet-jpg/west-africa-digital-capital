interface DataCalloutProps {
  variant?: 'gold' | 'blue' | 'green';
  label?: string;
  value: string;
  description: string;
  className?: string;
}

const DataCallout = ({ variant = 'gold', label, value, description, className = '' }: DataCalloutProps) => {
  const variantClass = {
    gold: 'data-callout',
    blue: 'data-callout data-callout-primary',
    green: 'data-callout data-callout-green',
  }[variant];

  return (
    <div className={`${variantClass} ${className}`}>
      {label && (
        <span className="label-caps text-muted-foreground block mb-2">{label}</span>
      )}
      <div className="font-serif text-3xl font-bold text-foreground mb-1">{value}</div>
      <div className="text-sm text-muted-foreground">{description}</div>
    </div>
  );
};

export default DataCallout;

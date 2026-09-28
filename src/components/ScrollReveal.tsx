import React, { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';

type RevealVariant = 'fade-up' | 'fade-in' | 'slide-left' | 'slide-right' | 'scale';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  variant?: RevealVariant;
  delay?: number;           // ms
  threshold?: number;
  once?: boolean;
  as?: React.ElementType;
}

const variantStyles: Record<RevealVariant, { hidden: string; visible: string }> = {
  'fade-up': {
    hidden: 'opacity-0 translate-y-8',
    visible: 'opacity-100 translate-y-0',
  },
  'fade-in': {
    hidden: 'opacity-0',
    visible: 'opacity-100',
  },
  'slide-left': {
    hidden: 'opacity-0 translate-y-8 md:translate-y-0 md:-translate-x-8',
    visible: 'opacity-100 translate-x-0 translate-y-0',
  },
  'slide-right': {
    hidden: 'opacity-0 translate-y-8 md:translate-y-0 md:translate-x-8',
    visible: 'opacity-100 translate-x-0 translate-y-0',
  },
  'scale': {
    hidden: 'opacity-0 scale-95',
    visible: 'opacity-100 scale-100',
  },
};

const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  className,
  variant = 'fade-up',
  delay = 0,
  threshold = 0.1,
  once = true,
  as: Tag = 'div',
}) => {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) observer.unobserve(el);
        } else if (!once) {
          setVisible(false);
        }
      },
      { threshold, rootMargin: '0px 0px -48px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, once]);

  const { hidden, visible: vis } = variantStyles[variant];

  return (
    <Tag
      ref={ref}
      className={cn(
        'transition-all duration-700 ease-out',
        visible ? vis : hidden,
        className
      )}
      style={{ transitionDelay: visible ? `${delay}ms` : '0ms' }}
    >
      {children}
    </Tag>
  );
};

export default ScrollReveal;

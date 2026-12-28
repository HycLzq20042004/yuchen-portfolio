import React, { useRef } from 'react';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  tilt?: boolean;
  className?: string;
}

export const SpotlightCard: React.FC<SpotlightCardProps> = ({
  children,
  tilt = true,
  className = '',
  onMouseMove,
  onMouseLeave,
  ...rest
}) => {
  const ref = useRef<HTMLDivElement | null>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (el && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const px = x / rect.width;
      const py = y / rect.height;
      el.style.setProperty('--mouse-x', `${x}px`);
      el.style.setProperty('--mouse-y', `${y}px`);
      el.style.setProperty('--holo-pos', `${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%`);
      if (tilt) {
        const dx = (px - 0.5) * 2;
        const dy = (py - 0.5) * 2;
        el.style.transform = `perspective(1050px) rotateX(${(-dy * 4.2).toFixed(2)}deg) rotateY(${(dx * 4.2).toFixed(2)}deg) translateY(-3px) scale3d(1.006, 1.006, 1.006)`;
      }
    }
    onMouseMove?.(e);
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (el) {
      el.style.setProperty('--holo-pos', '50% 50%');
      if (tilt) {
        el.style.transform = 'perspective(1050px) rotateX(0deg) rotateY(0deg) translateY(0px) scale3d(1, 1, 1)';
      }
    }
    onMouseLeave?.(e);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`spotlight-card rounded-2xl will-change-transform ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
};


import React, { useEffect } from 'react';
// @ts-ignore
import lucide from 'lucide/dist/umd/lucide';

interface IconProps {
  name: string;
  color?: string;
  size?: number;
  className?: string;
}

const Icon: React.FC<IconProps> = ({ name, color, size, className }) => {
  useEffect(() => {
    lucide.createIcons();
  }, [name]);

  return (
    <i
      data-lucide={name}
      className={className}
      style={{ color: color, width: size, height: size }}
    />
  );
};

export default Icon;

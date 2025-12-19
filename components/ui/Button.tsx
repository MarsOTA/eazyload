import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  fullWidth = false,
  className = '',
  ...props 
}) => {
  const baseStyles = "font-display font-bold uppercase tracking-wider rounded-full transition-all duration-200 flex items-center justify-center";
  
  const variants = {
    primary: "bg-eezy-yellow text-eezy-dark hover:bg-yellow-400 shadow-lg border-2 border-transparent",
    secondary: "bg-eezy-dark text-white hover:bg-opacity-90 shadow-lg",
    outline: "bg-transparent border-2 border-white text-white hover:bg-white hover:text-eezy-dark",
    ghost: "bg-transparent text-eezy-dark hover:bg-gray-100",
  };

  const sizes = {
    sm: "px-4 py-1 text-xs",
    md: "px-6 py-2 text-sm",
    lg: "px-8 py-3 text-lg",
  };

  const width = fullWidth ? "w-full" : "";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${width} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
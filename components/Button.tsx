import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'gold';
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  fullWidth = false, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "px-6 py-3 rounded text-base font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const variants = {
    primary: "bg-rose-primary hover:bg-rose-hover text-white focus:ring-rose-primary",
    secondary: "bg-forest-primary hover:bg-forest-hover text-white focus:ring-forest-primary",
    outline: "border-2 border-rose-primary text-rose-primary hover:bg-rose-primary hover:text-white",
    gold: "bg-gold-accent hover:bg-gold-bright text-white focus:ring-gold-accent"
  };

  const widthClass = fullWidth ? "w-full" : "";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${widthClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Button({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  icon: Icon,
  iconPosition = 'right',
  type = 'button',
  disabled = false,
  ...props
}) {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed select-none';

  const sizeStyles = {
    sm: 'text-xs px-4 py-2 gap-1.5',
    md: 'text-sm px-6 py-3 gap-2',
    lg: 'text-base px-8 py-4 gap-2.5 font-semibold',
  };

  const variantStyles = {
    primary: 'bg-gradient-primary text-white shadow-glow-primary hover:shadow-hover hover:brightness-105 focus:ring-brand-vibrant',
    secondary: 'bg-brand-lavender text-brand-royal hover:bg-brand-vibrant hover:text-white border border-brand-violet/10 focus:ring-brand-violet',
    outline: 'bg-transparent text-brand-dark hover:text-brand-vibrant border border-brand-dark/15 hover:border-brand-vibrant/60 focus:ring-brand-vibrant',
    white: 'bg-white text-brand-royal hover:bg-brand-offWhite shadow-soft hover:shadow-hover focus:ring-white',
    whatsapp: 'bg-[#25D366] text-white hover:bg-[#1EBE5D] shadow-md hover:shadow-lg focus:ring-[#25D366]',
    ghost: 'bg-transparent text-brand-dark hover:text-brand-vibrant hover:bg-brand-lavender/50 focus:ring-brand-vibrant',
  };

  const combinedClasses = `${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`;

  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon className="w-4 h-4 shrink-0 transition-transform group-hover:-translate-x-0.5" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5" />}
    </>
  );

  if (to) {
    return (
      <Link
        to={to}
        onClick={onClick}
        className={`group hover:scale-[1.02] active:scale-[0.98] ${combinedClasses}`}
        {...props}
      >
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <motion.a
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        href={href}
        className={`group ${combinedClasses}`}
        target="_blank"
        rel="noopener noreferrer"
        {...props}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`group ${combinedClasses}`}
      {...props}
    >
      {content}
    </motion.button>
  );
}

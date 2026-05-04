import React, { ButtonHTMLAttributes } from 'react';
import styles from './button.module.css';
import classNames from 'classnames';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'gold';
  size?: 'sm' | 'md' | 'lg';
}

export function Button({ 
  className, 
  variant = 'primary', 
  size = 'md', 
  children, 
  ...props 
}: ButtonProps) {
  return (
    <button 
      className={classNames(styles.btn, styles[variant], styles[size], className)} 
      {...props}
    >
      {children}
    </button>
  );
}

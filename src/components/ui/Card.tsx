import React, { HTMLAttributes } from 'react';
import styles from './card.module.css';
import classNames from 'classnames';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hoverable?: boolean;
}

export function Card({ className, hoverable = false, children, ...props }: CardProps) {
  return (
    <div 
      className={classNames(styles.card, { [styles.hoverable]: hoverable }, className)} 
      {...props}
    >
      {children}
    </div>
  );
}

export function CardTitle({ className, children, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={classNames(styles.title, className)} {...props}>{children}</h3>;
}

export function CardContent({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={classNames(styles.content, className)} {...props}>{children}</div>;
}

export function CardFooter({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={classNames(styles.footer, className)} {...props}>{children}</div>;
}

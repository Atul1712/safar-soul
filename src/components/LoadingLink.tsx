"use client";

import { forwardRef, useState, useTransition } from "react";
import Link, { LinkProps } from "next/link";
import { useRouter } from "next/navigation";

interface LoadingLinkProps extends LinkProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const LoadingLink = forwardRef<HTMLAnchorElement, LoadingLinkProps>(
  ({ children, href, className, onClick, ...props }, ref) => {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();
    const [isLoading, setIsLoading] = useState(false);

    const handleClick = (e: React.MouseEvent) => {
      e.preventDefault();

      if (isLoading) return;

      setIsLoading(true);

      startTransition(() => {
        router.push(href as string);
        setIsLoading(false);
      });

      if (onClick) {
        onClick();
      }
    };

    return (
      <Link
        ref={ref}
        href={href}
        className={className}
        onClick={handleClick}
        {...props}
      >
        {children}
      </Link>
    );
  }
);

LoadingLink.displayName = "LoadingLink";

export default LoadingLink;
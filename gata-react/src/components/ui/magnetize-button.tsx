"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { Magnet } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export interface MagnetizeButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  particleCount?: number;
  attractRadius?: number;
  href?: string;
  particleClassName?: string;
}

function MagnetizeButton({
  className,
  particleCount: _particleCount,
  attractRadius: _attractRadius,
  href,
  particleClassName: _particleClassName,
  children,
  disabled,
  onMouseEnter,
  onMouseLeave,
  onTouchStart,
  onTouchEnd,
  ...props
}: MagnetizeButtonProps) {
  const [isAttracting, setIsAttracting] = useState(false);

  const isDefaultDemo = children === undefined;

  const content = (
    <span className="relative z-10 inline-flex w-full items-center justify-center gap-[inherit]">
      {isDefaultDemo ? (
        <>
          <Magnet
            className={cn(
              "w-4 h-4 transition-transform duration-300",
              isAttracting && "scale-110"
            )}
          />
          {isAttracting ? "Attracting" : "Hover me"}
        </>
      ) : (
        children
      )}
    </span>
  );

  if (href) {
    return (
      <a
        href={href}
        className={cn("relative touch-none select-none", className)}
        onMouseEnter={(e) => {
          if (!disabled) setIsAttracting(true);
          onMouseEnter?.(e as unknown as React.MouseEvent<HTMLButtonElement>);
        }}
        onMouseLeave={(e) => {
          setIsAttracting(false);
          onMouseLeave?.(e as unknown as React.MouseEvent<HTMLButtonElement>);
        }}
        onTouchStart={(e) => {
          if (!disabled) setIsAttracting(true);
          onTouchStart?.(e as unknown as React.TouchEvent<HTMLButtonElement>);
        }}
        onTouchEnd={(e) => {
          setIsAttracting(false);
          onTouchEnd?.(e as unknown as React.TouchEvent<HTMLButtonElement>);
        }}
        {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {content}
      </a>
    );
  }

  return (
    <Button
      className={cn(
        isDefaultDemo
          ? "min-w-40 relative touch-none bg-violet-100 dark:bg-violet-900 hover:bg-violet-200 dark:hover:bg-violet-800 text-violet-600 dark:text-violet-300 border border-violet-300 dark:border-violet-700 transition-all duration-300"
          : "relative touch-none rounded-none h-auto bg-transparent hover:bg-transparent transition-all duration-300",
        className
      )}
      disabled={disabled}
      onMouseEnter={(e) => {
        if (!disabled) setIsAttracting(true);
        onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        setIsAttracting(false);
        onMouseLeave?.(e);
      }}
      onTouchStart={(e) => {
        if (!disabled) setIsAttracting(true);
        onTouchStart?.(e);
      }}
      onTouchEnd={(e) => {
        setIsAttracting(false);
        onTouchEnd?.(e);
      }}
      {...props}
    >
      {content}
    </Button>
  );
}

export { MagnetizeButton };

import React from "react";

export type ContainerSize = "default" | "narrow" | "full";

export interface ContainerProps {
  children: React.ReactNode;
  as?: "div" | "section" | "nav" | "header" | "footer" | "article" | "aside";
  size?: ContainerSize;
  id?: string;
  className?: string;
}

const SIZE_CLASSES: Record<ContainerSize, string> = {
  default: "max-w-[1640px]",
  narrow: "max-w-5xl",
  full: "max-w-none",
};

export default function Container({
  children,
  as: Component = "div",
  size = "default",
  id,
  className = "",
}: ContainerProps) {
  const baseClasses = `mx-auto w-full ${SIZE_CLASSES[size]} px-4 sm:px-6 lg:px-10 xl:px-12`;
  const combinedClasses = className
    ? `${baseClasses} ${className}`
    : baseClasses;

  return (
    <Component id={id} className={combinedClasses}>
      {children}
    </Component>
  );
}

import type { ComponentProps } from "react";

export function ExternalLink({ children, ...props }: ComponentProps<"a">) {
  return (
    <a target="_blank" rel="noreferrer noopener" {...props}>
      {children}
    </a>
  );
}

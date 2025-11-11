import { cn } from "@/lib/utils";
import React from "react";

export const Logo = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M4 4h16v16H4z" fill="currentColor" stroke="none" className="text-primary/50" />
    <path d="M4 4L20 20" className="text-primary-foreground" />
    <path d="M12 4V20" stroke="currentColor" className="text-primary" />
  </svg>
);

import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// view-transition-name must be a CSS ident, and post ids from the glob loader can contain slashes.
export function postTransitionName(id: string, part: "title" | "image" | "card") {
  return `post-${part}-${id.replace(/[^a-z0-9-]/gi, "-")}`
}

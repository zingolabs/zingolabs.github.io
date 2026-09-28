import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function postTransitionName(id: string, part: "image" | "card") {
  return `post-${part}-${id.replace(/[^a-z0-9-]/gi, "-")}`
}

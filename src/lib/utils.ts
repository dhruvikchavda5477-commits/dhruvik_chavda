import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

function getScrollBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "auto"
    : "smooth";
}

export function scrollToTop() {
  if (window.location.hash) {
    window.history.replaceState(null, "", "/");
  }
  window.scrollTo({ top: 0, behavior: getScrollBehavior() });
}

export function scrollToHash(hash: string) {
  const id = hash.replace(/^#/, "");
  const element = document.getElementById(id);
  if (!element) return false;

  if (window.location.hash !== `#${id}`) {
    window.history.replaceState(null, "", `/#${id}`);
  }
  element.scrollIntoView({ behavior: getScrollBehavior() });
  return true;
}

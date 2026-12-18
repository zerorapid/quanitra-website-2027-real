import type { KeyboardEvent } from "react";

export function navigateTabs(event: KeyboardEvent<HTMLElement>) {
  const tabs = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const index = tabs.indexOf(event.target as HTMLButtonElement);
  if (index < 0) return;
  let target: HTMLButtonElement;
  switch (event.key) {
    case "ArrowRight": target = tabs[(index + 1) % tabs.length]; break;
    case "ArrowLeft": target = tabs[(index - 1 + tabs.length) % tabs.length]; break;
    case "Home": target = tabs[0]; break;
    case "End": target = tabs[tabs.length - 1]; break;
    default: return;
  }
  event.preventDefault();
  target.focus();
  target.click();
}

import type { ReactNode } from "react";

type ShotKind = "app" | "phone" | "chat";

// Screens with no dark capture yet. They fall back to the light one, so every
// screen still shows. Remove an entry once its `-dark.webp` is added.
const LIGHT_ONLY = new Set<string>(["phone/grocery", "phone/trends"]);

/** App screenshots: public/shots/<kind>/<name>-<theme>.webp. */
export function shot(kind: ShotKind, name: string, theme: "light" | "dark") {
  const t = theme === "dark" && LIGHT_ONLY.has(`${kind}/${name}`) ? "light" : theme;
  return `/shots/${kind}/${name}-${t}.webp`;
}

/** Shows `light` in light mode and `dark` in dark mode. */
export function Themed({ light, dark }: { light: ReactNode; dark: ReactNode }) {
  return (
    <>
      <div className="dark:hidden">{light}</div>
      <div className="hidden dark:block">{dark}</div>
    </>
  );
}

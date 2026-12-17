import Script from "next/script";
import "./src/styles.css";

export const metadata = {
  title: "Signal Nine — time, without a screen",
  description:
    "A sample product launch page for a screenless desk clock: scroll story, specs and preorder. Fictional hardware, built as a portfolio template by JayOd Studios."
};

export const viewport = {
  themeColor: "#f3f0e8"
};

const motionBoot = `if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) { document.documentElement.classList.add("has-motion"); }`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Script id="signal-nine-motion" strategy="beforeInteractive">
          {motionBoot}
        </Script>
        {children}
        <noscript>
          <style
            dangerouslySetInnerHTML={{
              __html:
                ".split-parent,.invisible{visibility:visible!important}.m-live{display:none!important}"
            }}
          />
          Signal Nine needs JavaScript for the live watch and preorder form.
        </noscript>
      </body>
    </html>
  );
}

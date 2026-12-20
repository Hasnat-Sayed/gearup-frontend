"use client";

// Shown when the root layout itself crashes, so it can't use the app's styles.
const STYLES = `
  :root { color-scheme: light dark; --bg: #ebf1ed; --text: #14342b; --button: #1a4a3b; --label: #fff }
  @media (prefers-color-scheme: dark) {
    :root { --bg: #0d1512; --text: #e8f0ec; --button: #bfe5d3; --label: #14342b }
  }
  body { margin: 0; min-height: 100dvh; display: grid; place-content: center; justify-items: center; padding: 1.5rem; text-align: center; font-family: system-ui, sans-serif; background: var(--bg); color: var(--text) }
  h1 { margin: 0; font-size: 1.9rem; font-weight: 700 }
  p { max-width: 24rem; margin: 0.75rem 0 1.5rem; line-height: 1.6 }
  button { min-height: 2.75rem; padding: 0 1.25rem; border: 0; border-radius: 0.625rem; font: inherit; font-weight: 500; cursor: pointer; background: var(--button); color: var(--label) }
`;

export default function GlobalError() {
  return (
    <html lang="en">
      <head>
        <title>Something broke | GearUp</title>
        <style>{STYLES}</style>
      </head>
      <body>
        <h1>GearUp took a wrong turn</h1>
        <p>Something broke, and it isn&apos;t your fault. Please try again.</p>
        <button type="button" onClick={() => window.location.reload()}>
          Try again
        </button>
      </body>
    </html>
  );
}

import { useEffect, useRef } from 'react';

const ZEFFY_ORIGIN = 'https://www.zeffy.com';
const SCRIPT_URL = `${ZEFFY_ORIGIN}/embed/v2/zeffy-embed.js`;

type ZeffyFormProps = {
  formPath: string;
  title: string;
  fallbackHeight?: number;
};

/** Zeffy owns this DOM subtree. Initialize after each SPA route mount. */
export default function ZeffyForm({ formPath, title, fallbackHeight = 560 }: ZeffyFormProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const embed = document.createElement('div');
    embed.setAttribute('data-zeffy-embed', '');
    embed.setAttribute('data-form-url', formPath);

    const fallback = document.createElement('div');
    fallback.setAttribute('data-zeffy-embed-fallback', '');
    fallback.style.display = 'none';
    const iframe = document.createElement('iframe');
    iframe.title = title;
    iframe.setAttribute('data-zeffy-embed-src', `${ZEFFY_ORIGIN}${formPath}`);
    iframe.setAttribute('allowTransparency', 'true');
    Object.assign(iframe.style, { display: 'block', width: '100%', height: `${fallbackHeight}px`, border: '0' });
    fallback.append(iframe);
    container.replaceChildren(embed, fallback);

    let disposed = false;
    let usingFallback = false;
    const showFallback = () => {
      if (disposed || usingFallback) return;
      usingFallback = true;
      container.replaceChildren(fallback);
      fallback.style.display = 'block';
      iframe.src = `${ZEFFY_ORIGIN}${formPath}`;
    };

    const script = document.createElement('script');
    script.src = SCRIPT_URL;
    script.async = true;
    script.onerror = showFallback;
    // Defer insertion so React StrictMode's initial effect replay doesn't load twice.
    const start = window.setTimeout(() => {
      if (!disposed) document.body.append(script);
    }, 0);
    // Also recover when the script loads but fails to initialize a new SPA mount.
    const timeout = window.setTimeout(() => {
      if (!container.querySelector('iframe[src]:not([data-zeffy-embed-src])') && !iframe.getAttribute('src')) showFallback();
    }, 12000);

    return () => {
      disposed = true;
      window.clearTimeout(start);
      window.clearTimeout(timeout);
      script.onerror = null;
      script.remove();
      container.replaceChildren();
    };
  }, [formPath, title, fallbackHeight]);

  return <div className="zeffy-form-mount" ref={containerRef} />;
}

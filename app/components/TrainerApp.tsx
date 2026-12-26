'use client';

import { useEffect, useRef } from 'react';

interface Props {
  css: string;
  html: string;
  js: string;
}

export default function TrainerApp({ css, html, js }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scriptRan = useRef(false);

  useEffect(() => {
    if (scriptRan.current || !containerRef.current) return;
    scriptRan.current = true;

    const script = document.createElement('script');
    script.textContent = js;
    document.body.appendChild(script);
  }, [js]);

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@300;400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div ref={containerRef} dangerouslySetInnerHTML={{ __html: html }} />
    </>
  );
}

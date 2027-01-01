'use client';

import Image, { type ImageProps } from 'next/image';
import { useState } from 'react';

type Props = Omit<ImageProps, 'src' | 'onError' | 'onLoad'> & {
  src: string;
  fallbackSrc?: string;
};

export default function SafeImage(props: Props) {
  return <RecoveringImage key={props.src + ':' + (props.fallbackSrc ?? '')} {...props} />;
}

function RecoveringImage({ src, fallbackSrc = '/placeholder-backdrop.svg', alt, unoptimized, ...props }: Props) {
  const [attempt, setAttempt] = useState(0);
  const remote = /^https:\/\//i.test(src);
  const canRetry = remote && !unoptimized;
  const failed = !src || attempt >= (canRetry ? 2 : 1);
  const currentSrc = failed ? fallbackSrc : src;
  return (
    <Image
      {...props}
      key={attempt}
      src={currentSrc}
      alt={failed && alt ? 'Artwork unavailable: ' + alt : alt}
      unoptimized={Boolean(unoptimized || failed || (remote && attempt > 0))}
      onError={() => { if (!failed) setAttempt((value) => value + 1); }}
    />
  );
}

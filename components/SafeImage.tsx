'use client';

import Image, { type ImageProps } from 'next/image';
import { useState } from 'react';

type Props = Omit<ImageProps, 'src' | 'onError' | 'onLoad'> & {
  src: string;
  fallbackSrc?: string;
  alternateSrc?: string;
};

export default function SafeImage(props: Props) {
  return <RecoveringImage key={JSON.stringify([props.src, props.alternateSrc, props.fallbackSrc])} {...props} />;
}

function RecoveringImage({ src, alternateSrc, fallbackSrc = '/placeholder-backdrop.svg', alt, unoptimized, ...props }: Props) {
  const [attempt, setAttempt] = useState(0);
  const candidates = [src, alternateSrc].filter((value, index, all): value is string => Boolean(value) && all.indexOf(value) === index);
  const options = candidates.flatMap((url) => /^https:\/\//i.test(url) && !unoptimized
    ? [{ url, direct: false }, { url, direct: true }]
    : [{ url, direct: Boolean(unoptimized) }]);
  const failed = attempt >= options.length;
  const current = options[attempt] ?? { url: fallbackSrc, direct: true };
  return <Image {...props} key={attempt} src={current.url} alt={failed && alt ? 'Artwork unavailable: ' + alt : alt}
    unoptimized={current.direct} onError={() => { if (!failed) setAttempt((value) => value + 1); }} />;
}

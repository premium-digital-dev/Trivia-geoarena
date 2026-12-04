/**
 * A picture that fades in once it has loaded.
 *
 * A grid of photographs that pop in one by one, at whatever moment each one
 * happens to arrive, looks broken. Fading each one in from the background
 * makes the same arrival look deliberate. The picture is loaded lazily, so a
 * long page only fetches what is on the screen.
 */

import { useEffect, useRef, useState, type ImgHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

type FadeImageProps = ImgHTMLAttributes<HTMLImageElement>;

export default function FadeImage({ className, onLoad, onError, ...props }: FadeImageProps) {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  // A new picture starts hidden again. One already in the cache can finish
  // before React attaches onLoad, so it is checked straight away.
  useEffect(() => {
    setFailed(false);
    setLoaded(Boolean(ref.current?.complete && ref.current.naturalWidth > 0));
  }, [props.src]);

  if (failed) return null;

  return (
    <img
      ref={ref}
      loading="lazy"
      decoding="async"
      {...props}
      onLoad={(event) => {
        setLoaded(true);
        onLoad?.(event);
      }}
      onError={(event) => {
        setFailed(true);
        onError?.(event);
      }}
      className={cn(
        'transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none',
        loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.03]',
        className,
      )}
    />
  );
}

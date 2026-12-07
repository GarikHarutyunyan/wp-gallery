import {IImageDTO, ImageType} from 'data-structures/dto/IImageDTO';
import {isImageSwapHoverEffect} from 'data-structures/enum/HoverEffect';
import {CSSProperties, ReactElement, useEffect, useRef} from 'react';
import {getLargestSrcItem, getSrcSetString} from 'utils/imageSrcSet';
import './re-hover-media.css';

interface IReHoverMediaProps {
  item?: IImageDTO;
  hoverEffect?: string;
  showVideoCover?: boolean;
  sizes?: string;
  wrapperRef?: any;
  style?: CSSProperties;
}

const ReHoverMedia = ({
  item,
  hoverEffect,
  showVideoCover,
  sizes,
  wrapperRef,
  style,
}: IReHoverMediaProps): ReactElement | null => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isSwapEffect = isImageSwapHoverEffect(hoverEffect);
  const hoverImage = item?.hover_image;
  const shouldPlayVideoOnHover =
    isSwapEffect &&
    !hoverImage &&
    item?.type === ImageType.VIDEO &&
    Boolean(showVideoCover) &&
    Boolean(item?.original?.url);

  useEffect(() => {
    const wrapperEl = wrapperRef?.current;
    const videoEl = videoRef.current;
    if (!shouldPlayVideoOnHover || !wrapperEl || !videoEl) {
      return;
    }

    const handleMouseEnter = () => {
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    };

    const handleMouseLeave = () => {
      videoEl.pause();
    };

    wrapperEl.addEventListener('mouseenter', handleMouseEnter);
    wrapperEl.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      wrapperEl.removeEventListener('mouseenter', handleMouseEnter);
      wrapperEl.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [shouldPlayVideoOnHover, wrapperRef]);

  if (!isSwapEffect || !item) {
    return null;
  }

  if (hoverImage) {
    const hoverSizes =
      hoverImage.sizes && hoverImage.sizes.length
        ? hoverImage.sizes
        : hoverImage.original
          ? [hoverImage.original]
          : [];
    if (!hoverSizes.length) {
      return null;
    }

    const largest = getLargestSrcItem(hoverSizes);
    const srcSet = getSrcSetString(hoverSizes);

    return (
      <img
        className="re-hover-media re-hover-media--image"
        src={largest.src}
        srcSet={srcSet || undefined}
        sizes={sizes}
        alt={item.alt || ''}
        loading="lazy"
        style={{
          ...style,
          objectPosition: item.crop_position || 'center center',
        }}
      />
    );
  }

  if (shouldPlayVideoOnHover) {
    return (
      <video
        ref={videoRef}
        className="re-hover-media re-hover-media--video"
        src={item.original.url}
        muted
        loop
        playsInline
        preload="metadata"
        style={{
          ...style,
          objectPosition: item.crop_position || 'center center',
        }}
      />
    );
  }

  return null;
};

export default ReHoverMedia;

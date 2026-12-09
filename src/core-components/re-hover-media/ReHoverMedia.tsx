import {buildEmbedGridUrl} from 'core-components/re-video/ReVideo';
import {IImageDTO, ImageType} from 'data-structures/dto/IImageDTO';
import {isImageSwapHoverEffect} from 'data-structures/enum/HoverEffect';
import {CSSProperties, ReactElement, useEffect, useRef, useState} from 'react';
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

const sendEmbedCommand = (
  iframe: HTMLIFrameElement | null,
  embedUrl: string,
  action: 'play' | 'pause'
): void => {
  const targetWindow = iframe?.contentWindow;
  if (!targetWindow || !embedUrl) {
    return;
  }
  const isVimeo = embedUrl.includes('vimeo.com');
  const payload = isVimeo
    ? {method: action}
    : {
        event: 'command',
        func: action === 'play' ? 'playVideo' : 'pauseVideo',
        args: [],
      };
  targetWindow.postMessage(JSON.stringify(payload), '*');
};

const ReHoverMedia = ({
  item,
  hoverEffect,
  showVideoCover,
  sizes,
  wrapperRef,
  style,
}: IReHoverMediaProps): ReactElement | null => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [hasHoveredEmbed, setHasHoveredEmbed] = useState(false);
  const isSwapEffect = isImageSwapHoverEffect(hoverEffect);
  const hoverImage = item?.hover_image;
  const isVideo = item?.type === ImageType.VIDEO;
  const isEmbed = item?.type === ImageType.EMBED;
  const shouldPlayMediaOnHover =
    isSwapEffect &&
    !hoverImage &&
    (isVideo || isEmbed) &&
    Boolean(showVideoCover) &&
    Boolean(item?.original?.url);

  useEffect(() => {
    const wrapperEl = wrapperRef?.current;
    if (!shouldPlayMediaOnHover || !wrapperEl) {
      return;
    }

    const handleMouseEnter = () => {
      if (isEmbed) {
        if (!hasHoveredEmbed) {
          setHasHoveredEmbed(true);
        } else {
          sendEmbedCommand(iframeRef.current, item?.original?.url || '', 'play');
        }
        return;
      }

      const videoEl = videoRef.current;
      if (!videoEl) {
        return;
      }
      const playPromise = videoEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {});
      }
    };

    const handleMouseLeave = () => {
      if (isEmbed) {
        sendEmbedCommand(iframeRef.current, item?.original?.url || '', 'pause');
        return;
      }
      videoRef.current?.pause();
    };

    wrapperEl.addEventListener('mouseenter', handleMouseEnter);
    wrapperEl.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      wrapperEl.removeEventListener('mouseenter', handleMouseEnter);
      wrapperEl.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [
    shouldPlayMediaOnHover,
    wrapperRef,
    isEmbed,
    hasHoveredEmbed,
    item?.original?.url,
  ]);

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

  if (shouldPlayMediaOnHover) {
    if (isEmbed) {
      const coverUrl = item.sizes?.length
        ? getLargestSrcItem(item.sizes).src
        : undefined;
      const ratio =
        item.original?.width && item.original?.height
          ? `${item.original.width} / ${item.original.height}`
          : '16 / 9';
      const isContain = style?.objectFit === 'contain';
      return (
        <div
          className="re-hover-media re-hover-media--embed"
          style={{
            ...style,
            ...(coverUrl
              ? {
                  backgroundImage: `url(${coverUrl})`,
                  backgroundSize: isContain ? 'contain' : 'cover',
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: item.crop_position || 'center center',
                }
              : {}),
          }}
        >
          <iframe
            ref={iframeRef}
            className="re-hover-media--embed-iframe"
            src={
              hasHoveredEmbed
                ? buildEmbedGridUrl(item.original.url, false, true)
                : undefined
            }
            title={item.alt || item.title || 'Embedded video'}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            style={
              isContain
                ? {
                    position: 'relative',
                    top: 0,
                    left: 0,
                    transform: 'none',
                    width: '100%',
                    height: '100%',
                    minWidth: 0,
                    minHeight: 0,
                  }
                : {aspectRatio: ratio}
            }
          />
        </div>
      );
    }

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

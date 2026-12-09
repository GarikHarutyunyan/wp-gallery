import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import clsx from 'clsx';
import ReImage from 'core-components/re-image/ReImage';
import {
  ReactElement,
  SyntheticEvent,
  useEffect,
  useRef,
  useState,
  VideoHTMLAttributes,
} from 'react';
import {getMedianSrcItem, ISrcSetItem} from 'utils/imageSrcSet';
import {ImageType} from 'data-structures/dto/IImageDTO';

interface IReVideoProps extends VideoHTMLAttributes<HTMLVideoElement> {
  wrapperRef?: any;
  settings?: any;
  item: any;
  coverImageProps: any;
}

export const buildEmbedGridUrl = (
  baseUrl: string,
  showControls?: boolean,
  enableJsApi?: boolean
): string => {
  if (!baseUrl) return '';
  try {
    const url = new URL(baseUrl);
    const controls = showControls === true ? '1' : '0';
    const isVimeo = url.hostname.includes('vimeo.com');

    url.searchParams.set('autoplay', '1');
    url.searchParams.set('loop', '1');
    url.searchParams.set('playsinline', '1');
    url.searchParams.set('controls', controls);

    if (isVimeo) {
      url.searchParams.set('muted', '1');
    } else {
      url.searchParams.set('mute', '1');
      url.searchParams.set('rel', '0');
      if (enableJsApi) {
        url.searchParams.set('enablejsapi', '1');
      }
      const ytId = url.pathname.split('/').filter(Boolean).pop() || '';
      if (ytId) {
        url.searchParams.set('playlist', ytId);
      }
    }
    return url.toString();
  } catch {
    return baseUrl;
  }
};

const ReVideo = ({
  wrapperRef,
  item,
  settings,
  coverImageProps,
  ...props
}: IReVideoProps): ReactElement => {
  const loadedEffect =
    settings?.loadedEffect || coverImageProps?.loadedEffect || 'none';
  const [isLoaded, setIsLoaded] = useState(false);
  const [isAnimationRunning, setIsAnimationRunning] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const videoElement = videoRef.current;

    if (videoElement && videoElement.readyState >= 2) {
      videoElement.classList.add('re-image_loaded');
      setIsLoaded(true);
      if (loadedEffect && loadedEffect !== 'none') {
        setIsAnimationRunning(true);
      } else {
        setIsAnimationRunning(false);
      }
      return;
    }

    setIsLoaded(false);
    setIsAnimationRunning(Boolean(loadedEffect && loadedEffect !== 'none'));
  }, [item?.original?.url, loadedEffect]);

  useEffect(() => {
    if (isLoaded && loadedEffect && loadedEffect !== 'none') {
      setIsAnimationRunning(true);
    } else {
      setIsAnimationRunning(false);
    }
  }, [loadedEffect, isLoaded]);

  useEffect(() => {
    if (isLoaded && isAnimationRunning) {
      const timer = setTimeout(() => {
        setIsAnimationRunning(false);
      }, 900);
      return () => clearTimeout(timer);
    }
  }, [isLoaded, isAnimationRunning]);

  const onLoadedData = (e: SyntheticEvent<HTMLVideoElement>) => {
    props?.onLoadedData?.(e);
    const videoElement = e.currentTarget;

    videoElement.classList.add('re-image_loaded');
    setIsLoaded(true);
    if (loadedEffect && loadedEffect !== 'none') {
      setIsAnimationRunning(true);
    } else {
      setIsAnimationRunning(false);
    }
  };

  const onAnimationEnd = (e: SyntheticEvent<HTMLVideoElement>) => {
    props?.onAnimationEnd?.(e as any);
    setIsAnimationRunning(false);
  };

  if (settings.showVideoCover) {
    const isContain = coverImageProps?.style?.objectFit === 'contain';
    const resolvedCoverProps =
      item?.type === ImageType.EMBED && !isContain
        ? {
            ...coverImageProps,
            originalWidth: undefined,
            originalHeight: undefined,
          }
        : coverImageProps;

    return (
      <>
        <ReImage wrapperRef={wrapperRef} {...resolvedCoverProps} />
        <PlayArrowIcon
          className={'gallery__video-icon'}
          style={{
            fontSize: '60px',
          }}
        />
      </>
    );
  }

  if (item?.type === ImageType.EMBED) {
    const showControls =
      typeof settings?.showVideoControls === 'boolean'
        ? settings.showVideoControls
        : false;
    const embedSrc = buildEmbedGridUrl(
      item?.original?.url || '',
      showControls
    );
    const isAutoHeight = coverImageProps?.style?.height === 'auto';
    const isContain = coverImageProps?.style?.objectFit === 'contain';
    const ratio =
      item?.original?.width && item?.original?.height
        ? `${item.original.width} / ${item.original.height}`
        : '16 / 9';

    const iframeStyle: React.CSSProperties =
      isAutoHeight || isContain
        ? {
            width: '100%',
            height: '100%',
            ...coverImageProps?.style,
            ...props.style,
            display: 'block',
            border: 0,
            ...(isAutoHeight ? {aspectRatio: ratio} : {}),
          }
        : {
            ...props.style,
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 'auto',
            height: 'auto',
            minWidth: '100%',
            minHeight: '100%',
            aspectRatio: ratio,
            display: 'block',
            border: 0,
          };

    if (!showControls) {
      iframeStyle.pointerEvents = 'none';
    }

    return (
      <iframe
        src={embedSrc}
        title={item.alt || item.title || 'Embedded video'}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        className={clsx('gallery__video', props.className, 're-image_loaded')}
        style={iframeStyle}
      />
    );
  }

  const medianSrcItem: ISrcSetItem = getMedianSrcItem(item.sizes);
  const poster: string = medianSrcItem.src;
  const showPlaceholder = !isLoaded || isAnimationRunning;
  const hasActiveEffect =
    isLoaded &&
    isAnimationRunning &&
    Boolean(loadedEffect && loadedEffect !== 'none');

  return (
    <>
      {showPlaceholder && (
        <div
          className={clsx(
            're-image__placeholder',
            isLoaded && 're-image__placeholder_animating'
          )}
        />
      )}
      <video
        ref={videoRef}
        src={item.original.url}
        poster={poster}
        {...props}
        className={clsx(
          'gallery__video',
          props.className,
          isLoaded && 're-image_loaded',
          hasActiveEffect && `re-image_effect-${loadedEffect}`
        )}
        style={{
          ...props.style,
          objectPosition: item?.crop_position || 'center center',
        }}
        autoPlay
        muted
        playsInline
        loop
        preload="auto"
        controls={
          typeof settings.showVideoControls === 'boolean'
            ? settings.showVideoControls
            : false
        }
        onLoadedData={onLoadedData}
        onAnimationEnd={onAnimationEnd}
      />
    </>
  );
};

export default ReVideo;

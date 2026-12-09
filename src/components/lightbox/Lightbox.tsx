import clsx from 'clsx';
import {ActionButton} from 'core-components/action-button';
import {
  ActionURLSource,
  IImageDTO,
  ImageType,
  ILightboxSettings,
  LightboxImageAnimation,
  LightboxOpeningAnimation,
  LightboxTextPosition,
  LightboxThumbnailsPosition,
} from 'data-structures';
import React, {useEffect, useId, useMemo, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {getLargestSrcItem, getSrcSet, ISrcSetItem} from 'utils/imageSrcSet';
import {Watermark} from 'utils/renderWatermark';
import {ControllerRef, Lightbox} from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/plugins/captions.css';
import Counter from 'yet-another-react-lightbox/plugins/counter';
import 'yet-another-react-lightbox/plugins/counter.css';
import Download from 'yet-another-react-lightbox/plugins/download';
import Fullscreen from 'yet-another-react-lightbox/plugins/fullscreen';
import Share from 'yet-another-react-lightbox/plugins/share';
import Slideshow from 'yet-another-react-lightbox/plugins/slideshow';
import Thumbnails from 'yet-another-react-lightbox/plugins/thumbnails';
import 'yet-another-react-lightbox/plugins/thumbnails.css';
import Video from 'yet-another-react-lightbox/plugins/video';
import Zoom from 'yet-another-react-lightbox/plugins/zoom';
import 'yet-another-react-lightbox/styles.css';
import {useAppInfo} from '../../contexts';
import {useData} from '../data-context/useData';
import {useSettings} from '../settings/useSettings';
import {getSlideMargins} from './CommonFunctions/getSlideMargins';
import {Captions} from './CustomCaptions/Captions';
import './lightbox.css';
import {renderThumbnailWithAriaLabel} from './renderThumbnailWithAriaLabel';

interface ILightboxProviderProps {
  activeIndex: number;
  onClose: () => void;
}

interface ILightboxBackgroundProps {
  id: string;
  galleryId?: string;
  isVisible: boolean;
  backgroundColor?: string;
  openingAnimation?: LightboxOpeningAnimation;
  onClick: () => void;
  setDrag: (value: boolean) => void;
}

const LightboxBackground: React.FC<ILightboxBackgroundProps> = ({
  id,
  galleryId,
  isVisible,
  backgroundColor,
  openingAnimation = LightboxOpeningAnimation.FADE_IN,
  onClick,
  setDrag,
}) => {
  const element = document.getElementById('wpwrap') || document.body;
  const startPos = useRef<{x: number; y: number}>({x: 0, y: 0});
  const dragged = useRef(false);
  const [isMouseDown, setIsMouseDown] = useState(false);

  const dragThreshold = 5;

  const handleMouseDown = (e: any) => {
    startPos.current = {x: e.clientX, y: e.clientY};
    dragged.current = false;
    setDrag(false);
    setIsMouseDown(true);
  };

  const handleMouseMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isMouseDown) return;

    const dx = Math.abs(e.clientX - startPos.current.x);
    const dy = Math.abs(e.clientY - startPos.current.y);
    if (dx > dragThreshold || dy > dragThreshold) {
      dragged.current = true;
      setDrag(true);
    }
  };

  const handleMouseUp = () => {
    setDrag(dragged.current);
    setIsMouseDown(false);
  };

  return createPortal(
    <div
      onClick={() => {
        if (!dragged.current) {
          onClick();
        }
      }}
      className={clsx(
        'react-lightbox__background',
        `react-lightbox__background_opening-${openingAnimation}`
      )}
      data-gallery-id={galleryId}
      style={{display: isVisible ? 'block' : 'none'}}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
    >
      <div
        id={`reacg-lightbox__background-helper${id}`}
        style={
          backgroundColor
            ? {width: '100%', height: '100%', backgroundColor}
            : undefined
        }
        onClick={(e) => e.stopPropagation()}
      />
    </div>,
    element
  );
};

const WatermarkOverlay: React.FC = () => {
  const [rect, setRect] = useState<{
    width: number;
    height: number;
    left: number;
    top: number;
  } | null>(null);
  useEffect(() => {
    function updateRect() {
      const media = document.querySelector(
        '.reacg-lightbox .yarl__slide_current img, .reacg-lightbox .yarl__slide_current video'
      );
      if (media) {
        const r = (media as HTMLElement).getBoundingClientRect();
        // Find the slide container to get its position
        const slide = media.closest('.yarl__slide');
        if (slide) {
          const slideEl = slide as HTMLElement;
          const slideRect = slideEl.getBoundingClientRect();
          const scaleX =
            slideEl.offsetWidth > 0 ? slideRect.width / slideEl.offsetWidth : 1;
          const scaleY =
            slideEl.offsetHeight > 0
              ? slideRect.height / slideEl.offsetHeight
              : 1;
          setRect({
            width: scaleX > 0 ? r.width / scaleX : r.width,
            height: scaleY > 0 ? r.height / scaleY : r.height,
            left:
              scaleX > 0
                ? (r.left - slideRect.left) / scaleX
                : r.left - slideRect.left,
            top:
              scaleY > 0
                ? (r.top - slideRect.top) / scaleY
                : r.top - slideRect.top,
          });
        } else {
          setRect({width: r.width, height: r.height, left: 0, top: 0});
        }
      } else {
        setRect(null);
      }
    }
    updateRect();
    window.addEventListener('resize', updateRect);
    document.addEventListener('animationend', updateRect);
    const observer = new MutationObserver(updateRect);
    observer.observe(document.body, {childList: true, subtree: true});
    return () => {
      window.removeEventListener('resize', updateRect);
      document.removeEventListener('animationend', updateRect);
      observer.disconnect();
    };
  }, []);
  if (!rect) return null;
  return (
    <div
      className={'react-watermark-overlay'}
      style={{
        position: 'absolute',
        left: rect.left,
        top: rect.top,
        width: rect.width,
        height: rect.height,
        pointerEvents: 'none',
        zIndex: 10,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: 1,
      }}
    >
      <Watermark />
    </div>
  );
};

const VLightbox: React.FC<ILightboxProviderProps> = ({
  activeIndex,
  onClose,
}) => {
  const {lightboxSettings: settings} = useSettings();
  const {lightboxImages: images} = useData();
  const [drag, setDrag] = useState(false);
  const {
    isFullscreen,
    width,
    height,
    areControlButtonsShown,
    isInfinite,
    padding,
    showCounter,
    canShare,
    canDownload,
    canZoom,
    isSlideshowAllowed,
    autoplay,
    slideDuration,
    imageAnimation,
    openingAnimation = LightboxOpeningAnimation.FADE_IN,
    canFullscreen,
    thumbnailsPosition,
    thumbnailWidth,
    thumbnailHeight,
    thumbnailBorder,
    thumbnailBorderRadius,
    thumbnailBorderColor,
    thumbnailPadding,
    thumbnailGap,
    backgroundColor,
    textPosition,
    isTextFullWidth = true,
    textFontFamily,
    textColor,
    textBackground,
    invertTextColor,
    showTitle,
    titleFontSize,
    titleAlignment,
    showDescription,
    descriptionFontSize,
    descriptionMaxRowsCount,
    titleSource,
    descriptionSource,
    showCaption,
    captionSource,
    captionFontSize,
    captionFontColor,
    showButton,
    buttonText,
    buttonAlignment,
    buttonColor,
    buttonTextColor,
    buttonFontSize,
    buttonBorderSize,
    buttonBorderColor,
    buttonBorderRadius,
    buttonUrlSource,
    openInNewTab,
  } = settings as ILightboxSettings;
  const lightboxId: string = useId();
  const [innerWidth, setInnerWidth] = useState(window.innerWidth);
  const [innerHeight, setInnerHeight] = useState(window.innerHeight);
  const [videoAutoplay, setVideoAutoplay] = useState<boolean>(false);
  const [index, setIndex] = useState(0);
  const [buttonContainerHeight, setButtonContainerHeight] = useState<number>(0);
  const [currentMediaWidth, setCurrentMediaWidth] = useState<number | null>(
    null
  );
  const [thumbnailContainer, setThumbnailContainer] =
    useState<HTMLElement | null>(null);
  const {galleryId} = useAppInfo();
  const controllerRef = React.useRef<ControllerRef>(null);
  const imagesCount = images?.length || 0;
  const areThumbnailArrowsShown: boolean =
    thumbnailsPosition !== LightboxThumbnailsPosition.NONE && imagesCount > 1;
  const areThumbnailsVertical: boolean = [
    LightboxThumbnailsPosition.START,
    LightboxThumbnailsPosition.END,
  ].includes(thumbnailsPosition);

  const minFactor = 1.45;
  const maxFactor = 1.25;
  const paddingAroundText = 10;
  const titleMargin = 4;

  const plugins = useMemo<any[]>(() => {
    const newPlugins: any[] = [Video];
    if (showCounter) {
      newPlugins.push(Counter as any);
    }
    if (canShare) {
      newPlugins.push(Share as any);
    }
    if (canDownload) {
      newPlugins.push(Download as any);
    }
    if (canZoom) {
      newPlugins.push(Zoom as any);
    }
    if (isSlideshowAllowed || autoplay) {
      newPlugins.push(Slideshow as any);
    }
    if (canFullscreen) {
      newPlugins.push(Fullscreen as any);
    }
    if (thumbnailsPosition !== LightboxThumbnailsPosition.NONE) {
      newPlugins.push(Thumbnails as any);
    }
    if (showTitle || showCaption || showDescription || showButton) {
      newPlugins.push(Captions as any);
    }

    return newPlugins;
  }, [
    showCounter,
    canShare,
    canDownload,
    canZoom,
    isSlideshowAllowed,
    autoplay,
    canFullscreen,
    thumbnailsPosition,
    textPosition,
    showTitle,
    showCaption,
    showDescription,
    showButton,
  ]);

  const togglePageScroll = (open: boolean) => {
    // Toggle scroll by the custom class to avoid toggle height with .yarl__no_scroll
    const html = document.documentElement;
    const body = document.body;

    if (open) {
      if (html) {
        html.classList.add('react-lightbox--no-scroll');
      }
      if (body) {
        body.classList.add('react-lightbox--no-scroll');
      }
    } else {
      if (html) {
        html.classList.remove('react-lightbox--no-scroll');
      }
      if (body) {
        body.classList.remove('react-lightbox--no-scroll');
      }
    }
  };

  const handleClose = () => {
    onClose();
    togglePageScroll(false);
    updateURL(-1);
  };
  const handleOpen = () => {
    togglePageScroll(true);
  };

  useEffect(() => {
    const handleResize = () => {
      setInnerWidth(window.innerWidth);
      setInnerHeight(window.innerHeight);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (!areThumbnailArrowsShown || activeIndex < 0) {
      setThumbnailContainer(null);
      return;
    }

    const updateThumbnailContainer = () => {
      setThumbnailContainer(
        document.querySelector(
          '.reacg-lightbox .yarl__thumbnails_container'
        ) as HTMLElement | null
      );
    };

    updateThumbnailContainer();

    const observer = new MutationObserver(updateThumbnailContainer);
    observer.observe(document.body, {childList: true, subtree: true});

    return () => observer.disconnect();
  }, [activeIndex, areThumbnailArrowsShown, thumbnailsPosition]);

  useEffect(() => {
    const observer = new MutationObserver(() => {
      const thumbnail = document.querySelector('.yarl__thumbnails_track');
      if (thumbnail) {
        const handleEvent = (e: MouseEvent) => {
          e.stopPropagation();
        };

        thumbnail.addEventListener('mousedown', handleEvent as EventListener);
        thumbnail.addEventListener('mouseup', handleEvent as EventListener);

        // Once found and attached, stop observing
        observer.disconnect();
      }
    });

    observer.observe(document.body, {childList: true, subtree: true});

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!showButton) {
      setButtonContainerHeight(0);
      return;
    }

    const measureButtonContainerHeight = () => {
      const buttonContainer = document.querySelector(
        '.reacg-lightbox .yarl__slide_captions_container .reacg-lightbox-texts__button'
      ) as HTMLElement | null;

      if (!buttonContainer) {
        return;
      }

      const rect = buttonContainer.getBoundingClientRect();
      const styles = window.getComputedStyle(buttonContainer);
      const marginTop = parseFloat(styles.marginTop || '0');
      const marginBottom = parseFloat(styles.marginBottom || '0');
      const nextHeight = Math.round(
        (buttonContainer.offsetHeight || rect.height) + marginTop + marginBottom
      );

      setButtonContainerHeight((prevHeight) =>
        prevHeight !== nextHeight ? nextHeight : prevHeight
      );
    };

    measureButtonContainerHeight();
    window.addEventListener('resize', measureButtonContainerHeight);

    const mutationObserver = new MutationObserver(measureButtonContainerHeight);
    mutationObserver.observe(document.body, {childList: true, subtree: true});

    const resizeObserver = new ResizeObserver(measureButtonContainerHeight);
    const buttonContainer = document.querySelector(
      '.reacg-lightbox .yarl__slide_captions_container .reacg-lightbox-texts__button'
    ) as HTMLElement | null;
    if (buttonContainer) {
      resizeObserver.observe(buttonContainer);
    }

    return () => {
      window.removeEventListener('resize', measureButtonContainerHeight);
      mutationObserver.disconnect();
      resizeObserver.disconnect();
    };
  }, [
    showButton,
    index,
    buttonText,
    buttonFontSize,
    buttonBorderSize,
    buttonBorderRadius,
  ]);

  const updateURL = (index: number) => {
    if (window.location.protocol === 'blob:') return;
    window.history.replaceState({}, '', deepLink(index));
  };

  const deepLink = (index: number) => {
    const url = new URL(window.location.href);
    if (index >= 0) {
      if (galleryId) {
        url.searchParams.set('gid', galleryId);
      }
      url.searchParams.set('sid', index.toString());
    } else {
      url.searchParams.delete('gid');
      url.searchParams.delete('sid');
    }

    return url.toString();
  };

  const slides = useMemo(() => {
    return images?.map((image: IImageDTO, index: number) => {
      const srcSet: ISrcSetItem[] = getSrcSet(image.sizes);
      const largestSrcItem: ISrcSetItem = getLargestSrcItem(image.sizes);

      const hasCaptionContent = Boolean(
        (showTitle && image[titleSource]) ||
          (showCaption && image[captionSource]) ||
          (showDescription && image[descriptionSource]) ||
          showButton
      );

      return {
        description: hasCaptionContent ? (
          <>
            {((showTitle && image[titleSource]) ||
              (showCaption && image[captionSource])) && (
              <p
                className={'reacg-lightbox-texts__title'}
                style={{
                  margin: `${titleMargin}px 0`,
                  color: textColor,
                  fontFamily: textFontFamily,
                  fontSize: `clamp(${
                    titleFontSize / minFactor
                  }rem, ${titleFontSize}vw, ${titleFontSize * maxFactor}rem)`,
                  textAlign: titleAlignment,
                }}
              >
                {showTitle && image[titleSource]}
                {showCaption && image[captionSource] && (
                  <span
                    className={'reacg-lightbox__caption'}
                    style={{
                      color: captionFontColor,
                      fontSize: `clamp(${
                        captionFontSize / minFactor
                      }rem, ${captionFontSize}vw, ${
                        captionFontSize * maxFactor
                      }rem)`,
                    }}
                  >
                    &nbsp;{image[captionSource]}
                  </span>
                )}
              </p>
            )}
            {showDescription && image[descriptionSource] && (
              <p
                className={'reacg-lightbox-texts__description'}
                style={{
                  color: textColor,
                  fontFamily: textFontFamily,
                  fontSize: `clamp(${
                    descriptionFontSize / minFactor
                  }rem, ${descriptionFontSize}vw, ${
                    descriptionFontSize * maxFactor
                  }rem)`,
                  textAlign: titleAlignment,
                  WebkitLineClamp: descriptionMaxRowsCount,
                  WebkitBoxOrient: 'vertical',
                  display: '-webkit-box',
                }}
              >
                {image[descriptionSource]}
              </p>
            )}
            {showButton && (
              <div className={'reacg-lightbox-texts__button'}>
                <ActionButton
                  url={image?.[buttonUrlSource as ActionURLSource] || ''}
                  openInNewTab={openInNewTab}
                  text={buttonText}
                  alignment={buttonAlignment}
                  backgroundColor={buttonColor}
                  textColor={buttonTextColor}
                  borderSize={buttonBorderSize}
                  borderColor={buttonBorderColor}
                  borderRadius={buttonBorderRadius}
                  style={{
                    fontSize: `clamp(${
                      buttonFontSize / minFactor
                    }rem, ${buttonFontSize}vw, ${
                      buttonFontSize * maxFactor
                    }rem)`,
                  }}
                />
              </div>
            )}
          </>
        ) : undefined,
        type: image.type as any,
        embedUrl: image.original.url,
        embedWidth: image.original?.width || 1280,
        embedHeight: image.original?.height || 720,
        sources: [
          {
            src: image.original.url,
            type: ``,
          },
        ],
        poster: largestSrcItem.src,
        src: largestSrcItem.src,
        share: {
          url: deepLink(index),
          title: image.title,
          text: image.description,
        },
        alt: image.alt,
        srcSet: srcSet,
        cropPosition: image.crop_position || 'center center',
        download:
          image.type === ImageType.EMBED
            ? false
            : {url: image.original.url, filename: image.title},
      };
    });
  }, [
    images,
    textColor,
    textFontFamily,
    showTitle,
    titleFontSize,
    titleAlignment,
    showDescription,
    descriptionFontSize,
    descriptionMaxRowsCount,
    titleSource,
    descriptionSource,
    showCaption,
    captionSource,
    captionFontSize,
    captionFontColor,
    showButton,
    buttonText,
    buttonAlignment,
    buttonColor,
    buttonTextColor,
    buttonFontSize,
    buttonBorderSize,
    buttonBorderColor,
    buttonBorderRadius,
    buttonUrlSource,
    openInNewTab,
  ]);

  const responsivePadding = useMemo(() => {
    if (innerWidth <= 768 || innerHeight <= 576) {
      return padding / 10;
    }
    return padding;
  }, [innerWidth, innerHeight, padding]);

  const slideMargins = useMemo(() => {
    return getSlideMargins({
      images,
      index,
      showTitle,
      showDescription,
      textPosition,
      titleFontSize,
      descriptionFontSize,
      descriptionMaxRowsCount,
      minFactor,
      maxFactor,
      paddingAroundText,
      titleMargin,
      showCaption,
      showButton,
      titleSource,
      captionSource,
      descriptionSource,
      buttonBorderSize,
      buttonContainerHeight,
    });
  }, [
    images,
    index,
    showTitle,
    showDescription,
    textPosition,
    titleFontSize,
    descriptionFontSize,
    descriptionMaxRowsCount,
    showCaption,
    showButton,
    captionSource,
    captionFontSize,
    captionFontColor,
    titleSource,
    descriptionSource,
    buttonBorderSize,
    buttonContainerHeight,
  ]);

  useEffect(() => {
    if (activeIndex >= 0) {
      setIndex(activeIndex);
    }
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex < 0 || isTextFullWidth) {
      setCurrentMediaWidth(null);
      return;
    }

    let observedSlide: HTMLElement | null = null;
    let observedMedia: HTMLElement | null = null;
    let resizeObserver: ResizeObserver | null = null;

    function getRenderedMediaWidth(): number | null {
      const portalRoot = document.getElementById(
        `reacg-lightbox__background-helper${lightboxId}`
      );
      const scope: ParentNode = portalRoot || document;
      const slide = scope.querySelector(
        '.reacg-lightbox .yarl__slide_current'
      ) as HTMLElement | null;

      const mediaElements = scope.querySelectorAll(
        '.reacg-lightbox .yarl__slide_current img, .reacg-lightbox .yarl__slide_current video'
      );
      const media = (Array.from(mediaElements).find(
        (el) => (el as HTMLElement).style.visibility !== 'hidden'
      ) || mediaElements[mediaElements.length - 1]) as HTMLElement | undefined;

      if (slide && slide !== observedSlide) {
        if (observedSlide) {
          resizeObserver?.unobserve(observedSlide);
        }
        observedSlide = slide;
        resizeObserver?.observe(slide);
      }

      if (media && media !== observedMedia) {
        if (observedMedia) {
          resizeObserver?.unobserve(observedMedia);
          observedMedia.removeEventListener('load', updateMediaWidth);
          observedMedia.removeEventListener('loadedmetadata', updateMediaWidth);
          observedMedia.removeEventListener('loadeddata', updateMediaWidth);
        }
        observedMedia = media;
        resizeObserver?.observe(media);
        media.addEventListener('load', updateMediaWidth);
        media.addEventListener('loadedmetadata', updateMediaWidth);
        media.addEventListener('loadeddata', updateMediaWidth);
      }

      if (media) {
        const boxWidth = media.clientWidth || media.offsetWidth;
        const boxHeight = media.clientHeight || media.offsetHeight;

        if (boxWidth > 0 && boxHeight > 0) {
          const objectFit = window.getComputedStyle(media).objectFit;
          if (objectFit === 'cover') {
            return Math.round(boxWidth);
          }
          if (media instanceof HTMLImageElement) {
            if (media.naturalWidth > 0 && media.naturalHeight > 0) {
              return Math.round(
                Math.min(
                  boxWidth,
                  boxHeight * (media.naturalWidth / media.naturalHeight)
                )
              );
            }
          } else if (media instanceof HTMLVideoElement) {
            if (media.videoWidth > 0 && media.videoHeight > 0) {
              return Math.round(
                Math.min(
                  boxWidth,
                  boxHeight * (media.videoWidth / media.videoHeight)
                )
              );
            }
            return Math.round(boxWidth);
          } else {
            return Math.round(boxWidth);
          }
        }
      }

      if (slide) {
        const currentImage = images?.[index];
        const largestSrc = currentImage?.sizes?.length
          ? getLargestSrcItem(currentImage.sizes)
          : undefined;
        const fallbackW =
          largestSrc?.width || currentImage?.original?.width || 0;
        const fallbackH =
          largestSrc?.height || currentImage?.original?.height || 0;

        if (fallbackW > 0 && fallbackH > 0) {
          const slideStyles = window.getComputedStyle(slide);
          const availWidth =
            slide.clientWidth -
            parseFloat(slideStyles.paddingLeft || '0') -
            parseFloat(slideStyles.paddingRight || '0');
          const availHeight =
            slide.clientHeight -
            parseFloat(slideStyles.paddingTop || '0') -
            parseFloat(slideStyles.paddingBottom || '0');

          if (availWidth > 0 && availHeight > 0) {
            const maxW = Math.min(availWidth, fallbackW);
            const maxH = Math.min(availHeight, fallbackH);
            return Math.round(Math.min(maxW, maxH * (fallbackW / fallbackH)));
          }
        }
      }

      return null;
    }

    function updateMediaWidth() {
      const nextWidth = getRenderedMediaWidth();
      if (nextWidth && nextWidth > 0) {
        setCurrentMediaWidth((prevWidth) =>
          prevWidth !== nextWidth ? nextWidth : prevWidth
        );
      }
    }

    resizeObserver = new ResizeObserver(updateMediaWidth);
    const mutationObserver = new MutationObserver(updateMediaWidth);

    updateMediaWidth();
    window.addEventListener('resize', updateMediaWidth);
    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class', 'src'],
    });

    return () => {
      window.removeEventListener('resize', updateMediaWidth);
      mutationObserver.disconnect();
      resizeObserver?.disconnect();
      if (observedMedia) {
        observedMedia.removeEventListener('load', updateMediaWidth);
        observedMedia.removeEventListener('loadedmetadata', updateMediaWidth);
        observedMedia.removeEventListener('loadeddata', updateMediaWidth);
      }
    };
  }, [
    activeIndex,
    isTextFullWidth,
    index,
    images,
    lightboxId,
    isFullscreen,
    width,
    height,
    responsivePadding,
    thumbnailsPosition,
    thumbnailWidth,
    thumbnailHeight,
    thumbnailPadding,
    slideMargins.marginTop,
    slideMargins.marginBottom,
  ]);

  const handleThumbnailNavigate = (direction: -1 | 1) => {
    if (direction === -1) {
      controllerRef.current?.prev();
    } else {
      controllerRef.current?.next();
    }
  };

  const renderThumbnailArrows = () => {
    if (!areThumbnailArrowsShown || !thumbnailContainer) {
      return null;
    }

    return createPortal(
      <div
        className={clsx(
          'reacg-lightbox-thumbnail-arrows',
          `reacg-lightbox-thumbnail-arrows_${thumbnailsPosition}`,
          {
            'reacg-lightbox-thumbnail-arrows_vertical': areThumbnailsVertical,
          }
        )}
      >
        <button
          type="button"
          className={clsx(
            'reacg-lightbox-thumbnail-arrow',
            'reacg-lightbox-thumbnail-arrow_prev'
          )}
          aria-label="Previous thumbnail"
          disabled={!isInfinite && index === 0}
          onClick={(event) => {
            event.stopPropagation();
            handleThumbnailNavigate(-1);
          }}
        />
        <button
          type="button"
          className={clsx(
            'reacg-lightbox-thumbnail-arrow',
            'reacg-lightbox-thumbnail-arrow_next'
          )}
          aria-label="Next thumbnail"
          disabled={!isInfinite && index === imagesCount - 1}
          onClick={(event) => {
            event.stopPropagation();
            handleThumbnailNavigate(1);
          }}
        />
      </div>,
      thumbnailContainer
    );
  };

  const renderLighbox = () => {
    const isFullWidthGradient =
      isTextFullWidth &&
      textBackground === '' &&
      (textPosition === LightboxTextPosition.TOP ||
        textPosition === LightboxTextPosition.BOTTOM);

    return (
      <Lightbox
        plugins={plugins}
        open={activeIndex >= 0}
        index={activeIndex}
        close={handleClose}
        slideshow={{autoplay, delay: slideDuration > 700 ? slideDuration : 700}}
        slides={slides as any}
        controller={{closeOnBackdropClick: !drag, ref: controllerRef}}
        noScroll={{
          disabled: true,
        }}
        counter={{
          separator: '/',
          container: {
            style: {
              marginTop: slideMargins.marginTop,
              marginBottom: slideMargins.marginBottom,
              top: textPosition === LightboxTextPosition.TOP ? 'unset' : 0,
              bottom: textPosition === LightboxTextPosition.TOP ? 0 : 'unset',
            },
          },
        }}
        animation={{
          swipe: imageAnimation === LightboxImageAnimation.SLIDEH ? 500 : 1,
          easing: {swipe: 'ease-out', navigation: 'ease-in-out'},
        }}
        render={{
          buttonSlideshow: isSlideshowAllowed ? undefined : () => null,
          slide: ({slide}: any) => {
            if (slide.type === ImageType.EMBED && slide.embedUrl) {
              return (
                <div
                  className="reacg-lightbox-embed-wrapper"
                  style={{
                    width: '100%',
                    maxWidth: 'min(90vw, 1120px)',
                    aspectRatio: `${slide.embedWidth || 16} / ${
                      slide.embedHeight || 9
                    }`,
                    maxHeight: '80vh',
                  }}
                >
                  <iframe
                    src={slide.embedUrl}
                    title={slide.alt || slide.share?.title || 'Embedded video'}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    style={{
                      width: '100%',
                      height: '100%',
                      border: 0,
                    }}
                  />
                </div>
              );
            }
            return undefined;
          },
          slideFooter: () => <WatermarkOverlay />,
          slideContainer: ({slide, children}: any) => (
            <div
              className="reacg-crop-position-container"
              style={
                {
                  'display': 'contents',
                  '--reacg-crop-position':
                    slide.cropPosition || 'center center',
                } as React.CSSProperties
              }
              onClick={(e) => {
                const target = e.target as HTMLElement | null;
                if (
                  !drag &&
                  target &&
                  target.classList.contains('yarl__slide_wrapper')
                ) {
                  controllerRef.current?.close();
                }
              }}
            >
              {children}
            </div>
          ),
          thumbnail: renderThumbnailWithAriaLabel,
        }}
        carousel={{
          spacing: 0,
          preload: 5,
          finite: !isInfinite,
          padding: responsivePadding,
        }}
        thumbnails={{
          position: thumbnailsPosition as any,
          width: thumbnailWidth > 0 ? thumbnailWidth : 10,
          height: thumbnailHeight > 0 ? thumbnailHeight : 10,
          border: thumbnailBorder,
          padding: 0,
          gap: thumbnailGap,
          imageFit: 'cover',
          vignette: false,
        }}
        video={{
          autoPlay: videoAutoplay,
        }}
        captions={{
          hideOnSlideChange: true,
        }}
        className={clsx(
          'reacg-lightbox',
          'reacg-lightbox-animation-' + imageAnimation,
          'reacg-lightbox-opening-' + openingAnimation,
          {
            'reacg-lightbox-control-buttons_hidden': !areControlButtonsShown,
            'reacg-lightbox-texts':
              showTitle || showCaption || showDescription || showButton,
            'reacg-lightbox-texts_top': [
              LightboxTextPosition.TOP,
              LightboxTextPosition.ABOVE,
            ].includes(textPosition),
            'reacg-invert-captions': invertTextColor,
            'reacg-slideshow-gallery__text-background-top-gradient':
              textBackground === '' &&
              textPosition === LightboxTextPosition.TOP,
            'reacg-slideshow-gallery__text-background-bottom-gradient':
              textBackground === '' &&
              textPosition === LightboxTextPosition.BOTTOM,
          }
        )}
        styles={{
          root: {
            'width': isFullscreen ? '100%' : `${Math.min(innerWidth, width)}px`,
            'height': isFullscreen
              ? '100%'
              : `${Math.min(innerHeight, height)}px`,
            'margin': 'auto',
            '--yarl__reacg_background_color': `${backgroundColor}`,
            '--yarl__thumbnails_container_padding': `${thumbnailPadding}px`,
            '--yarl__thumbnails_container_background_color': isFullscreen
              ? 'transparent'
              : `${backgroundColor}`,
            '--yarl__slide_captions_container_padding': `${paddingAroundText}px`,
            '--yarl__slide_description_container_top': isFullWidthGradient
              ? '0px'
              : `${responsivePadding}px`,
            '--yarl__slide_description_container_bottom': isFullWidthGradient
              ? '0px'
              : `${responsivePadding}px`,
            '--yarl__slide_captions_container_width': isFullWidthGradient
              ? '100%'
              : !isTextFullWidth && currentMediaWidth
              ? `${currentMediaWidth}px`
              : `calc(100% - ${2 * responsivePadding}px)`,
            '--yarl__slide_description_padding': isFullWidthGradient
              ? textPosition === LightboxTextPosition.TOP
                ? `calc(10px + ${responsivePadding}px) calc(18px + ${responsivePadding}px) 10px`
                : `10px calc(18px + ${responsivePadding}px) calc(10px + ${responsivePadding}px)`
              : '10px 18px',
            '--yarl__slide_captions_container_background':
              textBackground &&
              ((showTitle && images?.[index]?.[titleSource]) ||
                (showCaption && images?.[index]?.[captionSource]) ||
                (showDescription && images?.[index]?.[descriptionSource]) ||
                showButton)
                ? `${textBackground}`
                : `none`,
          },
          thumbnail: {
            '--yarl__thumbnails_thumbnail_active_border_color':
              thumbnailBorderColor || 'transparent',
            '--yarl__thumbnails_thumbnail_border_color':
              thumbnailBorderColor || 'transparent',
            '--yarl__thumbnails_thumbnail_border_radius': `${thumbnailBorderRadius}%`,
          },
          navigationPrev: {
            marginTop: slideMargins.marginTop,
            marginBottom: slideMargins.marginBottom,
            ...(slideMargins.marginTop || slideMargins.marginBottom
              ? {transform: 'translateY(0%)', top: 'auto'}
              : {}),
          },
          navigationNext: {
            marginTop: `${slideMargins.marginTop}`,
            marginBottom: `${slideMargins.marginBottom}`,
            ...(slideMargins.marginTop || slideMargins.marginBottom
              ? {transform: 'translateY(0%)', top: 'auto'}
              : {}),
          },
          container: {
            backgroundColor: isFullscreen
              ? 'transparent'
              : `${backgroundColor}`,
          },
          slide: {
            marginTop:
              slideMargins.marginTop && slideMargins.marginTop !== '0'
                ? `calc(${slideMargins.marginTop} + ${responsivePadding}px)`
                : 0,
            marginBottom:
              slideMargins.marginBottom && slideMargins.marginBottom !== '0'
                ? `calc(${slideMargins.marginBottom} + ${responsivePadding}px)`
                : 0,
            ...(slideMargins.marginTop && slideMargins.marginTop !== '0'
              ? {paddingTop: 0}
              : {}),
            ...(slideMargins.marginBottom && slideMargins.marginBottom !== '0'
              ? {paddingBottom: 0}
              : {}),
          },
        }}
        portal={{
          root: document.getElementById(
            `reacg-lightbox__background-helper${lightboxId}`
          ),
        }}
        on={{
          slideshowStart: () => {
            if (!videoAutoplay) setVideoAutoplay(true);
          },
          slideshowStop: () => {
            if (videoAutoplay) setVideoAutoplay(false);
          },
          view: ({index: currentIndex}) => {
            setIndex(currentIndex);
            updateURL(currentIndex);
          },
          entering: handleOpen,
        }}
      />
    );
  };

  return (
    <>
      {renderLighbox()}
      {renderThumbnailArrows()}
      <LightboxBackground
        isVisible={activeIndex >= 0}
        backgroundColor={isFullscreen ? backgroundColor : undefined}
        openingAnimation={openingAnimation}
        onClick={handleClose}
        id={lightboxId}
        galleryId={galleryId}
        setDrag={setDrag}
      />
    </>
  );
};

export {VLightbox};
export default VLightbox;

import ImageListItemBar from '@mui/material/ImageListItemBar';
import clsx from 'clsx';
import {ActionButton} from 'core-components/action-button';
import ReHoverMedia from 'core-components/re-hover-media/ReHoverMedia';
import ReImage from 'core-components/re-image/ReImage';
import ReVideo from 'core-components/re-video/ReVideo';
import {
  ActionURLSource,
  DescriptionPosition,
  ICardsSettings,
  ICarouselSettings,
  ICoverflowSettings,
  ICubeSettings,
  IImageDTO,
  ImageType,
  ThumbnailTitlePosition,
  TitleVisibility,
} from 'data-structures';
import {forwardRef, useRef} from 'react';
import {
  getLargestSrcItem,
  getSrcSetString,
  ISrcSetItem,
} from 'utils/imageSrcSet';
import {Watermark} from 'utils/renderWatermark';

interface ISwiperImageProps {
  galleryKey: string;
  image: IImageDTO;
  images: IImageDTO[];
  index: number;
  imagesCount: number;
  backgroundColor?: string;
  padding?: number;
  size?: number;
  settings:
    | ICubeSettings
    | ICardsSettings
    | ICarouselSettings
    | ICoverflowSettings;
  titleCaptionHeight?: number;
}

const SwiperImage = forwardRef(
  (
    {
      image,
      images,
      index,
      imagesCount,
      backgroundColor,
      padding,
      size,
      galleryKey: key,
      settings,
      titleCaptionHeight,
    }: ISwiperImageProps,
    ref
  ) => {
    const {
      hoverEffect,
      loadedEffect,
      showTitle,
      titleSource,
      titleVisibility,
      titlePosition,
      titleFontSize,
      titleColor,
      titleAlignment,
      titleFontFamily,
      titleMaxRowsCount,
      overlayTextBackground,
      invertTextColor,
      showCaption,
      captionSource,
      captionVisibility,
      captionPosition,
      captionFontSize,
      captionFontColor,
      captionMaxRowsCount,
      showDescription,
      descriptionSource,
      descriptionPosition,
      descriptionFontSize,
      descriptionFontColor,
      descriptionMaxRowsCount,
      showButton,
      buttonText,
      buttonVisibility,
      buttonPosition,
      buttonAlignment,
      buttonColor,
      buttonTextColor,
      buttonFontSize,
      buttonBorderSize,
      buttonBorderColor,
      buttonBorderRadius,
      buttonUrlSource,
      openInNewTab,
      showVideoControls,
      showVideoCover,
    } = settings;
    const itemBorderRadius = 0;
    const borderRadius = 0;
    const margin = padding || 0;

    const wrapperRef = useRef(null);
    const shouldLoadImage =
      key === 'cardsEffect'
        ? index < (imagesCount || 0) + 1
        : index < (imagesCount || 0) / 2 + 1 ||
          index > images.length - (imagesCount || 0) / 2 - 1;

    const renderTitle = (image: IImageDTO) => {
      let itemPaddingText = '0';
      if (
        titlePosition === ThumbnailTitlePosition.BELOW ||
        titlePosition === ThumbnailTitlePosition.ABOVE
      ) {
        itemPaddingText = (itemBorderRadius || 0) / 2 + '%';
      }

      const isInsideTitlePosition =
        titlePosition !== ThumbnailTitlePosition.BELOW &&
        titlePosition !== ThumbnailTitlePosition.ABOVE;
      const titleOnHover =
        showTitle &&
        titleVisibility === TitleVisibility.ON_HOVER &&
        isInsideTitlePosition;
      const hasSharedCaption =
        titlePosition === captionPosition &&
        showCaption &&
        !!image[captionSource];
      const captionOnHoverAtTitle =
        hasSharedCaption &&
        captionVisibility === TitleVisibility.ON_HOVER &&
        isInsideTitlePosition;
      const hasSharedButton =
        titlePosition === buttonPosition && showButton && isInsideTitlePosition;
      const buttonOnHoverAtTitle =
        hasSharedButton &&
        buttonVisibility === TitleVisibility.ON_HOVER &&
        buttonPosition !== ThumbnailTitlePosition.ABOVE &&
        buttonPosition !== ThumbnailTitlePosition.BELOW;
      const hasAlwaysContentAtTitle =
        (showTitle && !titleOnHover) ||
        (hasSharedCaption && !captionOnHoverAtTitle) ||
        (hasSharedButton && !buttonOnHoverAtTitle);
      const titleContainerOnHover =
        !hasAlwaysContentAtTitle &&
        (titleOnHover || captionOnHoverAtTitle || buttonOnHoverAtTitle);

      if (!image[titleSource] && !hasSharedCaption && !hasSharedButton) {
        return null;
      }

      return (
        <div
          className={clsx(
            'swiper-gallery__title swiper-gallery__title-caption',
            {
              'swiper-gallery__title_on-hover': titleContainerOnHover,
              'swiper-gallery__title_hidden': !showTitle,
              'swiper-gallery__item-outline':
                showTitle &&
                (titlePosition === ThumbnailTitlePosition.BELOW ||
                  titlePosition === ThumbnailTitlePosition.ABOVE),
              'reacg-gallery__text-background-top-gradient':
                overlayTextBackground === '' &&
                titlePosition === ThumbnailTitlePosition.TOP,
              'reacg-gallery__text-background-bottom-gradient':
                overlayTextBackground === '' &&
                titlePosition === ThumbnailTitlePosition.BOTTOM,
              'reacg-gallery__text-background-center-gradient':
                overlayTextBackground === '' &&
                titlePosition === ThumbnailTitlePosition.CENTER,
            }
          )}
          style={{
            paddingLeft: itemPaddingText,
            paddingRight: itemPaddingText,
          }}
        >
          <ImageListItemBar
            sx={{
              '& .MuiImageListItemBar-subtitle': {
                fontSize: `${captionFontSize}px`,
                fontFamily: titleFontFamily,
                color: captionFontColor,
                lineHeight: 'normal',
              },
              '& .thumbnail-image__caption': {
                display:
                  hasSharedCaption && captionMaxRowsCount
                    ? '-webkit-box !important'
                    : 'block',
                WebkitLineClamp: hasSharedCaption
                  ? captionMaxRowsCount
                  : undefined,
                WebkitBoxOrient:
                  hasSharedCaption && captionMaxRowsCount
                    ? 'vertical'
                    : 'initial',
              },
              '& .MuiImageListItemBar-title': {
                fontSize: `${titleFontSize}px`,
                fontFamily: titleFontFamily,
                lineHeight: 'normal',
                display: titleMaxRowsCount ? '-webkit-box !important' : 'block',
                WebkitLineClamp: titleMaxRowsCount,
                WebkitBoxOrient: titleMaxRowsCount ? 'vertical' : 'initial',
              },
            }}
            style={{
              textAlign: titleAlignment,
              color: titleColor,
              backgroundColor:
                overlayTextBackground === '' ? 'unset' : overlayTextBackground,
              mixBlendMode: invertTextColor ? 'difference' : 'initial',
            }}
            className={`swiper-gallery__title-content_${titlePosition}`}
            title={
              <span className={clsx({'reacg-content_on-hover': titleOnHover})}>
                {image[titleSource] || <br />}
              </span>
            }
            subtitle={
              hasSharedCaption || hasSharedButton ? (
                <>
                  {hasSharedCaption && showCaption && image[captionSource] && (
                    <span
                      className={clsx('thumbnail-image__caption', {
                        'reacg-content_on-hover': captionOnHoverAtTitle,
                      })}
                    >
                      {image[captionSource]}
                    </span>
                  )}
                  {hasSharedButton && showButton && (
                    <span className="reacg-action-button-wrap">
                      <ActionButton
                        url={image?.[buttonUrlSource as ActionURLSource] || ''}
                        openInNewTab={openInNewTab}
                        text={buttonText}
                        alignment={buttonAlignment}
                        backgroundColor={buttonColor}
                        textColor={buttonTextColor}
                        fontSize={buttonFontSize}
                        borderSize={buttonBorderSize}
                        borderColor={buttonBorderColor}
                        borderRadius={buttonBorderRadius}
                        isOnHover={buttonOnHoverAtTitle}
                      />
                    </span>
                  )}
                </>
              ) : null
            }
            position={
              titlePosition === ThumbnailTitlePosition.CENTER
                ? 'bottom'
                : titlePosition === ThumbnailTitlePosition.ABOVE
                ? 'below'
                : titlePosition
            }
          />
        </div>
      );
    };

    const renderCaption = (image: IImageDTO) => {
      let itemPaddingText = '0';
      if (
        captionPosition === ThumbnailTitlePosition.BELOW ||
        captionPosition === ThumbnailTitlePosition.ABOVE
      ) {
        itemPaddingText = (itemBorderRadius || 0) / 2 + '%';
      }

      const isInsideCaptionPosition =
        captionPosition !== ThumbnailTitlePosition.BELOW &&
        captionPosition !== ThumbnailTitlePosition.ABOVE;
      const hasCaptionText = showCaption && !!image[captionSource];
      const captionOnHover =
        hasCaptionText &&
        captionVisibility === TitleVisibility.ON_HOVER &&
        isInsideCaptionPosition;
      const hasSharedButton =
        captionPosition === buttonPosition &&
        showButton &&
        isInsideCaptionPosition;
      const buttonOnHoverAtCaption =
        hasSharedButton &&
        buttonVisibility === TitleVisibility.ON_HOVER &&
        buttonPosition !== ThumbnailTitlePosition.ABOVE &&
        buttonPosition !== ThumbnailTitlePosition.BELOW;
      const hasAlwaysContentAtCaption =
        (hasCaptionText && !captionOnHover) ||
        (hasSharedButton && !buttonOnHoverAtCaption);
      const captionContainerOnHover =
        !hasAlwaysContentAtCaption &&
        (captionOnHover || buttonOnHoverAtCaption);

      if (!hasCaptionText && !hasSharedButton) {
        return null;
      }

      return (
        <div
          className={clsx('swiper-gallery__title swiper-gallery__caption', {
            'swiper-gallery__title_on-hover': captionContainerOnHover,
            'swiper-gallery__title_hidden': !showCaption,
            'swiper-gallery__item-outline':
              showCaption &&
              (captionPosition === ThumbnailTitlePosition.BELOW ||
                captionPosition === ThumbnailTitlePosition.ABOVE),
            'reacg-gallery__text-background-top-gradient':
              overlayTextBackground === '' &&
              captionPosition === ThumbnailTitlePosition.TOP,
            'reacg-gallery__text-background-bottom-gradient':
              overlayTextBackground === '' &&
              captionPosition === ThumbnailTitlePosition.BOTTOM,
            'reacg-gallery__text-background-center-gradient':
              overlayTextBackground === '' &&
              captionPosition === ThumbnailTitlePosition.CENTER,
          })}
          style={{
            paddingLeft: itemPaddingText,
            paddingRight: itemPaddingText,
          }}
        >
          <ImageListItemBar
            sx={{
              '& .MuiImageListItemBar-title': {
                fontSize: `${captionFontSize}px`,
                fontFamily: titleFontFamily,
                color: captionFontColor,
                lineHeight: 'normal',
              },
              '& .swiper-image__caption': {
                display: captionMaxRowsCount
                  ? '-webkit-box !important'
                  : 'block',
                WebkitLineClamp: captionMaxRowsCount,
                WebkitBoxOrient: captionMaxRowsCount ? 'vertical' : 'initial',
              },
              '& .MuiImageListItemBar-subtitle': {
                fontSize: `${captionFontSize}px`,
                fontFamily: titleFontFamily,
                color: captionFontColor,
                lineHeight: 'normal',
              },
            }}
            style={{
              textAlign: titleAlignment,
              color: captionFontColor,
              backgroundColor:
                overlayTextBackground === '' ? 'unset' : overlayTextBackground,
              mixBlendMode: invertTextColor ? 'difference' : 'initial',
            }}
            className={`swiper-gallery__title-content_${captionPosition}`}
            title={
              hasCaptionText || hasSharedButton ? (
                <>
                  {hasCaptionText && (
                    <span
                      className={clsx('swiper-image__caption', {
                        'reacg-content_on-hover': captionOnHover,
                      })}
                    >
                      {image[captionSource]}
                    </span>
                  )}
                  {hasSharedButton && showButton && (
                    <span className="reacg-action-button-wrap">
                      <ActionButton
                        url={image?.[buttonUrlSource as ActionURLSource] || ''}
                        openInNewTab={openInNewTab}
                        text={buttonText}
                        alignment={buttonAlignment}
                        backgroundColor={buttonColor}
                        textColor={buttonTextColor}
                        fontSize={buttonFontSize}
                        borderSize={buttonBorderSize}
                        borderColor={buttonBorderColor}
                        borderRadius={buttonBorderRadius}
                        isOnHover={buttonOnHoverAtCaption}
                      />
                    </span>
                  )}
                </>
              ) : null
            }
            position={
              captionPosition === ThumbnailTitlePosition.CENTER
                ? 'bottom'
                : captionPosition === ThumbnailTitlePosition.ABOVE
                ? 'below'
                : captionPosition
            }
          />
        </div>
      );
    };

    const renderButton = (
      position: ThumbnailTitlePosition,
      image: IImageDTO
    ) => {
      let itemPaddingText = '0';
      if (
        position === ThumbnailTitlePosition.BELOW ||
        position === ThumbnailTitlePosition.ABOVE
      ) {
        itemPaddingText = (itemBorderRadius || 0) / 2 + '%';
      }

      const isOutside =
        position === ThumbnailTitlePosition.ABOVE ||
        position === ThumbnailTitlePosition.BELOW;

      return (
        <div
          className={clsx('swiper-gallery__title', 'swiper-gallery__button', {
            'reacg-action-button-container_on-hover':
              showButton && buttonVisibility === TitleVisibility.ON_HOVER,
            'swiper-gallery__item-outline': isOutside,
            'reacg-gallery__text-background-top-gradient':
              overlayTextBackground === '' &&
              position === ThumbnailTitlePosition.TOP,
            'reacg-gallery__text-background-bottom-gradient':
              overlayTextBackground === '' &&
              position === ThumbnailTitlePosition.BOTTOM,
            'reacg-gallery__text-background-center-gradient':
              overlayTextBackground === '' &&
              position === ThumbnailTitlePosition.CENTER,
          })}
          style={{
            paddingLeft: itemPaddingText,
            paddingRight: itemPaddingText,
          }}
        >
          <ImageListItemBar
            style={{
              textAlign: buttonAlignment,
              backgroundColor:
                position !== ThumbnailTitlePosition.BELOW &&
                position !== ThumbnailTitlePosition.ABOVE
                  ? overlayTextBackground === ''
                    ? 'unset'
                    : overlayTextBackground
                  : 'initial',
              mixBlendMode:
                invertTextColor &&
                position !== ThumbnailTitlePosition.BELOW &&
                position !== ThumbnailTitlePosition.ABOVE
                  ? 'difference'
                  : 'initial',
            }}
            className={`swiper-gallery__title-content_${position}`}
            title={
              <span className="reacg-action-button-wrap">
                <ActionButton
                  url={image?.[buttonUrlSource as ActionURLSource] || ''}
                  openInNewTab={openInNewTab}
                  text={buttonText}
                  alignment={buttonAlignment}
                  backgroundColor={buttonColor}
                  textColor={buttonTextColor}
                  fontSize={buttonFontSize}
                  borderSize={buttonBorderSize}
                  borderColor={buttonBorderColor}
                  borderRadius={buttonBorderRadius}
                  isOnHover={
                    buttonVisibility === TitleVisibility.ON_HOVER && !isOutside
                  }
                />
              </span>
            }
            position={
              position === ThumbnailTitlePosition.CENTER
                ? 'bottom'
                : position === ThumbnailTitlePosition.ABOVE
                ? 'below'
                : position
            }
          />
        </div>
      );
    };

    const renderDescription = (image: IImageDTO) => {
      if (!image[descriptionSource]) {
        return null;
      }

      let itemPaddingText = '0';
      if (
        descriptionPosition === DescriptionPosition.BELOW ||
        descriptionPosition === DescriptionPosition.ABOVE
      ) {
        itemPaddingText = (itemBorderRadius || 0) / 2 + '%';
      }

      return (
        <div
          className={clsx(
            'swiper-gallery__description',
            'swiper-gallery__item-outline'
          )}
          style={{
            fontSize: `${descriptionFontSize}px`,
            color: descriptionFontColor,
            fontFamily: titleFontFamily,
            lineHeight: 'normal',
            paddingLeft: itemPaddingText,
            paddingRight: itemPaddingText,
            textAlign: titleAlignment,
            boxSizing: 'border-box',
            flexShrink: 0,
          }}
        >
          <div
            className="swiper-gallery__description-content"
            style={{
              WebkitLineClamp: descriptionMaxRowsCount || undefined,
              display: descriptionMaxRowsCount ? '-webkit-box' : 'block',
              WebkitBoxOrient: descriptionMaxRowsCount ? 'vertical' : undefined,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              wordBreak: 'break-word',
            }}
          >
            {image[descriptionSource]}
          </div>
        </div>
      );
    };

    const srcSetString: string = getSrcSetString(image.sizes);
    const largestSrcItem: ISrcSetItem = getLargestSrcItem(image.sizes);

    return (
      <>
        <div className="swiper-gallery__above-items">
          {showTitle &&
            titlePosition === ThumbnailTitlePosition.ABOVE &&
            renderTitle(image)}
          {showCaption &&
            (titlePosition != captionPosition || !showTitle) &&
            captionPosition === ThumbnailTitlePosition.ABOVE &&
            renderCaption(image)}
          {showDescription &&
            descriptionPosition === DescriptionPosition.ABOVE &&
            renderDescription(image)}
          {showButton &&
            buttonPosition === ThumbnailTitlePosition.ABOVE &&
            renderButton(buttonPosition, image)}
        </div>
        <div
          ref={wrapperRef}
          className={clsx(
            're-image__wrapper',
            'swiper-gallery__image-wrapper',
            'reacg-action-button-hover-parent',
            'swiper-gallery__image-wrapper_overflow',
            'swiper-gallery__image-wrapper_' + hoverEffect
          )}
          style={{
            height: `calc(100% - ${titleCaptionHeight}px)`,
            flexShrink: 0,
          }}
        >
          {image.type === ImageType.IMAGE && (
            <ReImage
              wrapperRef={wrapperRef}
              data-index={index}
              src={shouldLoadImage ? largestSrcItem.src : undefined}
              sizes={`${size}px`}
              srcSet={shouldLoadImage ? srcSetString : undefined}
              alt={image.alt}
              originalWidth={image.original.width}
              originalHeight={image.original.height}
              cropPosition={image.crop_position}
              loadedEffect={loadedEffect}
            />
          )}
          {(image.type === ImageType.VIDEO ||
            image.type === ImageType.EMBED) && (
            <ReVideo
              wrapperRef={wrapperRef}
              item={image}
              settings={settings}
              coverImageProps={{
                dataIndex: index,
                src: shouldLoadImage ? largestSrcItem.src : undefined,
                srcSet: shouldLoadImage ? srcSetString : undefined,
                alt: image.alt,
                loading: 'eager',
                sizes: `${size}px`,
                originalWidth: image.original.width,
                originalHeight: image.original.height,
                cropPosition: image.crop_position,
                loadedEffect: loadedEffect,
              }}
            />
          )}
          <ReHoverMedia
            item={image}
            hoverEffect={hoverEffect}
            showVideoCover={settings?.showVideoCover}
            sizes={`${size}px`}
            wrapperRef={wrapperRef}
          />
          <Watermark />
          {showTitle &&
            titlePosition !== ThumbnailTitlePosition.BELOW &&
            titlePosition !== ThumbnailTitlePosition.ABOVE &&
            renderTitle(image)}
          {showCaption &&
            (titlePosition != captionPosition || !showTitle) &&
            captionPosition !== ThumbnailTitlePosition.BELOW &&
            captionPosition !== ThumbnailTitlePosition.ABOVE &&
            renderCaption(image)}
          {showButton &&
            (titlePosition != buttonPosition || !showTitle) &&
            (captionPosition != buttonPosition || !showCaption) &&
            buttonPosition !== ThumbnailTitlePosition.BELOW &&
            buttonPosition !== ThumbnailTitlePosition.ABOVE &&
            renderButton(buttonPosition, image)}
        </div>
        {showTitle &&
          titlePosition === ThumbnailTitlePosition.BELOW &&
          renderTitle(image)}
        {showCaption &&
          (titlePosition != captionPosition || !showTitle) &&
          captionPosition === ThumbnailTitlePosition.BELOW &&
          renderCaption(image)}
        {showDescription &&
          descriptionPosition === DescriptionPosition.BELOW &&
          renderDescription(image)}
        {showButton &&
          buttonPosition === ThumbnailTitlePosition.BELOW &&
          renderButton(buttonPosition, image)}
      </>
    );
  }
);

export default SwiperImage;

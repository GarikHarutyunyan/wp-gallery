import ImageListItemBar from '@mui/material/ImageListItemBar';
import ReHoverMedia from 'core-components/re-hover-media/ReHoverMedia';
import clsx from 'clsx';
import {ActionButton} from 'core-components/action-button';
import {
  ActionURLSource,
  DescriptionPosition,
  DescriptionSource,
  IImageDTO,
  IScrollerSettings,
  ThumbnailTitlePosition,
  TitleAlignment,
  TitleSource,
  TitleVisibility,
} from 'data-structures';
import React, {useRef} from 'react';
import {Watermark} from 'utils/renderWatermark';
import {ScrollerMedia} from './scroller-media/ScrollerMedia';

export interface IScrollerItem {
  image: IImageDTO;
  originalIndex: number;
  src: string;
  width: number;
  height: number;
}

interface IScrollerItemProps {
  item: IScrollerItem;
  imageHeight: number;
  hoverEffect: string;
  padding: number;
  paddingColor: string;
  borderRadius: number;
  showVideoCover: boolean;
  onClick?: (index: number) => void;
  settings: IScrollerSettings;
}

const ScrollerItem: React.FC<IScrollerItemProps> = ({
  item,
  imageHeight,
  hoverEffect,
  padding,
  paddingColor,
  borderRadius,
  showVideoCover,
  onClick,
  settings,
}) => {
  const {
    showTitle = false,
    titleSource = TitleSource.TITLE,
    titleVisibility = TitleVisibility.ALWAYS_SHOWN,
    titlePosition = ThumbnailTitlePosition.BOTTOM,
    titleFontSize = 20,
    titleColor = 'Black',
    titleAlignment = TitleAlignment.LEFT,
    titleFontFamily = 'Roboto',
    titleMaxRowsCount,
    overlayTextBackground = 'rgba(0, 0, 0, 0.5)',
    invertTextColor = false,
    showCaption = false,
    captionSource = 'caption',
    captionVisibility = TitleVisibility.ALWAYS_SHOWN,
    captionPosition = ThumbnailTitlePosition.BOTTOM,
    captionFontSize = 18,
    captionFontColor = 'Grey',
    captionMaxRowsCount,
    showDescription = false,
    descriptionSource = DescriptionSource.DESCRIPTION,
    descriptionPosition = DescriptionPosition.BELOW,
    descriptionFontSize = 18,
    descriptionFontColor = 'Grey',
    descriptionMaxRowsCount,
    showButton = false,
    buttonText,
    buttonVisibility = TitleVisibility.ALWAYS_SHOWN,
    buttonPosition = ThumbnailTitlePosition.BOTTOM,
    buttonAlignment = TitleAlignment.LEFT,
    buttonColor = '#22eaaa',
    buttonTextColor = '#fff',
    buttonFontSize = 16,
    buttonBorderSize = 0,
    buttonBorderColor = '#22eaaa',
    buttonBorderRadius = 4,
    buttonUrlSource,
    openInNewTab = false,
  } = settings;

  const isTitleAbove: boolean = titlePosition === ThumbnailTitlePosition.ABOVE;
  const isTitleBelow: boolean = titlePosition === ThumbnailTitlePosition.BELOW;
  const isTitleTop: boolean = titlePosition === ThumbnailTitlePosition.TOP;
  const isTitleBottom: boolean =
    titlePosition === ThumbnailTitlePosition.BOTTOM;
  const isTitleCenter: boolean =
    titlePosition === ThumbnailTitlePosition.CENTER;
  const isCaptionAbove: boolean =
    captionPosition === ThumbnailTitlePosition.ABOVE;
  const isCaptionBelow: boolean =
    captionPosition === ThumbnailTitlePosition.BELOW;
  const isCaptionTop: boolean = captionPosition === ThumbnailTitlePosition.TOP;
  const isCaptionBottom: boolean =
    captionPosition === ThumbnailTitlePosition.BOTTOM;
  const isCaptionCenter: boolean =
    captionPosition === ThumbnailTitlePosition.CENTER;

  const renderTitle = (image: IImageDTO) => {
    let itemPaddingText = '0';
    if (isTitleBelow || isTitleAbove) {
      itemPaddingText = (borderRadius || 0) / 2 + '%';
    }

    const isHoverAllowed: boolean =
      showTitle &&
      titleVisibility === TitleVisibility.ON_HOVER &&
      !isTitleBelow &&
      !isTitleAbove;
    const hasSharedCaption: boolean =
      titlePosition === captionPosition &&
      showCaption &&
      !!image[captionSource];
    const captionOnHoverAtTitle: boolean =
      hasSharedCaption &&
      captionVisibility === TitleVisibility.ON_HOVER &&
      !isTitleBelow &&
      !isTitleAbove;
    const hasSharedButton: boolean =
      titlePosition === buttonPosition &&
      showButton &&
      !isTitleBelow &&
      !isTitleAbove;
    const buttonOnHoverAtTitle: boolean =
      hasSharedButton &&
      buttonVisibility === TitleVisibility.ON_HOVER &&
      buttonPosition !== ThumbnailTitlePosition.ABOVE &&
      buttonPosition !== ThumbnailTitlePosition.BELOW;
    const hasAlwaysContentAtTitle: boolean =
      (showTitle && !isHoverAllowed) ||
      (hasSharedCaption && !captionOnHoverAtTitle) ||
      (hasSharedButton && !buttonOnHoverAtTitle);
    const titleContainerOnHover: boolean =
      !hasAlwaysContentAtTitle &&
      (isHoverAllowed || captionOnHoverAtTitle || buttonOnHoverAtTitle);

    if (!image[titleSource] && !hasSharedCaption && !hasSharedButton) {
      return null;
    }

    return (
      <div
        className={clsx(
          'scroller-gallery__title',
          'scroller-gallery__title-caption',
          {
            'scroller-gallery__title_on-hover': titleContainerOnHover,
            'scroller-gallery__title_hidden': !showTitle,
            'scroller-gallery__item-outline':
              showTitle && (isTitleBelow || isTitleAbove),
            'reacg-gallery__text-background-top-gradient':
              overlayTextBackground === '' && isTitleTop,
            'reacg-gallery__text-background-bottom-gradient':
              overlayTextBackground === '' && isTitleBottom,
            'reacg-gallery__text-background-center-gradient':
              overlayTextBackground === '' && isTitleCenter,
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
          className={`scroller-gallery__title-content_${titlePosition}`}
          title={
            <span className={clsx({'reacg-content_on-hover': isHoverAllowed})}>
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
    if (isCaptionBelow || isCaptionAbove) {
      itemPaddingText = (borderRadius || 0) / 2 + '%';
    }

    const hasCaptionText: boolean = showCaption && !!image[captionSource];
    const captionOnHover: boolean =
      hasCaptionText &&
      captionVisibility === TitleVisibility.ON_HOVER &&
      !isCaptionBelow &&
      !isCaptionAbove;
    const hasSharedButton: boolean =
      captionPosition === buttonPosition &&
      showButton &&
      !isCaptionBelow &&
      !isCaptionAbove;
    const buttonOnHoverAtCaption: boolean =
      hasSharedButton &&
      buttonVisibility === TitleVisibility.ON_HOVER &&
      buttonPosition !== ThumbnailTitlePosition.ABOVE &&
      buttonPosition !== ThumbnailTitlePosition.BELOW;
    const hasAlwaysContentAtCaption: boolean =
      (hasCaptionText && !captionOnHover) ||
      (hasSharedButton && !buttonOnHoverAtCaption);
    const captionContainerOnHover: boolean =
      !hasAlwaysContentAtCaption && (captionOnHover || buttonOnHoverAtCaption);

    if (!hasCaptionText && !hasSharedButton) {
      return null;
    }

    return (
      <div
        className={clsx(
          'scroller-gallery__title',
          'scroller-gallery__caption',
          {
            'scroller-gallery__title_on-hover': captionContainerOnHover,
            'scroller-gallery__title_hidden': !showCaption,
            'scroller-gallery__item-outline':
              showCaption && (isCaptionBelow || isCaptionAbove),
            'reacg-gallery__text-background-top-gradient':
              overlayTextBackground === '' && isCaptionTop,
            'reacg-gallery__text-background-bottom-gradient':
              overlayTextBackground === '' && isCaptionBottom,
            'reacg-gallery__text-background-center-gradient':
              overlayTextBackground === '' && isCaptionCenter,
          }
        )}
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
            '& .scroller-image__caption': {
              display: captionMaxRowsCount ? '-webkit-box !important' : 'block',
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
          className={`scroller-gallery__title-content_${captionPosition}`}
          title={
            hasCaptionText || hasSharedButton ? (
              <>
                {hasCaptionText && (
                  <span
                    className={clsx('scroller-image__caption', {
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

  const renderButton = (position: ThumbnailTitlePosition, image: IImageDTO) => {
    let itemPaddingText = '0';
    if (
      position === ThumbnailTitlePosition.BELOW ||
      position === ThumbnailTitlePosition.ABOVE
    ) {
      itemPaddingText = (borderRadius || 0) / 2 + '%';
    }

    const isOutside =
      position === ThumbnailTitlePosition.ABOVE ||
      position === ThumbnailTitlePosition.BELOW;

    return (
      <div
        className={clsx('scroller-gallery__title', 'scroller-gallery__button', {
          'reacg-action-button-container_on-hover':
            showButton && buttonVisibility === TitleVisibility.ON_HOVER,
          'scroller-gallery__item-outline': isOutside,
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
          className={`scroller-gallery__title-content_${position}`}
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
      itemPaddingText = (borderRadius || 0) / 2 + '%';
    }

    return (
      <div
        className={clsx(
          'scroller-gallery__description',
          'scroller-gallery__item-outline'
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
          className="scroller-gallery__description-content"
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

  const wrapperRef = useRef<HTMLDivElement>(null);
  const imageRequestSize = Math.max(item.width, imageHeight);

  return (
    <div className="reacg-scroller__item-card" style={{width: item.width}}>
      <div className="scroller-gallery__above-items">
        {showTitle && isTitleAbove && renderTitle(item.image)}
        {showCaption &&
          (titlePosition != captionPosition || !showTitle) &&
          isCaptionAbove &&
          renderCaption(item.image)}
        {showDescription &&
          descriptionPosition === DescriptionPosition.ABOVE &&
          renderDescription(item.image)}
        {showButton &&
          buttonPosition === ThumbnailTitlePosition.ABOVE &&
          renderButton(buttonPosition, item.image)}
      </div>
      <div
        className="reacg-scroller__media-shell"
        style={{
          width: '100%',
          height: imageHeight,
          padding: padding,
          background: paddingColor,
          borderRadius: `${borderRadius}px`,
          boxSizing: 'border-box',
        }}
      >
        <div
          ref={wrapperRef}
          className={clsx(
            're-image__wrapper',
            'reacg-scroller__image-wrapper',
            'scroller-gallery__image-wrapper',
            'reacg-action-button-hover-parent',
            'reacg-scroller__image-wrapper_overflow',
            `reacg-scroller__image-wrapper_${hoverEffect}`,
            {'reacg-scroller__image-wrapper_clickable': !!onClick},
            {'reacg-scroller__image-wrapper_non_clickable': !onClick}
          )}
          style={{height: '100%', borderRadius: `${borderRadius}px`}}
          onClick={() => onClick?.(item.originalIndex)}
        >
          <ScrollerMedia
            item={item}
            showVideoCover={showVideoCover}
            size={imageRequestSize}
            wrapperRef={wrapperRef}
            loadedEffect={settings?.loadedEffect}
          />
          <ReHoverMedia
            item={item.image}
            hoverEffect={hoverEffect}
            showVideoCover={showVideoCover}
            sizes={`${imageRequestSize}px`}
            wrapperRef={wrapperRef}
          />
          <Watermark />
          {showTitle &&
            !isTitleBelow &&
            !isTitleAbove &&
            renderTitle(item.image)}
          {showCaption &&
            (titlePosition != captionPosition || !showTitle) &&
            captionPosition !== ThumbnailTitlePosition.BELOW &&
            captionPosition !== ThumbnailTitlePosition.ABOVE &&
            renderCaption(item.image)}
          {showButton &&
            (titlePosition != buttonPosition || !showTitle) &&
            (captionPosition != buttonPosition || !showCaption) &&
            buttonPosition !== ThumbnailTitlePosition.BELOW &&
            buttonPosition !== ThumbnailTitlePosition.ABOVE &&
            renderButton(buttonPosition, item.image)}
        </div>
      </div>
      {showTitle && isTitleBelow && renderTitle(item.image)}
      {showCaption &&
        (titlePosition != captionPosition || !showTitle) &&
        captionPosition === ThumbnailTitlePosition.BELOW &&
        renderCaption(item.image)}
      {showDescription &&
        descriptionPosition === DescriptionPosition.BELOW &&
        renderDescription(item.image)}
      {showButton &&
        buttonPosition === ThumbnailTitlePosition.BELOW &&
        renderButton(buttonPosition, item.image)}
    </div>
  );
};

export {ScrollerItem};
export default ScrollerItem;

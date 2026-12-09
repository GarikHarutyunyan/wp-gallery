import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import { usePro } from 'contexts/ProContext';
import { useTemplates } from 'contexts/templates/useTemplates';
import { Section } from 'core-components/section';
import {
  ActionURLSourceOptions,
  CaptionSourceOptions,
  DescriptionPositionOptions,
  DescriptionSourceOptions,
  GalleryType,
  LightboxTextPositionOptions,
  TextsAlignmentOptions,
  ThumbnailTitlePosition,
  ThumbnailTitlePositionOptions,
  TitleAlignmentOptions,
  TitlePositionOptions,
  TitleSourceOptions,
  TitleVisibility,
  TitleVisibilityOptions,
} from 'data-structures';
import React, { useMemo } from 'react';
import {
  ColorControl,
  FontControl,
  ISelectOption,
  NumberControl,
  SelectControl,
  SwitchControl,
  TextControl,
} from '../controls';
import { Filter } from './Filter';
import { useSettings } from './useSettings';
import {__} from 'utils/i18n';

interface TextAndMetadataSettingsProps {
  isLoading: boolean;
  galleryType: GalleryType;
  onProFeatureClick: (feature: string) => void;
}

export const TextAndMetadataSettings: React.FC<
  TextAndMetadataSettingsProps
> = ({ isLoading, galleryType, onProFeatureClick }) => {
  const settingsContext = useSettings();
  const { isPro } = usePro();
  const { resetTemplate } = useTemplates();

  // Map gallery type to correct settings and change function
  const settingsMap: Record<string, { value: any; onChange: any }> = {
    [GalleryType.GRID]: {
      value: settingsContext.gridSettings,
      onChange: settingsContext.changeGridSettings,
    },
    [GalleryType.MOSAIC]: {
      value: settingsContext.mosaicSettings,
      onChange: settingsContext.changeMosaicSettings,
    },
    [GalleryType.JUSTIFIED]: {
      value: settingsContext.justifiedSettings,
      onChange: settingsContext.changeJustifiedSettings,
    },
    [GalleryType.MASONRY]: {
      value: settingsContext.masonrySettings,
      onChange: settingsContext.changeMasonrySettings,
    },
    [GalleryType.SLIDESHOW]: {
      value: settingsContext.slideshowSettings,
      onChange: settingsContext.changeSlideshowSettings,
    },
    [GalleryType.CUBE]: {
      value: settingsContext.cubeSettings,
      onChange: settingsContext.changeCubeSettings,
    },
    [GalleryType.CAROUSEL]: {
      value: settingsContext.carouselSettings,
      onChange: settingsContext.changeCarouselSettings,
    },
    [GalleryType.CARDS]: {
      value: settingsContext.cardsSettings,
      onChange: settingsContext.changeCardsSettings,
    },
    [GalleryType.BLOG]: {
      value: settingsContext.blogSettings,
      onChange: settingsContext.changeBlogSettings,
    },
    [GalleryType.COVERFLOW]: {
      value: settingsContext.coverflowSettings,
      onChange: settingsContext.changeCoverflowSettings,
    },
    [GalleryType.SCROLLER]: {
      value: settingsContext.scrollerSettings,
      onChange: settingsContext.changeScrollerSettings,
    },
  };

  const selectedSettings = settingsMap[galleryType];
  const value = selectedSettings?.value;
  const onChange = selectedSettings?.onChange;

  // Helper for disabling controls
  const isThumbnailTitlePositionEditable =
    value.borderRadius === undefined || value.borderRadius <= 50;

  const hasDescriptionControls =
    'showDescription' in value &&
    'descriptionSource' in value &&
    'descriptionFontSize' in value;

  const hasButtonControls = 'showButton' in value;
  const hasVisibilityControls = 'titleVisibility' in value;
  const hasTextStyleControls =
    'titleAlignment' in value ||
    'titleFontFamily' in value ||
    'overlayTextBackground' in value ||
    'invertTextColor' in value ||
    'textFontFamily' in value ||
    'textPosition' in value ||
    'textColor' in value ||
    'textBackground' in value ||
    'textVerticalAlignment' in value;

  const usesLightboxTextLayout = galleryType === GalleryType.SLIDESHOW;
  const usesThumbnailPositionLayout = [
    GalleryType.GRID,
    GalleryType.MASONRY,
    GalleryType.JUSTIFIED,
    GalleryType.CUBE,
    GalleryType.CAROUSEL,
    GalleryType.CARDS,
    GalleryType.COVERFLOW,
    GalleryType.SCROLLER,
  ].includes(galleryType);

  const titlePositionOptions = usesLightboxTextLayout
    ? LightboxTextPositionOptions
    : usesThumbnailPositionLayout
      ? ThumbnailTitlePositionOptions
      : TitlePositionOptions;

  const thumbnailTitlePositionOptions: ISelectOption[] = useMemo(() => {
    if (
      !value ||
      !onChange ||
      !usesThumbnailPositionLayout ||
      !('titleVisibility' in value) ||
      !('titlePosition' in value)
    ) {
      return titlePositionOptions;
    }

    let options = [...ThumbnailTitlePositionOptions];

    if (value.titleVisibility === TitleVisibility.ON_HOVER) {
      options = options.filter(
        (option) =>
          option.value !== ThumbnailTitlePosition.BELOW &&
          option.value !== ThumbnailTitlePosition.ABOVE
      );

      if (value.titlePosition === ThumbnailTitlePosition.BELOW) {
        onChange({ ...value, titlePosition: ThumbnailTitlePosition.BOTTOM });
      }

      if (value.titlePosition === ThumbnailTitlePosition.ABOVE) {
        onChange({ ...value, titlePosition: ThumbnailTitlePosition.TOP });
      }
    }

    return options;
  }, [usesThumbnailPositionLayout, onChange, titlePositionOptions, value]);

  const thumbnailCaptionPositionOptions: ISelectOption[] = useMemo(() => {
    if (
      !value ||
      !onChange ||
      !usesThumbnailPositionLayout ||
      !('captionVisibility' in value) ||
      !('captionPosition' in value)
    ) {
      return titlePositionOptions;
    }

    let options = [...ThumbnailTitlePositionOptions];

    if (value.captionVisibility === TitleVisibility.ON_HOVER) {
      options = options.filter(
        (option) =>
          option.value !== ThumbnailTitlePosition.BELOW &&
          option.value !== ThumbnailTitlePosition.ABOVE
      );

      if (value.captionPosition === ThumbnailTitlePosition.BELOW) {
        onChange({ ...value, captionPosition: ThumbnailTitlePosition.BOTTOM });
      }

      if (value.captionPosition === ThumbnailTitlePosition.ABOVE) {
        onChange({ ...value, captionPosition: ThumbnailTitlePosition.TOP });
      }
    }

    return options;
  }, [usesThumbnailPositionLayout, onChange, titlePositionOptions, value]);

  const thumbnailButtonPositionOptions: ISelectOption[] = useMemo(() => {
    if (
      !value ||
      !onChange ||
      !usesThumbnailPositionLayout ||
      !('buttonVisibility' in value) ||
      !('buttonPosition' in value)
    ) {
      return titlePositionOptions;
    }

    let options = [...ThumbnailTitlePositionOptions];

    if (value.buttonVisibility === TitleVisibility.ON_HOVER) {
      options = options.filter(
        (option) =>
          option.value !== ThumbnailTitlePosition.BELOW &&
          option.value !== ThumbnailTitlePosition.ABOVE
      );

      if (value.buttonPosition === ThumbnailTitlePosition.BELOW) {
        onChange({ ...value, buttonPosition: ThumbnailTitlePosition.BOTTOM });
      }

      if (value.buttonPosition === ThumbnailTitlePosition.ABOVE) {
        onChange({ ...value, buttonPosition: ThumbnailTitlePosition.TOP });
      }
    }

    return options;
  }, [usesThumbnailPositionLayout, onChange, titlePositionOptions, value]);

  if (!value || !onChange) return null;

  const fontUnit = usesLightboxTextLayout ? 'vw' : 'px';

  const onInputValueChange = (inputValue: unknown, key?: string) => {
    resetTemplate?.();
    key && onChange?.({ ...value, [key]: inputValue } as any);
  };

  const renderTitleControls = () => (
    <Section
      header={__("Title", 'regallery')}
      className="reacg-tab-section"
      body={
        <Grid container columns={24} rowSpacing={2} columnSpacing={4}>
          <Filter isLoading={isLoading}>
            <SwitchControl
              id={'showTitle'}
              name={__("Show title", 'regallery')}
              value={value.showTitle}
              tooltip={
                <p>
                  {__("The Title must be set by editing each image from \"Media\" section.", 'regallery')}
                </p>
              }
              onChange={onInputValueChange}
            />
          </Filter>
          {value.showTitle && (
            <Filter isLoading={isLoading}>
              <SelectControl
                id={'titleSource'}
                name={__("Source", 'regallery')}
                value={value.titleSource}
                options={TitleSourceOptions}
                onChange={(inputValue: any) => {
                  if (
                    !isPro &&
                    TitleSourceOptions.find(
                      (option) => option.value === inputValue
                    )?.isPro
                  ) {
                    onProFeatureClick('titleSource');
                  } else {
                    onInputValueChange(inputValue, 'titleSource');
                  }
                }}
              />
            </Filter>
          )}
          {value.showTitle && (
            <Grid
              sx={{ marginLeft: 0, paddingTop: 2 }}
              container
              columns={24}
              rowSpacing={2}
              columnSpacing={4}
            >
              {'titleVisibility' in value ? (
                <Filter isLoading={isLoading}>
                  <SelectControl
                    id={'titleVisibility'}
                    name={__("Visibility", 'regallery')}
                    value={value.titleVisibility}
                    options={TitleVisibilityOptions}
                    onChange={onInputValueChange}
                    isDisabled={!isThumbnailTitlePositionEditable}
                  />
                </Filter>
              ) : null}
              {'titlePosition' in value ? (
                <Filter isLoading={isLoading}>
                  <SelectControl
                    id={'titlePosition'}
                    name={__("Position", 'regallery')}
                    value={value.titlePosition}
                    options={thumbnailTitlePositionOptions}
                    onChange={onInputValueChange}
                    isDisabled={
                      hasVisibilityControls
                        ? !isThumbnailTitlePositionEditable
                        : false
                    }
                  />
                </Filter>
              ) : null}
              <Filter isLoading={isLoading}>
                <NumberControl
                  id={'titleFontSize'}
                  name={__("Font size", 'regallery')}
                  value={value.titleFontSize}
                  onChange={onInputValueChange}
                  unit={fontUnit}
                  max={usesLightboxTextLayout ? 5 : undefined}
                  step={usesLightboxTextLayout ? 0.1 : undefined}
                />
              </Filter>
              {'titleColor' in value ? (
                <Filter isLoading={isLoading}>
                  <ColorControl
                    id={'titleColor'}
                    name={__("Color", 'regallery')}
                    value={value.titleColor}
                    onChange={onInputValueChange}
                  />
                </Filter>
              ) : null}
              {'titleMaxRowsCount' in value ? (
                <Filter isLoading={isLoading}>
                  <NumberControl
                    id={'titleMaxRowsCount'}
                    name={__("Max rows count", 'regallery')}
                    value={value.titleMaxRowsCount}
                    pro={true}
                    onChange={
                      isPro
                        ? onInputValueChange
                        : () => onProFeatureClick('titleMaxRowsCount')
                    }
                    min={1}
                  />
                </Filter>
              ) : null}
            </Grid>
          )}
        </Grid>
      }
    />
  );

  const renderCaptionControls = () => (
    <Section
      header={__("Caption", 'regallery')}
      className="reacg-tab-section"
      body={
        <Grid container columns={24} rowSpacing={2} columnSpacing={4}>
          <Filter isLoading={isLoading}>
            <SwitchControl
              id={'showCaption'}
              name={__("Show caption", 'regallery')}
              value={value.showCaption}
              pro={true}
              tooltip={
                <p>
                  {__("The Caption must be set by editing each image from \"Media\" section.", 'regallery')}
                </p>
              }
              onChange={
                isPro
                  ? onInputValueChange
                  : () => onProFeatureClick('show_caption')
              }
            />
          </Filter>
          {value.showCaption && (
            <Filter isLoading={isLoading}>
              <SelectControl
                id={'captionSource'}
                name={__("Source", 'regallery')}
                value={value.captionSource}
                options={CaptionSourceOptions}
                onChange={(inputValue: any) => {
                  if (
                    !isPro &&
                    CaptionSourceOptions.find(
                      (option) => option.value === inputValue
                    )?.isPro
                  ) {
                    onProFeatureClick('captionSource');
                  } else {
                    onInputValueChange(inputValue, 'captionSource');
                  }
                }}
              />
            </Filter>
          )}
          {value.showCaption && (
            <Grid
              sx={{ marginLeft: 0, paddingTop: 2 }}
              container
              columns={24}
              rowSpacing={2}
              columnSpacing={4}
            >
              {'captionVisibility' in value ? (
                <Filter isLoading={isLoading}>
                  <SelectControl
                    id={'captionVisibility'}
                    name={__("Visibility", 'regallery')}
                    value={value.captionVisibility}
                    options={TitleVisibilityOptions}
                    onChange={onInputValueChange}
                    isDisabled={!isThumbnailTitlePositionEditable}
                  />
                </Filter>
              ) : null}
              {'captionPosition' in value ? (
                <Filter isLoading={isLoading}>
                  <SelectControl
                    id={'captionPosition'}
                    name={__("Position", 'regallery')}
                    value={value.captionPosition}
                    options={thumbnailCaptionPositionOptions}
                    onChange={onInputValueChange}
                    isDisabled={
                      hasVisibilityControls
                        ? !isThumbnailTitlePositionEditable
                        : false
                    }
                  />
                </Filter>
              ) : null}
              <Filter isLoading={isLoading}>
                <NumberControl
                  id={'captionFontSize'}
                  name={__("Font size", 'regallery')}
                  value={value.captionFontSize}
                  onChange={onInputValueChange}
                  unit={fontUnit}
                  max={usesLightboxTextLayout ? 5 : undefined}
                  step={usesLightboxTextLayout ? 0.1 : undefined}
                />
              </Filter>
              {'captionFontColor' in value ? (
                <Filter isLoading={isLoading}>
                  <ColorControl
                    id={'captionFontColor'}
                    name={__("Color", 'regallery')}
                    value={value.captionFontColor}
                    onChange={onInputValueChange}
                  />
                </Filter>
              ) : 'captionColor' in value ? (
                <Filter isLoading={isLoading}>
                  <ColorControl
                    id={'captionColor'}
                    name={__("Color", 'regallery')}
                    value={value.captionColor}
                    onChange={onInputValueChange}
                  />
                </Filter>
              ) : null}
              {'captionMaxRowsCount' in value ? (
                <Filter isLoading={isLoading}>
                  <NumberControl
                    id={'captionMaxRowsCount'}
                    name={__("Max rows count", 'regallery')}
                    value={value.captionMaxRowsCount}
                    pro={true}
                    onChange={
                      isPro
                        ? onInputValueChange
                        : () => onProFeatureClick('captionMaxRowsCount')
                    }
                    min={1}
                  />
                </Filter>
              ) : null}
            </Grid>
          )}
        </Grid>
      }
    />
  );

  const renderDescriptionControls = () => (
    <Section
      header={__("Description", 'regallery')}
      className="reacg-tab-section"
      body={
        <Grid container columns={24} rowSpacing={2} columnSpacing={4}>
          <Filter isLoading={isLoading}>
            <SwitchControl
              id={'showDescription'}
              name={__("Show description", 'regallery')}
              value={value.showDescription}
              pro={true}
              tooltip={
                <p>
                  {__("The Description must be set by editing each image from \"Media\" section.", 'regallery')}
                </p>
              }
              onChange={
                isPro
                  ? onInputValueChange
                  : () => onProFeatureClick('show_description')
              }
            />
          </Filter>
          {value.showDescription && (
            <Filter isLoading={isLoading}>
              <SelectControl
                id={'descriptionSource'}
                name={__("Source", 'regallery')}
                value={value.descriptionSource}
                options={DescriptionSourceOptions}
                onChange={(inputValue: any) => {
                  if (
                    !isPro &&
                    DescriptionSourceOptions.find(
                      (option) => option.value === inputValue
                    )?.isPro
                  ) {
                    onProFeatureClick('descriptionSource');
                  } else {
                    onInputValueChange(inputValue, 'descriptionSource');
                  }
                }}
              />
            </Filter>
          )}
          {value.showDescription && (
            <Grid
              sx={{ marginLeft: 0, paddingTop: 2 }}
              container
              columns={24}
              rowSpacing={2}
              columnSpacing={4}
            >
              {'descriptionPosition' in value ? (
                <Filter isLoading={isLoading}>
                  <SelectControl
                    id={'descriptionPosition'}
                    name={__("Position", 'regallery')}
                    value={value.descriptionPosition}
                    options={
                      usesLightboxTextLayout
                        ? LightboxTextPositionOptions
                        : DescriptionPositionOptions
                    }
                    onChange={onInputValueChange}
                  />
                </Filter>
              ) : null}
              <Filter isLoading={isLoading}>
                <NumberControl
                  id={'descriptionFontSize'}
                  name={__("Font size", 'regallery')}
                  value={value.descriptionFontSize}
                  onChange={onInputValueChange}
                  unit={fontUnit}
                  max={usesLightboxTextLayout ? 5 : undefined}
                  step={usesLightboxTextLayout ? 0.1 : undefined}
                />
              </Filter>
              {'descriptionFontColor' in value ? (
                <Filter isLoading={isLoading}>
                  <ColorControl
                    id={'descriptionFontColor'}
                    name={__("Color", 'regallery')}
                    value={value.descriptionFontColor}
                    onChange={onInputValueChange}
                  />
                </Filter>
              ) : 'descriptionColor' in value ? (
                <Filter isLoading={isLoading}>
                  <ColorControl
                    id={'descriptionColor'}
                    name={__("Color", 'regallery')}
                    value={value.descriptionColor}
                    onChange={onInputValueChange}
                  />
                </Filter>
              ) : null}
              {'descriptionMaxRowsCount' in value ? (
                <Filter isLoading={isLoading}>
                  <NumberControl
                    id={'descriptionMaxRowsCount'}
                    name={__("Max rows count", 'regallery')}
                    value={value.descriptionMaxRowsCount}
                    onChange={onInputValueChange}
                    min={1}
                  />
                </Filter>
              ) : null}
            </Grid>
          )}
        </Grid>
      }
    />
  );

  const renderButtonControls = () => (
    <Section
      header={__("Button", 'regallery')}
      className="reacg-tab-section"
      body={
        <Grid container columns={24} rowSpacing={2} columnSpacing={4}>
          <Filter isLoading={isLoading}>
            <SwitchControl
              id={'showButton'}
              name={__("Show button", 'regallery')}
              pro={true}
              value={value.showButton}
              onChange={
                isPro
                  ? onInputValueChange
                  : () => onProFeatureClick('show_button')
              }
            />
          </Filter>
          {value.showButton && (
            <>
              <Filter isLoading={isLoading}>
                <SelectControl
                  id={'buttonUrlSource'}
                  name={__("URL source", 'regallery')}
                  value={value.buttonUrlSource}
                  options={ActionURLSourceOptions}
                  onChange={onInputValueChange}
                />
              </Filter>
              <Filter isLoading={isLoading}>
                <SwitchControl
                  id={'openInNewTab'}
                  name={__("Open in new tab", 'regallery')}
                  value={value.openInNewTab}
                  onChange={onInputValueChange}
                />
              </Filter>
            </>
          )}
          {value.showButton && (
            <Grid
              sx={{ marginLeft: 0, paddingTop: 2 }}
              container
              columns={24}
              rowSpacing={2}
              columnSpacing={4}
            >
              {'buttonVisibility' in value ? (
                <Filter isLoading={isLoading}>
                  <SelectControl
                    id={'buttonVisibility'}
                    name={__("Visibility", 'regallery')}
                    value={value.buttonVisibility}
                    options={TitleVisibilityOptions}
                    onChange={onInputValueChange}
                    isDisabled={!isThumbnailTitlePositionEditable}
                  />
                </Filter>
              ) : null}
              {'buttonPosition' in value ? (
                <Filter isLoading={isLoading}>
                  <SelectControl
                    id={'buttonPosition'}
                    name={__("Position", 'regallery')}
                    value={value.buttonPosition}
                    options={thumbnailButtonPositionOptions}
                    onChange={onInputValueChange}
                    isDisabled={
                      hasVisibilityControls
                        ? !isThumbnailTitlePositionEditable
                        : false
                    }
                  />
                </Filter>
              ) : null}
              <Filter isLoading={isLoading}>
                <NumberControl
                  id={'buttonFontSize'}
                  name={__("Font size", 'regallery')}
                  value={value.buttonFontSize}
                  onChange={onInputValueChange}
                  unit={fontUnit}
                  max={usesLightboxTextLayout ? 5 : undefined}
                  step={usesLightboxTextLayout ? 0.1 : undefined}
                />
              </Filter>
              {'buttonTextColor' in value ? (
                <Filter isLoading={isLoading}>
                  <ColorControl
                    id={'buttonTextColor'}
                    name={__("Text color", 'regallery')}
                    value={value.buttonTextColor}
                    onChange={onInputValueChange}
                  />
                </Filter>
              ) : null}
              {'buttonAlignment' in value ? (
                <Filter isLoading={isLoading}>
                  <SelectControl
                    id={'buttonAlignment'}
                    name={__("Alignment", 'regallery')}
                    value={value.buttonAlignment}
                    options={TitleAlignmentOptions}
                    onChange={onInputValueChange}
                  />
                </Filter>
              ) : null}
              {'buttonColor' in value ? (
                <Filter isLoading={isLoading}>
                  <ColorControl
                    id={'buttonColor'}
                    name={__("Button color", 'regallery')}
                    value={value.buttonColor}
                    onChange={onInputValueChange}
                  />
                </Filter>
              ) : null}
              {'buttonText' in value ? (
                <Filter isLoading={isLoading}>
                  <TextControl
                    id={'buttonText'}
                    name={__("Button text", 'regallery')}
                    value={value.buttonText}
                    placeholder={(window as any).reacg_global?.text?.view_more}
                    onChange={onInputValueChange}
                  />
                </Filter>
              ) : null}
              {'buttonBorderSize' in value ? (
                <Filter isLoading={isLoading}>
                  <NumberControl
                    id={'buttonBorderSize'}
                    name={__("Border", 'regallery')}
                    value={value.buttonBorderSize}
                    onChange={onInputValueChange}
                    min={0}
                    unit={'px'}
                  />
                </Filter>
              ) : null}
              {'buttonBorderColor' in value ? (
                <Filter isLoading={isLoading}>
                  <ColorControl
                    id={'buttonBorderColor'}
                    name={__("Border color", 'regallery')}
                    value={value.buttonBorderColor}
                    onChange={onInputValueChange}
                  />
                </Filter>
              ) : null}
              {'buttonBorderRadius' in value ? (
                <Filter isLoading={isLoading}>
                  <NumberControl
                    id={'buttonBorderRadius'}
                    name={__("Border radius", 'regallery')}
                    value={value.buttonBorderRadius}
                    onChange={onInputValueChange}
                    min={0}
                    unit={'px'}
                  />
                </Filter>
              ) : null}
            </Grid>
          )}
        </Grid>
      }
    />
  );

  const renderSharedTextStyleControls = () => {
    const isAnyVisible =
      value.showTitle ||
      value.showCaption ||
      (hasDescriptionControls && value.showDescription) ||
      (hasButtonControls && value.showButton);

    if (!hasTextStyleControls || !isAnyVisible) {
      return null;
    }

    return (
      <Section
        header={__("Typography", 'regallery')}
        className="reacg-tab-section"
        body={
          <Grid container columns={24} rowSpacing={2} columnSpacing={4}>
            {'titleAlignment' in value ? (
              <Filter isLoading={isLoading}>
                <SelectControl
                  id={'titleAlignment'}
                  name={__("Alignment", 'regallery')}
                  value={value.titleAlignment}
                  options={TitleAlignmentOptions}
                  onChange={onInputValueChange}
                />
              </Filter>
            ) : null}
            {'titleFontFamily' in value ? (
              <Filter isLoading={isLoading}>
                <FontControl
                  id={'titleFontFamily'}
                  name={__("Font family", 'regallery')}
                  value={value.titleFontFamily}
                  onChange={onInputValueChange}
                />
              </Filter>
            ) : null}
            {'textPosition' in value ? (
              <Filter isLoading={isLoading}>
                <SelectControl
                  id={'textPosition'}
                  name={__("Position", 'regallery')}
                  value={value.textPosition}
                  options={LightboxTextPositionOptions}
                  onChange={onInputValueChange}
                />
              </Filter>
            ) : null}
            {'isTextFullWidth' in value || galleryType === GalleryType.SLIDESHOW ? (
              <Filter isLoading={isLoading}>
                <SwitchControl
                  id={'isTextFullWidth'}
                  name={__("Content full width", 'regallery')}
                  value={value?.isTextFullWidth ?? true}
                  tooltip={
                    <p>
                      {__("Stretch captions across the full width or match the width of the active image.", 'regallery')}
                    </p>
                  }
                  onChange={onInputValueChange}
                />
              </Filter>
            ) : null}
            {'textFontFamily' in value ? (
              <Filter isLoading={isLoading}>
                <FontControl
                  id={'textFontFamily'}
                  name={__("Font family", 'regallery')}
                  value={value.textFontFamily}
                  onChange={onInputValueChange}
                />
              </Filter>
            ) : null}
            {'textVerticalAlignment' in value ? (
              <Filter isLoading={isLoading}>
                <SelectControl
                  id={'textVerticalAlignment'}
                  name={__("Vertical alignment", 'regallery')}
                  value={value.textVerticalAlignment}
                  options={TextsAlignmentOptions}
                  onChange={onInputValueChange}
                />
              </Filter>
            ) : null}
            {'textHorizontalSpacing' in value ? (
              <Filter isLoading={isLoading}>
                <NumberControl
                  id={'textHorizontalSpacing'}
                  name={__("Horizontal spacing", 'regallery')}
                  value={value.textHorizontalSpacing}
                  onChange={onInputValueChange}
                  min={0}
                  unit={'px'}
                />
              </Filter>
            ) : null}
            {'textVerticalSpacing' in value ? (
              <Filter isLoading={isLoading}>
                <NumberControl
                  id={'textVerticalSpacing'}
                  name={__("Vertical spacing", 'regallery')}
                  value={value.textVerticalSpacing}
                  onChange={onInputValueChange}
                  min={0}
                  unit={'px'}
                />
              </Filter>
            ) : null}
            {'textColor' in value ? (
              <Filter isLoading={isLoading}>
                <ColorControl
                  id={'textColor'}
                  name={__("Color", 'regallery')}
                  value={value.textColor}
                  onChange={onInputValueChange}
                />
              </Filter>
            ) : null}
            {'textBackground' in value ? (
              <Filter isLoading={isLoading}>
                <ColorControl
                  id={'textBackground'}
                  name={__("Text background", 'regallery')}
                  value={value.textBackground}
                  onChange={onInputValueChange}
                  tooltip={
                    <p>
                      {__("Set a background color for text displayed on the image.", 'regallery')}
                    </p>
                  }
                />
              </Filter>
            ) : null}
            {'overlayTextBackground' in value ? (
              <Filter isLoading={isLoading}>
                <ColorControl
                  id={'overlayTextBackground'}
                  name={__("Overlay text background", 'regallery')}
                  value={value.overlayTextBackground}
                  onChange={onInputValueChange}
                  tooltip={
                    <p>
                      {__("Set a background color for text displayed on the image.", 'regallery')}
                    </p>
                  }
                />
              </Filter>
            ) : null}
            {'invertTextColor' in value ? (
              <Filter isLoading={isLoading}>
                <SwitchControl
                  id={'invertTextColor'}
                  name={__("Invert color", 'regallery')}
                  pro={true}
                  tooltip={
                    <p>
                      {__("Enable this to invert the text color dynamically, ensuring it stays visible against any background.", 'regallery')}
                    </p>
                  }
                  value={value.invertTextColor}
                  onChange={
                    isPro
                      ? onInputValueChange
                      : () => onProFeatureClick('invert_color')
                  }
                />
              </Filter>
            ) : null}
          </Grid>
        }
      />
    );
  };

  return (
    <Paper elevation={0} sx={{ textAlign: 'left' }}>
      {renderTitleControls()}
      {renderCaptionControls()}
      {hasDescriptionControls ? renderDescriptionControls() : null}
      {hasButtonControls ? renderButtonControls() : null}
      {renderSharedTextStyleControls()}
    </Paper>
  );
};

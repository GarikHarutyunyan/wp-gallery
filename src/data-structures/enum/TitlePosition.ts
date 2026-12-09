import {__} from 'utils/i18n';
export enum TitlePosition {
  TOP = 'top',
  CENTER = 'center',
  BOTTOM = 'bottom',
}

export enum ThumbnailTitlePosition {
  TOP = 'top',
  CENTER = 'center',
  BOTTOM = 'bottom',
  ABOVE = 'above',
  BELOW = 'below',
}

export const TitlePositionOptions = [
  {value: TitlePosition.TOP, title: __("Top", 'regallery')},
  {value: TitlePosition.CENTER, title: __("Center", 'regallery')},
  {value: TitlePosition.BOTTOM, title: __("Bottom", 'regallery')},
];

export const ThumbnailTitlePositionOptions = [
  {value: ThumbnailTitlePosition.ABOVE, title: __("Above", 'regallery')},
  {value: ThumbnailTitlePosition.TOP, title: __("Top", 'regallery')},
  {value: ThumbnailTitlePosition.CENTER, title: __("Center", 'regallery')},
  {value: ThumbnailTitlePosition.BOTTOM, title: __("Bottom", 'regallery')},
  {value: ThumbnailTitlePosition.BELOW, title: __("Below", 'regallery')},
];

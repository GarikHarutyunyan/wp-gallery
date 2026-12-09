import {__} from 'utils/i18n';
export enum LightboxThumbnailsPosition {
  TOP = 'top',
  BOTTOM = 'bottom',
  START = 'start',
  END = 'end',
  NONE = 'none',
}

export const LightboxThumbnailsPositionOptions = [
  {value: LightboxThumbnailsPosition.TOP, title: __("Top", 'regallery')},
  {value: LightboxThumbnailsPosition.BOTTOM, title: __("Bottom", 'regallery')},
  {value: LightboxThumbnailsPosition.START, title: __("Start", 'regallery')},
  {value: LightboxThumbnailsPosition.END, title: __("End", 'regallery')},
  {value: LightboxThumbnailsPosition.NONE, title: __("None", 'regallery')},
];

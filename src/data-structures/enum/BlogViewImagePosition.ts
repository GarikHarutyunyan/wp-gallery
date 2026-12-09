import {__} from 'utils/i18n';
export enum BlogViewImagePosition {
  STAGGERED = 'staggered',
  LEFT = 'left',
  RIGHT = 'right',
  LISTED = 'listed',
}

export const BlogViewImagePositionOptions = [
  {value: BlogViewImagePosition.STAGGERED, title: __("Staggered", 'regallery')},
  {value: BlogViewImagePosition.LEFT, title: __("Left", 'regallery')},
  {value: BlogViewImagePosition.RIGHT, title: __("Right", 'regallery')},
  {value: BlogViewImagePosition.LISTED, title: __("Listed", 'regallery')},
];

import {__} from 'utils/i18n';
export enum TextsAlignment {
  TOP = 'start',
  CENTER = 'center',
  BOTTOM = 'end',
}

export const TextsAlignmentOptions = [
  {value: TextsAlignment.TOP, title: __("Top", 'regallery')},
  {value: TextsAlignment.CENTER, title: __("Center", 'regallery')},
  {value: TextsAlignment.BOTTOM, title: __("Bottom", 'regallery')},
];

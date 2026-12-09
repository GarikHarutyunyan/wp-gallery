import {__} from 'utils/i18n';
export enum TitleAlignment {
  LEFT = 'left',
  CENTER = 'center',
  RIGHT = 'right',
}

export const TitleAlignmentOptions = [
  {value: TitleAlignment.LEFT, title: __("Left", 'regallery')},
  {value: TitleAlignment.CENTER, title: __("Center", 'regallery')},
  {value: TitleAlignment.RIGHT, title: __("Right", 'regallery')},
];

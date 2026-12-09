import {__} from 'utils/i18n';
export enum AspectRatio {
  SQUARE = '1',
  LANDSCAPE = '1.33',
  CLASSIC = '1.5',
  WIDESCREEN = '1.77',
  LANDSCAPEPORTRAIT = '0.75',
  CLASSICPORTRAIT = '0.66',
  WIDESCREENPORTRAIT = '0.56',
}

export const AspectRatioOptions = [
  {value: AspectRatio.SQUARE, title: __("Square (1:1)", 'regallery')},
  {value: AspectRatio.LANDSCAPE, title: __("Landscape (4:3)", 'regallery')},
  {value: AspectRatio.CLASSIC, title: __("Classic (3:2)", 'regallery')},
  {value: AspectRatio.WIDESCREEN, title: __("Widescreen (16:9)", 'regallery')},
  {value: AspectRatio.LANDSCAPEPORTRAIT, title: __("Landscape Portrait (3:4)", 'regallery')},
  {value: AspectRatio.CLASSICPORTRAIT, title: __("Classic Portrait (2:3)", 'regallery')},
  {value: AspectRatio.WIDESCREENPORTRAIT, title: __("Widescreen Portrait (9:16)", 'regallery')},
];

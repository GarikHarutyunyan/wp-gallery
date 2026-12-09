import {ISelectOption} from 'components/controls/SelectControl';
import {__} from 'utils/i18n';

export enum HeightMode {
  FIXED = 'fixed',
  AUTO = 'auto',
  ASPECT_RATIO = 'aspectRatio',
  FULLSCREEN = 'fullscreen',
}

export const HeightModeOptions: ISelectOption[] = [
  {value: HeightMode.FIXED, title: __("Fixed", 'regallery')},
  {value: HeightMode.AUTO, title: __("Auto height", 'regallery')},
  {value: HeightMode.ASPECT_RATIO, title: __("Aspect ratio", 'regallery')},
  {value: HeightMode.FULLSCREEN, title: __("Full screen", 'regallery')},
];


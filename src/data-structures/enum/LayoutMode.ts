import {ISelectOption} from 'components/controls/SelectControl';
import {__} from 'utils/i18n';

export enum LayoutMode {
  BOXED = 'boxed',
  FULLWIDTH = 'fullwidth',
  FULLSCREEN = 'fullscreen',
}

export const LayoutModeOptions: ISelectOption[] = [
  {value: LayoutMode.BOXED, title: __("Boxed", 'regallery')},
  {value: LayoutMode.FULLWIDTH, title: __("Full width", 'regallery')},
  {value: LayoutMode.FULLSCREEN, title: __("Full screen", 'regallery')},
];


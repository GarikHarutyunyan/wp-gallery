import { ISelectOption } from 'components/controls/SelectControl';
import {__} from 'utils/i18n';

export enum TitleVisibility {
  ALWAYS_SHOWN = 'alwaysShown',
  ON_HOVER = 'onHover',
}

export const TitleVisibilityOptions: ISelectOption[] = [
  {value: TitleVisibility.ALWAYS_SHOWN, title: __("Always Show", 'regallery')},
  {value: TitleVisibility.ON_HOVER, title: __("Show on Hover", 'regallery')},
];

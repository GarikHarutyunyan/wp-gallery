import {ISelectOption} from 'components/controls';
import {__} from 'utils/i18n';

export enum ImageClickAction {
  NONE = 'none',
  LIGHTBOX = 'lightbox',
  URL = 'url',
}

export const ImageClickActionOptions: ISelectOption[] = [
  {value: ImageClickAction.LIGHTBOX, title: __("Open Lightbox", 'regallery')},
  {value: ImageClickAction.URL, title: __("Open Link", 'regallery')},
  {value: ImageClickAction.NONE, title: __("None", 'regallery')},
];

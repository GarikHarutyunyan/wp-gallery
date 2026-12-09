import { ISelectOption } from 'components/controls';
import {__} from 'utils/i18n';

export enum PaginationType {
  SIMPLE = 'simple',
  SCROLL = 'scroll',
  LOAD_MORE = 'loadMore',
  NONE = 'none',
}

export const PaginationTypeOptions: ISelectOption[] = [
  {value: PaginationType.SIMPLE, title: __("Paged", 'regallery')},
  {value: PaginationType.LOAD_MORE, title: __("Load More", 'regallery')},
  {value: PaginationType.SCROLL, title: __("Scroll Load", 'regallery'), isPro: true},
  {value: PaginationType.NONE, title: __("None", 'regallery')},
];

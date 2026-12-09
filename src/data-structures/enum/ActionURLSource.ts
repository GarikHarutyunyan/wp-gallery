import {__} from 'utils/i18n';
export enum ActionURLSource {
  ACTIONURL = 'action_url',
  ITEMURL = 'item_url',
  CHECKOUTURL = 'checkout_url',
}

export const ActionURLSourceOptions = [
  {value: ActionURLSource.ACTIONURL, title: __("Action URL", 'regallery')},
  {value: ActionURLSource.ITEMURL, title: __("Item URL", 'regallery')},
  {value: ActionURLSource.CHECKOUTURL, title: __("Add to Cart", 'regallery')},
];

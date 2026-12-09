import {__} from 'utils/i18n';
export enum DescriptionSource {
  TITLE = 'title',
  CAPTION = 'caption',
  ALT = 'alt',
  DESCRIPTION = 'description',
  PRICE = 'price',
  AUTHOR = 'author',
  DATECREATED = 'date_created',
  EXIF = 'exif',
  IMAGE_TITLE = 'image_title',
  IMAGE_CAPTION = 'image_caption',
  IMAGE_ALT = 'image_alt',
  IMAGE_DESCRIPTION = 'image_description',
  CATEGORY = 'category',
}

export const DescriptionSourceOptions = [
  {value: DescriptionSource.TITLE, title: __("Item Title", 'regallery')},
  {value: DescriptionSource.CAPTION, title: __("Item Caption", 'regallery')},
  {value: DescriptionSource.ALT, title: __("Item Alt", 'regallery')},
  {value: DescriptionSource.DESCRIPTION, title: __("Item Description", 'regallery')},
  {value: DescriptionSource.IMAGE_TITLE, title: __("Image Title", 'regallery')},
  {value: DescriptionSource.IMAGE_CAPTION, title: __("Image Caption", 'regallery')},
  {value: DescriptionSource.IMAGE_ALT, title: __("Image Alt", 'regallery')},
  {value: DescriptionSource.IMAGE_DESCRIPTION, title: __("Image Description", 'regallery')},
  {value: DescriptionSource.PRICE, title: __("Product Price", 'regallery'), isPro: true},
  {value: DescriptionSource.AUTHOR, title: __("Author", 'regallery')},
  {value: DescriptionSource.DATECREATED, title: __("Date Created", 'regallery')},
  {value: DescriptionSource.EXIF, title: __("Image EXIF", 'regallery')},
  {value: DescriptionSource.CATEGORY, title: __("Category", 'regallery')},
];

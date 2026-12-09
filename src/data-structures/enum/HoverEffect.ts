import {ISelectOption} from 'components/controls/SelectControl';
import {__} from 'utils/i18n';

export enum HoverEffect {
  ZOOM_IN = 'zoom-in',
  ZOOM_OUT = 'zoom-out',
  SLIDE = 'slide',
  PUSH = 'push',
  ROTATE = 'rotate',
  BLUR = 'blur',
  SCALE = 'scale',
  SEPIA = 'sepia',
  OVERLAY = 'overlay',
  SOFT_LIGHT = 'soft-light',
  OVERLAY_ZOOM_ICON = 'overlay-icon-zoom',
  OVERLAY_CART_ICON = 'overlay-icon-cart',
  OVERLAY_PLUS_ICON = 'overlay-icon-plus',
  OVERLAY_FULLSCREEN_ICON = 'overlay-icon-fullscreen',
  FLASH = 'flash',
  SHINE = 'shine',
  CIRCLE = 'circle',
  IMAGE_FADE = 'image-fade',
  IMAGE_SLIDE = 'image-slide',
  IMAGE_OVERLAP = 'image-overlap',
  IMAGE_FLIP = 'image-flip',
  NONE = 'none',
}

export const IMAGE_SWAP_HOVER_EFFECTS = new Set<string>([
  HoverEffect.IMAGE_FADE,
  HoverEffect.IMAGE_SLIDE,
  HoverEffect.IMAGE_OVERLAP,
  HoverEffect.IMAGE_FLIP,
]);

export const isImageSwapHoverEffect = (value?: string): boolean =>
  Boolean(value && IMAGE_SWAP_HOVER_EFFECTS.has(value));

export const HoverEffectOptions: ISelectOption[] = [
  {value: HoverEffect.ZOOM_IN, title: __("Zoom In", 'regallery')},
  {value: HoverEffect.ZOOM_OUT, title: __("Zoom Out", 'regallery')},
  {value: HoverEffect.SLIDE, title: __("Slide", 'regallery')},
  {value: HoverEffect.PUSH, title: __("Push", 'regallery')},
  {value: HoverEffect.ROTATE, title: __("Rotate", 'regallery')},
  {value: HoverEffect.CIRCLE, title: __("Circle", 'regallery')},
  {value: HoverEffect.SEPIA, title: __("Sepia", 'regallery')},
  {value: HoverEffect.OVERLAY, title: __("Overlay", 'regallery')},
  {value: HoverEffect.SOFT_LIGHT, title: __("Soft Light", 'regallery'), isPro: true},
  {value: HoverEffect.FLASH, title: __("Flash", 'regallery'), isPro: true},
  {value: HoverEffect.SHINE, title: __("Shine", 'regallery'), isPro: true},
  {value: HoverEffect.BLUR, title: __("Blur", 'regallery'), isPro: true},
  {value: HoverEffect.SCALE, title: __("Gray Scale", 'regallery'), isPro: true},
  {
    value: HoverEffect.OVERLAY_ZOOM_ICON,
    title: __("Overlay Zoom Icon", 'regallery'),
    isPro: true,
  },
  {
    value: HoverEffect.OVERLAY_CART_ICON,
    title: __("Overlay Cart Icon", 'regallery'),
    isPro: true,
  },
  {
    value: HoverEffect.OVERLAY_PLUS_ICON,
    title: __("Overlay Plus Icon", 'regallery'),
    isPro: true,
  },
  {
    value: HoverEffect.OVERLAY_FULLSCREEN_ICON,
    title: __("Overlay Fullscreen Icon", 'regallery'),
    isPro: true,
  },
  {value: HoverEffect.IMAGE_SLIDE, title: __("Image Slide", 'regallery')},
  {value: HoverEffect.IMAGE_FADE, title: __("Image Fade", 'regallery'), isPro: true},
  {value: HoverEffect.IMAGE_OVERLAP, title: __("Image Overlap", 'regallery'), isPro: true},
  {value: HoverEffect.IMAGE_FLIP, title: __("Image Flip", 'regallery'), isPro: true},
  {value: HoverEffect.NONE, title: __("None", 'regallery')},
];

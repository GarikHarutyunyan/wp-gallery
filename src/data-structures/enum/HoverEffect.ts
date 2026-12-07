import {ISelectOption} from 'components/controls/SelectControl';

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
  {value: HoverEffect.ZOOM_IN, title: 'Zoom In'},
  {value: HoverEffect.ZOOM_OUT, title: 'Zoom Out'},
  {value: HoverEffect.SLIDE, title: 'Slide'},
  {value: HoverEffect.PUSH, title: 'Push'},
  {value: HoverEffect.ROTATE, title: 'Rotate'},
  {value: HoverEffect.CIRCLE, title: 'Circle'},
  {value: HoverEffect.SEPIA, title: 'Sepia'},
  {value: HoverEffect.OVERLAY, title: 'Overlay'},
  {value: HoverEffect.SOFT_LIGHT, title: 'Soft Light', isPro: true},
  {value: HoverEffect.FLASH, title: 'Flash', isPro: true},
  {value: HoverEffect.SHINE, title: 'Shine', isPro: true},
  {value: HoverEffect.BLUR, title: 'Blur', isPro: true},
  {value: HoverEffect.SCALE, title: 'Gray Scale', isPro: true},
  {
    value: HoverEffect.OVERLAY_ZOOM_ICON,
    title: 'Overlay Zoom Icon',
    isPro: true,
  },
  {
    value: HoverEffect.OVERLAY_CART_ICON,
    title: 'Overlay Cart Icon',
    isPro: true,
  },
  {
    value: HoverEffect.OVERLAY_PLUS_ICON,
    title: 'Overlay Plus Icon',
    isPro: true,
  },
  {
    value: HoverEffect.OVERLAY_FULLSCREEN_ICON,
    title: 'Overlay Fullscreen Icon',
    isPro: true,
  },
  {value: HoverEffect.IMAGE_SLIDE, title: 'Image Slide'},
  {value: HoverEffect.IMAGE_FADE, title: 'Image Fade', isPro: true},
  {value: HoverEffect.IMAGE_OVERLAP, title: 'Image Overlap', isPro: true},
  {value: HoverEffect.IMAGE_FLIP, title: 'Image Flip', isPro: true},
  {value: HoverEffect.NONE, title: 'None'},
];

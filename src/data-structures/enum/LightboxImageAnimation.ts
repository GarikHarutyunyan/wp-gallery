import {__} from 'utils/i18n';
export enum LightboxImageAnimation {
  FADE = 'fade',
  BLUR = 'blur',
  SLIDEH = 'slideH',
  SLIDEV = 'slideV',
  ZOOM = 'zoom',
  FLIP = 'flip',
  ROTATE = 'rotate',
}

export const LightboxImageAnimationOptions = [
  {value: LightboxImageAnimation.FADE, title: __("Fade", 'regallery')},
  {value: LightboxImageAnimation.BLUR, title: __("Blur", 'regallery')},
  {value: LightboxImageAnimation.SLIDEH, title: __("Slide Horizontal", 'regallery')},
  {value: LightboxImageAnimation.SLIDEV, title: __("Slide Vertical", 'regallery')},
  {value: LightboxImageAnimation.ZOOM, title: __("Zoom", 'regallery')},
  {value: LightboxImageAnimation.FLIP, title: __("Flip", 'regallery')},
  {value: LightboxImageAnimation.ROTATE, title: __("Rotate", 'regallery')},
];

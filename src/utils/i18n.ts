const getWpI18n = (): any => (window as any).wp?.i18n;

const getShopifyTextMap = (): Record<string, string> | undefined =>
  (window as any).reacg_global?.options_text;

export const __ = (text: string, domain = 'regallery'): string => {
  const wpI18n = getWpI18n();
  if (typeof wpI18n?.__ === 'function') {
    return wpI18n.__(text, domain);
  }
  const translated = getShopifyTextMap()?.[text];
  return typeof translated === 'string' && translated ? translated : text;
};

export const _n = (
  single: string,
  plural: string,
  number: number,
  domain = 'regallery'
): string => {
  const wpI18n = getWpI18n();
  if (typeof wpI18n?._n === 'function') {
    return wpI18n._n(single, plural, number, domain);
  }
  const fallback = number === 1 ? single : plural;
  const translated = getShopifyTextMap()?.[fallback];
  return typeof translated === 'string' && translated ? translated : fallback;
};

export const sprintf = (
  format: string,
  ...args: Array<string | number>
): string => {
  const wpI18n = getWpI18n();
  if (typeof wpI18n?.sprintf === 'function') {
    return wpI18n.sprintf(format, ...args);
  }
  let index = 0;
  return format.replace(/%(\d+\$)?[sd]/g, (match, pos) => {
    const argIndex = pos ? parseInt(pos, 10) - 1 : index++;
    return args[argIndex] !== undefined ? String(args[argIndex]) : match;
  });
};

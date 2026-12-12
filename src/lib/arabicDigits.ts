const EASTERN_ARABIC_DIGITS = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

/**
 * Converts Western ASCII digits (0-9) into Eastern Arabic-Indic digits (٠-٩)
 * when Arabic UI is active, preventing confusion where Western "0" resembles Arabic "٥".
 */
export function formatDigits(value: number | string, isAr: boolean): string {
  const str = String(value);
  if (!isAr) return str;
  return str.replace(/\d/g, (d) => EASTERN_ARABIC_DIGITS[Number(d)] ?? d);
}

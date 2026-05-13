/** Nome exibível em cópias amigável à pessoa usuária. */
export function displayProductSentence(name?: string | null): string {
  const t = name?.trim();
  return t && t.length > 0 ? t : "este produto VR Cloud";
}

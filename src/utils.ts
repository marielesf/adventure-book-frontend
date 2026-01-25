export function capitalizeFirstLetter(word: string) {
  if (!word) return '';
  const cleaned = word.trim().toLowerCase();
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

export function formatText(sentence: string) {
  if (!sentence) return '';
  const arr = sentence.split('.');
  return arr[0] + arr[1];
}

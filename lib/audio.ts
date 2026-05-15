export const speakRomaji = (romaji: string): void => {
  if (typeof window === "undefined" || !window.speechSynthesis) return;

  const utterance = new SpeechSynthesisUtterance(romaji);
  utterance.lang = "ja-JP";
  utterance.rate = 0.85;
  utterance.pitch = 1.0;

  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
};

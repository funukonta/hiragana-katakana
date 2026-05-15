let activeAudio: HTMLAudioElement | null = null;
let activeObjectUrl: string | null = null;
let activeAbortController: AbortController | null = null;

function cleanupActiveAudio(): void {
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.removeAttribute("src");
    activeAudio.load();
    activeAudio = null;
  }

  if (activeObjectUrl) {
    URL.revokeObjectURL(activeObjectUrl);
    activeObjectUrl = null;
  }
}

function stopCurrentAudio(): void {
  if (typeof window === "undefined") return;

  activeAbortController?.abort();
  activeAbortController = null;
  cleanupActiveAudio();
  window.speechSynthesis?.cancel();
}

function findJapaneseVoice(): SpeechSynthesisVoice | null {
  if (typeof window === "undefined" || !window.speechSynthesis) return null;

  const voices = window.speechSynthesis.getVoices();
  const japaneseVoices = voices.filter((voice) => {
    const lang = voice.lang.toLowerCase();
    const name = voice.name.toLowerCase();

    return (
      lang.startsWith("ja") ||
      name.includes("japanese") ||
      name.includes("kyoko") ||
      name.includes("otoya") ||
      name.includes("haruka") ||
      name.includes("ichiro") ||
      name.includes("sayaka")
    );
  });

  return japaneseVoices.find((voice) => voice.localService) ?? japaneseVoices[0] ?? null;
}

function speakWithWebSpeech(kana: string, romaji: string): void {
  if (typeof window === "undefined" || !window.speechSynthesis) return;

  const utterance = new SpeechSynthesisUtterance(kana || romaji);
  const japaneseVoice = findJapaneseVoice();

  utterance.lang = "ja-JP";
  utterance.rate = 0.78;
  utterance.pitch = 1.0;

  if (japaneseVoice) {
    utterance.voice = japaneseVoice;
  }

  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

async function playNativeAudioFromRoute(kana: string, romaji: string, requestController: AbortController): Promise<void> {
  const response = await fetch(`/api/tts?text=${encodeURIComponent(kana)}`, {
    signal: requestController.signal,
    cache: "force-cache",
  });

  if (requestController.signal.aborted || activeAbortController !== requestController) return;

  if (!response.ok || response.status === 204) {
    throw new Error("Native Japanese audio unavailable");
  }

  const audioBlob = await response.blob();

  if (requestController.signal.aborted || activeAbortController !== requestController) return;
  if (audioBlob.size === 0) throw new Error("Native Japanese audio was empty");

  cleanupActiveAudio();
  const objectUrl = URL.createObjectURL(audioBlob);
  const audio = new Audio(objectUrl);

  activeObjectUrl = objectUrl;
  activeAudio = audio;

  audio.playbackRate = 0.96;
  audio.onended = cleanupActiveAudio;
  audio.onerror = () => {
    cleanupActiveAudio();
    speakWithWebSpeech(kana, romaji);
  };

  await audio.play();
}

export const speakKana = (kana: string, romaji: string): void => {
  if (typeof window === "undefined") return;

  stopCurrentAudio();

  const requestController = new AbortController();
  activeAbortController = requestController;

  void playNativeAudioFromRoute(kana, romaji, requestController).catch((error) => {
    if (error instanceof DOMException && error.name === "AbortError") return;
    if (requestController.signal.aborted || activeAbortController !== requestController) return;

    speakWithWebSpeech(kana, romaji);
  });
};

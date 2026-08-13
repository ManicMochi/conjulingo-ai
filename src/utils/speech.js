/**
 * Speak French text aloud using the browser's SpeechSynthesis API,
 * with elision cleanup so contractions like "j'" are pronounced naturally.
 */
export function speakFrench(text) {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    // Pre-process French text to fix elision pronunciation (e.g. "J' irai" -> "j'irai")
    const sanitizedText = text
        .replace(/J'\s+/gi, "j'")
        .replace(/Qu'\s+/gi, "qu'")
        .replace(/D'\s+/gi, "d'")
        .replace(/N'\s+/gi, "n'")
        .replace(/L'\s+/gi, "l'");

    const utterance = new SpeechSynthesisUtterance(sanitizedText);
    utterance.lang = 'fr-FR';
    utterance.rate = 0.88; // Measured rate for clear learning

    const voices = window.speechSynthesis.getVoices();
    const frenchVoice = voices.find((v) => v.lang.startsWith('fr'));
    if (frenchVoice) utterance.voice = frenchVoice;

    window.speechSynthesis.speak(utterance);
}

import audioManifestRaw from '../data/audioManifest.json';

type Listener = (enabled: boolean) => void;
type SpeakingListener = (speaking: boolean) => void;

const AUDIO_MANIFEST: Record<string, string> = audioManifestRaw as Record<string, string>;

export function normalizeForAudioKey(raw: string): string {
  return raw
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE00}-\u{FE0F}\u{200D}]/gu, '')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2014/g, ', ')
    .replace(/\u2013/g, '-')
    .replace(/\u00A0/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

class SpeechManager {
  private enabled = true;
  private listeners: Set<Listener> = new Set();
  private speakingListeners: Set<SpeakingListener> = new Set();
  private audioCache: Map<string, string> = new Map();
  private currentAudio: HTMLAudioElement | null = null;
  private abortController: AbortController | null = null;
  private delayTimer: number | null = null;
  private activeRequestId = 0;

  private readonly apiKey = import.meta.env.VITE_ELEVENLABS_API_KEY as string | undefined;
  private readonly voiceId = import.meta.env.VITE_ELEVENLABS_VOICE_ID as string | undefined;

  constructor() {
    try {
      const saved = localStorage.getItem('intellia360_p3_sound');
      if (saved === 'off') {
        this.enabled = false;
      }
    } catch {
      // ignore storage errors
    }

    if (typeof window !== 'undefined') {
      window.addEventListener('pagehide', () => this.stop());
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          this.stop();
        }
      });
    }
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public isSupported(): boolean {
    return typeof window !== 'undefined' && ('Audio' in window || 'speechSynthesis' in window);
  }

  public setEnabled(next: boolean): void {
    this.enabled = next;
    try {
      localStorage.setItem('intellia360_p3_sound', next ? 'on' : 'off');
    } catch {
      // ignore storage errors
    }
    if (!next) {
      this.stop();
    }
    this.listeners.forEach((cb) => cb(next));
  }

  public toggle(): boolean {
    this.setEnabled(!this.enabled);
    return this.enabled;
  }

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public subscribeSpeaking(listener: SpeakingListener): () => void {
    this.speakingListeners.add(listener);
    return () => {
      this.speakingListeners.delete(listener);
    };
  }

  private notifySpeaking(speaking: boolean): void {
    this.speakingListeners.forEach((cb) => cb(speaking));
  }

  private clearDelayTimer(): void {
    if (this.delayTimer !== null) {
      window.clearTimeout(this.delayTimer);
      this.delayTimer = null;
    }
  }

  private releaseAudioElement(audio: HTMLAudioElement): void {
    try {
      audio.onended = null;
      audio.onerror = null;
      audio.pause();
      audio.currentTime = 0;
      audio.removeAttribute('src');
      audio.load();
    } catch {
      // ignore cleanup errors
    }
  }

  public stop(): void {
    this.activeRequestId += 1;
    this.clearDelayTimer();

    if (this.abortController) {
      this.abortController.abort();
      this.abortController = null;
    }
    if (this.currentAudio) {
      const audio = this.currentAudio;
      this.currentAudio = null;
      this.releaseAudioElement(audio);
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // ignore speech synthesis cancel errors
      }
    }
    this.notifySpeaking(false);
  }

  /**
   * Schedule narration after a short delay (e.g., when entering a lesson phase).
   * Calling stop() or speak() before the delay fires cancels the scheduled narration
   * so skipped phases never narrate.
   */
  public speakDelayed(text: string, delayMs = 220, onEnd?: () => void): () => void {
    this.stop();
    const cleaned = text.trim();
    if (!this.enabled || !cleaned) {
      return () => {};
    }

    const scheduledId = this.activeRequestId;
    this.delayTimer = window.setTimeout(() => {
      this.delayTimer = null;
      if (scheduledId !== this.activeRequestId || !this.enabled) {
        return;
      }
      if (typeof document !== 'undefined' && document.hidden) {
        return;
      }
      void this.speak(cleaned, onEnd);
    }, delayMs);

    return () => {
      if (scheduledId === this.activeRequestId) {
        this.stop();
      }
    };
  }

  public hasLocalAudio(text: string): boolean {
    return Boolean(this.resolveLocalAudio(text));
  }

  private resolveLocalAudio(text: string): string | undefined {
    const key = normalizeForAudioKey(text);
    if (!key) return undefined;
    if (AUDIO_MANIFEST[key]) return AUDIO_MANIFEST[key];

    // Secondary lookup tolerating minor punctuation differences (e.g. ".." vs ".")
    const normalizedPunct = key.replace(/\.{2,}/g, '.');
    if (AUDIO_MANIFEST[normalizedPunct]) return AUDIO_MANIFEST[normalizedPunct];

    return undefined;
  }

  public async speak(text: string, onEnd?: () => void): Promise<void> {
    this.stop();
    const cleaned = text.trim();
    if (!this.enabled || !cleaned) {
      onEnd?.();
      return;
    }
    if (typeof document !== 'undefined' && document.hidden) {
      return;
    }

    const requestId = ++this.activeRequestId;

    // 1. Prefer pre-generated ElevenLabs Alice MP3 files (instant, zero overlap)
    const localUrl = this.resolveLocalAudio(cleaned);
    if (localUrl) {
      const outcome = await this.playAudioUrl(localUrl, requestId, onEnd);
      if (outcome !== 'load_error' || requestId !== this.activeRequestId || !this.enabled) {
        return;
      }
    }

    // 2. Optional live ElevenLabs fallback when env vars are provided
    if (this.apiKey && this.voiceId && requestId === this.activeRequestId && this.enabled) {
      const played = await this.playWithElevenLabs(cleaned, requestId, onEnd);
      if (played || requestId !== this.activeRequestId || !this.enabled) {
        return;
      }
    }

    // 3. Browser TTS fallback
    if (requestId === this.activeRequestId && this.enabled) {
      this.playWithBrowserTts(cleaned, requestId, onEnd);
    }
  }

  private async playAudioUrl(
    audioUrl: string,
    requestId: number,
    onEnd?: () => void
  ): Promise<'played' | 'blocked' | 'cancelled' | 'load_error'> {
    if (requestId !== this.activeRequestId || !this.enabled) {
      return 'cancelled';
    }

    const audio = new Audio(audioUrl);
    audio.preload = 'auto';
    this.currentAudio = audio;
    this.notifySpeaking(true);

    return new Promise((resolve) => {
      let settled = false;
      const finish = (result: 'played' | 'blocked' | 'cancelled' | 'load_error', fireOnEnd = false) => {
        if (settled) return;
        settled = true;
        if (this.currentAudio === audio) {
          this.currentAudio = null;
          this.releaseAudioElement(audio);
          this.notifySpeaking(false);
        }
        resolve(result);
        if (fireOnEnd && requestId === this.activeRequestId && this.enabled) {
          onEnd?.();
        }
      };

      audio.onended = () => finish('played', true);
      audio.onerror = () => finish('load_error', false);

      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch((err: unknown) => {
          if (requestId !== this.activeRequestId || !this.enabled) {
            finish('cancelled', false);
            return;
          }
          const name = err && typeof err === 'object' && 'name' in err ? String((err as { name: string }).name) : '';
          if (name === 'NotAllowedError') {
            finish('blocked', false);
          } else if (name === 'AbortError') {
            finish('cancelled', false);
          } else {
            finish('load_error', false);
          }
        });
      }
    });
  }

  private async playWithElevenLabs(
    text: string,
    requestId: number,
    onEnd?: () => void
  ): Promise<boolean> {
    try {
      let audioUrl = this.audioCache.get(text);

      if (!audioUrl) {
        const controller = new AbortController();
        this.abortController = controller;
        this.notifySpeaking(true);

        const response = await fetch(
          `https://api.elevenlabs.io/v1/text-to-speech/${this.voiceId}`,
          {
            method: 'POST',
            headers: {
              'xi-api-key': this.apiKey!,
              'Content-Type': 'application/json',
              Accept: 'audio/mpeg',
            },
            body: JSON.stringify({
              text,
              model_id: 'eleven_multilingual_v2',
              voice_settings: {
                stability: 0.55,
                similarity_boost: 0.78,
                style: 0.15,
                use_speaker_boost: true,
              },
            }),
            signal: controller.signal,
          }
        );

        if (this.abortController === controller) {
          this.abortController = null;
        }

        if (!response.ok) {
          this.notifySpeaking(false);
          return false;
        }

        const blob = await response.blob();
        audioUrl = URL.createObjectURL(blob);
        this.audioCache.set(text, audioUrl);
      }

      if (requestId !== this.activeRequestId || !this.enabled) {
        return true;
      }

      const outcome = await this.playAudioUrl(audioUrl, requestId, onEnd);
      return outcome !== 'load_error';
    } catch {
      if (requestId === this.activeRequestId) {
        this.notifySpeaking(false);
      }
      return requestId !== this.activeRequestId;
    }
  }

  private playWithBrowserTts(text: string, requestId: number, onEnd?: () => void): void {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      if (requestId === this.activeRequestId) {
        onEnd?.();
      }
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(normalizeForAudioKey(text));
      utterance.lang = 'en-GB';
      utterance.rate = 0.94;
      utterance.pitch = 1.03;

      const voices = window.speechSynthesis.getVoices();
      const preferred =
        voices.find((v) => v.lang.startsWith('en-GB') || v.lang.startsWith('en-SG')) ||
        voices.find((v) => v.lang.startsWith('en'));
      if (preferred) {
        utterance.voice = preferred;
      }

      this.notifySpeaking(true);
      utterance.onend = () => {
        if (requestId !== this.activeRequestId) return;
        this.notifySpeaking(false);
        onEnd?.();
      };
      utterance.onerror = () => {
        if (requestId !== this.activeRequestId) return;
        this.notifySpeaking(false);
      };

      window.speechSynthesis.speak(utterance);
    } catch {
      if (requestId === this.activeRequestId) {
        this.notifySpeaking(false);
      }
    }
  }
}

export const speech = new SpeechManager();

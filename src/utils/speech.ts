type Listener = (enabled: boolean) => void;
type SpeakingListener = (speaking: boolean) => void;

class SpeechManager {
  private enabled = true;
  private listeners: Set<Listener> = new Set();
  private speakingListeners: Set<SpeakingListener> = new Set();
  private audioCache: Map<string, string> = new Map();
  private currentAudio: HTMLAudioElement | null = null;
  private abortController: AbortController | null = null;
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

  public stop(): void {
    this.activeRequestId += 1;
    if (this.abortController) {
      this.abortController.abort();
      this.abortController = null;
    }
    if (this.currentAudio) {
      try {
        this.currentAudio.pause();
        this.currentAudio.currentTime = 0;
        this.currentAudio.onended = null;
        this.currentAudio.onerror = null;
      } catch {
        // ignore audio stop errors
      }
      this.currentAudio = null;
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

  public async speak(text: string, onEnd?: () => void): Promise<void> {
    this.stop();
    const cleaned = text.trim();
    if (!this.enabled || !cleaned) {
      onEnd?.();
      return;
    }

    const requestId = ++this.activeRequestId;

    if (this.apiKey && this.voiceId) {
      const played = await this.playWithElevenLabs(cleaned, requestId, onEnd);
      if (played || requestId !== this.activeRequestId || !this.enabled) {
        return;
      }
    }

    if (requestId === this.activeRequestId && this.enabled) {
      this.playWithBrowserTts(cleaned, requestId, onEnd);
    }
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
              model_id: 'eleven_turbo_v2_5',
              voice_settings: {
                stability: 0.55,
                similarity_boost: 0.78,
              },
            }),
            signal: controller.signal,
          }
        );

        if (!response.ok) {
          return false;
        }

        const blob = await response.blob();
        audioUrl = URL.createObjectURL(blob);
        this.audioCache.set(text, audioUrl);
      }

      if (requestId !== this.activeRequestId || !this.enabled) {
        return true;
      }

      const audio = new Audio(audioUrl);
      this.currentAudio = audio;
      this.notifySpeaking(true);

      await new Promise<void>((resolve) => {
        audio.onended = () => {
          if (this.currentAudio === audio) {
            this.currentAudio = null;
          }
          this.notifySpeaking(false);
          resolve();
          if (requestId === this.activeRequestId) {
            onEnd?.();
          }
        };
        audio.onerror = () => {
          if (this.currentAudio === audio) {
            this.currentAudio = null;
          }
          this.notifySpeaking(false);
          resolve();
        };
        audio.play().catch(() => {
          this.notifySpeaking(false);
          resolve();
        });
      });

      return true;
    } catch {
      this.notifySpeaking(false);
      return false;
    }
  }

  private playWithBrowserTts(text: string, requestId: number, onEnd?: () => void): void {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      onEnd?.();
      return;
    }

    try {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-SG';
      utterance.rate = 0.94;
      utterance.pitch = 1.03;

      const voices = window.speechSynthesis.getVoices();
      const preferred =
        voices.find((v) => v.lang.startsWith('en-SG') || v.lang.startsWith('en-GB')) ||
        voices.find((v) => v.lang.startsWith('en'));
      if (preferred) {
        utterance.voice = preferred;
      }

      this.notifySpeaking(true);
      utterance.onend = () => {
        this.notifySpeaking(false);
        if (requestId === this.activeRequestId) {
          onEnd?.();
        }
      };
      utterance.onerror = () => {
        this.notifySpeaking(false);
        if (requestId === this.activeRequestId) {
          onEnd?.();
        }
      };

      window.speechSynthesis.speak(utterance);
    } catch {
      this.notifySpeaking(false);
      onEnd?.();
    }
  }
}

export const speech = new SpeechManager();

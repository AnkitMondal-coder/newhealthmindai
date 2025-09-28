export class FreeVoiceService {
  // Use browser's native Web Speech API (completely free!)
  static async transcribeVoice(audioBlob: Blob): Promise<string> {
    return new Promise((resolve) => {
      // Check if browser supports speech recognition
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      
      if (!SpeechRecognition) {
        resolve("Speech recognition not supported in this browser. Please type your symptoms.");
        return;
      }

      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';
      recognition.maxAlternatives = 1;

      let transcriptionReceived = false;
      let timeoutId: NodeJS.Timeout;

      recognition.onstart = () => {
        console.log('Speech recognition started');
        // Set a longer timeout for better recognition
        timeoutId = setTimeout(() => {
          if (!transcriptionReceived) {
            recognition.stop();
          }
        }, 10000); // 10 seconds timeout
      };

      recognition.onresult = (event: any) => {
        console.log('Speech recognition result:', event);
        if (event.results && event.results.length > 0) {
          const transcript = event.results[0][0].transcript.trim();
          console.log('Transcribed text:', transcript);
          transcriptionReceived = true;
          clearTimeout(timeoutId);
          resolve(transcript);
        }
      };

      recognition.onerror = (event: any) => {
        console.log('Speech recognition error:', event.error);
        clearTimeout(timeoutId);
        if (!transcriptionReceived) {
          switch (event.error) {
            case 'no-speech':
              resolve("No speech detected. Please speak clearly and try again.");
              break;
            case 'audio-capture':
              resolve("Microphone not accessible. Please check permissions and try again.");
              break;
            case 'not-allowed':
              resolve("Microphone permission denied. Please allow microphone access and try again.");
              break;
            case 'network':
              resolve("Network error. Please check your connection and try again.");
              break;
            default:
              resolve("Speech recognition failed. Please try again or type your symptoms.");
          }
        }
      };

      recognition.onend = () => {
        console.log('Speech recognition ended');
        clearTimeout(timeoutId);
        if (!transcriptionReceived) {
          resolve("No speech detected. Please try speaking again or type your symptoms.");
        }
      };

      // Start recognition immediately
      try {
        recognition.start();
      } catch (error) {
        console.error('Failed to start speech recognition:', error);
        resolve("Speech recognition failed to start. Please type your symptoms instead.");
      }
    });
  }

  // Check if browser supports speech recognition
  static isSpeechRecognitionSupported(): boolean {
    return !!(window as any).SpeechRecognition || !!(window as any).webkitSpeechRecognition;
  }

  // Get supported languages for speech recognition
  static getSupportedLanguages(): string[] {
    return [
      'en-US', 'en-GB', 'es-ES', 'fr-FR', 'de-DE', 
      'it-IT', 'pt-BR', 'ru-RU', 'ja-JP', 'ko-KR'
    ];
  }
}
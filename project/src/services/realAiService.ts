import { apiClient } from './apiClient';
import { API_CONFIG } from '../config/api';
import { AIAnalysis, HealthPattern } from '../types';

export class RealAIService {
  // OpenAI GPT-4 Vision API for medical image analysis
  static async analyzeSymptomImages(images: File[]): Promise<string> {
    try {
      const imageAnalyses = await Promise.all(
        images.map(async (image) => {
          const base64Image = await this.fileToBase64(image);
          
          const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${API_CONFIG.OPENAI_API_KEY}`,
            },
            body: JSON.stringify({
              model: 'gpt-4-vision-preview',
              messages: [
                {
                  role: 'user',
                  content: [
                    {
                      type: 'text',
                      text: 'Analyze this medical image for symptoms. Describe what you observe in medical terms. Focus on visible symptoms, skin conditions, or abnormalities. Be precise and clinical in your description.'
                    },
                    {
                      type: 'image_url',
                      image_url: {
                        url: base64Image
                      }
                    }
                  ]
                }
              ],
              max_tokens: 500
            })
          });

          const data = await response.json();
          return data.choices[0]?.message?.content || 'Unable to analyze image';
        })
      );

      return imageAnalyses.join('\n\n');
    } catch (error) {
      console.error('Error analyzing images:', error);
      throw new Error('Failed to analyze symptom images');
    }
  }

  // OpenAI GPT-4 for symptom analysis and medical assessment
  static async analyzeSymptoms(
    description: string, 
    images?: File[], 
    voiceNote?: Blob
  ): Promise<AIAnalysis> {
    try {
      let fullDescription = description;

      // Add image analysis if images provided
      if (images && images.length > 0) {
        const imageAnalysis = await this.analyzeSymptomImages(images);
        fullDescription += `\n\nImage Analysis: ${imageAnalysis}`;
      }

      // Add voice transcription if voice note provided
      if (voiceNote) {
        const voiceTranscription = await this.transcribeVoice(voiceNote);
        fullDescription += `\n\nVoice Description: ${voiceTranscription}`;
      }

      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${API_CONFIG.OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'gpt-4',
          messages: [
            {
              role: 'system',
              content: `You are a medical AI assistant. Analyze the provided symptoms and return a JSON response with the following structure:
              {
                "condition": "Most likely condition name",
                "confidence": 0.0-1.0,
                "severity": "low|medium|high|critical",
                "urgency": "routine|urgent|emergency",
                "recommendations": ["recommendation1", "recommendation2"],
                "specialistType": "Type of specialist needed",
                "redFlags": ["warning sign 1", "warning sign 2"]
              }
              
              Be conservative with severity and urgency. Always recommend professional medical consultation for serious symptoms.`
            },
            {
              role: 'user',
              content: fullDescription
            }
          ],
          max_tokens: 800,
          temperature: 0.3
        })
      });

      const data = await response.json();
      const analysisText = data.choices[0]?.message?.content;
      
      try {
        return JSON.parse(analysisText);
      } catch {
        // Fallback if JSON parsing fails
        return this.createFallbackAnalysis(description);
      }
    } catch (error) {
      console.error('Error analyzing symptoms:', error);
      throw new Error('Failed to analyze symptoms');
    }
  }

  // Azure Speech Services for voice transcription
  static async transcribeVoice(audioBlob: Blob): Promise<string> {
    try {
      const formData = new FormData();
      formData.append('audio', audioBlob, 'audio.wav');

      const response = await fetch(
        `https://${API_CONFIG.AZURE_SPEECH_REGION}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1?language=en-US`,
        {
          method: 'POST',
          headers: {
            'Ocp-Apim-Subscription-Key': API_CONFIG.AZURE_SPEECH_KEY!,
            'Content-Type': 'audio/wav',
          },
          body: audioBlob,
        }
      );

      const data = await response.json();
      return data.DisplayText || 'Unable to transcribe audio';
    } catch (error) {
      console.error('Error transcribing voice:', error);
      
      // Fallback to Web Speech API
      return this.fallbackVoiceTranscription(audioBlob);
    }
  }

  // Fallback voice transcription using Web Speech API
  static async fallbackVoiceTranscription(audioBlob: Blob): Promise<string> {
    return new Promise((resolve) => {
      if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
        resolve('Voice transcription not supported in this browser');
        return;
      }

      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();
      
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        resolve(transcript);
      };

      recognition.onerror = () => {
        resolve('Unable to transcribe audio');
      };

      // Convert blob to audio and play for recognition
      const audio = new Audio(URL.createObjectURL(audioBlob));
      audio.play();
      recognition.start();
    });
  }

  // Health pattern analysis using our backend API
  static async analyzeHealthPatterns(userId: string): Promise<HealthPattern[]> {
    try {
      return await apiClient.get<HealthPattern[]>(`/users/${userId}/health-patterns`);
    } catch (error) {
      console.error('Error fetching health patterns:', error);
      throw new Error('Failed to analyze health patterns');
    }
  }

  // Store symptom data securely
  static async storeSymptom(symptomData: any): Promise<void> {
    try {
      await apiClient.post('/symptoms', symptomData);
    } catch (error) {
      console.error('Error storing symptom:', error);
      throw new Error('Failed to store symptom data');
    }
  }

  // Helper methods
  private static fileToBase64(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
  }

  private static createFallbackAnalysis(description: string): AIAnalysis {
    // Simple keyword-based fallback analysis
    const lowerDesc = description.toLowerCase();
    
    if (lowerDesc.includes('chest pain') || lowerDesc.includes('heart')) {
      return {
        condition: 'Possible Cardiovascular Concern',
        confidence: 0.6,
        severity: 'high',
        urgency: 'urgent',
        recommendations: ['Seek immediate medical attention', 'Monitor symptoms'],
        specialistType: 'Cardiologist',
        redFlags: ['Chest pain']
      };
    }

    return {
      condition: 'General Health Concern',
      confidence: 0.4,
      severity: 'low',
      urgency: 'routine',
      recommendations: ['Monitor symptoms', 'Consult healthcare provider'],
      specialistType: 'General Practitioner',
      redFlags: []
    };
  }
}
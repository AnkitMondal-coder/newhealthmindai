import { AIAnalysis, HealthPattern } from '../types';
import { FreeAIService } from './freeAiService';
import { FreeVoiceService } from './freeVoiceService';

export class AIService {
  static async analyzeSymptoms(description: string, images?: File[], voiceNote?: Blob): Promise<AIAnalysis> {
    // Use free AI service with advanced local analysis
    return await FreeAIService.analyzeSymptoms(description, images, voiceNote);
  }

  static async analyzeHealthPatterns(symptoms: any[]): Promise<HealthPattern[]> {
    return await FreeAIService.analyzeHealthPatterns(symptoms);
  }

  static async transcribeVoice(audioBlob: Blob): Promise<string> {
    // Use browser's native Web Speech API (completely free!)
    return await FreeVoiceService.transcribeVoice(audioBlob);
  }
}
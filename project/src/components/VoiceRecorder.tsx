import React, { useState } from 'react';
import { Mic, Square, Play, Trash2, AlertCircle } from 'lucide-react';
import { FreeVoiceService } from '../services/freeVoiceService';

interface VoiceRecorderProps {
  onVoiceRecorded: (transcript: string) => void;
  disabled?: boolean;
}

export const VoiceRecorder: React.FC<VoiceRecorderProps> = ({ onVoiceRecorded, disabled }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [recordedText, setRecordedText] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [isSupported] = useState(FreeVoiceService.isSpeechRecognitionSupported());

  const startRecording = async () => {
    if (!isSupported) {
      setError('Speech recognition not supported in this browser');
      return;
    }

    setIsRecording(true);
    setError('');
    setRecordedText('');
    setIsProcessing(true);

    try {
      // Create a dummy audio blob for the transcription service
      const dummyBlob = new Blob([''], { type: 'audio/wav' });
      
      const transcript = await FreeVoiceService.transcribeVoice(dummyBlob);
      
      setIsProcessing(false);
      setIsRecording(false);
      
      if (transcript.includes('not supported') || 
          transcript.includes('failed') || 
          transcript.includes('No speech detected') ||
          transcript.includes('permission denied')) {
        setError(transcript);
      } else {
        setRecordedText(transcript);
      }
    } catch (error) {
      console.error('Recording error:', error);
      setError('Recording failed. Please try again.');
      setIsProcessing(false);
      setIsRecording(false);
    }
  };

  const stopRecording = () => {
    setIsRecording(false);
    setIsProcessing(false);
  };

  const useRecording = () => {
    if (recordedText) {
      onVoiceRecorded(recordedText);
      setRecordedText('');
      setError('');
    }
  };

  const clearRecording = () => {
    setRecordedText('');
    setError('');
  };

  return (
    <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-medium text-gray-700">Voice Input</h3>
        {!isSupported && (
          <span className="text-xs text-orange-600 flex items-center gap-1">
            <AlertCircle className="w-3 h-3" />
            Not supported
          </span>
        )}
      </div>

      <div className="space-y-3">
        {/* Recording Controls */}
        <div className="flex items-center gap-2">
          {!isRecording && !recordedText && !error && (
            <button
              onClick={startRecording}
              disabled={disabled || !isSupported}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Mic className="w-4 h-4" />
              <span className="text-sm">Start Recording</span>
            </button>
          )}

          {isRecording && (
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 text-red-600">
                <div className="w-3 h-3 bg-red-600 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">
                  {isProcessing ? 'Listening...' : 'Recording...'}
                </span>
              </div>
              <button
                onClick={stopRecording}
                className="flex items-center gap-1 px-3 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                <Square className="w-4 h-4" />
                <span className="text-sm">Stop</span>
              </button>
            </div>
          )}
        </div>

        {/* Recorded Text Display */}
        {recordedText && (
          <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1">
                <p className="text-sm font-medium text-green-800 mb-1">Recorded:</p>
                <p className="text-sm text-green-700">"{recordedText}"</p>
              </div>
              <button
                onClick={clearRecording}
                className="text-green-600 hover:text-green-800"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
            <button
              onClick={useRecording}
              className="w-full mt-2 px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
            >
              Use This Recording
            </button>
          </div>
        )}

        {/* Error Display */}
        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex items-start gap-2">
              <AlertCircle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-sm text-red-800">{error}</p>
                <button
                  onClick={() => setError('')}
                  className="text-xs text-red-600 hover:text-red-800 mt-1"
                >
                  Try Again
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Instructions */}
        <div className="text-xs text-gray-500">
          <p>• Click "Start Recording" and speak clearly</p>
          <p>• Say your symptoms like "chest pain" or "headache"</p>
          <p>• Make sure microphone permissions are enabled</p>
        </div>
      </div>
    </div>
  );
};
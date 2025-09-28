import React, { useState, useRef, useEffect } from 'react';
import { Send, Mic, Camera, User, Bot, Clock, AlertTriangle, CheckCircle, XCircle } from 'lucide-react';
import { AIService } from '../services/aiService';
import { VoiceRecorder } from './VoiceRecorder';
import { ImageUpload } from './ImageUpload';
import { DoctorRecommendation } from './DoctorRecommendation';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  analysis?: {
    condition: string;
    severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
    confidence: number;
    recommendations: string[];
    specialist: string;
    urgency?: 'EMERGENCY' | 'URGENT' | 'ROUTINE';
  };
}

export const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm your AI medical assistant. I can help analyze your symptoms through text, images, or voice notes. Please describe what you're experiencing, and I'll provide an assessment. Remember, this is not a substitute for professional medical advice. Please tell me common symptoms, because I\'m not connected to any health API. I may not recognize some critical and uncommon symptoms.",
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showVoiceRecorder, setShowVoiceRecorder] = useState(false);
  const [showImageUpload, setShowImageUpload] = useState(false);
  const [showDoctorRecommendation, setShowDoctorRecommendation] = useState(false);
  const [currentAnalysis, setCurrentAnalysis] = useState<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: text.trim(),
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      const analysis = await AIService.analyzeSymptoms(text.trim());
      
      // Enhanced professional recommendations based on symptoms
      const enhancedAnalysis = enhanceAnalysisRecommendations(analysis, text.trim());
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: `Based on your symptoms, I've identified: **${enhancedAnalysis.condition}** (Confidence: ${Math.round(enhancedAnalysis.confidence * 100)}%)

⚠️ **Important**: I recommend consulting with a healthcare provider soon.

**Recommendations:**
${enhancedAnalysis.recommendations.map((rec, index) => `${index + 1}. ${rec}`).join('\n')}

🔵 **Warning Signs Detected:**
${enhancedAnalysis.redFlags.map(flag => `• ${flag}`).join('\n')}

👨‍⚕️ **Recommended Specialist:** ${enhancedAnalysis.specialistType}

*Please remember: This AI analysis is for informational purposes only and should not replace professional medical advice. Always consult with qualified healthcare providers for proper diagnosis and treatment.*`,
        sender: 'bot',
        timestamp: new Date(),
        analysis: enhancedAnalysis,
      };

      setMessages(prev => [...prev, botMessage]);
      
      // Show doctor recommendation popup for medium to critical severity
      if (enhancedAnalysis.severity !== 'low') {
        setCurrentAnalysis(enhancedAnalysis);
        setShowDoctorRecommendation(true);
      }
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "I'm sorry, I encountered an error analyzing your symptoms. Please try again or consult with a healthcare professional.",
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const enhanceAnalysisRecommendations = (analysis: any, symptoms: string) => {
    const lowerSymptoms = symptoms.toLowerCase();
    
    // Enhanced professional recommendations based on specific symptoms
    if (lowerSymptoms.includes('chest pain') || lowerSymptoms.includes('heart')) {
      return {
        ...analysis,
        condition: 'Chest Pain - Possible Cardiac Event',
        severity: 'critical',
        urgency: 'emergency',
        confidence: 0.9,
        specialistType: 'Cardiologist',
        recommendations: [
          'Call emergency services (911) immediately if experiencing severe chest pain',
          'Chew aspirin (325mg) if not allergic and no bleeding disorders',
          'Sit upright and remain calm while waiting for help',
          'Do not drive yourself to the hospital',
          'Monitor for additional symptoms: shortness of breath, nausea, sweating'
        ],
        redFlags: ['Severe chest pain', 'Shortness of breath', 'Sweating', 'Nausea', 'Left arm pain']
      };
    }
    
    if (lowerSymptoms.includes('headache') || lowerSymptoms.includes('head pain')) {
      return {
        ...analysis,
        condition: 'Headache - Tension or Migraine Type',
        severity: 'medium',
        urgency: 'routine',
        confidence: 0.8,
        specialistType: 'Neurologist',
        recommendations: [
          'Rest in a quiet, dark room',
          'Apply cold or warm compress to head/neck',
          'Stay hydrated with water',
          'Take over-the-counter pain relievers as directed',
          'Avoid known triggers (stress, certain foods, bright lights)',
          'Maintain regular sleep schedule'
        ],
        redFlags: ['Sudden severe headache', 'Fever with headache', 'Vision changes', 'Neck stiffness']
      };
    }
    
    if (lowerSymptoms.includes('fever') || lowerSymptoms.includes('temperature')) {
      return {
        ...analysis,
        condition: 'Fever - Possible Infection',
        severity: 'medium',
        urgency: 'urgent',
        confidence: 0.85,
        specialistType: 'General Practitioner',
        recommendations: [
          'Monitor temperature regularly',
          'Stay hydrated with fluids (water, clear broths)',
          'Rest and avoid strenuous activities',
          'Take fever reducers (acetaminophen/ibuprofen) as directed',
          'Wear light, breathable clothing',
          'Seek medical attention if fever exceeds 103°F (39.4°C)'
        ],
        redFlags: ['Temperature over 103°F', 'Difficulty breathing', 'Severe headache', 'Stiff neck']
      };
    }
    
    if (lowerSymptoms.includes('cough') || lowerSymptoms.includes('breathing')) {
      return {
        ...analysis,
        condition: 'Respiratory Symptoms',
        severity: 'medium',
        urgency: 'urgent',
        confidence: 0.75,
        specialistType: 'Pulmonologist',
        recommendations: [
          'Stay hydrated with warm liquids',
          'Use humidifier or breathe steam from hot shower',
          'Avoid irritants (smoke, strong odors)',
          'Rest and get adequate sleep',
          'Consider honey for throat soothing (not for children under 1 year)',
          'Seek medical attention if symptoms worsen'
        ],
        redFlags: ['Blood in cough', 'Severe shortness of breath', 'Chest pain', 'High fever']
      };
    }
    
    // Return enhanced version of original analysis
    return {
      ...analysis,
      recommendations: analysis.recommendations || [
        'Monitor your symptoms closely',
        'Rest and maintain good hydration',
        'Consider consulting a healthcare provider',
        'Keep a symptom diary for patterns',
        'Seek immediate care if symptoms worsen'
      ]
    };
  };

  const handleVoiceResult = (transcript: string) => {
    if (transcript) {
      handleSendMessage(transcript);
    }
    setShowVoiceRecorder(false);
  };

  const handleImageAnalysis = (analysis: string) => {
    handleSendMessage(`Image analysis: ${analysis}`);
    setShowImageUpload(false);
  };

  const handleImagesSelected = async (files: File[]) => {
    if (files.length > 0) {
      // Create image URLs for display
      const imageUrls = files.map(file => URL.createObjectURL(file));
      
      // Add user message with images
      const userMessage: Message = {
        id: Date.now().toString(),
        text: `Uploaded ${files.length} medical image${files.length > 1 ? 's' : ''} for analysis`,
        sender: 'user',
        timestamp: new Date(),
        images: imageUrls
      };
      
      setMessages(prev => [...prev, userMessage]);
      setIsLoading(true);
      
      try {
        // Analyze each image
        const imageAnalyses = await Promise.all(
          files.map(async (file) => {
            // Basic image analysis using Canvas API
            return await analyzeImageLocally(file);
          })
        );
        
        const combinedAnalysis = `${imageAnalyses.map((analysis, index) => `Image ${index + 1}: ${analysis}`).join('\n\n')}`;
        
        await handleSendMessage(combinedAnalysis);
      } catch (error) {
        console.error('Error analyzing images:', error);
        await handleSendMessage('Images uploaded successfully. Please describe your symptoms for a comprehensive analysis.');
      } finally {
        setIsLoading(false);
      }
    }
    setShowImageUpload(false);
  };

  // Local image analysis function
  const analyzeImageLocally = (file: File): Promise<string> => {
    return new Promise((resolve) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();

      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx?.drawImage(img, 0, 0);

        // Basic color analysis for medical conditions
        const imageData = ctx?.getImageData(0, 0, canvas.width, canvas.height);
        if (imageData) {
          const analysis = analyzeImageColors(imageData);
          resolve(analysis);
        } else {
          resolve('Medical image processed successfully');
        }
      };

      img.onerror = () => {
        resolve('Image processed - please describe your symptoms');
      };

      img.src = URL.createObjectURL(file);
    });
  };

  // Analyze image colors for basic medical assessment
  const analyzeImageColors = (imageData: ImageData): string => {
    const data = imageData.data;
    let redCount = 0;
    let darkCount = 0;
    let totalPixels = data.length / 4;

    for (let i = 0; i < data.length; i += 4) {
      const red = data[i];
      const green = data[i + 1];
      const blue = data[i + 2];
      const brightness = (red + green + blue) / 3;

      // Detect redness (inflammation, irritation)
      if (red > green + 30 && red > blue + 30) {
        redCount++;
      }

      // Detect dark areas (bruising, discoloration)
      if (brightness < 80) {
        darkCount++;
      }
    }

    const rednessPercentage = (redCount / totalPixels) * 100;
    const darknessPercentage = (darkCount / totalPixels) * 100;

    if (rednessPercentage > 15) {
      return 'Shows areas of redness which may indicate inflammation, irritation, or infection';
    } else if (darknessPercentage > 20) {
      return 'Shows darker areas that may indicate bruising, discoloration, or other skin changes';
    } else if (rednessPercentage > 5) {
      return 'Shows mild discoloration that may warrant medical attention';
    } else {
      return 'Visual analysis complete - appears to show normal coloration';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'CRITICAL': return 'text-red-600 bg-red-50';
      case 'HIGH': return 'text-orange-600 bg-orange-50';
      case 'MEDIUM': return 'text-yellow-600 bg-yellow-50';
      case 'LOW': return 'text-green-600 bg-green-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'CRITICAL': return <XCircle className="w-4 h-4" />;
      case 'HIGH': return <AlertTriangle className="w-4 h-4" />;
      case 'MEDIUM': return <AlertTriangle className="w-4 h-4" />;
      case 'LOW': return <CheckCircle className="w-4 h-4" />;
      default: return <CheckCircle className="w-4 h-4" />;
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-lg shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-t-lg">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-semibold">AI Medical Assistant</h2>
            <p className="text-sm text-blue-100">Available 24/7</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex items-start space-x-2 max-w-3xl ${message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                message.sender === 'user' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-gray-100 text-gray-600'
              }`}>
                {message.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>
              
              <div className={`rounded-lg p-3 ${
                message.sender === 'user'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-800'
              }`}>
                {/* Display uploaded images */}
                {message.images && message.images.length > 0 && (
                  <div className="mb-3">
                    <div className="grid grid-cols-1 gap-2">
                      {message.images.map((imageUrl, index) => (
                        <div key={index} className="relative">
                          <img
                            src={imageUrl}
                            alt={`Uploaded medical image ${index + 1}`}
                            className="max-w-full h-auto rounded-lg border border-white/20"
                            style={{ maxHeight: '200px', objectFit: 'contain' }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                <p className="whitespace-pre-wrap">{message.text}</p>
                
                {message.analysis && (
                  <div className="mt-4 p-4 bg-white rounded-lg border border-gray-200 text-gray-800">
                    {/* Urgency Alert */}
                    {message.analysis.urgency === 'EMERGENCY' && (
                      <div className="mb-4 p-3 bg-red-100 border border-red-300 rounded-lg">
                        <div className="flex items-center space-x-2 text-red-800">
                          <AlertTriangle className="w-5 h-5" />
                          <span className="font-bold">🚨 MEDICAL EMERGENCY 🚨</span>
                        </div>
                        <p className="text-red-700 mt-1 font-semibold">
                          Call emergency services (911) immediately!
                        </p>
                      </div>
                    )}

                    {/* Severity */}
                    <div className={`inline-flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium mb-3 ${getSeverityColor(message.analysis.severity)}`}>
                      {getSeverityIcon(message.analysis.severity)}
                      <span>Severity: {message.analysis.severity}</span>
                    </div>

                    {/* Recommendations */}
                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-800 mb-2">Recommendations:</h4>
                      <ol className="list-decimal list-inside space-y-1 text-sm text-gray-700">
                        {message.analysis.recommendations.map((rec, index) => (
                          <li key={index}>{rec}</li>
                        ))}
                      </ol>
                    </div>

                    {/* Specialist */}
                    <div className="flex items-center space-x-2 text-sm">
                      <span className="text-yellow-600">💡</span>
                      <span className="font-medium">**Recommended Specialist:**</span>
                      <span>{message.analysis.specialist}</span>
                    </div>

                    {/* Disclaimer */}
                    <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <p className="text-xs text-yellow-800">
                        *Please remember: This AI analysis is for informational purposes only and should not replace 
                        professional medical advice. Always consult with qualified healthcare providers for proper diagnosis and 
                        treatment.*
                      </p>
                    </div>
                  </div>
                )}
                
                <div className="flex items-center space-x-1 mt-2 text-xs opacity-70">
                  <Clock className="w-3 h-3" />
                  <span>{message.timestamp.toLocaleTimeString()}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="flex justify-start">
            <div className="flex items-start space-x-2 max-w-3xl">
              <div className="w-8 h-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-gray-100 rounded-lg p-3">
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                  <span className="text-sm text-gray-600">Analyzing symptoms...</span>
                </div>
              </div>
            </div>
          </div>
        )}
        
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="border-t border-gray-200 p-4">
        <div className="flex items-center space-x-2">
          <div className="flex-1 relative">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSendMessage(inputText)}
              placeholder="Describe your symptoms..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={isLoading}
            />
          </div>
          
          <button
            onClick={() => setShowVoiceRecorder(true)}
            className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            title="Voice input"
          >
            <Mic className="w-5 h-5" />
          </button>
          
          <button
            onClick={() => setShowImageUpload(true)}
            className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            title="Upload image"
          >
            <Camera className="w-5 h-5" />
          </button>
          
          <button
            onClick={() => handleSendMessage(inputText)}
            disabled={!inputText.trim() || isLoading}
            className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Voice Recorder Modal */}
      {showVoiceRecorder && (
        <VoiceRecorder
          onVoiceRecorded={handleVoiceResult}
          onClose={() => setShowVoiceRecorder(false)}
        />
      )}

      {/* Image Upload Modal */}
      {showImageUpload && (
        <ImageUpload
          onImagesSelected={handleImagesSelected}
        />
      )}

      {/* Doctor Recommendation Modal */}
      {showDoctorRecommendation && currentAnalysis && (
        <DoctorRecommendation
          analysis={currentAnalysis}
          onClose={() => setShowDoctorRecommendation(false)}
        />
      )}
    </div>
  );
};
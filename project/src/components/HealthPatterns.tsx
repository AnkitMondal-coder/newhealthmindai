import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Minus, Calendar, AlertCircle, Activity, X } from 'lucide-react';
import { HealthPattern } from '../types';
import { AIService } from '../services/aiService';

export const HealthPatterns: React.FC = () => {
  const [patterns, setPatterns] = useState<HealthPattern[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPattern, setSelectedPattern] = useState<HealthPattern | null>(null);

  useEffect(() => {
    const fetchPatterns = async () => {
      try {
        // In a real app, this would fetch user's historical symptoms
        const userPatterns = await AIService.analyzeHealthPatterns([]);
        setPatterns(userPatterns);
      } catch (error) {
        console.error('Error fetching health patterns:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPatterns();
  }, []);

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'improving': return <TrendingDown className="w-5 h-5 text-green-500" />;
      case 'worsening': return <TrendingUp className="w-5 h-5 text-red-500" />;
      default: return <Minus className="w-5 h-5 text-gray-500" />;
    }
  };

  const getTrendColor = (trend: string) => {
    switch (trend) {
      case 'improving': return 'text-green-700 bg-green-50 border-green-200';
      case 'worsening': return 'text-red-700 bg-red-50 border-red-200';
      default: return 'text-gray-700 bg-gray-50 border-gray-200';
    }
  };

  const getSeverityBar = (severity: number) => {
    const percentage = (severity / 10) * 100;
    const color = severity > 7 ? 'bg-red-500' : severity > 4 ? 'bg-yellow-500' : 'bg-green-500';
    
    return (
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className={`h-2 rounded-full ${color}`}
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    );
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded mb-4 w-1/3"></div>
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-20 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-2 mb-2">
          <Activity className="w-6 h-6 text-blue-600" />
          <h2 className="text-xl font-semibold text-gray-900">Health Pattern Analysis</h2>
        </div>
        <p className="text-gray-600 text-sm">
          AI-powered insights from your symptom history to identify patterns and triggers
        </p>
      </div>

      <div className="p-6">
        {patterns.length === 0 ? (
          <div className="text-center py-8">
            <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No Patterns Yet</h3>
            <p className="text-gray-600 max-w-sm mx-auto">
              Keep tracking your symptoms to unlock personalized health insights and pattern recognition.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {patterns.map((pattern, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors cursor-pointer"
                onClick={() => setSelectedPattern(pattern)}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-gray-900">{pattern.symptomType}</h3>
                    <p className="text-sm text-gray-600">
                      Occurs {pattern.frequency} times per month • {pattern.timePattern}
                    </p>
                  </div>
                  <div className={`flex items-center gap-1 px-2 py-1 rounded-full border text-xs font-medium ${getTrendColor(pattern.trend)}`}>
                    {getTrendIcon(pattern.trend)}
                    {pattern.trend}
                  </div>
                </div>

                <div className="mb-3">
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-gray-600">Average Severity</span>
                    <span className="font-medium">{pattern.severity}/10</span>
                  </div>
                  {getSeverityBar(pattern.severity)}
                </div>

                <div className="flex flex-wrap gap-1">
                  <span className="text-xs text-gray-500 mr-2">Common triggers:</span>
                  {pattern.triggers.map((trigger, triggerIndex) => (
                    <span
                      key={triggerIndex}
                      className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded"
                    >
                      {trigger}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Insights Section */}
        <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
            <div>
              <h4 className="font-semibold text-blue-900 mb-1">AI Health Insights</h4>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Your headaches tend to occur during high-stress periods and screen-heavy days</li>
                <li>• Weather changes seem to correlate with 65% of your headache episodes</li>
                <li>• Consider tracking sleep quality to identify additional patterns</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Pattern Detail Modal */}
      {selectedPattern && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-md w-full p-6">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                {selectedPattern.symptomType} Pattern Details
              </h3>
              <button
                onClick={() => setSelectedPattern(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700">Frequency</label>
                <p className="text-gray-900">{selectedPattern.frequency} times per month</p>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">Time Pattern</label>
                <p className="text-gray-900">{selectedPattern.timePattern}</p>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">Average Severity</label>
                <div className="flex items-center gap-2 mt-1">
                  {getSeverityBar(selectedPattern.severity)}
                  <span className="text-sm font-medium">{selectedPattern.severity}/10</span>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">Identified Triggers</label>
                <div className="flex flex-wrap gap-1 mt-1">
                  {selectedPattern.triggers.map((trigger, index) => (
                    <span
                      key={index}
                      className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
                    >
                      {trigger}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-700">Trend</label>
                <div className="flex items-center gap-2 mt-1">
                  {getTrendIcon(selectedPattern.trend)}
                  <span className="capitalize">{selectedPattern.trend}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
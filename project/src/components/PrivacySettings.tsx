import React, { useState } from 'react';
import { Shield, Eye, EyeOff, Lock, Trash2, Download, CheckCircle } from 'lucide-react';

export const PrivacySettings: React.FC = () => {
  const [settings, setSettings] = useState({
    dataEncryption: true,
    shareWithDoctors: false,
    anonymousAnalytics: true,
    autoDeleteOldSymptoms: false,
    twoFactorAuth: false,
  });

  const handleSettingChange = (setting: string) => {
    setSettings(prev => ({
      ...prev,
      [setting]: !prev[setting as keyof typeof prev]
    }));
  };

  const exportData = () => {
    // Mock data export
    const data = {
      symptoms: [],
      appointments: [],
      healthPatterns: [],
      exportDate: new Date().toISOString(),
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'health-data-export.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const deleteAllData = () => {
    const confirmed = window.confirm(
      'Are you sure you want to delete all your health data? This action cannot be undone.'
    );
    if (confirmed) {
      // In a real app, this would delete user data
      alert('Data deletion initiated. You will receive a confirmation email.');
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-2 mb-2">
          <Shield className="w-6 h-6 text-blue-600" />
          <h2 className="text-xl font-semibold text-gray-900">Privacy & Security</h2>
        </div>
        <p className="text-gray-600 text-sm">
          Control how your health data is stored, shared, and protected
        </p>
      </div>

      <div className="p-6 space-y-6">
        {/* Security Features */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Security Features</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <Lock className="w-5 h-5 text-green-600" />
                <div>
                  <h4 className="font-medium text-gray-900">End-to-End Encryption</h4>
                  <p className="text-sm text-gray-600">Your health data is encrypted both in transit and at rest</p>
                </div>
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  checked={settings.dataEncryption}
                  onChange={() => handleSettingChange('dataEncryption')}
                  className="h-4 w-4 text-blue-600 rounded border-gray-300"
                />
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <Shield className="w-5 h-5 text-blue-600" />
                <div>
                  <h4 className="font-medium text-gray-900">Two-Factor Authentication</h4>
                  <p className="text-sm text-gray-600">Add an extra layer of security to your account</p>
                </div>
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  checked={settings.twoFactorAuth}
                  onChange={() => handleSettingChange('twoFactorAuth')}
                  className="h-4 w-4 text-blue-600 rounded border-gray-300"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Data Sharing */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Data Sharing</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <Eye className="w-5 h-5 text-blue-600" />
                <div>
                  <h4 className="font-medium text-gray-900">Share with Doctors</h4>
                  <p className="text-sm text-gray-600">Allow booked doctors to access relevant symptom data</p>
                </div>
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  checked={settings.shareWithDoctors}
                  onChange={() => handleSettingChange('shareWithDoctors')}
                  className="h-4 w-4 text-blue-600 rounded border-gray-300"
                />
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <EyeOff className="w-5 h-5 text-gray-600" />
                <div>
                  <h4 className="font-medium text-gray-900">Anonymous Analytics</h4>
                  <p className="text-sm text-gray-600">Help improve AI accuracy with anonymized data</p>
                </div>
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  checked={settings.anonymousAnalytics}
                  onChange={() => handleSettingChange('anonymousAnalytics')}
                  className="h-4 w-4 text-blue-600 rounded border-gray-300"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Data Management */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Data Management</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <Trash2 className="w-5 h-5 text-orange-600" />
                <div>
                  <h4 className="font-medium text-gray-900">Auto-Delete Old Symptoms</h4>
                  <p className="text-sm text-gray-600">Automatically remove symptom data older than 2 years</p>
                </div>
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  checked={settings.autoDeleteOldSymptoms}
                  onChange={() => handleSettingChange('autoDeleteOldSymptoms')}
                  className="h-4 w-4 text-blue-600 rounded border-gray-300"
                />
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-blue-600" />
                <div>
                  <h4 className="font-medium text-blue-900">HIPAA Compliant</h4>
                  <p className="text-sm text-blue-700">Your data is protected under healthcare privacy regulations</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Data Export & Deletion */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Rights</h3>
          <div className="space-y-3">
            <button
              onClick={exportData}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Download className="w-4 h-4" />
              Export My Data
            </button>
            
            <button
              onClick={deleteAllData}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Delete All My Data
            </button>
          </div>
        </div>

        {/* Privacy Notice */}
        <div className="p-4 bg-gray-100 rounded-lg">
          <h4 className="font-medium text-gray-900 mb-2">Privacy Commitment</h4>
          <ul className="text-sm text-gray-700 space-y-1">
            <li>• Your health data is never sold to third parties</li>
            <li>• All data is encrypted and stored securely</li>
            <li>• You have complete control over data sharing</li>
            <li>• AI analysis happens locally when possible</li>
            <li>• Regular security audits ensure data protection</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
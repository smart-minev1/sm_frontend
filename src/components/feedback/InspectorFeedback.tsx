import React, { useState } from 'react';
import { User } from '../../App';
import { mockMines } from '../../data/mockData';
import { MessageSquare, Send, Camera, FileText, AlertTriangle, CheckCircle } from 'lucide-react';

interface InspectorFeedbackProps {
  user: User;
}

export default function InspectorFeedback({ user }: InspectorFeedbackProps) {
  const [selectedMineId, setSelectedMineId] = useState(mockMines[0].id);
  const [feedbackType, setFeedbackType] = useState('safety_issue');
  const [description, setDescription] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const selectedMine = mockMines.find(m => m.id === selectedMineId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setDescription('');
    }, 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-slate-900 dark:text-slate-100">Inspector Feedback</h1>
        <p className="text-slate-600 dark:text-slate-400">
          Submit official compliance feedback and warnings to mining companies
        </p>
      </div>

      {submitted && (
        <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-6">
          <div className="flex items-center gap-4">
            <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
            <div>
              <h3 className="text-green-900 dark:text-green-100 mb-1">Feedback Submitted Successfully</h3>
              <p className="text-green-800 dark:text-green-200">
                Your feedback has been sent to the Managing Director and Site Manager of {selectedMine?.name}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Mine Selection */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
        <h3 className="text-slate-900 dark:text-slate-100 mb-4">Select Mine</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mockMines.map((mine) => (
            <div
              key={mine.id}
              onClick={() => setSelectedMineId(mine.id)}
              className={`p-4 rounded-lg border cursor-pointer transition-all ${
                selectedMineId === mine.id
                  ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-500'
                  : 'border-slate-200 dark:border-slate-700 hover:border-blue-300'
              }`}
            >
              <h4 className="text-slate-900 dark:text-slate-100 mb-2">{mine.name}</h4>
              <p className="text-slate-600 dark:text-slate-400 mb-3">{mine.company}</p>
              <div className="flex items-center justify-between">
                <span className="text-slate-600 dark:text-slate-400">{mine.location.address}</span>
                <div className={`w-3 h-3 rounded-full ${
                  mine.riskLevel === 'high' ? 'bg-red-500' :
                  mine.riskLevel === 'medium' ? 'bg-yellow-500' :
                  'bg-green-500'
                }`}></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Feedback Form */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-3 mb-6">
          <MessageSquare className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          <h3 className="text-slate-900 dark:text-slate-100">Submit Feedback for {selectedMine?.name}</h3>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Feedback Type */}
          <div>
            <label className="block text-slate-700 dark:text-slate-300 mb-2">Feedback Type</label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setFeedbackType('safety_issue')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  feedbackType === 'safety_issue'
                    ? 'border-orange-500 bg-orange-50 dark:bg-orange-900/20'
                    : 'border-slate-200 dark:border-slate-700 hover:border-orange-300'
                }`}
              >
                <AlertTriangle className={`w-6 h-6 mx-auto mb-2 ${
                  feedbackType === 'safety_issue' ? 'text-orange-600 dark:text-orange-400' : 'text-slate-400'
                }`} />
                <p className="text-slate-900 dark:text-slate-100">Safety Issue</p>
              </button>

              <button
                type="button"
                onClick={() => setFeedbackType('environmental_issue')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  feedbackType === 'environmental_issue'
                    ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                    : 'border-slate-200 dark:border-slate-700 hover:border-green-300'
                }`}
              >
                <FileText className={`w-6 h-6 mx-auto mb-2 ${
                  feedbackType === 'environmental_issue' ? 'text-green-600 dark:text-green-400' : 'text-slate-400'
                }`} />
                <p className="text-slate-900 dark:text-slate-100">Environmental Issue</p>
              </button>

              <button
                type="button"
                onClick={() => setFeedbackType('regulation_violation')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  feedbackType === 'regulation_violation'
                    ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                    : 'border-slate-200 dark:border-slate-700 hover:border-red-300'
                }`}
              >
                <AlertTriangle className={`w-6 h-6 mx-auto mb-2 ${
                  feedbackType === 'regulation_violation' ? 'text-red-600 dark:text-red-400' : 'text-slate-400'
                }`} />
                <p className="text-slate-900 dark:text-slate-100">Regulation Violation</p>
              </button>
            </div>
          </div>

          {/* Severity Level */}
          <div>
            <label className="block text-slate-700 dark:text-slate-300 mb-2">Severity Level</label>
            <select className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-slate-100">
              <option value="low">Low - Minor observation</option>
              <option value="medium">Medium - Requires attention</option>
              <option value="high">High - Immediate action needed</option>
              <option value="critical">Critical - Operations may be suspended</option>
            </select>
          </div>

          {/* Description */}
          <div>
            <label className="block text-slate-700 dark:text-slate-300 mb-2">
              Detailed Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={6}
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-slate-100"
              placeholder="Provide detailed information about the issue, including location, observations, and recommended actions..."
              required
            ></textarea>
          </div>

          {/* Recommendations */}
          <div>
            <label className="block text-slate-700 dark:text-slate-300 mb-2">
              Recommended Actions
            </label>
            <textarea
              rows={3}
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-slate-100"
              placeholder="List specific actions the company should take to address this issue..."
            ></textarea>
          </div>

          {/* Compliance Deadline */}
          <div>
            <label className="block text-slate-700 dark:text-slate-300 mb-2">
              Compliance Deadline
            </label>
            <input
              type="date"
              className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-slate-100"
            />
          </div>

          {/* Attachments */}
          <div>
            <label className="block text-slate-700 dark:text-slate-300 mb-2">
              Attachments (Photos/Documents)
            </label>
            <div className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-lg p-8 text-center">
              <Camera className="w-8 h-8 text-slate-400 mx-auto mb-2" />
              <p className="text-slate-600 dark:text-slate-400 mb-1">Click to upload or drag and drop</p>
              <p className="text-slate-500 dark:text-slate-500">Photos, PDFs up to 10MB</p>
            </div>
          </div>

          {/* Recipients */}
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <h4 className="text-blue-900 dark:text-blue-100 mb-2">This feedback will be sent to:</h4>
            <ul className="space-y-1 text-blue-800 dark:text-blue-200">
              <li>• Managing Director - {selectedMine?.company}</li>
              <li>• Site Manager - {selectedMine?.name}</li>
              <li>• RMB Compliance Archive</li>
            </ul>
          </div>

          {/* Submit Button */}
          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
            >
              <Send className="w-5 h-5" />
              Submit Official Feedback
            </button>
          </div>
        </form>
      </div>

      {/* Recent Feedback */}
      <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700">
        <h3 className="text-slate-900 dark:text-slate-100 mb-4">Recent Feedback History</h3>
        <div className="space-y-3">
          <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h4 className="text-slate-900 dark:text-slate-100">Safety Equipment Inspection</h4>
                <p className="text-slate-600 dark:text-slate-400">Nemba Cassiterite Mine</p>
              </div>
              <span className="px-3 py-1 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 rounded-lg">
                High
              </span>
            </div>
            <p className="text-slate-500 dark:text-slate-400">Submitted on Nov 25, 2025</p>
          </div>

          <div className="p-4 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h4 className="text-slate-900 dark:text-slate-100">Environmental Compliance Check</h4>
                <p className="text-slate-600 dark:text-slate-400">Gifurwe Wolfram Mine</p>
              </div>
              <span className="px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-lg">
                Low
              </span>
            </div>
            <p className="text-slate-500 dark:text-slate-400">Submitted on Nov 22, 2025</p>
          </div>
        </div>
      </div>
    </div>
  );
}

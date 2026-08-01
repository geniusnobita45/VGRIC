'use client';

import React, { useState } from 'react';
import { X, CheckCircle, Send } from 'lucide-react';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    studentName: '',
    parentName: '',
    studentClass: '',
    mobileNumber: '',
    classApplyingFor: '',
    message: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        studentName: '',
        parentName: '',
        studentClass: '',
        mobileNumber: '',
        classApplyingFor: '',
        message: '',
      });
      onClose();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-[#581119] text-white rounded-xl shadow-2xl overflow-hidden border border-[#d4af37]/40">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#701a23] border-b border-[#83202b]">
          <div>
            <h3 className="font-serif text-xl font-bold text-white">Admissions Enquiry</h3>
            <p className="text-xs text-[#e3c78a]">Vipata Gulab Rani Inter College</p>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-gray-300 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {submitted ? (
            <div className="py-8 text-center space-y-3">
              <CheckCircle className="w-16 h-16 text-[#d4af37] mx-auto animate-bounce" />
              <h4 className="font-serif text-xl font-bold text-white">Enquiry Submitted!</h4>
              <p className="text-sm text-gray-200">
                Thank you for reaching out. Our admissions office will contact you shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-200 mb-1">
                    Student Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.studentName}
                    onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                    placeholder="Enter student name"
                    className="w-full px-3 py-2 text-sm bg-[#701a23]/60 border border-[#83202b] rounded text-white placeholder-gray-400 focus:outline-none focus:border-[#d4af37]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-200 mb-1">
                    Parent/Guardian Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.parentName}
                    onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                    placeholder="Enter parent name"
                    className="w-full px-3 py-2 text-sm bg-[#701a23]/60 border border-[#83202b] rounded text-white placeholder-gray-400 focus:outline-none focus:border-[#d4af37]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-200 mb-1">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    pattern="[0-9]{10}"
                    value={formData.mobileNumber}
                    onChange={(e) => setFormData({ ...formData, mobileNumber: e.target.value })}
                    placeholder="10-digit mobile number"
                    className="w-full px-3 py-2 text-sm bg-[#701a23]/60 border border-[#83202b] rounded text-white placeholder-gray-400 focus:outline-none focus:border-[#d4af37]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-200 mb-1">
                    Class Applying For *
                  </label>
                  <select
                    required
                    value={formData.classApplyingFor}
                    onChange={(e) => setFormData({ ...formData, classApplyingFor: e.target.value })}
                    className="w-full px-3 py-2 text-sm bg-[#701a23]/60 border border-[#83202b] rounded text-white focus:outline-none focus:border-[#d4af37]"
                  >
                    <option value="" className="bg-[#581119]">Select Class</option>
                    <option value="Class 1" className="bg-[#581119]">Class 1st</option>
                    <option value="Class 2" className="bg-[#581119]">Class 2nd</option>
                    <option value="Class 3" className="bg-[#581119]">Class 3rd</option>
                    <option value="Class 4" className="bg-[#581119]">Class 4th</option>
                    <option value="Class 5" className="bg-[#581119]">Class 5th</option>
                    <option value="Class 6" className="bg-[#581119]">Class 6th</option>
                    <option value="Class 7" className="bg-[#581119]">Class 7th</option>
                    <option value="Class 8" className="bg-[#581119]">Class 8th</option>
                    <option value="Class 9" className="bg-[#581119]">Class 9th</option>
                    <option value="Class 10" className="bg-[#581119]">Class 10th</option>
                    <option value="Class 11" className="bg-[#581119]">Class 11th (Science/Arts/Commerce)</option>
                    <option value="Class 12" className="bg-[#581119]">Class 12th (Science/Arts/Commerce)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-200 mb-1">
                  Additional Message (Optional)
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Any specific query or information..."
                  className="w-full px-3 py-2 text-sm bg-[#701a23]/60 border border-[#83202b] rounded text-white placeholder-gray-400 focus:outline-none focus:border-[#d4af37]"
                />
              </div>

              <button
                type="submit"
                className="w-full mt-2 bg-[#d4af37] hover:bg-[#c59b27] text-[#581119] font-bold py-2.5 rounded text-sm transition-all shadow flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                Submit Enquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

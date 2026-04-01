import React from 'react';
import { Mail, School, User, ExternalLink } from 'lucide-react'; // Optional icons

const MordekaiCard = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-50 p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
        {/* Decorative Top Bar */}
        <div className="h-32 bg-linear-to-r from-indigo-600 to-violet-500 flex items-center justify-center">
          <div className="w-20 h-20 bg-white/20 backdrop-blur-lg rounded-full flex items-center justify-center border border-white/30">
             <span className="text-3xl font-bold text-white">UM</span>
          </div>
        </div>

        <div className="px-8 pt-6 pb-10">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              UKOBUKEYE Mordekai
            </h1>
            <p className="text-indigo-600 font-semibold text-sm uppercase tracking-wider mt-1">
              Student / Developer
            </p>
          </div>

          {/* Info List */}
          <div className="space-y-4">
            <div className="flex items-center p-3 bg-slate-50 rounded-2xl border border-slate-100 transition-colors hover:bg-indigo-50">
              <div className="w-10 h-10 flex items-center justify-center bg-white rounded-xl shadow-sm text-indigo-600">
                <User size={20} />
              </div>
              <div className="ml-4">
                <p className="text-xs text-slate-500 font-medium">Age</p>
                <p className="text-slate-800 font-bold">19 Years Old</p>
              </div>
            </div>

            <div className="flex items-center p-3 bg-slate-50 rounded-2xl border border-slate-100 transition-colors hover:bg-indigo-50">
              <div className="w-10 h-10 flex items-center justify-center bg-white rounded-xl shadow-sm text-indigo-600">
                <Mail size={20} />
              </div>
              <div className="ml-4">
                <p className="text-xs text-slate-500 font-medium">Email Address</p>
                <p className="text-slate-800 font-bold text-sm">mordekai893@gmail.com</p>
              </div>
            </div>

            <div className="flex items-center p-3 bg-slate-50 rounded-2xl border border-slate-100 transition-colors hover:bg-indigo-50">
              <div className="w-10 h-10 flex items-center justify-center bg-white rounded-xl shadow-sm text-indigo-600">
                <School size={20} />
              </div>
              <div className="ml-4">
                <p className="text-xs text-slate-500 font-medium">Education</p>
                <p className="text-slate-800 font-bold">Saint Laurent</p>
              </div>
            </div>
          </div>

          {/* Action Button */}
          <button className="w-full mt-8 py-4 bg-slate-900 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-all active:scale-95 shadow-lg shadow-slate-200">
            Contact Mordekai <ExternalLink size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MordekaiCard;
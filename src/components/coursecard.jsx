"use client";
import React from 'react';

export default function CourseCard({ onRegister }) {
  // البيانات
  const title = "دورة احتراف زوايا التصوير الفوتوغرافي";
  const instructor = "الاء علي";
  const image = "/course-bg.jpg";

  return (
    <div className="relative group w-full max-w-95" dir="rtl">
      {/* الكارت بخلفية بيضاء واضحة وظل ناعم */}
      <div className="relative bg-white border border-slate-100 rounded-[2.5rem] overflow-hidden shadow-2xl transition-all duration-500 hover:-translate-y-2">
        
        {/* الصورة */}
        <div className="h-60 w-full overflow-hidden">
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
          />
        </div>

        {/* المحتوى - تم تغيير الألوان لتظهر على الأبيض */}
        <div className="p-8 text-center">
          {/* عنوان الكورس باللون الأسود/الرمادي الغامق */}
          <h3 className="text-2xl font-bold text-slate-800 mb-6 leading-tight">
            {title}
          </h3>
          
          {/* بيانات المحاضر - ألوان واضحة */}
          <div className="flex items-center justify-center gap-3 mb-8 bg-slate-50 py-3 px-5 rounded-2xl w-fit mx-auto border border-slate-100">
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white text-lg font-bold shadow-md">
              {instructor.charAt(0)}
            </div>
            <div className="text-right">
              <p className="text-slate-400 text-xs font-medium">المحاضر</p>
              <p className="text-slate-700 font-bold text-base">{instructor}</p>
            </div>
          </div>

          {/* زر سجل الآن */}
          <button 
            onClick={onRegister}
            className="w-full py-4 rounded-2xl font-black text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all active:scale-95 flex items-center justify-center gap-2"
          >
            <span>سجل الآن</span>
            <span className="text-xl">🚀</span>
          </button>
        </div>
      </div>
    </div>
  );
}
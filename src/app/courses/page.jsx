"use client";
import React from 'react';
import Navbar from '@/components/Navbar';
import CourseCard from '@/components/coursecard';

export default function CoursePage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white py-16 px-6" dir="rtl">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-black text-slate-900 mb-4">الدورات المتاحة</h1>
          <div className="h-1.5 w-20 bg-blue-600 mx-auto rounded-full"></div>
        </div>

        {/* عرض الكارت في المنتصف */}
        <div className="flex justify-center items-start">
          <CourseCard 
            title="دورة احتراف زوايا التصوير"
            instructor="الاء علي"
            image="/course-bg.jpg"
            onRegister={() => alert("تم فتح باب التسجيل مع المحاضرة آلاء علي!")}
          />
        </div>
      </main>
    </>
  );
}
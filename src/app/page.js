"use client";
import React from 'react';
import Navbar from "@/components/Navbar";
import Link from 'next/link'; // ضروري جداً للتنقل بين الصفحات

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="min-h-[80vh] flex flex-col items-center justify-center bg-slate-50 text-center p-6" dir="rtl">
        <h1 className="text-5xl font-black text-slate-900 mb-4">
          أهلاً بك في أكاديمية الزوايا ✨
        </h1>
        <p className="text-slate-500 text-xl font-medium max-w-lg">
          منصتك الاحترافية لتعلم فنون وتفاصيل زوايا التصوير الفوتوغرافي.
        </p>
        
        {/* ربط الزر بصفحة الكورسات */}
        <Link href="/courses">
          <button className="mt-8 bg-blue-600 text-white px-8 py-4 rounded-2xl font-black text-lg shadow-lg shadow-blue-200 hover:bg-blue-700 hover:-translate-y-1 transition-all active:scale-95">
            اكتشف دوراتنا 🚀
          </button>
        </Link>
      </main>
    </>
  );
}
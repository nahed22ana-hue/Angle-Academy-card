"use client";
import React from 'react';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="w-full bg-white border-b border-slate-100 py-4 px-12 flex justify-between items-center sticky top-0 z-50" dir="rtl">
      {/* اليمين: الشعار */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black shadow-lg shadow-blue-100">
          A
        </div>
        <span className="text-xl font-black text-slate-800 tracking-tight">
          أكاديمية الزوايا
        </span>
      </div>

      {/* اليسار: الروابط والزر */}
      <div className="flex gap-10 items-center">
        <div className="hidden md:flex gap-8 items-center font-bold text-slate-600">
          <Link href="/" className="hover:text-blue-600 transition-colors">الرئيسية</Link>
          <Link href="/courses" className="hover:text-blue-600 transition-colors">الكورسات</Link>
        </div>

        {/* تعديل الزر هنا ليعمل وينقلك لصفحة الكورسات */}
        <Link href="/courses">
          <button className="bg-slate-900 text-white px-6 py-2.5 rounded-xl text-sm font-black hover:bg-slate-800 transition-all active:scale-95 shadow-md">
            سجل الآن
          </button>
        </Link>
      </div>
    </nav>
  );
}
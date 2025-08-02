"use client"

import { useState } from 'react';
import Head from 'next/head';

export default function ProgramPage() {
  const [activeDay, setActiveDay] = useState(1);

  const programData = [
    {
      day: 1,
      title: "اليوم الأول",
      activities: [
        { time: "09:00", title: "فقرة السباحة والألعاب الشاطئية" },
        { time: "13:00", title: "غداء" },
        { time: "15:00", title: "ورشات" },
        { time: "17:30", title: "جولة في المدينة العتيقة" },
        { time: "21:00", title: "سهرة إبداعات شبابية" }
      ]
    },
    {
      day: 2,
      title: "اليوم الثاني",
      activities: [
        { time: "09:00", title: "فقرة السباحة والألعاب الشاطئية" },
        { time: "13:00", title: "غداء" },
        { time: "14:30", title: "ورشات" },
        { time: "17:00", title: 'خرجة بحرية "bateaux pirates"' },
        { time: "22:00", title: "سهرة موسيقية" }
      ]
    },
    {
      day: 3,
      title: "اليوم الثالث",
      activities: [
        { time: "09:00", title: "فقرة السباحة والألعاب الشاطئية" },
        { time: "13:00", title: "غداء" },
        { time: "15:00", title: "ورشات" },
        { time: "16:00", title: 'خرجة "mall of sousse"' },
        { time: "20:30", title: "رحلة لمدينة المنستير" }
      ]
    },
    {
      day: 4,
      title: "اليوم الرابع",
      activities: [
        { time: "09:00", title: "ورشات" },
        { time: "13:00", title: "غداء" },
        { time: "15:00", title: "ورشات" },
        { time: "21:00", title: "سهرة فنية" }
      ]
    },
    {
      day: 5,
      title: "اليوم الخامس",
      activities: [
        { time: "09:00", title: "فقرة السباحة والالعاب الشاطئية" },
        { time: "13:00", title: "غداء" },
        { time: "15:00", title: "ورشات" },
        { time: "21:30", title: "سهرة الاختتام" }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white" dir="rtl">
      <Head>
        <title>برنامج الفعاليات | jeunesse.com</title>
        <meta name="description" content="برنامج الفعاليات اليومية" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className="container mx-auto px-4 py-8">
        {/* Added jeunesse.com title */}
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold text-blue-600">jeunesse.com</h1>
          <p className="text-lg text-gray-600 mt-2">برنامج الفعاليات</p>
        </div>
        
        {/* Day selector tabs */}
        <div className="flex overflow-x-auto mb-8 scrollbar-hide">
          <div className="flex space-x-reverse space-x-2 mx-auto">
            {programData.map((day) => (
              <button
                key={day.day}
                onClick={() => setActiveDay(day.day)}
                className={`px-6 py-3 rounded-lg font-medium transition-colors ${
                  activeDay === day.day
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-blue-600 hover:bg-blue-100'
                }`}
              >
                {day.title}
              </button>
            ))}
          </div>
        </div>

        {/* Program content */}
        <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md overflow-hidden">
          <div className="p-6">
            <h2 className="text-2xl font-semibold text-blue-700 mb-6 text-center">
              {programData[activeDay - 1].title}
            </h2>
            
            <div className="space-y-4">
              {programData[activeDay - 1].activities.map((activity, index) => (
                <div key={index} className="flex items-start">
                  <div className="bg-blue-100 text-blue-800 px-3 py-1 rounded-lg font-medium min-w-[70px] text-center">
                    {activity.time}
                  </div>
                  <div className="ml-4"></div>
                  <div className="flex-1 bg-gray-50 p-3 rounded-lg">
                    <p className="text-gray-800">{activity.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
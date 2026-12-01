import React from 'react';
import { Truck, ShieldCheck, RotateCcw, Headphones } from 'lucide-react';

const featureList = [
  { icon: Truck, title: "Free Worldwide Delivery", desc: "Orders over $75", color: "text-indigo-600 bg-indigo-50" },
  { icon: ShieldCheck, title: "Secure Payments", desc: "100% Encrypted transactions", color: "text-green-600 bg-green-50" },
  { icon: RotateCcw, title: "30-Day Easy Returns", desc: "Money back guarantee", color: "text-amber-600 bg-amber-50" },
  { icon: Headphones, title: "24/7 Dedicated Support", desc: "Chat or phone anytime", color: "text-purple-600 bg-purple-50" },
];

export default function Features() {
  return (
    <section className="bg-white border-b border-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {featureList.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="flex items-center gap-3">
                <div className={`p-3 rounded-xl ${item.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900">{item.title}</h4>
                  <p className="text-xs text-gray-500">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
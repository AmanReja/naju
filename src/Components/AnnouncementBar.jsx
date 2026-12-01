import React from 'react';

export default function AnnouncementBar() {
  return (
    <aside aria-label="Announcement" className="bg-indigo-600 px-4 py-2 text-center text-xs sm:text-sm font-medium text-white">
      🚀 Spring Flash Sale: Up to 50% Off Selected Items! Use Code: <span className="underline font-bold">SPRING50</span>
    </aside>
  );
}
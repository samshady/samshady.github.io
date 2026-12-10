import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#313244] bg-[#181825] mt-16 py-8 px-4 md:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#a6adc8]">
        {/* Left Note */}
        <div className="flex items-center gap-2">
          <span>Curated by</span>
          <span className="font-bold text-[#cba6f7]">Sam Shady</span>
        </div>

        {/* Right Note */}
        <div className="flex items-center gap-4 font-mono text-[#9399b2]">
          <span>samshady.dev</span>
        </div>
      </div>
    </footer>
  );
};

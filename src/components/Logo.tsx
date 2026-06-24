import React from 'react';
import logoUrl from '../assets/logo.png';
import logoWhiteUrl from '../assets/logo-white.png';

export function Logo({ className = "h-8", variant = "dark" }: { className?: string, variant?: "dark" | "light" }) {
  const currentLogo = variant === "light" ? logoWhiteUrl : logoUrl;
  
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <img 
        src={currentLogo} 
        alt="Pickupwale Logo" 
        className="h-full w-auto object-contain"
        onError={(e) => {
          // Fallback if the logo is not found
          const target = e.target as HTMLImageElement;
          target.style.display = 'none';
          if (target.nextElementSibling) {
            target.nextElementSibling.classList.remove('hidden');
          }
        }}
      />
      <span className={`font-bold text-xl tracking-tight hidden uppercase`}>
        <span className={variant === "light" ? "text-white" : "text-[#1a2f8a]"}>Pickup</span>
        <span className="text-[#ff6a00]">wale</span>
      </span>
    </div>
  );
}

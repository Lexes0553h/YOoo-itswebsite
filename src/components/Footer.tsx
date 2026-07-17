export function Footer() {
  return (
    <footer className="bg-[#0A0A0A] pt-32 pb-8 px-6 md:px-12 text-white">
      <div className="max-w-[1920px] mx-auto w-full grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-24 mb-24">
        
        <div className="md:col-span-2 flex flex-col items-start gap-8">
          <span className="font-display italic text-4xl font-bold px-6 py-2 bg-white text-black rounded-full">TouraLuxe</span>
          <p className="text-white/50 text-sm md:text-base font-light max-w-sm leading-relaxed">
            We don't sell trips. We craft transcendent experiences for the world's most discerning travelers.
          </p>
        </div>

        <div className="flex flex-col gap-6">
          <h4 className="text-[10px] tracking-[0.2em] uppercase font-bold text-white/40 mb-2">Services</h4>
          <ul className="flex flex-col gap-5">
            {["Luxury Tours", "Group Trips", "Adventure Tours", "Luxury Honeymoons", "MICE Events", "Custom Journeys", "AI Travel Planner"].map(item => (
              <li key={item}>
                <a href="#" className="text-sm font-medium text-white hover:text-[#D4AF37] transition-colors">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-6">
          <h4 className="text-[10px] tracking-[0.2em] uppercase font-bold text-white/40 mb-2">Company</h4>
          <ul className="flex flex-col gap-5">
            {["Philosophy", "Journal", "Contact", "Track Your Booking", "Terms & Conditions"].map(item => (
              <li key={item}>
                <a href="#" className="text-sm font-medium text-white hover:text-[#D4AF37] transition-colors">{item}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="max-w-[1920px] mx-auto w-full pt-8 border-t border-white/10 flex items-center justify-between">
        <p className="text-white/30 text-xs">© 2026 TouraLuxe. All rights reserved.</p>
      </div>
    </footer>
  );
}

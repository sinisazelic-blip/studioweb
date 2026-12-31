"use client";

import React from "react";
import { Timer, Trophy, Radio, ShieldCheck, CheckCircle2, Award, Cpu, Waves, Sparkles, ExternalLink } from "lucide-react";

export default function SwissTimingSection() {
  return (
    <section
      id="omega"
      className="relative py-16 sm:py-24 lg:py-32 bg-gradient-to-b from-[#001428] via-[#002240] to-[#001428] text-white overflow-hidden border-b border-sky-800"
    >
      {/* Real Olympic Swimming Pool Background Image from GOB Banja Luka */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <img
          src="/images/gob-bazen-bg.jpg"
          alt="Gradski Olimpijski Bazen Banja Luka"
          className="w-full h-full object-cover object-center opacity-45 scale-100 transition-opacity"
        />
        {/* Soft dark-blue vignette that keeps text readable while showing pool waters and lanes */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#001428]/85 via-[#001a35]/50 to-[#001428]/90" />
      </div>

      {/* Olympic Pool Water Ambient Lighting */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-400/20 via-sky-500/5 to-transparent pointer-events-none" />
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[900px] h-[450px] bg-cyan-400/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[300px] bg-blue-500/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-[1720px] mx-auto px-4 sm:px-8 lg:px-16 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-20">
          <h2 className="text-2xl sm:text-4xl lg:text-6xl font-black text-white tracking-tight font-sans drop-shadow-md">
            Elektronsko Mjerenje & <span className="text-cyan-300">Sportska Borilišta</span>
          </h2>
          <p className="text-sky-100 text-xs sm:text-base leading-relaxed mt-3 sm:mt-4 max-w-2xl mx-auto font-normal drop-shadow-sm">
            Vodeća regionalna podrška i vođenje međunarodnih plivačkih i sportskih takmičenja uz punu hardversku i softversku integraciju sa zvaničnim SwissTiming/Omega sistemima.
          </p>
        </div>

        {/* OFFICIAL FEDERATION & TIMING SYSTEMS BADGES ROW */}
        <div className="max-w-5xl mx-auto mb-12 sm:mb-16">
          <div className="bg-slate-900/60 backdrop-blur-xl border border-white/15 rounded-2xl sm:rounded-3xl p-4 sm:p-8 shadow-2xl">
            <div className="text-center text-[11px] sm:text-xs font-mono font-bold uppercase tracking-[0.2em] text-cyan-200 mb-4 sm:mb-6">
              Zvanični Mjerni Sistemi i Međunarodne Krovne Federacije
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 items-center justify-center">
              {/* Badge 1: SWISSTIMING */}
              <div className="flex items-center justify-center p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-white/95 border border-white/20 h-18 sm:h-24 shadow-sm hover:scale-105 transition-transform">
                <img
                  src="/SwimLogos/Swiss Timing logo.png"
                  alt="SwissTiming"
                  className="max-h-12 sm:max-h-16 max-w-[140px] w-auto h-auto object-contain"
                />
              </div>

              {/* Badge 2: OMEGA */}
              <div className="flex items-center justify-center p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-white/95 border border-white/20 h-18 sm:h-24 shadow-sm hover:scale-105 transition-transform">
                <img
                  src="/SwimLogos/Omega.webp"
                  alt="Omega Timing"
                  className="max-h-12 sm:max-h-16 max-w-[130px] w-auto h-auto object-contain"
                />
              </div>

              {/* Badge 3: WORLD AQUATICS */}
              <div className="flex items-center justify-center p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-white/95 border border-white/20 h-18 sm:h-24 shadow-sm hover:scale-105 transition-transform">
                <img
                  src="/SwimLogos/world-aquatics-logo.png"
                  alt="World Aquatics"
                  className="max-h-12 sm:max-h-16 max-w-[140px] w-auto h-auto object-contain"
                />
              </div>

              {/* Badge 4: EUROPEAN AQUATICS (LEN) */}
              <div className="flex items-center justify-center p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-white/95 border border-white/20 h-18 sm:h-24 shadow-sm hover:scale-105 transition-transform">
                <img
                  src="/SwimLogos/Logo-Len.svg.webp"
                  alt="European Aquatics LEN"
                  className="max-h-12 sm:max-h-16 max-w-[140px] w-auto h-auto object-contain"
                />
              </div>

              {/* Badge 5: EX-FINA HERITAGE (Posebna obojena podloga za bivšu asocijaciju) */}
              <div className="col-span-2 sm:col-span-1 flex items-center justify-center p-3 sm:p-4 rounded-xl sm:rounded-2xl bg-[#dbeefd] border-2 border-[#7fc1f9] h-18 sm:h-24 shadow-md hover:scale-105 transition-transform max-w-[200px] sm:max-w-none mx-auto sm:mx-0 w-full" title="FINA Heritage (Preteča World Aquatics)">
                <img
                  src="/SwimLogos/Old-FINA-Logo-380x480.jpg"
                  alt="FINA Heritage"
                  className="max-h-12 sm:max-h-16 max-w-[120px] w-auto h-auto object-contain rounded-md"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 3 Columns: Timekeeping Specs & Systems in Glass Cards over Olympic Blue Water */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-[1500px] mx-auto mb-16">
          {/* Card 1: Quantum & Ares Timing sa SwissTiming i Omega ikonicama */}
          <div className="bg-[#002244]/85 border border-cyan-400/30 rounded-3xl p-8 hover:border-red-500/80 transition-all flex flex-col justify-between shadow-2xl backdrop-blur-md">
            <div>
              {/* 2 Ikonice: SwissTiming amblem + Omega Ω */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-white border border-white/30 flex items-center justify-center shadow-lg shadow-black/20 overflow-hidden">
                  <div className="w-7 h-7 overflow-hidden flex items-center justify-start">
                    <img
                      src="/SwimLogos/Swiss Timing logo.png"
                      alt="SwissTiming Amblem"
                      className="h-7 max-w-none object-contain -translate-x-[2px]"
                    />
                  </div>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-[#E30613] text-white flex items-center justify-center font-serif font-black text-2xl shadow-lg shadow-red-900/40">
                  Ω
                </div>
              </div>

              <h3 className="text-xl font-bold text-white mb-2">
                Quantum & Ares Mjerni Sistemi
              </h3>
              <p className="text-xs sm:text-sm text-sky-100 leading-relaxed mb-6 font-normal">
                SwissTiming/Omega Quantum Aquatics (EU) i Ares (USA) elektronsko mjerenje preko kontaktnih dodirnih tabli (touchpads), startnih blokova sa detekcijom lažnog starta i video sudijske verifikacije.
              </p>
            </div>
            <ul className="space-y-2.5 text-xs text-sky-100 pt-4 border-t border-cyan-500/20">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-300 shrink-0" />
                <span>Zvanična certifikacija rekorda i rezultata</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-300 shrink-0" />
                <span>Direktno očitavanje iz bazena i svih 8/10 staza</span>
              </li>
            </ul>
          </div>

          {/* Card 2: SOCCS & SwimVoice */}
          <div className="bg-[#002244]/85 border border-cyan-400/30 rounded-3xl p-8 hover:border-amber-400/80 transition-all flex flex-col justify-between shadow-2xl backdrop-blur-md">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center mb-6 shadow-lg shadow-amber-900/40">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                SOCCS & SwimVoice Integracija
              </h3>
              <p className="text-xs sm:text-sm text-sky-100 leading-relaxed mb-6 font-normal">
                Vlastiti inženjerski mostovi za automatizaciju obrade rezultata, Lenex import, sinhronizaciju sa Meet Manager serverima i automatsko generisanje startnih lista i zvučnih najava.
              </p>
            </div>
            <ul className="space-y-2.5 text-xs text-sky-100 pt-4 border-t border-cyan-500/20">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" />
                <span>Automatski binarni protokol i live semafor</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" />
                <span>Cloud backup i trenutni web pregled plasmana</span>
              </li>
            </ul>
          </div>

          {/* Card 3: Međunarodna Borilišta */}
          <div className="bg-[#002244]/85 border border-cyan-400/30 rounded-3xl p-8 hover:border-cyan-300 transition-all flex flex-col justify-between shadow-2xl backdrop-blur-md">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-cyan-500 text-slate-950 flex items-center justify-center mb-6 shadow-lg shadow-cyan-900/40">
                <Trophy className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                Međunarodna Takmičenja
              </h3>
              <p className="text-xs sm:text-sm text-sky-100 leading-relaxed mb-6 font-normal">
                Decenijsko iskustvo na prvenstvima i mitinzima sa stotinama plivača iz cijele Evrope. Profesionalna postavka borilišta pod strogim pravilima Svjetske organizacije vodenih sportova (World Aquatics).
              </p>
            </div>
            <ul className="space-y-2.5 text-xs text-sky-100 pt-4 border-t border-cyan-500/20">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-300 shrink-0" />
                <span>100% nepogrešivost u verifikaciji rekorda</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-300 shrink-0" />
                <span>Kompletna tehnička i sudačka logistika</span>
              </li>
            </ul>
          </div>
        </div>

        {/* FluxaTiming: Engineering Extensions & Multi-Sport Flexibility */}
        <div className="max-w-[1500px] mx-auto">
          <div className="bg-[#001d3a]/85 border border-cyan-400/25 rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl backdrop-blur-md flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
            <div className="space-y-4 flex-1">
              <div className="flex items-center gap-4">
                <img
                  src="/branding/fluxatiming-logo.png"
                  alt="FluxaTiming Logo"
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl object-contain shadow-lg border border-white/15 bg-slate-950/60 shrink-0"
                />
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/15 border border-cyan-400/30 text-cyan-200 text-[11px] font-mono font-bold uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
                    <span>FluxaTiming • Nadogradnja iz Terenske Prakse</span>
                  </div>
                  <h3 className="text-lg sm:text-2xl font-bold text-white tracking-tight">
                    Vlastiti dodaci za veću efikasnost uz puno poštovanje zvaničnih pravila
                  </h3>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-sky-100/90 leading-relaxed font-normal">
                Iz dugogodišnjeg rada na priznatim <strong className="text-white font-semibold">SwissTiming/Omega</strong> i <strong className="text-white font-semibold">World Aquatics</strong> platformama razvili smo namjenske dodatke koji postojećem oficijalnom sistemu daju nove performanse i brži rad na samom borilištu — gdje su <strong className="text-amber-300 font-semibold">SOCCS</strong> i <strong className="text-amber-300 font-semibold">SwimVoice</strong> sljedeći korak u automatizaciji. Istovremeno, ovaj koncept donosi fleksibilan pristup i za druge sportove poput vaterpola, dvoranskih sportova i skijaške hronometrije.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs text-sky-100">
                <div className="flex items-center gap-2.5 bg-white/5 border border-white/10 rounded-2xl px-4 py-3">
                  <ShieldCheck className="w-4 h-4 text-cyan-300 shrink-0" />
                  <span>Zvanični WA / Omega standard ostaje netaknut</span>
                </div>
                <div className="flex items-center gap-2.5 bg-white/5 border border-white/10 rounded-2xl px-4 py-3">
                  <Waves className="w-4 h-4 text-amber-300 shrink-0" />
                  <span>Fleksibilni moduli za vaterpolo i ostale sportove</span>
                </div>
              </div>
            </div>

            <div className="w-full max-w-[320px] lg:w-[260px] xl:w-[300px] shrink-0">
              <div className="relative rounded-2xl overflow-hidden border border-cyan-400/30 shadow-2xl bg-slate-950/80 aspect-square">
                <video
                  src="/branding/fluxatiming-video.mp4"
                  poster="/branding/fluxatiming-logo.png"
                  autoPlay
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

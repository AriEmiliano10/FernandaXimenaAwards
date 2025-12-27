
import React, { useState } from 'react';
import { EVENT_DETAILS, SCHEDULE, DRESSCODE_CATEGORIES } from '../constants';
import { AwardCategory, DresscodeCategory } from '../types';
import Countdown from './Countdown';
import { Star, MapPin, Ticket, X, Play, Lock, ExternalLink, Navigation } from 'lucide-react';

interface Props {
  onOpenRegister: () => void;
  onEnterAdmin: () => void;
  categories: AwardCategory[];
}

const LandingView: React.FC<Props> = ({ onOpenRegister, onEnterAdmin, categories }) => {
  const [selectedDresscode, setSelectedDresscode] = useState<DresscodeCategory | null>(null);

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[100svh] flex flex-col items-center justify-center text-center p-4 sm:p-6 bg-[url('https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center">
        <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/85 to-black/95 z-0"></div>
        <div className="spotlight spotlight-left"></div>
        <div className="spotlight spotlight-right"></div>
        {/* Decorative gold lines */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent z-10"></div>
        <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent z-10"></div>
        
        <div className="relative z-10 max-w-4xl space-y-4 sm:space-y-6 animate-fadeIn px-2">
          <p className="font-cinzel text-gold text-[0.7rem] sm:text-sm tracking-[0.3em] sm:tracking-[0.4em] uppercase drop-shadow-[0_0_8px_rgba(212,175,55,0.5)]">Estás invitado a la gala de</p>
          <h1 className="font-cinzel text-4xl sm:text-5xl md:text-7xl font-black text-gold-gradient tracking-tight leading-none uppercase px-2 drop-shadow-[0_0_15px_rgba(212,175,55,0.4)]">
            {EVENT_DETAILS.NAME}
          </h1>
          <p className="font-playfair italic text-lg sm:text-xl md:text-3xl text-white tracking-wider sm:tracking-widest px-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
            {EVENT_DETAILS.HOST} &bull; {EVENT_DETAILS.SUBTITLE}
          </p>

          <div className="flex flex-col gap-3 sm:gap-4 justify-center pt-6 sm:pt-8 px-2">
            <button 
              onClick={onOpenRegister}
              className="shine-effect bg-gold-gradient text-black font-cinzel font-bold py-4 sm:py-4 px-8 sm:px-10 text-xs sm:text-base tracking-[0.2em] hover:scale-105 active:scale-95 transition-transform shadow-[0_0_20px_rgba(212,175,55,0.3)] w-full sm:w-auto"
            >
              CONFIRMAR ASISTENCIA
            </button>
            <a 
              href="#itinerario"
              className="border border-gold/40 text-gold font-cinzel font-bold py-4 sm:py-4 px-8 sm:px-10 text-xs sm:text-base tracking-[0.2em] hover:bg-gold/10 active:bg-gold/5 transition-colors text-center w-full sm:w-auto"
            >
              VER ITINERARIO
            </a>
          </div>
        </div>

        <div className="absolute bottom-6 sm:bottom-10 w-full flex flex-col items-center font-cinzel space-y-4 sm:space-y-5 px-4 z-20">
          {/* Date & Time Info */}
          <div className="bg-black/60 backdrop-blur-md border border-gold/20 px-6 py-3 rounded-full shadow-[0_0_20px_rgba(0,0,0,0.5)]">
            <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-gold text-[0.75rem] sm:text-sm tracking-[0.2em] sm:tracking-[0.25em]">
              <span className="text-center font-semibold">{EVENT_DETAILS.DATE}</span>
              <span className="hidden sm:block h-3 w-px bg-gold/40"></span>
              <span className="text-center font-semibold">{EVENT_DETAILS.TIME}</span>
            </div>
          </div>
          
          {/* Location Button */}
          <a 
            href={EVENT_DETAILS.MAP_URL} 
            target="_blank" 
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-2.5 bg-gradient-to-r from-gold/20 via-gold/10 to-gold/20 hover:from-gold/30 hover:via-gold/20 hover:to-gold/30 border-2 border-gold/40 hover:border-gold px-6 py-3.5 rounded-full transition-all duration-300 shadow-[0_0_25px_rgba(212,175,55,0.2)] hover:shadow-[0_0_35px_rgba(212,175,55,0.4)] active:scale-95 touch-manipulation"
          >
            <MapPin size={18} className="text-gold group-hover:text-white transition-colors flex-shrink-0 group-hover:animate-bounce" />
            <div className="flex flex-col items-start gap-0.5">
              <span className="text-[0.5rem] text-gold/60 group-hover:text-gold/80 uppercase tracking-[0.2em] font-light">Ubicación</span>
              <span className="text-gold group-hover:text-white text-sm sm:text-base font-bold uppercase tracking-wider transition-colors">{EVENT_DETAILS.LOCATION}</span>
            </div>
            <ExternalLink size={14} className="text-gold/60 group-hover:text-gold transition-colors flex-shrink-0" />
            {/* Glow effect */}
            <div className="absolute inset-0 rounded-full bg-gold/5 blur-xl opacity-0 group-hover:opacity-100 transition-opacity -z-10"></div>
          </a>
          
          <div className="w-px h-8 sm:h-12 bg-gradient-to-b from-gold/30 via-gold/10 to-transparent"></div>
        </div>
      </section>

      {/* Countdown Section */}
      <Countdown targetDate={EVENT_DETAILS.TARGET_DATE} />

      {/* Dresscode Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="font-cinzel text-3xl sm:text-4xl text-gold-gradient mb-3 sm:mb-4 uppercase tracking-wider px-2">Dresscode: Personaje de Cine</h2>
          <p className="font-playfair italic text-lg sm:text-xl text-white/50 mb-3 sm:mb-4 px-4">"{EVENT_DETAILS.DRESSCODE_QUOTE}"</p>
          <p className="text-gold font-cinzel text-[0.6rem] sm:text-[10px] tracking-[0.25em] sm:tracking-[0.3em] uppercase px-2">Selecciona una categoría para ver ejemplos reales</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {DRESSCODE_CATEGORIES.map((category) => (
            <button 
              key={category.id} 
              onClick={() => setSelectedDresscode(category)}
              className="group relative aspect-[3/4] overflow-hidden gold-border bg-black text-left active:scale-95 transition-all duration-300 min-h-[350px] sm:min-h-[400px] touch-manipulation"
            >
              <img src={category.coverImage} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-110 group-hover:opacity-40 group-active:opacity-30 transition-all duration-700" alt={category.title} loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent p-5 sm:p-6 flex flex-col justify-end">
                <div className="flex items-center gap-2 mb-2">
                   <div className="h-px w-8 bg-gold/50 group-hover:w-12 group-active:w-10 transition-all"></div>
                   <span className="text-gold font-cinzel text-[0.6rem] sm:text-[10px] tracking-widest uppercase">Click para inspirarte</span>
                </div>
                <h3 className="font-cinzel text-xl sm:text-2xl text-white group-hover:text-gold group-active:text-gold/80 transition-colors">{category.title}</h3>
                <p className="text-[0.6rem] sm:text-[10px] text-white/50 font-light mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  {category.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Dresscode Gallery Modal */}
      {selectedDresscode && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-0 sm:p-4 md:p-8 bg-black/98 backdrop-blur-xl animate-fadeIn overflow-y-auto">
          <div className="relative bg-gradient-to-b from-[#0A0A0A] to-[#050505] gold-border w-full max-w-7xl max-h-[100svh] sm:max-h-[95vh] overflow-y-auto shadow-2xl">
            <button 
              onClick={() => setSelectedDresscode(null)}
              className="sticky top-4 sm:absolute sm:top-6 right-4 sm:right-6 z-50 ml-auto mr-4 sm:ml-0 p-3 sm:p-3 bg-black/90 backdrop-blur border border-gold/30 text-gold hover:bg-gold hover:text-black active:scale-90 transition-all rounded-full shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.6)] hover:scale-110 touch-manipulation w-12 h-12 sm:w-auto sm:h-auto flex items-center justify-center"
            >
              <X size={20} />
            </button>

            <div className="p-4 sm:p-8 md:p-12 lg:p-16">
              {/* Header Section */}
              <div className="flex flex-col gap-6 sm:gap-8 mb-10 sm:mb-12 pb-6 sm:pb-8 border-b border-gold/10">
                <div className="flex items-start gap-4 sm:gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 rounded-full bg-gradient-to-br from-gold/20 to-transparent border border-gold/30 flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.2)]">
                      <Star size={24} className="sm:hidden text-gold" />
                      <Star size={32} className="hidden sm:block text-gold" />
                    </div>
                  </div>
                  <div className="flex-1 space-y-2 sm:space-y-3">
                    <span className="font-cinzel text-gold/60 text-[0.6rem] sm:text-xs tracking-[0.3em] sm:tracking-[0.4em] uppercase block">Inspiración Dresscode</span>
                    <h3 className="font-cinzel text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-gold-gradient uppercase font-black tracking-tight leading-tight">
                      {selectedDresscode.title}
                    </h3>
                    <p className="font-playfair italic text-white/70 text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed">
                      {selectedDresscode.description}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start gap-2 sm:gap-3 px-3 sm:px-4 py-2 sm:py-3 bg-gold/5 border border-gold/10 rounded">
                  <Lock size={14} className="sm:hidden text-gold/60 flex-shrink-0 mt-0.5" />
                  <Lock size={16} className="hidden sm:block text-gold/60 flex-shrink-0" />
                  <p className="text-[0.65rem] sm:text-xs md:text-sm text-gold/50 font-cinzel tracking-wider uppercase leading-relaxed">
                    Nota: Los personajes marcados como reservados no permiten duplicados
                  </p>
                </div>
              </div>

              {/* Gallery Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 md:gap-6 mb-10 sm:mb-12">
                {selectedDresscode.examples.map((example, idx) => {
                  const isReserved = example.character.toLowerCase().includes("reservado");
                  return (
                    <div key={idx} className="group space-y-2 sm:space-y-3">
                      <div className={`relative aspect-[2/3] overflow-hidden bg-gradient-to-br from-white/5 to-transparent border transition-all duration-500 touch-manipulation ${
                        isReserved 
                          ? 'border-red-900/30 shadow-[0_0_20px_rgba(127,29,29,0.2)]' 
                          : 'border-gold/20 hover:border-gold/50 shadow-[0_0_20px_rgba(212,175,55,0.1)] hover:shadow-[0_0_30px_rgba(212,175,55,0.3)]'
                      }`}>
                        <img 
                          src={example.image} 
                          className={`w-full h-full object-cover transition-all duration-700 ${
                            isReserved 
                              ? 'opacity-30 grayscale' 
                              : 'group-hover:scale-110'
                          }`}
                          alt={example.character}
                          loading="lazy"
                          onError={(e) => {
                            // Fallback para imágenes que no cargan
                            const target = e.target as HTMLImageElement;
                            target.style.display = 'none';
                            const parent = target.parentElement;
                            if (parent && !parent.querySelector('.placeholder-text')) {
                              const placeholder = document.createElement('div');
                              placeholder.className = 'placeholder-text absolute inset-0 flex flex-col items-center justify-center text-center p-4';
                              placeholder.innerHTML = `
                                <div class="w-12 h-12 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center mb-3">
                                  <svg class="w-6 h-6 text-gold/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                                  </svg>
                                </div>
                                <span class="text-gold/40 text-[10px] font-cinzel tracking-wider uppercase">Agrega tu foto aquí</span>
                              `;
                              parent.appendChild(placeholder);
                            }
                          }}
                        />
                        {isReserved && (
                          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-2 sm:p-3 bg-black/40 backdrop-blur-sm">
                            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-red-900/20 border border-red-900/30 flex items-center justify-center mb-1.5 sm:mb-2">
                              <Lock size={14} className="sm:hidden text-red-400" />
                              <Lock size={18} className="hidden sm:block text-red-400" />
                            </div>
                            <span className="bg-gradient-to-r from-red-900 to-red-800 text-white px-1.5 py-0.5 sm:px-2 sm:py-1 font-cinzel text-[0.5rem] sm:text-[9px] font-bold tracking-widest uppercase shadow-lg">
                              Reservado
                            </span>
                            <p className="text-[0.5rem] sm:text-[9px] text-white/80 mt-1 sm:mt-2 font-cinzel leading-tight tracking-wide">
                              Personaje<br/>Exclusivo
                            </p>
                          </div>
                        )}
                        <div className={`absolute inset-0 transition-opacity duration-300 ${
                          isReserved ? 'opacity-0' : 'bg-black/20 group-hover:opacity-0'
                        }`}></div>
                      </div>
                      <div className="space-y-0.5 sm:space-y-1">
                        <h4 className={`font-cinzel text-xs sm:text-sm md:text-base tracking-wide uppercase leading-tight ${
                          isReserved ? 'text-red-400/60' : 'text-gold group-hover:text-white transition-colors'
                        }`}>
                          {example.character.replace(' (RESERVADO)', '')}
                        </h4>
                        <p className="text-[0.5rem] sm:text-[9px] md:text-[10px] text-white/40 font-cinzel tracking-widest uppercase flex items-center gap-1 sm:gap-1.5">
                          <Play size={7} className="sm:hidden fill-current" />
                          <Play size={8} className="hidden sm:block fill-current" /> {example.movie}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Footer Button */}
              <div className="text-center pt-6 sm:pt-8 border-t border-gold/10">
                <button 
                  onClick={() => setSelectedDresscode(null)}
                  className="font-cinzel bg-gold-gradient text-black px-8 sm:px-12 py-3 sm:py-4 text-xs sm:text-base tracking-[0.2em] font-bold hover:scale-105 active:scale-95 transition-transform uppercase shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] w-full sm:w-auto touch-manipulation min-h-[48px]"
                >
                  Cerrar Galería
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Categories / Awards Preview */}
      <section className="py-16 sm:py-24 bg-black/50 border-y border-gold/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 sm:mb-16 gap-3 sm:gap-4">
            <div>
              <p className="text-gold font-cinzel text-[0.6rem] sm:text-xs tracking-widest mb-2 uppercase">Categorías Oficiales</p>
              <h2 className="font-cinzel text-2xl sm:text-3xl md:text-4xl uppercase tracking-wider">Estatuillas de la Noche</h2>
            </div>
            <p className="max-w-md text-white/40 text-xs sm:text-sm md:text-right font-light leading-relaxed">
              Los premios serán elegidos por el público asistente mediante votación en vivo durante la gala.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {categories.map(cat => (
              <div key={cat.id} className="p-6 sm:p-8 border border-gold/10 bg-gradient-to-br from-gold/5 to-transparent hover:border-gold/30 active:border-gold/20 transition-all group touch-manipulation">
                <span className="text-3xl sm:text-4xl mb-3 sm:mb-4 block group-hover:scale-110 transition-transform">{cat.icon}</span>
                <h4 className="font-cinzel text-gold text-base sm:text-lg mb-2">{cat.name}</h4>
                <p className="text-[0.6rem] sm:text-[10px] text-white/30 tracking-widest uppercase">Nominación Abierta</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Schedule Section */}
      <section id="itinerario" className="py-20 sm:py-32 max-w-2xl mx-auto px-4 sm:px-6">
        <h2 className="font-cinzel text-2xl sm:text-3xl text-center mb-16 sm:mb-24 tracking-[0.3em] sm:tracking-[0.5em] uppercase text-white/90 px-2">
          Itinerario de la Gala
        </h2>
        
        <div className="space-y-12 sm:space-y-16 relative before:absolute before:left-[9px] sm:before:left-[11px] before:top-4 before:bottom-0 before:w-px before:bg-gradient-to-b before:from-gold/50 before:via-gold/20 before:to-transparent">
          {SCHEDULE.map((item, i) => (
            <div key={i} className="relative pl-10 sm:pl-12 group">
              <div className="absolute left-0 top-1 sm:top-1.5 w-[18px] h-[18px] sm:w-[22px] sm:h-[22px] rounded-full bg-black border-2 border-gold/40 flex items-center justify-center shadow-[0_0_15px_rgba(191,149,63,0.3)] group-hover:shadow-[0_0_20px_rgba(191,149,63,0.6)] group-hover:border-gold transition-all duration-500">
                <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gold/60 group-hover:bg-gold transition-colors"></div>
              </div>
              
              <div className="space-y-1.5 sm:space-y-2">
                <div className="font-cinzel text-gold/80 text-base sm:text-lg tracking-widest mb-1 group-hover:text-gold transition-colors duration-500">
                  {item.time}
                </div>
                <h3 className="font-cinzel text-xl sm:text-2xl md:text-3xl font-bold uppercase tracking-[0.1em] text-white group-hover:text-gold-gradient transition-all duration-500 leading-tight">
                  {item.activity}
                </h3>
                <p className="text-white/40 text-xs sm:text-sm md:text-base font-light leading-relaxed max-w-lg">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Venue Section */}
      <section className="relative py-20 sm:py-32 px-4 sm:px-6 overflow-hidden border-t border-gold/10">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517457373958-b7bdd4587205?q=80&w=2069&auto=format&fit=crop')] bg-cover bg-fixed bg-center opacity-20 grayscale"></div>
        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6 sm:space-y-8">
            <span className="font-cinzel text-gold text-xs sm:text-sm tracking-[0.4em] sm:tracking-[0.5em] uppercase">The Location</span>
            <h2 className="font-cinzel text-4xl sm:text-6xl md:text-8xl text-gold-gradient font-black uppercase tracking-tighter px-2 leading-none">
              {EVENT_DETAILS.LOCATION}
            </h2>
            <p className="font-playfair italic text-white/80 text-lg sm:text-2xl md:text-4xl max-w-3xl mx-auto leading-snug px-4">
              Luces, cámara y el máximo hype. El spot oficial donde vamos a hacer historia y celebrar la noche más icónica del año.
            </p>
            <div className="pt-6 sm:pt-8">
              <a href={EVENT_DETAILS.MAP_URL} target="_blank" className="inline-flex items-center gap-3 sm:gap-4 border border-gold/30 px-8 sm:px-12 py-4 sm:py-5 text-xs sm:text-base font-cinzel tracking-widest hover:bg-gold/10 active:bg-gold/5 transition-all uppercase touch-manipulation">
                <Navigation size={16} className="sm:hidden"/>
                <Navigation size={18} className="hidden sm:block"/> Ver Mapa Oficial
              </a>
            </div>
        </div>
      </section>

      {/* Redesigned Footer Section - REFINED FOR MAXIMUM LEGIBILITY */}
      <footer className="relative py-24 sm:py-40 text-center bg-black overflow-hidden border-t border-gold/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-12 sm:space-y-20">
          
          <h4 className="font-cinzel text-2xl sm:text-3xl md:text-5xl text-white tracking-[0.3em] sm:tracking-[0.4em] uppercase font-black animate-fadeIn px-2 leading-tight">
            ¿ESTÁS LISTO PARA SER LA ESTRELLA?
          </h4>
          
          <div className="flex justify-center px-2">
            <button 
              onClick={onOpenRegister}
              className="relative group py-5 sm:py-7 px-12 sm:px-20 bg-[#080808] border border-gold/40 shadow-[0_0_40px_rgba(191,149,63,0.15)] hover:shadow-[0_0_60px_rgba(191,149,63,0.3)] hover:border-gold transition-all duration-700 active:scale-95 overflow-hidden w-full sm:w-auto touch-manipulation"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-gold/10 via-transparent to-gold/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <span className="relative z-10 font-cinzel text-gold/90 group-hover:text-gold text-xs sm:text-base md:text-2xl tracking-[0.3em] sm:tracking-[0.5em] font-black uppercase transition-all duration-500 leading-tight block">
                SÍ, CONFIRMO MI ASISTENCIA
              </span>
              <div className="absolute -inset-1 bg-gold/5 blur opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap justify-center gap-4 sm:gap-x-16 sm:gap-y-8 pt-8 sm:pt-10 px-2">
            <div className="flex items-center justify-center gap-2 sm:gap-3 text-white/50 font-cinzel text-[0.65rem] sm:text-xs md:text-sm tracking-[0.3em] sm:tracking-[0.4em] uppercase group cursor-default hover:text-white transition-colors">
              <MapPin size={14} className="sm:hidden text-gold/60 group-hover:text-gold transition-colors flex-shrink-0"/> 
              <MapPin size={16} className="hidden sm:block text-gold/60 group-hover:text-gold transition-colors flex-shrink-0"/> 
              <span>{EVENT_DETAILS.LOCATION}</span>
            </div>
            <div className="flex items-center justify-center gap-2 sm:gap-3 text-white/50 font-cinzel text-[0.65rem] sm:text-xs md:text-sm tracking-[0.3em] sm:tracking-[0.4em] uppercase group cursor-default hover:text-white transition-colors">
              <Star size={14} className="sm:hidden text-gold/60 group-hover:text-gold transition-colors flex-shrink-0"/> 
              <Star size={16} className="hidden sm:block text-gold/60 group-hover:text-gold transition-colors flex-shrink-0"/> 
              <span>ESTRICTO DRESSCODE</span>
            </div>
            <div className="flex items-center justify-center gap-2 sm:gap-3 text-white/50 font-cinzel text-[0.65rem] sm:text-xs md:text-sm tracking-[0.3em] sm:tracking-[0.4em] uppercase group cursor-default hover:text-white transition-colors">
              <Ticket size={14} className="sm:hidden text-gold/60 group-hover:text-gold transition-colors flex-shrink-0"/> 
              <Ticket size={16} className="hidden sm:block text-gold/60 group-hover:text-gold transition-colors flex-shrink-0"/> 
              <span>RSVP</span>
            </div>
          </div>

          <div className="pt-16 sm:pt-24 opacity-30 hover:opacity-100 transition-opacity">
            <button 
              onClick={onEnterAdmin}
              className="font-cinzel text-[0.55rem] sm:text-[9px] md:text-[11px] text-white/30 hover:text-gold transition-all tracking-[0.5em] sm:tracking-[0.6em] uppercase cursor-pointer touch-manipulation px-2"
            >
              SISTEMA DE GESTIÓN ADMINISTRATIVA
            </button>
          </div>
        </div>

        {/* Cinematic Backdrop Glow Line */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[150%] h-[1px] bg-gradient-to-r from-transparent via-gold/50 to-transparent blur-[1px]"></div>
      </footer>
    </div>
  );
};

export default LandingView;

import React from 'react';
import { Lock, ArrowRight } from 'lucide-react';

const LockedModule = ({ title, desc, checkoutUrl }) => {
    const handleLockedClick = (e) => {
        e.preventDefault();
        window.open(checkoutUrl, '_blank');
    };

    return (
        <div 
            onClick={handleLockedClick}
            className="bg-[#122438]/40 border border-white/5 p-8 rounded-[2rem] cursor-pointer group relative overflow-hidden transition-all duration-300 hover:border-cyan-500/30 active:scale-95"
        >
            {/* Locked Overlay Effect */}
            <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] z-10 flex items-center justify-center opacity-100 group-hover:bg-black/20 transition-all">
                <div className="bg-zinc-900/80 p-4 rounded-full border border-white/10 shadow-2xl">
                    <Lock className="w-8 h-8 text-cyan-400" />
                </div>
            </div>

            <div className="flex flex-col gap-4 opacity-50 grayscale">
                <div className="w-12 h-12 rounded-2xl bg-white/5 text-zinc-400 flex items-center justify-center transition-colors">
                    <Lock className="w-6 h-6" />
                </div>
                <div>
                    <h4 className="text-xl font-bold text-white mb-2">{title}</h4>
                    <p className="text-zinc-500 text-sm leading-relaxed">{desc}</p>
                </div>
                <div className="flex items-center gap-2 text-cyan-500 text-xs font-bold uppercase tracking-widest mt-auto">
                    Desbloquear Ahora <ArrowRight className="w-4 h-4" />
                </div>
            </div>
        </div>
    );
};

export default LockedModule;

import React, { useEffect, useState } from 'react';
import { CheckCircle2, Circle } from 'lucide-react';
import { motion } from 'framer-motion';

const ProgressTracker = () => {
    const [daysListened, setDaysListened] = useState([]);

    useEffect(() => {
        const savedDays = JSON.parse(localStorage.getItem('days_listened') || '[]');
        setDaysListened(savedDays);

        const handleStorage = () => {
            const updatedDays = JSON.parse(localStorage.getItem('days_listened') || '[]');
            setDaysListened(updatedDays);
        };

        window.addEventListener('storage', handleStorage);
        return () => window.removeEventListener('storage', handleStorage);
    }, []);

    const days = Array.from({ length: 21 }, (_, i) => i + 1);

    return (
        <div className="bg-[#122438]/80 border border-cyan-500/20 p-8 rounded-[2.5rem] shadow-2xl overflow-hidden relative">
            <div className="absolute top-0 right-0 p-8 opacity-5">
                <CheckCircle2 className="w-32 h-32 text-cyan-400" />
            </div>
            
            <div className="relative z-10">
                <div className="flex justify-between items-end mb-8">
                    <div>
                        <h3 className="text-2xl font-serif text-white mb-1">Tu Tratamiento de 21 Días</h3>
                        <p className="text-zinc-400 text-sm">Escucha tu sesión principal todos los días para mejores resultados.</p>
                    </div>
                    <div className="text-right">
                        <span className="text-4xl font-serif text-cyan-400">{daysListened.length}</span>
                        <span className="text-zinc-500 text-xl font-light">/21</span>
                    </div>
                </div>

                <div className="grid grid-cols-7 gap-3 sm:gap-4">
                    {days.map((day) => {
                        const isCompleted = daysListened.includes(day);
                        return (
                            <div 
                                key={day}
                                className={`aspect-square flex flex-col items-center justify-center rounded-2xl border transition-all duration-300 ${
                                    isCompleted 
                                    ? 'bg-cyan-500/20 border-cyan-500 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.2)]' 
                                    : 'bg-zinc-900/50 border-white/5 text-zinc-600'
                                }`}
                            >
                                <span className="text-[10px] uppercase font-bold tracking-tighter mb-0.5 opacity-60">Día</span>
                                <span className="text-lg font-serif">{day}</span>
                                {isCompleted && (
                                    <motion.div 
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="absolute -top-1 -right-1 bg-cyan-500 rounded-full"
                                    >
                                        <CheckCircle2 className="w-4 h-4 text-white" />
                                    </motion.div>
                                )}
                            </div>
                        );
                    })}
                </div>

                {daysListened.length === 21 && (
                    <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-8 bg-green-500/20 border border-green-500/30 p-4 rounded-2xl text-center text-green-400 font-bold uppercase tracking-wider text-sm"
                    >
                        🏆 ¡Felicidades! Completaste los 21 días de tratamiento.
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default ProgressTracker;

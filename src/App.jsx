import React, { useState, useEffect, useRef, useContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Activity,
    AudioLines,
    Music,
    Brain,
    Salad,
    LifeBuoy,
    User,
    LogOut,
    Menu,
    X,
    Lock,
    Download,
    AlertCircle,
    ThumbsUp,
    ThumbsDown,
    CheckCircle2,
    Maximize,
    Minimize,
    ExternalLink,
    Play,
    Pause,
    VolumeX,
    Gift,
    ArrowLeft,
    Lightbulb,
    Home,
    Search,
    Compass,
    Settings,
    Clock,
    Flame,
    Copy,
    Share2,
    LayoutDashboard
} from 'lucide-react';
import PWAOnboarding from './components/PWAOnboarding';
import ProgressTracker from './components/ProgressTracker';
import LockedModule from './components/LockedModule';

// Support Email
const SUPPORT_EMAIL = "soporte@ondadelaclaridad.com";

// Helper for progress tracking
const markAsComplete = (id) => {
    const completed = JSON.parse(localStorage.getItem('completed_modules') || '[]');
    if (!completed.includes(id)) {
        const updated = [...completed, id];
        localStorage.setItem('completed_modules', JSON.stringify(updated));
        // Dispatch event for other components to update
        window.dispatchEvent(new Event('storage'));
    }
};

// --- HELPERS ---
const Separator = () => (
    <div className="flex items-center justify-center py-10 opacity-30">
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#06B6D4] to-transparent"></div>
        <div className="mx-4 text-[#06B6D4] text-lg select-none">✦</div>
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#06B6D4] to-transparent"></div>
    </div>
);

const SplashScreen = ({ onComplete }) => {
    useEffect(() => {
        const timer = setTimeout(onComplete, 3000);
        return () => clearTimeout(timer);
    }, [onComplete]);

    return (
        <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] bg-[#0A192F] flex flex-col items-center justify-center p-6"
        >
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 2, ease: "easeInOut" }}
                className="relative"
            >
                <div className="absolute inset-0 bg-cyan-400 blur-[80px] opacity-20 rounded-full animate-pulse"></div>
                <Activity className="w-24 h-24 text-cyan-400 relative z-10" />
            </motion.div>
            
            <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="mt-8 text-center"
            >
                <h1 className="text-4xl font-serif tracking-tight text-white mb-2">
                    Onda de la <span className="text-cyan-400">Claridad</span>
                </h1>
                <p className="text-cyan-500/60 font-medium tracking-[0.4em] uppercase text-xs">Protocolo Clínico Premium</p>
            </motion.div>
        </motion.div>
    );
};

// --- AUTH & PWA CONTEXTS ---
export const AuthContext = React.createContext();
export const PwaContext = React.createContext();

function CombinedProviders({ children }) {
    const [user, setUser] = useState(() => {
        const savedEmail = localStorage.getItem('user_email');
        return savedEmail ? { email: savedEmail } : null;
    });
    
    const [deferredPrompt, setDeferredPrompt] = useState(null);
    const [isStandalone, setIsStandalone] = useState(() => {
        return window.matchMedia('(display-mode: standalone)').matches 
            || window.navigator.standalone 
            || document.referrer.includes('android-app://');
    });

    useEffect(() => {
        const handleBeforeInstallPrompt = (e) => {
            // Prevent Chrome 67 and earlier from automatically showing the prompt
            e.preventDefault();
            // Stash the event so it can be triggered later.
            setDeferredPrompt(e);
        };

        window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

        const handleAppInstalled = () => {
            setIsStandalone(true);
            setDeferredPrompt(null);
        };

        window.addEventListener('appinstalled', handleAppInstalled);

        return () => {
            window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
            window.removeEventListener('appinstalled', handleAppInstalled);
        };
    }, []);

    const login = (email) => {
        setUser({ email });
        localStorage.setItem('user_email', email);
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user_email');
    };

    const triggerInstall = async () => {
        if (!deferredPrompt) return;
        
        // Show the install prompt
        deferredPrompt.prompt();
        
        // Wait for the user to respond to the prompt
        const { outcome } = await deferredPrompt.userChoice;
        
        // Optionally, send analytics based on outcome
        if (outcome === 'accepted') {
            console.log('User accepted the install prompt');
        } else {
            console.log('User dismissed the install prompt');
        }
        
        // We've used the prompt, and can't use it again, so clear it
        setDeferredPrompt(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            <PwaContext.Provider value={{ isStandalone, deferredPrompt, triggerInstall }}>
                {children}
            </PwaContext.Provider>
        </AuthContext.Provider>
    );
}

// --- SCREENS --- //

function LoginScreen() {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [isWebView, setIsWebView] = useState(false);
    const [showCopySuccess, setShowCopySuccess] = useState(false);
    const { login } = React.useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        const isWv = /Instagram|FBAN|FBAV/i.test(navigator.userAgent);
        setIsWebView(isWv);
    }, []);

    const handleLogin = async (e) => {
        e.preventDefault();
        if (!email) return;

        setLoading(true);
        setError('');

        // FAKE LOGIN LOGIC (Placebo)
        setTimeout(() => {
            setLoading(false);
            if (email.includes('@')) {
                login(email.trim().toLowerCase());
                navigate('/');
            } else {
                setError(`Tu acceso no fue encontrado o está inactivo. Si ya compraste, escríbenos a ${SUPPORT_EMAIL}`);
            }
        }, 1500);
    };

    const copyLink = () => {
        navigator.clipboard.writeText(window.location.href);
        setShowCopySuccess(true);
        setTimeout(() => setShowCopySuccess(false), 2000);
    };

    return (
        <div className="min-h-screen bg-[#0A0E1A] flex flex-col items-center justify-center p-4 relative overflow-hidden">
            {/* Ambient background glows */}
            <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-[#06B6D4]/[0.05] blur-[120px] pointer-events-none"></div>
            <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-[#06B6D4]/[0.03] blur-[100px] pointer-events-none"></div>

            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="w-full max-w-md relative z-10"
            >
                {/* Logo Header */}
                <div className="flex flex-col items-center justify-center mb-10 text-center">
                    <div className="relative mb-6">
                        <div className="absolute inset-0 bg-cyan-400 blur-3xl opacity-20 rounded-full animate-pulse"></div>
                        <Activity className="w-20 h-20 text-cyan-400 relative z-10" />
                    </div>
                    <h1 className="text-5xl font-serif font-bold tracking-tight text-white">
                        Onda de la <span className="text-cyan-400">Claridad</span>
                    </h1>
                    <p className="mt-4 text-cyan-500/60 font-bold tracking-[0.2em] uppercase text-xs">Acceso Pacientes Premium</p>
                </div>

                {isWebView && (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="mb-8 bg-black/40 backdrop-blur-xl border border-[#06B6D4]/30 p-4 rounded-2xl"
                    >
                        <div className="flex items-start gap-3">
                            <AlertCircle className="w-5 h-5 text-[#06B6D4] flex-shrink-0 mt-0.5" />
                            <div>
                                <h3 className="text-[#06B6D4] font-semibold text-sm mb-1 uppercase tracking-wider">Abre en el navegador</h3>
                                <p className="text-zinc-400 text-xs leading-relaxed mb-3">
                                    Para instalar la aplicación y escuchar los audios sin interrupciones, por favor abre este enlace en Safari o Chrome.
                                </p>
                                <button 
                                    onClick={copyLink}
                                    className="flex items-center gap-2 bg-[#06B6D4]/10 hover:bg-[#06B6D4]/20 text-[#06B6D4] px-3 py-1.5 rounded-lg text-xs font-medium transition-all"
                                >
                                    {showCopySuccess ? (
                                        <><CheckCircle2 className="w-3.5 h-3.5" /> Link copiado</>
                                    ) : (
                                        <><Copy className="w-3.5 h-3.5" /> Copiar link</>
                                    )}
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* Login Box */}
                <div className="bg-[#121214]/60 backdrop-blur-2xl p-8 rounded-3xl border border-white/5 shadow-[0_25px_50px_rgba(0,0,0,0.5)]">
                    <div className="text-center mb-8">
                        <h2 className="text-2xl font-serif text-white mb-2">Accede a tu protocolo</h2>
                        <p className="text-zinc-500 text-sm">
                            Ingresa el correo con el que realizaste tu compra
                        </p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="tu@correo.com"
                                required
                                className="w-full bg-[#0A0E1A] text-white border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-[#06B6D4] focus:ring-1 focus:ring-[#06B6D4] transition-all"
                                disabled={loading}
                            />
                        </div>

                        {error && (
                            <div className="bg-red-900/10 border border-red-900/20 text-red-400 p-3 rounded-xl text-sm text-center">
                                {error}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-cyan-500 hover:bg-cyan-400 text-black font-extrabold text-lg py-5 px-4 rounded-2xl transition-all flex items-center justify-center disabled:opacity-50 shadow-[0_10px_30px_rgba(6,182,212,0.3)]"
                        >
                            {loading ? (
                                <svg className="animate-spin h-6 w-6 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                            ) : (
                                'ACCEDER AHORA'
                            )}
                        </button>
                    </form>
                </div>
            </motion.div>
        </div>
    );
}

const BottomNav = ({ onMenuClick }) => {
    const location = useLocation();
    
    const navItems = [
        { path: '/', icon: LayoutDashboard, label: 'Inicio' },
        { path: '/materiales', icon: Compass, label: 'Materiales' },
        { path: '/protocolo-principal', icon: Activity, label: 'Onda' },
        { path: '/cuenta', icon: User, label: 'Perfil' },
    ];

    return (
        <nav className="lg:hidden fixed bottom-0 left-0 right-0 h-20 bg-[#0A0E1A]/80 backdrop-blur-2xl border-t border-white/5 px-6 pb-2 z-50 flex items-center justify-between">
            {navItems.map((item) => {
                const isActive = location.pathname === item.path || (item.path === '/' && location.pathname === '/dashboard');
                return (
                    <Link
                        key={item.path}
                        to={item.path === '/' ? '/dashboard' : item.path}
                        className="relative flex flex-col items-center justify-center gap-1.5"
                    >
                        <div className={`transition-all duration-300 ${isActive ? 'text-cyan-400 -translate-y-1' : 'text-zinc-500'}`}>
                            <item.icon className="w-6 h-6" />
                        </div>
                        <span className={`text-[10px] font-medium tracking-wider uppercase transition-all duration-300 ${isActive ? 'text-cyan-400 opacity-100' : 'text-zinc-500 opacity-70'}`}>
                            {item.label}
                        </span>
                        {isActive && (
                            <motion.div 
                                layoutId="bottomNavDot"
                                className="absolute -bottom-1 w-1 h-1 bg-cyan-400 rounded-full shadow-[0_0_8px_#06B6D4]"
                            />
                        )}
                    </Link>
                );
            })}
            
            <button
                onClick={onMenuClick}
                className="relative flex flex-col items-center justify-center gap-1.5 text-zinc-500 hover:text-white transition-all"
            >
                <Menu className="w-6 h-6" />
                <span className="text-[10px] font-medium tracking-wider uppercase opacity-70">Menu</span>
            </button>
        </nav>
    );
};

const ModuleCard = ({ to, icon: Icon, title, desc, highlight = false }) => (
    <Link 
        to={to} 
        className={`${highlight ? 'bg-[#122438]/80 border-cyan-500/30' : 'bg-[#121214]/40 border-white/5'} border p-6 rounded-3xl hover:border-cyan-500/50 transition-all group relative overflow-hidden flex flex-col gap-4`}
    >
        {highlight && (
            <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 blur-2xl rounded-full -mr-12 -mt-12 group-hover:bg-cyan-500/10 transition-all"></div>
        )}
        <div className={`w-10 h-10 rounded-2xl ${highlight ? 'bg-cyan-500/20 text-cyan-400' : 'bg-white/5 text-zinc-400 group-hover:text-cyan-400'} flex items-center justify-center transition-colors`}>
            <Icon className="w-5 h-5" />
        </div>
        <div>
            <h4 className="text-lg font-bold text-white mb-1">{title}</h4>
            <p className="text-zinc-500 text-xs leading-relaxed">{desc}</p>
        </div>
        <div className={`flex items-center gap-2 ${highlight ? 'text-cyan-400' : 'text-zinc-600 group-hover:text-cyan-400'} text-[10px] font-bold uppercase tracking-widest mt-auto transition-colors`}>
            Acceder <ArrowLeft className="w-3 h-3 rotate-180" />
        </div>
    </Link>
);

function HomeScreen() {
    const { user } = React.useContext(AuthContext);
    const [isStandalone, setIsStandalone] = useState(false);
    const [progress, setProgress] = useState(0);
    const [greeting, setGreeting] = useState('');
    const [dailyQuote, setDailyQuote] = useState('');
    const [dayCount, setDayCount] = useState(0);

    const quotes = [
        "Tu agilidad mental no tiene límites cuando las neuronas están sincronizadas.",
        "El cerebro es el único músculo que se expande con el uso correcto.",
        "La neuroplasticidad es tu superpoder: tu mente puede rejuvenecer 20 años.",
        "Cada frecuencia Gamma es un impulso de velocidad para tus pensamientos.",
        "La claridad mental comienza con la sincronización de tu sistema nervioso.",
        "Hoy es un gran día para despertar tu enfoque y liberar tu potencial.",
        "Tu compromiso diario es el combustible de tu nueva agilidad cerebral."
    ];

    useEffect(() => {
        const hour = new Date().getHours();
        if (hour < 12) setGreeting('Buenos días');
        else if (hour < 18) setGreeting('Buenas tardes');
        else setGreeting('Buenas noches');

        const dayOfWeek = new Date().getDay();
        setDailyQuote(quotes[dayOfWeek]);

        // Journey counter
        const startDate = localStorage.getItem('journey_start');
        if (!startDate) {
            const now = new Date().toISOString();
            localStorage.setItem('journey_start', now);
            setDayCount(1);
        } else {
            const start = new Date(startDate);
            const today = new Date();
            const diffTime = Math.abs(today - start);
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
            setDayCount(diffDays || 1);
        }

        // PWA check
        // setIsStandalone is now handled by Context

        // Progress check
        const updateProgress = () => {
            const completed = JSON.parse(localStorage.getItem('completed_modules') || '[]');
            const totalModules = 12; 
            setProgress(Math.min(100, Math.round((completed.length / totalModules) * 100)));
        };

        updateProgress();
        window.addEventListener('storage', updateProgress);
        return () => window.removeEventListener('storage', updateProgress);
    }, []);

    const name = user?.email.split('@')[0];

    const stats = [
        { label: 'Tratamiento', value: `${dayCount}/21 Días`, icon: Flame, color: 'text-orange-400' },
        { label: 'Estatus', value: 'Activo', icon: Activity, color: 'text-cyan-400' },
        { label: 'Frecuencia', value: 'Gamma 40Hz', icon: AudioLines, color: 'text-purple-400' }
    ];

    return (
        <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-12 pb-24"
        >            {/* Header Greeting */}
            <header className="space-y-2">
                <div className="flex items-center gap-2 text-cyan-400 text-[10px] font-bold uppercase tracking-[0.2em]">
                    <span className="w-8 h-[1px] bg-cyan-500"></span>
                    Bienvenido a tu Despertar Mental
                </div>
                <h1 className="text-4xl md:text-5xl font-serif text-white py-1">
                    {greeting}, <span className="text-cyan-400 italic">{name}</span> ✦
                </h1>
                <p className="text-zinc-400 text-lg font-light">Tu jornada hacia la mente infinita continúa.</p>
            </header>
            {/* Daily Quote Card */}
            <div className="bg-gradient-to-br from-[#122438] to-[#0A0E1A] border border-white/5 rounded-3xl p-8 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                    <Lightbulb className="w-24 h-24 text-cyan-400" />
                </div>
                <div className="relative z-10">
                    <div className="flex items-center gap-2 text-zinc-500 text-[10px] font-bold uppercase tracking-widest mb-4">
                        <Clock className="w-3 h-3" /> Dato del Día
                    </div>
                    <p className="text-xl md:text-2xl font-serif text-zinc-200 leading-relaxed max-w-2xl">
                        "{dailyQuote}"
                    </p>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat, i) => (
                    <div key={i} className="bg-[#121214]/40 border border-white/5 p-6 rounded-2xl flex items-center gap-4">
                        <div className={`p-3 rounded-xl bg-white/5 ${stat.color}`}>
                            <stat.icon className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">{stat.label}</p>
                            <p className="text-2xl font-serif text-white">{stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>
            
            <div className="w-full flex justify-center pt-8">
                <Link to="/materiales" className="bg-cyan-500 hover:bg-cyan-400 text-black font-black px-12 py-5 rounded-2xl tracking-widest uppercase transition-all shadow-2xl active:scale-95">
                    Ir a mis materiales
                </Link>
            </div>
        </motion.div>
    );
}

function MaterialesScreen() {
    return (
        <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-12 pb-24"
        >
            <header className="space-y-4">
                <div className="text-cyan-400 text-xs font-extrabold uppercase tracking-[0.3em] flex items-center gap-3">
                    <span className="w-12 h-[2px] bg-cyan-500"></span>
                    Biblioteca Digital
                </div>
                <h2 className="text-4xl md:text-5xl font-serif text-white italic">Mis Materiales</h2>
                <p className="text-zinc-400 text-lg">Accede a tus guías, bonos y protocolos avanzados desde aquí.</p>
            </header>

            <section className="space-y-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <ModuleCard 
                        to="/protocolo-principal" 
                        icon={Activity} 
                        title="La Onda de Claridad" 
                        desc="Sesión Principal de 12 minutos (Escucha Diaria)" 
                        highlight 
                    />

                    <ModuleCard 
                        to="/bonus-1" 
                        icon={Brain} 
                        title="Guardián de Memoria" 
                        desc="Técnica de 1 minuto para lucidez" 
                    />
                    <ModuleCard 
                        to="/bonus-2" 
                        icon={Salad} 
                        title="Guía de Supermercado" 
                        desc="Nutrientes críticos para tu cerebro" 
                    />
                    <ModuleCard 
                        to="/bonus-3" 
                        icon={Flame} 
                        title="Botón de Energía" 
                        desc="Activa tu vitalidad matutina" 
                    />
                    <ModuleCard 
                        to="/acelerador-binaural" 
                        icon={AudioLines} 
                        title="Acelerador Neuro Binaural" 
                        desc="Escudo de ruido rosa para dormir" 
                    />
                    <ModuleCard 
                        to="/sonido-fantasma" 
                        icon={LifeBuoy} 
                        title="Soporte: Sonido Fantasma" 
                        desc="Botón de pánico para crisis" 
                    />
                    <ModuleCard 
                        to="/5-superalimentos" 
                        icon={Salad} 
                        title="5 Superalimentos" 
                        desc="Ingredientes contra la inflamación" 
                    />
                    <ModuleCard 
                        to="/cerebro-blindado" 
                        icon={Brain} 
                        title="Cerebro Blindado" 
                        desc="Plan de protección neuronal" 
                    />
                    <ModuleCard 
                        to="/regalo-secreto" 
                        icon={Gift} 
                        title="Regalo Secreto" 
                        desc="Bono especial exclusivo" 
                    />
                </div>
            </section>
        </motion.div>
    );
}

// --- LAYOUT --- //

function DashboardLayout({ children }) {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();

    const navItems = [
        { path: '/dashboard', icon: LayoutDashboard, label: 'Inicio' },
        { path: '/protocolo-principal', icon: Activity, label: 'La Onda de Claridad' },
        { path: '/materiales', icon: Search, label: 'Materiales' },
        { path: '/cuenta', icon: User, label: 'Mi Cuenta' },
    ];

    // Close mobile menu on navigate
    useEffect(() => {
        setMobileMenuOpen(false);
    }, [location.pathname]);

    return (
        <div className="flex min-h-screen bg-[#0A0E1A] text-zinc-300 relative overflow-hidden">
            
            {/* Desktop Sidebar Navigation */}
            <aside className={`fixed inset-y-0 left-0 z-40 w-72 bg-[#121214]/80 backdrop-blur-2xl border-r border-white/5 shadow-[5px_0_30px_rgba(0,0,0,0.5)] transform transition-transform duration-400 ease-in-out lg:translate-x-0 lg:static lg:flex-shrink-0 ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="h-full flex flex-col">

                    {/* Sidebar Logo */}
                    <div className="flex items-center justify-center py-10 border-b border-white/5 px-4 text-center">
                        <Activity className="w-10 h-10 text-cyan-400 mr-3 shrink-0" />
                        <span className="font-serif tracking-tight text-white uppercase text-sm leading-tight">
                            Onda de la <span className="font-bold text-cyan-400">Claridad</span>
                        </span>
                    </div>

                    {/* Navigation Links */}
                    <nav className="flex-1 py-10 px-6 space-y-2 overflow-y-auto custom-scrollbar">
                        {navItems.map((item) => {
                            const isActive = location.pathname === item.path || (item.path === '/dashboard' && location.pathname === '/');
                            return (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    className={`relative flex items-center px-5 py-4 text-sm font-medium rounded-2xl transition-all duration-300 group ${isActive
                                        ? 'text-[#06B6D4] bg-[#06B6D4]/10 shadow-[inset_1px_0_0_0_#06B6D4]'
                                        : 'text-zinc-500 hover:text-white hover:bg-white/5'
                                        }`}
                                >
                                    <item.icon className={`w-5 h-5 mr-4 flex-shrink-0 transition-transform duration-300 ${isActive ? 'scale-110 text-[#06B6D4]' : 'group-hover:scale-110 text-zinc-600'}`} />
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 min-w-0 flex flex-col relative z-10 lg:h-screen lg:overflow-y-auto">
                <div className="flex-1 p-6 sm:p-10 md:p-16 max-w-5xl mx-auto w-full pb-32 lg:pb-16">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={location.pathname}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                        >
                            {children}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </main>

            {/* Bottom Navigation for Mobile */}
            <BottomNav onMenuClick={() => setMobileMenuOpen(true)} />

            {/* Mobile Menu Backdrop */}
            {mobileMenuOpen && (
                <div
                    className="lg:hidden fixed inset-0 bg-black/60 z-30 backdrop-blur-sm"
                    onClick={() => setMobileMenuOpen(false)}
                />
            )}
        </div>
    );
}

// --- DASHBOARD PAGES --- //

function CustomAudioPlayer({ src, title, customDuration }) {
    const audioRef = useRef(null);
    const [isPlaying, setIsPlaying] = useState(false);
    const [progress, setProgress] = useState(0);
    const [currentTime, setCurrentTime] = useState('0:00');
    const [duration, setDuration] = useState('0:00');
    const [phase, setPhase] = useState('Iniciando sesión...');

    const formatTime = (timeInSeconds) => {
        if (isNaN(timeInSeconds)) return '0:00';
        const minutes = Math.floor(timeInSeconds / 60);
        const seconds = Math.floor(timeInSeconds % 60);
        return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
    };

    const togglePlay = () => {
        if (isPlaying) {
            audioRef.current.pause();
            setIsPlaying(false);
        } else {
            const playPromise = audioRef.current.play();
            if (playPromise !== undefined) {
                playPromise.then(() => {
                    setIsPlaying(true);
                }).catch(error => {
                    console.error("Playback failed:", error);
                    setIsPlaying(false);
                });
            } else {
                setIsPlaying(true);
            }
        }
    };

    const handleTimeUpdate = () => {
        if (audioRef.current) {
            const current = audioRef.current.currentTime;
            const total = audioRef.current.duration;
            const currentProgress = (current / total) * 100 || 0;
            setProgress(currentProgress);
            setCurrentTime(formatTime(current));

            // Logic for "Phases" – makes it feel more medical/scientific
            if (currentProgress < 30) setPhase('Fase 1: Calibración Neural');
            else if (currentProgress < 70) setPhase('Fase 2: Estimulação de Ondas Gamma');
            else setPhase('Fase 3: Consolidación de Claridad');
        }
    };

    const handleLoadedMetadata = () => {
        if (audioRef.current) {
            setDuration(customDuration || formatTime(audioRef.current.duration));
        }
    };

    const handleProgressChange = (e) => {
        const newTime = (e.target.value / 100) * audioRef.current.duration;
        audioRef.current.currentTime = newTime;
        setProgress(e.target.value);
    };

    const markAsComplete = (id) => {
        const completed = JSON.parse(localStorage.getItem('completed_modules') || '[]');
        if (!completed.includes(id)) {
            completed.push(id);
            localStorage.setItem('completed_modules', JSON.stringify(completed));
            
            if (id === 'protocolo-principal' || id === 'onda-de-claridad') {
                const days = JSON.parse(localStorage.getItem('days_listened') || '[]');
                const today = new Date().toDateString();
                const lastDay = localStorage.getItem('last_day_listened');
                
                if (lastDay !== today) {
                    days.push(days.length + 1);
                    localStorage.setItem('days_listened', JSON.stringify(days));
                    localStorage.setItem('last_day_listened', today);
                }
            }
            window.dispatchEvent(new Event('storage'));
        }
    };

    return (
        <div className="min-h-[80vh] flex flex-col animate-in fade-in duration-1000 pb-20">
            {/* Immersive Neural Background */}
            <div className="flex-1 relative flex flex-col items-center justify-center pt-8 pb-12">
                <div className="absolute inset-0 z-0 pointer-events-none">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-cyan-500/5 rounded-full blur-[150px]"></div>
                    {isPlaying && (
                        <motion.div 
                            animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
                            transition={{ duration: 4, repeat: Infinity }}
                            className="absolute inset-0 bg-gradient-radial from-cyan-500/10 to-transparent"
                        />
                    )}
                </div>

                {/* Main Visual Unit */}
                <div className="relative z-10 w-full max-w-sm px-6">
                    <div className={`aspect-square rounded-full border-2 transition-all duration-1000 flex items-center justify-center relative ${isPlaying ? 'border-cyan-400/40' : 'border-white/5'}`}>
                        {/* Rotating Rings */}
                        {isPlaying && (
                            <>
                                <motion.div animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} className="absolute inset-0 border-t border-cyan-500/20 rounded-full"></motion.div>
                                <motion.div animate={{ rotate: -360 }} transition={{ duration: 15, repeat: Infinity, ease: "linear" }} className="absolute inset-4 border-b border-cyan-500/10 rounded-full"></motion.div>
                            </>
                        )}
                        
                        <div className="flex flex-col items-center">
                            <motion.div 
                                animate={isPlaying ? { scale: [1, 1.05, 1], rotate: [0, 2, -2, 0] } : {}}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="mb-6"
                            >
                                <Activity className={`w-32 h-32 ${isPlaying ? 'text-cyan-400 drop-shadow-[0_0_40px_rgba(6,182,212,0.6)]' : 'text-zinc-700'}`} strokeWidth={1.5} />
                            </motion.div>
                            <h2 className="text-3xl font-serif font-bold text-white text-center px-4 leading-tight">{title}</h2>
                            <p className="mt-4 text-cyan-400 font-bold tracking-[0.2em] uppercase text-[10px] animate-pulse">
                                {isPlaying ? phase : 'Presiona play para iniciar'}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Modern Waveform Slider */}
                <div className="w-full max-w-sm px-10 mt-16 z-10">
                    <div className="flex justify-between text-[11px] font-black text-zinc-500 mb-4 px-1 uppercase tracking-widest">
                        <span>{currentTime}</span>
                        <span>{duration}</span>
                    </div>
                    
                    <div className="relative group">
                        {/* Decorative Waveform Mock */}
                        <div className="flex items-center gap-0.5 justify-between h-4 mb-4 opacity-20 group-hover:opacity-40 transition-opacity">
                            {Array.from({ length: 40 }).map((_, i) => (
                                <motion.div 
                                    key={i}
                                    animate={isPlaying ? { height: [4, Math.random() * 16 + 4, 4] } : { height: 4 }}
                                    transition={{ duration: 1, repeat: Infinity, delay: i * 0.05 }}
                                    className={`w-1 rounded-full ${i/40 < progress/100 ? 'bg-cyan-500' : 'bg-white'}`}
                                />
                            ))}
                        </div>

                        <div className="relative h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                            <div 
                                className="absolute h-full bg-cyan-400 border-r-2 border-white shadow-[0_0_15px_rgba(6,182,212,0.8)]"
                                style={{ width: `${progress}%` }}
                            />
                        </div>
                        <input
                            type="range"
                            min="0"
                            max="100"
                            step="0.1"
                            value={progress}
                            onChange={handleProgressChange}
                            className="absolute -top-4 left-0 w-full h-10 opacity-0 cursor-pointer z-20"
                        />
                    </div>
                </div>

                {/* Controls Area */}
                <div className="flex items-center justify-center gap-14 mt-16 z-10">
                    <button className="text-zinc-500 hover:text-white transition-colors active:scale-90">
                        <ArrowLeft className="w-8 h-8" />
                    </button>
                    
                    <button 
                        onClick={togglePlay}
                        className="w-28 h-28 rounded-full bg-white flex items-center justify-center shadow-[0_15px_40px_rgba(255,255,255,0.15)] active:scale-95 hover:scale-105 transition-all group overflow-hidden relative"
                    >
                        <div className="absolute inset-0 bg-cyan-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                        {isPlaying ? (
                            <Pause className="w-12 h-12 text-black relative z-10 fill-current" />
                        ) : (
                            <Play className="w-12 h-12 text-black relative z-10 fill-current translate-x-1" />
                        )}
                    </button>

                    <button className="text-zinc-500 hover:text-white transition-colors active:scale-90">
                        <ExternalLink className="w-8 h-8" />
                    </button>
                </div>
            </div>

            {/* Medical Context & Tips Card */}
            <div className="px-6 mt-10">
                <div className="bg-[#122438]/40 border border-white/5 rounded-[2.5rem] p-10 space-y-8 backdrop-blur-md">
                    <div className="flex items-center gap-6 pb-6 border-b border-white/5">
                        <div className="bg-cyan-500/10 p-4 rounded-2xl">
                            <Brain className="w-8 h-8 text-cyan-400" />
                        </div>
                        <div>
                            <h4 className="text-white font-bold text-xl">¿Qué está pasando ahora?</h4>
                            <p className="text-zinc-400 text-sm">Tu cerebro está sincronizando sus ondas con la frecuencia estimulante.</p>
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="flex items-start gap-4">
                            <CheckCircle2 className="w-6 h-6 text-cyan-500 shrink-0 mt-1" />
                            <div>
                                <h5 className="text-white font-bold text-base mb-1">Manten el volumen medio</h5>
                                <p className="text-zinc-500 text-sm">No es necesario que esté alto para ser efectivo.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <CheckCircle2 className="w-6 h-6 text-cyan-500 shrink-0 mt-1" />
                            <div>
                                <h5 className="text-white font-bold text-base mb-1">Evita distracciones</h5>
                                <p className="text-zinc-500 text-sm">Cierra los ojos para que tu cerebro se enfoque en el audio.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <audio
                ref={audioRef}
                src="/onda_claridad.mp3"
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
                onEnded={() => markAsComplete('protocolo-principal')}
            />
        </div>
    );
}


function VideoBienvenida() {
    return (
        <div className="space-y-10 animate-in fade-in duration-700">
            <header className="space-y-4">
                <div className="text-cyan-400 text-xs font-extrabold uppercase tracking-[0.3em] flex items-center gap-3">
                    <span className="w-12 h-[2px] bg-cyan-500"></span>
                    Instrucciones Médicas
                </div>
                <h2 className="text-4xl md:text-5xl font-serif text-white italic">Protocolo de Inicio</h2>
            </header>

            <div className="aspect-video bg-black rounded-[3rem] border border-white/5 overflow-hidden shadow-2xl relative group">
                <img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-1000" alt="Video cover" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-28 h-28 rounded-full bg-cyan-500 text-black flex items-center justify-center hover:scale-110 transition-transform cursor-pointer shadow-3xl">
                        <Play className="w-12 h-12 fill-current translate-x-1" />
                    </div>
                </div>
                <div className="absolute bottom-0 inset-x-0 p-10 bg-gradient-to-t from-black/90 to-transparent">
                    <h4 className="text-white text-2xl font-bold">Cómo maximizar los resultados de tu terapia sonora</h4>
                </div>
            </div>

            <div className="bg-[#122438]/60 border border-white/5 p-10 rounded-[3rem] space-y-6">
                <h4 className="text-white font-bold text-2xl mb-6">Recomendaciones del Especialista:</h4>
                <ul className="space-y-6">
                    {[
                        "Usa audífonos de buena calidad (evita bocina del celular).",
                        "Escucha en un lugar tranquilo y sin ruido exterior.",
                        "El mejor momento es 20 minutos antes de dormir.",
                        "No interrumpas los 12 minutos de la sesión."
                    ].map((step, i) => (
                        <li key={i} className="flex items-start gap-6 text-zinc-300 text-lg">
                            <div className="w-8 h-8 rounded-full bg-cyan-500 text-black flex items-center justify-center shrink-0 font-black text-sm mt-1">
                                {i+1}
                            </div>
                            <span>{step}</span>
                        </li>
                    ))}
                </ul>
            </div>
            
            <button className="w-full bg-cyan-500 hover:bg-cyan-400 text-black font-black py-6 rounded-3xl text-2xl shadow-2xl transition-all active:scale-95 uppercase tracking-widest">
                LISTO, EMPEZAR TRATAMIENTO
            </button>
        </div>
    );
}


function ProtocoloPrincipal() {
    return (
        <div className="animate-in fade-in duration-500">
            <div className="flex items-center mb-2">
                <Lock className="w-4 h-4 text-[#06B6D4] mr-2" />
                <span className="text-xs uppercase tracking-widest font-semibold text-[#06B6D4]">
                    Acceso exclusivo — No compartir
                </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4 tracking-tight py-1">
                La Onda de la Claridad
                <span className="block text-2xl font-light text-[#06B6D4] mt-2 italic">— Protocolo Completo ✦</span>
            </h1>

            <p className="text-lg text-zinc-300 mb-10 max-w-2xl leading-relaxed">
                Este es tu protocolo de audio. Úsalo una vez al día, preferiblemente antes de dormir. Solo necesitas audífonos y un lugar tranquilo.
            </p>

            {/* Audio Player Container */}
            <CustomAudioPlayer
                src="/protocolo.mp3"
                title="Frecuencia Da Vinci"
                customDuration="7:00"
            />

            {/* Instructions */}
            <div className="bg-[#121214]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-10 shadow-[0_15px_40px_rgba(0,0,0,0.3)] hover:border-white/20 transition-all duration-500">
                <h3 className="text-xl font-medium tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-400 mb-8 border-b border-white/10 pb-4">
                    Instrucciones de Uso
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex items-start">
                        <div className="bg-[#06B6D4]/10 text-[#06B6D4] font-bold w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mr-4 mt-1 border border-[#06B6D4]/30">
                            1
                        </div>
                        <div>
                            <h4 className="font-medium text-white mb-1">Ponte tus audífonos</h4>
                            <p className="text-sm text-zinc-400">El audio debe ser escuchado en estéreo para generar el estímulo correcto.</p>
                        </div>
                    </div>

                    <div className="flex items-start">
                        <div className="bg-[#06B6D4]/10 text-[#06B6D4] font-bold w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mr-4 mt-1 border border-[#06B6D4]/30">
                            2
                        </div>
                        <div>
                            <h4 className="font-medium text-white mb-1">Cierra los ojos</h4>
                            <p className="text-sm text-zinc-400">Elimina las distracciones visuales para enfocar tu corteza auditiva.</p>
                        </div>
                    </div>

                    <div className="flex items-start">
                        <div className="bg-[#06B6D4]/10 text-[#06B6D4] font-bold w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mr-4 mt-1 border border-[#06B6D4]/30">
                            3
                        </div>
                        <div>
                            <h4 className="font-medium text-white mb-1">Presiona play y quédate quieto</h4>
                            <p className="text-sm text-zinc-400">Escucha el audio completo y deja que la frecuencia actúe en tu cerebro.</p>
                        </div>
                    </div>

                    <div className="flex items-start">
                        <div className="bg-[#06B6D4]/10 text-[#06B6D4] font-bold w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mr-4 mt-1 border border-[#06B6D4]/30">
                            4
                        </div>
                        <div>
                            <h4 className="font-medium text-white mb-1">Repite cada noche</h4>
                            <p className="text-sm text-zinc-400">La consistencia es clave. Repite este protocolo todos los días antes de dormir.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function Bonus1Screen() {
    return (
        <div className="animate-in fade-in duration-500 space-y-8">
            <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-[#06B6D4] text-[10px] font-bold uppercase tracking-[0.2em]">
                    <span className="w-8 h-[1px] bg-[#06B6D4]"></span>
                    Protocolo de Lucidez
                </div>
                <h1 className="text-4xl font-serif font-bold text-white tracking-tight py-1">Guardián de Memoria</h1>
                <p className="text-zinc-400 text-lg font-light max-w-2xl">Resumen de las técnicas sonoras y ejercicios cognitivos para una claridad mental inmediata.</p>
            </div>

            <GammaViewer 
                src="https://gamma.app/embed/adxtef917mqf7aq" 
                title="Guardián de Memoria" 
            />
        </div>
    );
}

function Bonus2Screen() {
    return (
        <div className="animate-in fade-in duration-500 space-y-8">
            <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-[#06B6D4] text-[10px] font-bold uppercase tracking-[0.2em]">
                    <span className="w-8 h-[1px] bg-[#06B6D4]"></span>
                    Nutrición Cerebral
                </div>
                <h1 className="text-4xl font-serif font-bold text-white tracking-tight py-1">Guía de Supermercado</h1>
                <p className="text-zinc-400 text-lg font-light max-w-2xl">Los nutrientes críticos para tu regeneración neural y los alimentos que debes priorizar.</p>
            </div>

            <GammaViewer 
                src="https://gamma.app/embed/to538r5uyqu6nhv" 
                title="Guía de Supermercado" 
            />
        </div>
    );
}

function Bonus3Screen() {
    return (
        <div className="animate-in fade-in duration-500 space-y-8">
            <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-[#06B6D4] text-[10px] font-bold uppercase tracking-[0.2em]">
                    <span className="w-8 h-[1px] bg-[#06B6D4]"></span>
                    Vitalidad Matutina
                </div>
                <h1 className="text-4xl font-serif font-bold text-white tracking-tight py-1">Botón de Energía</h1>
                <p className="text-zinc-400 text-lg font-light max-w-2xl">Activa tu potencial biológico al despertar con este protocolo de activación energética.</p>
            </div>

            <GammaViewer 
                src="https://gamma.app/embed/nv0jla4wj78h17v" 
                title="Botón de Energía" 
            />
        </div>
    );
}

function BonusSuperalimentosScreen() {
    return (
        <div className="animate-in fade-in duration-500 space-y-8">
            <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-[#06B6D4] text-[10px] font-bold uppercase tracking-[0.2em]">
                    <span className="w-8 h-[1px] bg-[#06B6D4]"></span>
                    Nutrición Avanzada
                </div>
                <h1 className="text-4xl font-serif font-bold text-white tracking-tight py-1">5 Superalimentos</h1>
                <p className="text-zinc-400 text-lg font-light max-w-2xl">Descubre qué ingredientes simples de tu cocina apagan la inflamación celular directamente desde tu estómago.</p>
            </div>

            <GammaViewer 
                src="https://gamma.app/embed/to538r5uyqu6nhv" 
                title="5 Superalimentos" 
            />
        </div>
    );
}

function BonusCerebroBlindadoScreen() {
    return (
        <div className="animate-in fade-in duration-500 space-y-8">
            <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-[#06B6D4] text-[10px] font-bold uppercase tracking-[0.2em]">
                    <span className="w-8 h-[1px] bg-[#06B6D4]"></span>
                    Protección Neuronal
                </div>
                <h1 className="text-4xl font-serif font-bold text-white tracking-tight py-1">El Plan del Cerebro Blindado</h1>
                <p className="text-zinc-400 text-lg font-light max-w-2xl">Pasos pasivos para blindar tu red neuronal y prevenir el desarrollo de enfermedades degenerativas.</p>
            </div>

            <GammaViewer 
                src="https://gamma.app/embed/adxtef917mqf7aq" 
                title="El Plan del Cerebro Blindado" 
            />
        </div>
    );
}

function BonusRegaloSecretoScreen() {
    return (
        <div className="animate-in fade-in duration-500 space-y-8">
            <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-[#06B6D4] text-[10px] font-bold uppercase tracking-[0.2em]">
                    <span className="w-8 h-[1px] bg-[#06B6D4]"></span>
                    Bono Exclusivo
                </div>
                <h1 className="text-4xl font-serif font-bold text-white tracking-tight py-1">Regalo Secreto</h1>
                <p className="text-zinc-400 text-lg font-light max-w-2xl">Un material especial diseñado para elevar tu energía diaria a niveles sorprendentes.</p>
            </div>

            <GammaViewer 
                src="https://gamma.app/embed/nv0jla4wj78h17v" 
                title="Regalo Secreto" 
            />
        </div>
    );
}


// --- REUSABLE GAMMA EMBED VIEWER ---
function GammaViewer({ src, title }) {
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [showControls, setShowControls] = useState(true);
    const containerRef = useRef(null);
    const timeoutRef = useRef(null);
    const navigate = useNavigate();

    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            containerRef.current?.requestFullscreen?.();
            setIsFullscreen(true);
        } else {
            document.exitFullscreen?.();
            setIsFullscreen(false);
        }
    };

    useEffect(() => {
        const handler = () => {
            setIsFullscreen(!!document.fullscreenElement);
        };
        document.addEventListener('fullscreenchange', handler);
        return () => document.removeEventListener('fullscreenchange', handler);
    }, []);

    useEffect(() => {
        const resetTimer = () => {
            setShowControls(true);
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            timeoutRef.current = setTimeout(() => setShowControls(false), 3000);
        };

        const container = containerRef.current;
        if (container) {
            container.addEventListener('mousemove', resetTimer);
            container.addEventListener('touchstart', resetTimer, { passive: true });
            container.addEventListener('mouseleave', () => setShowControls(false));
        }

        resetTimer();

        return () => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            if (container) {
                container.removeEventListener('mousemove', resetTimer);
                container.removeEventListener('touchstart', resetTimer);
                container.removeEventListener('mouseleave', () => setShowControls(false));
            }
        };
    }, []);

    const id = title.toLowerCase().replace(/\s+/g, '-');
    const isCompleted = JSON.parse(localStorage.getItem('completed_modules') || '[]').includes(id);

    const handleMarkComplete = () => {
        markAsComplete(id);
        navigate('/materiales');
    };

    return (
        <div className="flex flex-col gap-6 w-full">
            <div
                ref={containerRef}
                className={`relative w-full overflow-hidden border border-white/10 bg-[#0A0E1A] shadow-[0_30px_100px_rgba(0,0,0,0.5)] group transition-all duration-700 ${isFullscreen ? 'rounded-0' : 'rounded-[2.5rem]'}`}
                style={{
                    height: isFullscreen ? '100vh' : 'calc(100vh - 350px)',
                    minHeight: isFullscreen ? '100vh' : '600px',
                }}
            >
                {/* Loading Skeleton */}
                {isLoading && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0A192F] z-10 transition-opacity duration-700">
                        <div className="relative">
                            <div className="w-16 h-16 border-2 border-[#06B6D4]/10 rounded-full"></div>
                            <div className="absolute inset-0 w-16 h-16 border-2 border-[#06B6D4] border-t-transparent rounded-full animate-spin"></div>
                            <Activity className="absolute inset-0 m-auto w-6 h-6 text-[#06B6D4] animate-pulse" />
                        </div>
                        <p className="mt-6 text-zinc-500 text-[10px] font-bold uppercase tracking-[0.3em] animate-pulse">Optimizando UX...</p>
                    </div>
                )}

                {/* Status Bar */}
                <div className={`absolute top-0 inset-x-0 z-30 flex items-center justify-between px-8 py-6 bg-gradient-to-b from-black/90 to-transparent transition-all duration-500 ${showControls || !isFullscreen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}>
                    <div className="flex items-center gap-4">
                        <button onClick={() => navigate('/materiales')} className="p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-colors pointer-events-auto border border-white/5">
                            <ArrowLeft className="w-5 h-5 text-white" />
                        </button>
                        <div className="h-8 w-[1px] bg-white/10"></div>
                        <span className="text-sm font-medium text-white tracking-wide">{title}</span>
                    </div>
                    
                    <button
                        onClick={toggleFullscreen}
                        className="p-3 bg-white/5 hover:bg-[#06B6D4] hover:text-black rounded-xl transition-all pointer-events-auto border border-white/5 active:scale-90"
                    >
                        {isFullscreen ? <Minimize className="w-5 h-5" /> : <Maximize className="w-5 h-5" />}
                    </button>
                </div>

                <iframe
                    src={src}
                    className="w-full h-full border-none relative z-10"
                    allow="fullscreen"
                    title={title}
                    onLoad={() => setIsLoading(false)}
                />

                {/* Decorative Elements */}
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#06B6D4]/30 to-transparent z-20"></div>
            </div>

            <div className="flex justify-center">
                <button 
                    onClick={handleMarkComplete}
                    className={`flex items-center gap-3 px-10 py-5 rounded-2xl font-black uppercase tracking-[0.2em] transition-all active:scale-95 shadow-2xl ${isCompleted ? 'bg-zinc-800 text-zinc-500 cursor-default' : 'bg-[#06B6D4] hover:bg-white text-black'}`}
                >
                    {isCompleted ? (
                        <><CheckCircle2 className="w-6 h-6" /> Módulo Completado</>
                    ) : (
                        <><CheckCircle2 className="w-6 h-6" /> Finalizar Lectura</>
                    )}
                </button>
            </div>
        </div>
    );
}

function ProfileScreen() {
    const { user, logout } = React.useContext(AuthContext);

    return (
        <div className="animate-in fade-in duration-700 max-w-lg mx-auto mt-10">
            <div className="bg-[#121214]/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8 sm:p-10 text-center shadow-[0_20px_50px_rgba(0,0,0,0.4)] relative overflow-hidden">
                {/* Decorative glow */}
                <div className="absolute top-[-20%] right-[-20%] w-[50%] h-[50%] bg-[#06B6D4] opacity-[0.05] rounded-full blur-3xl pointer-events-none"></div>

                <div className="w-24 h-24 bg-gradient-to-br from-[#27272a] to-[#121214] rounded-full flex items-center justify-center mx-auto mb-6 border border-white/10 shadow-[0_0_20px_rgba(201,168,76,0.15)] relative z-10">
                    <User className="w-10 h-10 text-[#06B6D4]" />
                </div>

                <h2 className="text-2xl font-semibold text-white mb-1">Tu Perfil</h2>
                <p className="text-zinc-400 mb-8 pb-8 border-b border-zinc-800">
                    Identificado como: <span className="text-white font-medium ml-1">{user?.email}</span>
                </p>

                <button
                    onClick={logout}
                    className="w-full flex items-center justify-center py-3 px-4 border border-zinc-700 hover:border-zinc-500 text-white rounded-lg transition-colors mb-6"
                >
                    <LogOut className="w-5 h-5 mr-3" />
                    Cerrar sesión
                </button>

                <div className="text-sm text-zinc-500 bg-[#0A0E1A] p-4 rounded-lg flex items-start">
                    <AlertCircle className="w-5 h-5 mr-3 text-zinc-600 flex-shrink-0" />
                    <p className="text-left font-inter">
                        ¿Tienes alguna pregunta o necesitas asistencia táctica? Escríbenos a{' '}
                        <a href={`mailto:${SUPPORT_EMAIL}`} className="text-[#06B6D4] hover:underline">
                            {SUPPORT_EMAIL}
                        </a>
                    </p>
                </div>
            </div>
        </div>
    );
}


// --- ROUTES & WRAPPERS --- //

// Protected Route Wrapper
const ProtectedRoute = ({ children }) => {
    const { user } = React.useContext(AuthContext);
    if (!user) {
        return <Navigate to="/login" replace />;
    }
    return (
        <>
            <PWAOnboarding />
            <DashboardLayout>{children}</DashboardLayout>
        </>
    );
};

function App() {
    const [showSplash, setShowSplash] = useState(() => {
        return !sessionStorage.getItem('splash_shown');
    });

    const handleSplashComplete = () => {
        setShowSplash(false);
        sessionStorage.setItem('splash_shown', 'true');
    };

    return (
        <CombinedProviders>
            <AnimatePresence>
                {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
            </AnimatePresence>
            
            <BrowserRouter>
                <Routes>
                    <Route
                        path="/login"
                        element={
                            <AuthContext.Consumer>
                                {({ user }) => (user ? <Navigate to="/dashboard" replace /> : <LoginScreen />)}
                            </AuthContext.Consumer>
                        }
                    />

                    <Route path="/" element={<ProtectedRoute><HomeScreen /></ProtectedRoute>} />
                    <Route path="/dashboard" element={<ProtectedRoute><HomeScreen /></ProtectedRoute>} />
                    <Route path="/materiales" element={<ProtectedRoute><MaterialesScreen /></ProtectedRoute>} />

                    <Route path="/protocolo-principal" element={<ProtectedRoute><CustomAudioPlayer title="La Onda de Claridad" src="/onda_claridad.mp3" customDuration="12:00" /></ProtectedRoute>} />
                    
                    <Route path="/bonus-1" element={<ProtectedRoute><Bonus1Screen /></ProtectedRoute>} />
                    <Route path="/bonus-2" element={<ProtectedRoute><Bonus2Screen /></ProtectedRoute>} />
                    <Route path="/bonus-3" element={<ProtectedRoute><Bonus3Screen /></ProtectedRoute>} />
                    
                    <Route path="/acelerador-binaural" element={<ProtectedRoute><CustomAudioPlayer title="Acelerador Neuro Binaural" src="/onda_claridad.mp3" customDuration="60:00" /></ProtectedRoute>} />
                    <Route path="/sonido-fantasma" element={<ProtectedRoute><CustomAudioPlayer title="Soporte: Sonido Fantasma" src="/onda_claridad.mp3" customDuration="05:00" /></ProtectedRoute>} />
                    <Route path="/5-superalimentos" element={<ProtectedRoute><BonusSuperalimentosScreen /></ProtectedRoute>} />
                    <Route path="/cerebro-blindado" element={<ProtectedRoute><BonusCerebroBlindadoScreen /></ProtectedRoute>} />
                    <Route path="/regalo-secreto" element={<ProtectedRoute><BonusRegaloSecretoScreen /></ProtectedRoute>} />

                    <Route path="/cuenta" element={<ProtectedRoute><ProfileScreen /></ProtectedRoute>} />

                    <Route path="*" element={<Navigate to="/dashboard" replace />} />
                </Routes>
            </BrowserRouter>
        </CombinedProviders>
    );
}

export default App;

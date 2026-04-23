import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronRight, Info, Droplets, Scissors, Sparkles, MessageCircle } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { HIJAB_STYLES, FABRIC_CARE, StyleCategory } from './constants';
import { GoogleGenAI } from "@google/genai";
import ReactMarkdown from 'react-markdown';

// AI Stylist Component
const AIAssistant = () => {
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const askStylist = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setError('');
    try {
      // Use any to bypass strict type check for the SDK initialization in this environment
      const genAI = new GoogleGenAI(process.env.GEMINI_API_KEY as any);
      const model = (genAI as any).getGenerativeModel({ model: "gemini-1.5-flash" });
      const prompt = `You are a professional hijab stylist and fabric care expert. Answer the following question concisely and gracefully: ${input}`;
      const result = await model.generateContent(prompt);
      setResponse(result.response.text());
    } catch (err) {
      console.error(err);
      setError('I could not reach the stylist at the moment. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-8 shadow-sm border border-stone-100 mb-20" id="stylist">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-stone-900 p-2 rounded-full text-white">
          <MessageCircle size={20} />
        </div>
        <h2 className="text-2xl font-serif">AI Hijab Stylist</h2>
      </div>
      <p className="text-stone-600 mb-6">
        Ask our virtual stylist for advice on color matching, occasion-specific wraps, or fabric emergencies.
      </p>
      <div className="space-y-4">
        <div className="flex gap-2">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g. What hijab goes best with an emerald dress?"
            className="flex-1 px-4 py-3 rounded-xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-stone-900 transition-all font-sans"
            onKeyDown={(e) => e.key === 'Enter' && askStylist()}
          />
          <button 
            onClick={askStylist}
            disabled={loading}
            className="bg-stone-900 text-white px-6 py-3 rounded-xl hover:bg-stone-800 transition-all disabled:opacity-50 font-medium font-sans"
          >
            {loading ? 'Consulting...' : 'Ask'}
          </button>
        </div>
        
        {error && <p className="text-red-500 text-sm">{error}</p>}
        
        {response && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-stone-50 p-6 rounded-2xl border border-stone-100"
          >
            <div className="markdown-body text-stone-700 leading-relaxed font-sans">
              <ReactMarkdown>{response}</ReactMarkdown>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default function App() {
  const [selectedStyle, setSelectedStyle] = useState<StyleCategory | null>(null);
  const [activeTab, setActiveTab] = useState('styles');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen selection:bg-stone-900 selection:text-white">
      {/* Navigation */}
      <nav className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300 font-sans px-6 py-4",
        isScrolled ? "bg-white/80 backdrop-blur-md shadow-sm" : "bg-transparent"
      )}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-stone-900 rounded-full flex items-center justify-center text-white font-serif text-lg">M</div>
            <span className="font-serif text-xl tracking-tight">Markaz Hijab</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-wider">
            <a href="#styles" className="hover:text-stone-500 transition-colors">Styles</a>
            <a href="#care" className="hover:text-stone-500 transition-colors">Fabric Care</a>
            <a href="#stylist" className="hover:text-stone-500 transition-colors">AI Stylist</a>
            <button className="bg-stone-900 text-white px-5 py-2 rounded-full hover:bg-stone-800 transition-all">Explore</button>
          </div>
          <button className="md:hidden"><Menu size={24} /></button>
        </div>
      </nav>

      <main className="pt-24 pb-20">
        {/* Banner Section */}
        <section className="px-6 mb-20">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-stone-500 font-medium uppercase tracking-[0.2em] text-xs mb-4 block">The Art of Modesty</span>
              <h1 className="text-6xl md:text-8xl font-serif mb-8 leading-[0.9] tracking-tighter">
                Elegance in <br /><span className="italic text-stone-400">every fold.</span>
              </h1>
              <p className="text-lg text-stone-600 mb-10 max-w-md leading-relaxed font-sans">
                Discover the perfect blend of tradition and modernity. From intricate styling guides to dedicated fabric care, we help you shine with confidence.
              </p>
              <div className="flex gap-4">
                <a href="#styles" className="bg-stone-900 text-white px-8 py-4 rounded-full font-sans font-medium hover:bg-stone-800 transition-all">View Styles</a>
                <a href="#care" className="border border-stone-200 px-8 py-4 rounded-full font-sans font-medium hover:bg-stone-100 transition-all">Care Guide</a>
              </div>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="relative aspect-[4/5] rounded-[2rem] overflow-hidden group shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1598463065730-adb3a49f73fa?q=80&w=1200&auto=format&fit=crop" 
                alt="Elegant Hijab Model" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          </div>
        </section>

        {/* Style Categories Section */}
        <section id="styles" className="px-6 mb-32">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
              <div>
                <h2 className="text-4xl font-serif mb-4">Styling Techniques</h2>
                <p className="text-stone-500 max-w-sm">Master the art of the drape with our curated style collections for every occasion.</p>
              </div>
              <div className="flex gap-2">
                {['All', 'Daily', 'Formal', 'Wedding'].map((cat) => (
                  <button key={cat} className="px-5 py-2 rounded-full border border-stone-200 text-sm font-sans hover:bg-stone-900 hover:text-white transition-all">
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {HIJAB_STYLES.map((style, idx) => (
                <motion.div 
                  key={style.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="group cursor-pointer"
                  onClick={() => setSelectedStyle(style)}
                >
                  <div className={cn(
                    "aspect-[3/4] rounded-2xl overflow-hidden mb-6 bg-stone-100 relative",
                    "after:absolute after:inset-0 after:bg-stone-900/10 after:opacity-0 hover:after:opacity-100 after:transition-opacity"
                  )}>
                    <img 
                      src={style.image} 
                      alt={style.name} 
                      className="w-full h-full object-cover grayscale-[0.2] group-hover:scale-110 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute bottom-4 left-4 p-4 bg-white/90 backdrop-blur-sm rounded-xl opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 flex items-center gap-2">
                      <span className="text-xs font-sans font-bold uppercase tracking-wider">Quick Look</span>
                      <ChevronRight size={14} />
                    </div>
                  </div>
                  <h3 className="text-xl font-serif mb-2 group-hover:text-stone-500 transition-colors">{style.name}</h3>
                  <p className="text-sm text-stone-500 line-clamp-2 leading-relaxed">{style.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Fabric Care Section */}
        <section id="care" className="bg-stone-900 text-stone-100 py-32 px-6 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 transform origin-top" />
          <div className="max-w-7xl mx-auto relative z-10 font-sans">
            <div className="grid lg:grid-cols-12 gap-16 items-start">
              <div className="lg:col-span-4">
                <span className="text-stone-400 font-medium uppercase tracking-[0.2em] text-xs mb-4 block">Longevity Secrets</span>
                <h2 className="text-5xl font-serif mb-8 whitespace-pre-line leading-tight">Fabric <br /><span className="italic font-normal">Care Rituals</span></h2>
                <div className="space-y-8">
                  {FABRIC_CARE.map((fabric) => (
                    <motion.div 
                      key={fabric.id}
                      className={cn(
                        "p-6 rounded-2xl border transition-all cursor-pointer",
                        activeTab === fabric.id ? "bg-white text-stone-900 border-white" : "border-white/10 hover:border-white/30"
                      )}
                      onClick={() => setActiveTab(fabric.id)}
                    >
                      <div className="flex items-center gap-4 mb-3">
                        <div className={cn(
                          "w-10 h-10 rounded-full flex items-center justify-center",
                          activeTab === fabric.id ? "bg-stone-900 text-white" : "bg-white/10"
                        )}>
                          {fabric.icon}
                        </div>
                        <h3 className="text-lg font-bold">{fabric.name}</h3>
                      </div>
                      <p className={cn(
                        "text-sm leading-relaxed",
                        activeTab === fabric.id ? "text-stone-600" : "text-stone-400"
                      )}>{fabric.characteristics}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-8 bg-stone-800/50 backdrop-blur-xl p-10 md:p-16 rounded-[3rem] border border-stone-700">
                <AnimatePresence mode="wait">
                  {FABRIC_CARE.map((fabric) => activeTab === fabric.id && (
                    <motion.div 
                      key={fabric.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      className="space-y-12"
                    >
                      <div className="grid md:grid-cols-3 gap-12">
                        <div className="space-y-4">
                          <div className="flex items-center gap-2 text-stone-400">
                            <Droplets size={18} />
                            <span className="text-xs font-bold uppercase tracking-widest">Washing</span>
                          </div>
                          <p className="text-stone-300 leading-relaxed text-sm md:text-base">{fabric.careInstructions.washing}</p>
                        </div>
                        <div className="space-y-4">
                          <div className="flex items-center gap-2 text-stone-400">
                            <Sparkles size={18} />
                            <span className="text-xs font-bold uppercase tracking-widest">Drying</span>
                          </div>
                          <p className="text-stone-300 leading-relaxed text-sm md:text-base">{fabric.careInstructions.drying}</p>
                        </div>
                        <div className="space-y-4">
                          <div className="flex items-center gap-2 text-stone-400">
                            <Scissors size={18} />
                            <span className="text-xs font-bold uppercase tracking-widest">Ironing</span>
                          </div>
                          <p className="text-stone-300 leading-relaxed text-sm md:text-base">{fabric.careInstructions.ironing}</p>
                        </div>
                      </div>
                      <div className="pt-12 border-t border-stone-700 flex flex-wrap gap-4">
                        <div className="flex items-center gap-2 bg-stone-700/50 px-4 py-2 rounded-full text-xs">
                          <Info size={14} className="text-stone-400" />
                          <span>Always check labels</span>
                        </div>
                        <div className="flex items-center gap-2 bg-stone-700/50 px-4 py-2 rounded-full text-xs">
                          <Info size={14} className="text-stone-400" />
                          <span>Avoid bleaching</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* AI Assistant Section */}
        <section className="px-6 py-32 bg-[#faf9f6]">
          <div className="max-w-4xl mx-auto">
            <AIAssistant />
          </div>
        </section>
      </main>

      {/* Style Detail Modal */}
      <AnimatePresence>
        {selectedStyle && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-stone-900/60 backdrop-blur-md"
            onClick={() => setSelectedStyle(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white w-full max-w-4xl rounded-[2.5rem] overflow-hidden shadow-2xl grid md:grid-cols-2"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="h-96 md:h-full bg-stone-100">
                <img 
                  src={selectedStyle.image} 
                  alt={selectedStyle.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-10 md:p-14 font-sans flex flex-col">
                <div className="flex justify-between items-start mb-8">
                  <h2 className="text-4xl font-serif tracking-tight">{selectedStyle.name}</h2>
                  <button onClick={() => setSelectedStyle(null)} className="p-2 hover:bg-stone-100 rounded-full transition-colors">
                    <X size={24} />
                  </button>
                </div>
                <p className="text-stone-600 mb-10 leading-relaxed italic border-l-2 border-stone-200 pl-4">
                  "{selectedStyle.description}"
                </p>
                <div className="mb-10 flex-1">
                  <h4 className="font-bold text-xs uppercase tracking-widest text-stone-400 mb-6 flex items-center gap-2">
                    <Sparkles size={14} /> Style Secrets
                  </h4>
                  <ul className="space-y-4">
                    {selectedStyle.tips.map((tip, i) => (
                      <li key={i} className="flex items-center gap-3 text-stone-700">
                        <div className="w-6 h-6 rounded-full bg-stone-100 flex items-center justify-center text-[10px] font-bold">0{i+1}</div>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
                <button className="w-full bg-stone-900 text-white py-4 rounded-2xl font-bold hover:bg-stone-800 transition-all">
                  Tutorial Coming Soon
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="px-6 py-12 border-t border-stone-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 font-sans text-stone-400 text-sm">
          <div className="flex items-center gap-4">
            <span className="font-serif text-stone-900 text-lg">Markaz Hijab</span>
            <span>&copy; 2026 Crafted with grace.</span>
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-stone-900 transition-colors">Instagram</a>
            <a href="#" className="hover:text-stone-900 transition-colors">Pinterest</a>
            <a href="#" className="hover:text-stone-900 transition-colors">Privacy Policy</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

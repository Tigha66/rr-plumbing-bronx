"use client";
import { useState, useRef, useEffect } from 'react';
import { MessageCircle, Phone, MapPin, Clock, X, Send, CheckCircle, Mic, MicOff, Volume2, MessageSquare } from 'lucide-react';

export default function Home() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState([{ id: 1, type: 'bot', text: "Hi! I'm your AI assistant. How can I help you today?" }]);
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [showBooking, setShowBooking] = useState(false);
  const [bookingSubmitted, setBookingSubmitted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);
  const services = [
    { icon: "🔧", title: "Emergency Plumbing", description: "24/7 rapid response for all plumbing emergencies", price: "From $99" },
    { icon: "🔥", title: "Heating Services", description: "Furnace repair, installation & maintenance", price: "From $149" },
    { icon: "🚿", title: "Bathroom Plumbing", description: "Full bathroom installations and repairs", price: "From $199" },
    { icon: "💧", title: "Water Heaters", description: "Installation and repair of all water heaters", price: "From $179" },
    { icon: "🔄", title: "Drain Cleaning", description: "Professional drain unclogging services", price: "From $85" },
    { icon: "🔩", title: "Pipe Repair", description: "Leak detection and pipe repairs", price: "From $95" },
  ];
  const areas = ['Bronx', 'Williamsbridge', 'Baychester', 'Eastchester', 'Parkchester', 'Co-op City'];

  const startListening = () => {
    if (!('webkitSpeechRecognition' in window)) return;
    const r = new (window as any).webkitSpeechRecognition();
    r.continuous = false; r.lang = 'en-US';
    r.onstart = () => setIsListening(true);
    r.onend = () => setIsListening(false);
    r.onresult = (e: any) => setInputText(e.results[0][0].transcript);
    recognitionRef.current = r; r.start();
  };
  const speak = (t: string) => { if ('speechSynthesis' in window) { window.speechSynthesis.cancel(); window.speechSynthesis.speak(new SpeechSynthesisUtterance(t)); }};
  const handleSend = () => {
    if (!inputText.trim()) return;
    setMessages(p => [...p, { id: Date.now(), type: 'user', text: inputText }]);
    setTimeout(() => {
      const r = inputText.toLowerCase().includes('emergency') ? "Call us NOW at (718) 654-1222! We're available 24/7!" : "For immediate assistance, call (718) 654-1222 or use our booking form!";
      setMessages(p => [...p, { id: Date.now()+1, type: 'bot', text: r }]); speak(r);
    }, 500);
    setInputText('');
  };
  useEffect(() => { messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  return (
    <div className="min-h-screen bg-white">
      <header className="bg-gradient-to-r from-blue-900 to-sky-700 text-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3"><div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-2xl">🔧</div><div><h1 className="text-xl font-bold">R & R Plumbing & Heating</h1><p className="text-xs text-blue-200">Bronx NY Experts</p></div></div>
          <div className="flex items-center gap-3">
            <a href="https://wa.me/17186541222" className="flex items-center gap-2 bg-green-500 px-4 py-2 rounded-lg"><MessageCircle className="w-4 h-4" /><span className="hidden sm:inline">WhatsApp</span></a>
            <a href="tel:17186541222" className="flex items-center gap-2 bg-white/20 px-4 py-2 rounded-lg"><Phone className="w-4 h-4" /><span className="hidden sm:inline">(718) 654-1222</span></a>
            <button onClick={() => setShowBooking(true)} className="bg-orange-500 px-5 py-2 rounded-lg font-semibold">Book Now</button>
          </div>
        </div>
      </header>
      <section className="relative bg-gradient-to-br from-blue-900 via-sky-700 to-blue-900 text-white py-20">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="inline-flex items-center gap-2 bg-orange-500/20 border border-orange-500/30 px-4 py-1 rounded-full text-orange-300 text-sm mb-6"><Clock className="w-4 h-4" /><span>24/7 Emergency Service</span></div>
          <h2 className="text-4xl lg:text-6xl font-bold mb-6">Bronx's Trusted<br/><span className="text-orange-400">Plumbing Experts</span></h2>
          <p className="text-xl text-blue-100 mb-8 max-w-xl">Fast, reliable plumbing & heating services in the Bronx. Family-owned & operated since 1995. Licensed & insured.</p>
          <div className="flex flex-wrap gap-4">
            <button onClick={() => setShowBooking(true)} className="bg-orange-500 hover:bg-orange-600 px-8 py-4 rounded-xl font-bold text-lg shadow-lg">Get Free Quote</button>
            <a href="tel:17186541222" className="flex items-center gap-3 bg-white/20 hover:bg-white/30 px-8 py-4 rounded-xl font-semibold"><Phone className="w-5 h-5" />Call Now</a>
            <a href="https://wa.me/17186541222" className="flex items-center gap-3 bg-green-500 hover:bg-green-600 px-8 py-4 rounded-xl font-semibold"><MessageCircle className="w-5 h-5" />WhatsApp</a>
          </div>
          <div className="flex items-center gap-6 mt-8 text-sm text-blue-200">
            <div className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-green-400" /><span>Licensed & Insured</span></div>
            <div className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-green-400" /><span>30-Min Response</span></div>
            <div className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-green-400" /><span>Upfront Pricing</span></div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0"><svg viewBox="0 0 1440 120" fill="none"><path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/></svg></div>
      </section>
      <section className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-6">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3"><Volume2 className="w-6 h-6" /><span className="font-semibold">🎤 Try our AI Voice Assistant - Speak your questions!</span></div>
          <a href="https://wa.me/17186541222" target="_blank" rel="noopener noreferrer" className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded-lg font-semibold flex items-center gap-2"><MessageSquare className="w-4 h-4" />Chat on WhatsApp</a>
        </div>
      </section>
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16"><span className="text-orange-500 font-semibold tracking-wide uppercase text-sm">Our Services</span><h3 className="text-3xl lg:text-4xl font-bold text-gray-900 mt-2">Complete Plumbing & Heating Solutions</h3><p className="text-gray-600 mt-4 max-w-2xl mx-auto">From emergency repairs to new installations, our expert team delivers quality workmanship on every job.</p></div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">{services.map((s, i) => (<div key={i} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition border border-gray-100 group"><div className="text-4xl mb-4">{s.icon}</div><h4 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-500 transition">{s.title}</h4><p className="text-gray-600 mb-4 text-sm">{s.description}</p><p className="text-orange-500 font-semibold">{s.price}</p></div>))}</div>
        </div>
      </section>
      <section className="py-20 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div><span className="text-orange-400 font-semibold tracking-wide uppercase text-sm">Why Choose Us</span><h3 className="text-3xl lg:text-4xl font-bold mt-2 mb-6">Bronx's #1 Plumbing Experts</h3><p className="text-blue-100 mb-8">Family-owned and operated since 1995. We're known for reliable service, honest pricing, and quality workmanship. Every job comes with our satisfaction guarantee.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">{["Licensed & Insured", "30-Minute Response", "Upfront Fixed Pricing", "100% Satisfaction", "Free Estimates", "Emergency 24/7"].map((item, i) => (<div key={i} className="flex items-center gap-2"><CheckCircle className="w-5 h-5 text-orange-400 flex-shrink-0" /><span className="text-blue-100">{item}</span></div>))}</div>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-2xl p-8">
              <div className="text-center mb-6"><p className="text-orange-400 font-semibold">Get a Free Quote Today</p><h4 className="text-2xl font-bold mt-2">Call (718) 654-1222</h4></div>
              <form onSubmit={(e) => { e.preventDefault(); setShowBooking(true); }} className="space-y-4">
                <input type="text" placeholder="Your Name" className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/20 text-white placeholder-blue-200 focus:outline-none focus:border-orange-400" />
                <input type="tel" placeholder="Phone Number" className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/20 text-white placeholder-blue-200 focus:outline-none focus:border-orange-400" />
                <input type="text" placeholder="Service Needed" className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/20 text-white placeholder-blue-200 focus:outline-none focus:border-orange-400" />
                <button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 py-3 rounded-lg font-bold transition">Get Free Quote</button>
              </form>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-gradient-to-r from-blue-50 to-orange-50 rounded-2xl p-8 lg:p-12">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div><span className="text-orange-500 font-semibold tracking-wide uppercase text-sm">Our Location</span><h3 className="text-3xl font-bold text-gray-900 mt-2 mb-4">Serving All of Bronx</h3><p className="text-gray-600 mb-6">We provide plumbing services across the Bronx area and surrounding neighborhoods.</p><div className="flex flex-wrap gap-2">{areas.map((area) => (<span key={area} className="bg-white px-3 py-1 rounded-full text-sm text-gray-700 border">{area}</span>))}</div></div>
              <div className="flex items-center justify-center"><div className="flex items-center gap-4"><MapPin className="w-8 h-8 text-orange-500" /><div><p className="text-sm text-gray-500">Our Office</p><p className="font-semibold text-gray-900">3809 Bronx Blvd<br/>Bronx, NY 10466</p></div></div></div>
            </div>
          </div>
        </div>
      </section>
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            <div><div className="flex items-center gap-3 mb-4"><div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center"><span className="text-xl">🔧</span></div><h4 className="text-xl font-bold">R & R Plumbing & Heating</h4></div><p className="text-gray-400 text-sm">Family-owned since 1995. Licensed & insured plumbing experts in Bronx NY.</p></div>
            <div><h5 className="font-bold mb-4">Contact Us</h5><div className="space-y-2 text-gray-400 text-sm"><p className="flex items-center gap-2"><Phone className="w-4 h-4" />(718) 654-1222</p><p className="flex items-center gap-2"><MessageCircle className="w-4 h-4" />WhatsApp: (718) 654-1222</p><p className="flex items-center gap-2"><MapPin className="w-4 h-4" />3809 Bronx Blvd, Bronx, NY</p><p className="flex items-center gap-2"><Clock className="w-4 h-4" />24/7 Emergency Service</p></div></div>
            <div><h5 className="font-bold mb-4">Services</h5><ul className="space-y-2 text-gray-400 text-sm"><li>Emergency Plumbing</li><li>Heating Services</li><li>Bathroom Plumbing</li><li>Water Heaters</li></ul></div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-500 text-sm"><p>© 2024 R & R Plumbing & Heating. All rights reserved. Licensed & Insured.</p></div>
        </div>
      </footer>
      <div className="fixed bottom-6 right-6 z-50">
        {isChatOpen && (<div className="bg-white rounded-2xl shadow-2xl w-80 h-[500px] mb-4 flex flex-col border overflow-hidden">
          <div className="bg-gradient-to-r from-blue-900 to-sky-700 text-white p-4 flex justify-between items-center"><div className="flex items-center gap-2"><MessageCircle className="w-5 h-5" /><span className="font-semibold">AI Assistant</span></div><button onClick={() => setIsChatOpen(false)} className="hover:bg-white/20 p-1 rounded"><X className="w-5 h-5" /></button></div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">{messages.map((m) => (<div key={m.id} className={`flex ${m.type === 'user' ? 'justify-end' : 'justify-start'}`}><div className={`max-w-[80%] p-3 rounded-2xl text-sm ${m.type === 'user' ? 'bg-blue-900 text-white' : 'bg-gray-100 text-gray-800'}`}>{m.text}</div></div>))}<div ref={messagesEndRef} /></div>
          <div className="p-3 border-t flex gap-2">
            <button onClick={isListening ? () => recognitionRef.current?.stop() : startListening} className={`p-2 rounded-lg transition ${isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>{isListening ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}</button>
            <input type="text" value={inputText} onChange={(e) => setInputText(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSend()} placeholder="Type or speak..." className="flex-1 px-3 py-2 border rounded-lg text-sm focus:outline-none focus:border-blue-900" />
            <button onClick={handleSend} className="bg-blue-900 text-white p-2 rounded-lg hover:bg-blue-800 transition"><Send className="w-5 h-5" /></button>
          </div>
        </div>)}
        <button onClick={() => setIsChatOpen(!isChatOpen)} className="bg-gradient-to-r from-blue-900 to-sky-700 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition flex items-center gap-2">{isChatOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}{!isChatOpen && <span className="font-semibold">Chat with AI</span>}</button>
      </div>
      {showBooking && (<div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"><div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto"><div className="p-6"><div className="flex justify-between items-center mb-6"><h3 className="text-2xl font-bold">Book a Service</h3><button onClick={() => { setShowBooking(false); setBookingSubmitted(false); }} className="p-2 hover:bg-gray-100 rounded-lg"><X className="w-5 h-5" /></button></div>{bookingSubmitted ? (<div className="text-center py-8"><div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"><CheckCircle className="w-8 h-8 text-green-500" /></div><h4 className="text-xl font-bold mb-2">Request Received!</h4><p className="text-gray-600 mb-4">We'll contact you within 30 minutes.</p><a href="https://wa.me/17186541222" target="_blank" rel="noopener noreferrer" className="bg-green-500 text-white px-6 py-2 rounded-lg hover:bg-green-600 transition flex items-center justify-center gap-2 mx-auto w-fit"><MessageCircle className="w-5 h-5" />Message on WhatsApp</a></div>) : (<form onSubmit={(e) => { e.preventDefault(); setBookingSubmitted(true); }} className="space-y-4"><div><label className="block text-sm font-medium text-gray-700 mb-1">Your Name</label><input type="text" required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-900" /></div><div><label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label><input type="tel" required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-900" /></div><div><label className="block text-sm font-medium text-gray-700 mb-1">Service Required</label><select required className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-900"><option value="">Select a service...</option><option value="emergency">Emergency Plumbing</option><option value="heating">Heating Services</option><option value="bathroom">Bathroom Plumbing</option><option value="waterheater">Water Heater</option><option value="drain">Drain Cleaning</option><option value="other">Other</option></select></div><div><label className="block text-sm font-medium text-gray-700 mb-1">Message (Optional)</label><textarea rows={3} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-blue-900"></textarea></div><button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg font-bold transition">Submit Request</button></form>)}</div></div></div>)}
    </div>
  );
}

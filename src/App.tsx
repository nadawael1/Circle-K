import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  MapPin, 
  Smartphone, 
  Coffee, 
  Clock, 
  Zap, 
  Tag, 
  ChevronRight, 
  Search, 
  Menu, 
  X, 
  Star,
  Navigation
} from 'lucide-react';

const BRAND_RED = '#E21836';
const BRAND_ORANGE = '#F26822';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 overflow-x-hidden">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-2">
              {/* Circle K Logo Placeholder */}
              <div className="w-12 h-12 bg-[#E21836] rounded-full flex items-center justify-center text-white font-bold text-xl tracking-tighter">
                K
              </div>
              <span className="font-bold text-2xl tracking-tight hidden sm:block text-[#E21836]">Circle K</span>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8 font-medium">
              <a href="#locator" className="text-gray-600 hover:text-[#E21836] transition-colors">Find a Store</a>
              <a href="#promos" className="text-gray-600 hover:text-[#E21836] transition-colors">Offers</a>
              <a href="#food" className="text-gray-600 hover:text-[#E21836] transition-colors">Food & Drink</a>
              <button className="bg-[#E21836] hover:bg-red-700 text-white px-6 py-2.5 rounded-full font-bold transition-all shadow-md hover:shadow-lg flex items-center gap-2">
                <Smartphone className="w-4 h-4" />
                Get the App
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-gray-600 hover:text-gray-900 focus:outline-none p-2"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white border-t border-gray-100 px-4 pt-2 pb-6 space-y-2 shadow-lg absolute w-full"
          >
            <a href="#locator" className="block px-3 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-lg">Find a Store</a>
            <a href="#promos" className="block px-3 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-lg">Offers & Promotions</a>
            <a href="#food" className="block px-3 py-3 text-base font-medium text-gray-700 hover:bg-gray-50 rounded-lg">Food & Drink</a>
            <button className="w-full mt-4 bg-[#E21836] text-white px-6 py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 text-lg">
              <Smartphone className="w-5 h-5" />
              Download the App
            </button>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative bg-white overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-50 to-white z-0" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl"
            >
              <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 leading-[1.1] mb-6">
                Grab & Go in <span className="text-[#E21836]">Seconds.</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Fuel your day faster. Find your nearest Circle K for fresh coffee, snacks, and exclusive app rewards. Your stop, your way.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-[#E21836] hover:bg-red-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2">
                  <MapPin className="w-5 h-5" />
                  Find a Store Near You
                </button>
                <button className="bg-white border-2 border-gray-200 hover:border-gray-300 text-gray-800 px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2">
                  <Smartphone className="w-5 h-5" />
                  Download App
                </button>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="relative hidden lg:block"
            >
              <div className="aspect-square rounded-full bg-red-100 absolute -right-12 -top-12 opacity-50 blur-3xl" />
              <img 
                src="https://images.unsplash.com/photo-1527018601619-a508a2be00cd?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Person getting coffee" 
                className="rounded-3xl shadow-2xl relative z-10 object-cover h-[500px] w-full"
              />
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl z-20 flex items-center gap-4 border border-gray-100">
                <div className="bg-green-100 p-3 rounded-full text-green-600">
                  <Coffee className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-500 font-medium">Freshly Brewed</p>
                  <p className="font-bold text-gray-900">100% Arabica</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Key Benefits Strip */}
      <section className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-gray-800">
            {[
              { icon: Zap, title: "Fast", desc: "In & out in minutes" },
              { icon: MapPin, title: "Nearby", desc: "Thousands of locations" },
              { icon: Tag, title: "Affordable", desc: "Everyday low prices" },
              { icon: Clock, title: "24/7", desc: "Always open for you" }
            ].map((benefit, idx) => (
              <div key={idx} className="flex flex-col items-center text-center px-4">
                <benefit.icon className="w-8 h-8 text-[#E21836] mb-3" />
                <h3 className="font-bold text-lg mb-1">{benefit.title}</h3>
                <p className="text-gray-400 text-sm">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Store Locator (Primary Conversion) */}
      <section id="locator" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Find Your Nearest Circle K</h2>
            <p className="text-gray-600 text-lg">Whether you need fuel, a quick snack, or a fresh coffee, we're just around the corner.</p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden flex flex-col md:flex-row">
            {/* Search Panel */}
            <div className="w-full md:w-1/3 p-6 md:p-8 bg-gray-50 border-r border-gray-100 flex flex-col">
              <div className="relative mb-4">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input 
                  type="text" 
                  placeholder="Enter Zip or City" 
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 focus:border-[#E21836] focus:ring-2 focus:ring-red-100 outline-none transition-all text-lg"
                />
              </div>
              <button className="w-full bg-white border-2 border-gray-200 text-gray-700 py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-gray-50 transition-colors mb-6">
                <Navigation className="w-5 h-5 text-[#E21836]" />
                Use Current Location
              </button>

              <div className="flex-1 overflow-y-auto pr-2 space-y-4">
                {/* Mock Store Results */}
                {[1, 2, 3].map((store) => (
                  <div key={store} className="bg-white p-4 rounded-xl border border-gray-200 hover:border-[#E21836] cursor-pointer transition-colors group">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-gray-900 group-hover:text-[#E21836] transition-colors">Circle K #{store}042</h4>
                      <span className="text-sm font-medium text-gray-500">{0.8 * store} mi</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">123 Main Street<br/>Anytown, USA 12345</p>
                    <div className="flex gap-2">
                      <span className="text-xs font-semibold bg-gray-100 text-gray-600 px-2 py-1 rounded">24/7</span>
                      <span className="text-xs font-semibold bg-gray-100 text-gray-600 px-2 py-1 rounded">Fuel</span>
                      <span className="text-xs font-semibold bg-gray-100 text-gray-600 px-2 py-1 rounded">Coffee</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Map Area */}
            <div className="w-full md:w-2/3 min-h-[400px] bg-gray-200 relative">
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" 
                alt="Map View" 
                className="absolute inset-0 w-full h-full object-cover opacity-60"
              />
              {/* Mock Map Pins */}
              <div className="absolute top-1/3 left-1/3 w-8 h-8 bg-[#E21836] rounded-full border-4 border-white shadow-lg flex items-center justify-center animate-bounce">
                <div className="w-2 h-2 bg-white rounded-full" />
              </div>
              <div className="absolute top-1/2 left-2/3 w-6 h-6 bg-[#E21836] rounded-full border-2 border-white shadow-md opacity-80" />
              <div className="absolute bottom-1/3 left-1/2 w-6 h-6 bg-[#E21836] rounded-full border-2 border-white shadow-md opacity-80" />
            </div>
          </div>
        </div>
      </section>

      {/* Promotions Section */}
      <section id="promos" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2">Limited Time Offers</h2>
              <p className="text-gray-600">Exclusive deals available in-store and on the app.</p>
            </div>
            <a href="#" className="hidden sm:flex items-center text-[#E21836] font-bold hover:underline">
              View All Offers <ChevronRight className="w-4 h-4 ml-1" />
            </a>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Free Polar Pop", desc: "When you download the Circle K app today.", img: "https://images.unsplash.com/photo-1556881286-fc6915169721?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", tag: "App Exclusive" },
              { title: "2-for-$4 Hot Dogs", desc: "Grab a quick bite. Mix and match your favorites.", img: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", tag: "In-Store" },
              { title: "Any Size Coffee $1", desc: "Start your morning right with 100% Arabica.", img: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80", tag: "Morning Deal" }
            ].map((promo, idx) => (
              <motion.div 
                whileHover={{ y: -5 }}
                key={idx} 
                className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 group cursor-pointer"
              >
                <div className="h-48 relative overflow-hidden">
                  <img src={promo.img} alt={promo.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-900 uppercase tracking-wide">
                    {promo.tag}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{promo.title}</h3>
                  <p className="text-gray-600 mb-4">{promo.desc}</p>
                  <button className="text-[#E21836] font-bold flex items-center group-hover:gap-2 transition-all">
                    Claim Offer <ChevronRight className="w-4 h-4 ml-1" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* App Download Funnel */}
      <section className="py-24 bg-[#E21836] text-white overflow-hidden relative">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
                More Rewards.<br/>Less Waiting.
              </h2>
              <p className="text-xl text-red-100 mb-8">
                Download the Circle K app to unlock exclusive fuel discounts, free food, and skip-the-line checkout.
              </p>
              
              <ul className="space-y-4 mb-10">
                {[
                  "Save 10¢/gal on your first 5 fill-ups",
                  "Earn points on every purchase",
                  "Mobile checkout - just scan and go"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-lg font-medium">
                    <div className="bg-white/20 p-1 rounded-full">
                      <ChevronRight className="w-5 h-5" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-black text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-900 transition-colors flex items-center justify-center gap-3">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.04 2.26-.79 3.59-.76 1.56.04 2.88.74 3.67 1.9-3.14 1.88-2.61 6.31.42 7.54-.7 1.74-1.6 3.48-2.76 3.49zm-3.84-15.6c.2-2.14-1.46-4.04-3.56-4.24-.26 2.23 1.63 4.14 3.56 4.24z"/></svg>
                  App Store
                </button>
                <button className="bg-black text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-900 transition-colors flex items-center justify-center gap-3">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor"><path d="M3.609 1.814L13.792 12 3.61 22.186a1.98 1.98 0 0 1-.51-.274l-.005-.005A2.074 2.074 0 0 1 2 20.44V3.56c0-.52.196-.994.516-1.353.146-.164.316-.305.503-.418a1.99 1.99 0 0 1 .59-.025zm11.23 9.13l2.87-1.658c1.37-.792 1.37-2.083 0-2.875L15.34 5.04l-3.37 3.37 2.87 2.534zm-4.14 4.14l3.37 3.37-2.37 1.368c-1.37.792-2.74.146-2.74-1.438v-1.93l1.74-1.37zm-6.25-6.25l9.12 9.12-9.12-9.12z"/></svg>
                  Google Play
                </button>
              </div>
            </div>

            <div className="relative hidden md:block">
              {/* Mockup Phone */}
              <div className="w-72 h-[600px] bg-gray-900 rounded-[3rem] border-[8px] border-gray-800 shadow-2xl mx-auto relative overflow-hidden transform rotate-[-5deg] hover:rotate-0 transition-transform duration-500">
                <div className="absolute top-0 inset-x-0 h-6 bg-gray-800 rounded-b-3xl w-1/2 mx-auto z-20" />
                <img src="https://images.unsplash.com/photo-1601972599720-36938d4ecd31?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="App Interface" className="w-full h-full object-cover opacity-80" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6">
                  <div className="bg-[#E21836] text-white text-sm font-bold px-3 py-1 rounded-full w-max mb-2">Reward Unlocked</div>
                  <h4 className="text-white font-bold text-xl">Free Medium Coffee</h4>
                  <p className="text-gray-300 text-sm">Scan at register to redeem</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center gap-1 mb-4">
            {[1,2,3,4,5].map(star => <Star key={star} className="w-6 h-6 fill-yellow-400 text-yellow-400" />)}
          </div>
          <h3 className="text-2xl font-bold mb-2">"The fastest stop on my morning commute."</h3>
          <p className="text-gray-500 font-medium">— Sarah M., App User</p>
          <div className="mt-8 pt-8 border-t border-gray-100 flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 grayscale">
            {/* Placeholder logos for trust */}
            <div className="text-xl font-bold font-serif">Forbes</div>
            <div className="text-xl font-bold font-serif">TechCrunch</div>
            <div className="text-xl font-bold font-serif">FastCompany</div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-[#E21836] rounded-full flex items-center justify-center text-white font-bold text-sm">K</div>
                <span className="font-bold text-xl text-white">Circle K</span>
              </div>
              <p className="text-sm">Your stop for convenience, speed, and quality.</p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Find a Store</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Offers & Promotions</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Food & Drink</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Get the App</h4>
              <div className="space-y-3">
                <button className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg font-medium text-sm hover:bg-gray-700 transition-colors flex items-center justify-center gap-2 border border-gray-700">
                  App Store
                </button>
                <button className="w-full bg-gray-800 text-white px-4 py-2 rounded-lg font-medium text-sm hover:bg-gray-700 transition-colors flex items-center justify-center gap-2 border border-gray-700">
                  Google Play
                </button>
              </div>
            </div>
          </div>
          <div className="text-center text-sm pt-8 border-t border-gray-800">
            &copy; {new Date().getFullYear()} Circle K Stores Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

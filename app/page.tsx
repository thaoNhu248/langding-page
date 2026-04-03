import Image from "next/image";

export default function Home() {
  const books = [
    { src: "https://static.deepstash.com/site/hardcoded-books/atomic_habits.webp", title: "Atomic Habits" },
    { src: "https://static.deepstash.com/site/hardcoded-books/deep_work.webp", title: "Deep Work" },
    { src: "https://static.deepstash.com/site/hardcoded-books/principles_ray_dalio.webp", title: "Principles" },
    { src: "https://static.deepstash.com/site/hardcoded-books/mindset.webp", title: "Mindset" },
    { src: "https://static.deepstash.com/site/hardcoded-books/sapiens.webp", title: "Sapiens" },
    { src: "https://static.deepstash.com/site/hardcoded-books/leaders_eat_last.webp", title: "Leaders Eat Last" },
    { src: "https://static.deepstash.com/site/hardcoded-books/never_split_the_difference.webp", title: "Never Split the Difference" }
  ];

  const avatars = [
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200&h=200",
    "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200&h=200",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200&h=200",
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200&h=200"
  ];

  return (
    <div className="min-h-screen bg-bg text-text-primary">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass">
        <div className="max-w-[1280px] mx-auto px-6 h-[72px] flex items-center justify-between">
          <div className="flex items-center cursor-pointer">
            <img src="/logo-apero.png" alt="Apero Logo" className="h-[28px] md:h-8 w-auto hover:opacity-80 transition-opacity" />
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-[15px] font-semibold text-text-primary">
            <a href="#" className="hover:text-primary transition-colors">Pricing</a>
            <a href="#" className="hover:text-primary transition-colors">For Teams</a>
            <div className="w-px h-5 bg-border"></div>
            <a href="#" className="hover:text-primary transition-colors">Log In</a>
            <a href="#download" className="bg-[#111827] text-white px-6 py-2.5 rounded-full hover:bg-black transition-all">
              Sign Up
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 px-6 overflow-hidden">
        <div className="max-w-[1200px] mx-auto flex flex-col items-center text-center mt-12 mb-12">
           <div className="flex items-center gap-2 bg-[#FEE2E2] px-4 py-1.5 rounded-full text-primary-dark font-medium text-sm mb-8">
             <span className="relative flex h-2 w-2">
               <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
               <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
             </span>
             New: Apero AI Assistant
           </div>
           
           <h1 className="font-[Outfit] text-[4rem] md:text-[5.5rem] font-extrabold leading-[1] tracking-tight mb-8">
             Stop doomscrolling.<br />
             Start <span className="text-gradient">microlearning.</span>
           </h1>
           
           <p className="text-[#4B5563] text-xl md:text-[1.35rem] max-w-3xl mx-auto leading-[1.6] mb-10">
             Join 3M+ smart people like you reading bite-sized ideas from the world's best books, articles, podcasts, and more.
           </p>
           
           <div className="flex flex-col sm:flex-row items-center gap-4">
              <button className="bg-primary text-white font-[Outfit] font-bold text-lg px-8 py-4 rounded-full hover:bg-primary-dark transition-colors w-full sm:w-auto shadow-lg shadow-primary/30 hover:-translate-y-1">
                Get the App (Free)
              </button>
              <button className="bg-surface border border-border text-text-primary font-[Outfit] font-bold text-lg px-8 py-4 rounded-full hover:bg-gray-100 transition-colors w-full sm:w-auto">
                Explore Ideas
              </button>
           </div>
           
           <div className="flex items-center gap-4 mt-8">
              <div className="flex -space-x-3">
                 {avatars.map((src, i) => (
                    <img key={i} src={src} className="w-10 h-10 rounded-full border-2 border-white object-cover shadow-sm" alt="User avatar" />
                 ))}
                 <div className="w-10 h-10 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-xs font-bold shadow-sm">+3M</div>
              </div>
              <div className="text-left text-sm">
                <div className="flex gap-1 text-[#F59E0B]">
                   <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                </div>
                <div className="text-text-secondary font-medium">4.9/5 Rating</div>
              </div>
           </div>
        </div>
      </section>

      {/* Book Covers Slider - Essential Deepstash Visuals */}
      <section className="py-12 overflow-hidden bg-surface border-y border-border">
         <div className="max-w-[1200px] mx-auto px-6 mb-8 text-center text-text-inactive font-semibold uppercase tracking-wider text-sm">
            Featuring knowledge from
         </div>
         <div className="flex gap-6 overflow-x-auto pb-8 hide-scrollbar px-6 max-w-[1400px] mx-auto snap-x">
            {books.map((book, index) => (
               <div key={index} className="w-[180px] md:w-[220px] shrink-0 snap-center group">
                 <div className="rounded-xl overflow-hidden card-shadow bg-white aspect-[2/3] relative">
                   <img src={book.src} alt={book.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                 </div>
                 <p className="mt-4 font-bold text-center text-text-primary leading-tight">{book.title}</p>
               </div>
            ))}
         </div>
      </section>

      {/* How it works - "Ideas for every mood" */}
      <section className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
            <img src="https://static.deepstash.com/site/notification_mascot_love.webp" alt="Mascot Love" className="w-16 h-16 rounded-full shadow-lg mb-6 transform -rotate-12" />
            <h2 className="font-[Outfit] text-4xl md:text-5xl font-extrabold text-center mb-16">
               Curated ideas for <br/>every part of your life
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-[1100px] mx-auto">
               <div className="bg-white rounded-3xl p-8 border border-border card-shadow flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-2xl bg-orange-100 flex items-center justify-center text-3xl mb-6">🚀</div>
                  <h3 className="font-bold text-2xl mb-3">Productivity</h3>
                  <p className="text-text-secondary">Stop procrastinating, build systems, and get things done gracefully.</p>
               </div>
               
               <div className="bg-white rounded-3xl p-8 border border-border card-shadow flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center text-3xl mb-6">💡</div>
                  <h3 className="font-bold text-2xl mb-3">Self-Improvement</h3>
                  <p className="text-text-secondary">Rewire your brain, build better habits, and become 1% better every day.</p>
               </div>

               <div className="bg-white rounded-3xl p-8 border border-border card-shadow flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-2xl bg-green-100 flex items-center justify-center text-3xl mb-6">🧠</div>
                  <h3 className="font-bold text-2xl mb-3">Psychology</h3>
                  <p className="text-text-secondary">Understand how the human mind resolves conflict and creates deeply rooted biases.</p>
               </div>
            </div>
        </div>
      </section>

      {/* CTA Footer Wrapper */}
      <section className="pt-20 bg-surface border-t border-border overflow-hidden relative">
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10 flex flex-col items-center">
          <img src="/logo-apero.png" alt="Footer Logo" className="w-40 h-auto object-contain mb-8 z-10 animate-bounce" style={{animationDuration: '3s'}} />
          <h2 className="font-[Outfit] text-4xl md:text-6xl font-extrabold mb-6">
            Make your feed work for you.
          </h2>
          <p className="text-text-secondary text-2xl mb-10 max-w-xl mx-auto">
            Get the Deepstash app now.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pb-20">
            <button className="bg-black text-white font-[Inter] px-10 py-5 rounded-2xl font-bold text-xl hover:scale-105 transition-transform flex items-center justify-center gap-3">
              <svg viewBox="0 0 384 512" className="w-6 h-6 fill-current"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>
              App Store
            </button>
            <button className="bg-white border-2 border-border text-black font-[Inter] px-10 py-5 rounded-2xl font-bold text-xl hover:scale-105 transition-transform shadow-sm flex items-center justify-center gap-3">
              <svg viewBox="0 0 512 512" className="w-6 h-6 fill-current"><path d="M325.3 234.3L104.6 13l280.8 161.2-60.1 60.1zM47 0C34 6.8 25.3 19.2 25.3 35.3v441.3c0 16.1 8.7 28.5 21.7 35.3l256.6-256L47 0zm425.2 225.6l-58.9-34.1-65.7 64.5 65.7 64.5 60.1-34.1c18-14.3 18-46.5-1.2-60.8zM104.6 499l280.8-161.2-60.1-60.1L104.6 499z"/></svg>
              Google Play
            </button>
          </div>
        </div>
        
        <div className="bg-[#111827] text-white pt-16 pb-8 px-6">
           <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-between items-center gap-6 border-b border-gray-800 pb-8 mb-8">
              <div className="flex items-center gap-2">
                 <img src="/logo-apero.png" alt="Apero Logo" className="h-8 w-auto" />
              </div>
              <div className="flex gap-6 text-sm text-gray-400">
                 <a href="#" className="hover:text-white transition-colors">About</a>
                 <a href="#" className="hover:text-white transition-colors">Blog</a>
                 <a href="#" className="hover:text-white transition-colors">Publishers</a>
                 <a href="#" className="hover:text-white transition-colors">Terms</a>
                 <a href="#" className="hover:text-white transition-colors">Privacy</a>
              </div>
           </div>
           <p className="text-center text-gray-600 text-sm">© Copyright 2026 Apero. Built with Vibe Code.</p>
        </div>
      </section>

      <style dangerouslySetInnerHTML={{__html: `
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />
    </div>
  );
}

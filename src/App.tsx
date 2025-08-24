import React from 'react';
import { Menu, Award, BrainCircuit, Bot } from 'lucide-react';

function App() {
  const handleCTAClick = () => {
    window.open('https://cobralaunchai.gumroad.com/l/CobraLaunchAi', '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 relative overflow-hidden">
      {/* Diagonal Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-10 md:opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(45deg, transparent 48%, rgba(255,255,255,0.1) 49%, rgba(255,255,255,0.1) 51%, transparent 52%),
            linear-gradient(-45deg, transparent 48%, rgba(255,255,255,0.1) 49%, rgba(255,255,255,0.1) 51%, transparent 52%)
          `,
          backgroundSize: '60px 60px'
        }}
      />
      
      {/* Header */}
      <header className="relative z-10 flex justify-between items-center p-4 sm:p-6 lg:p-8 before:absolute before:inset-0 before:bg-gradient-to-b before:from-yellow-400/10 before:via-transparent before:to-transparent before:blur-xl before:-z-10">
        {/* Logo */}
        <div className="flex items-center space-x-1 sm:space-x-2 logo-glow">
          <div className="text-white text-xl sm:text-2xl lg:text-3xl font-bold italic">
            CobraLaunch.Ai
          </div>
          <Award className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 text-yellow-500" />
        </div>
        
        {/* Navigation */}
        <div className="flex items-center space-x-3 sm:space-x-6">
          <div className="flex items-center space-x-1 sm:space-x-2 text-white">
            <Menu className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="text-xs sm:text-sm lg:text-base font-medium">MENU</span>
          </div>
          <button className="border-2 border-white text-white px-3 py-1.5 sm:px-6 sm:py-2 text-xs sm:text-sm lg:text-base font-semibold hover:bg-white hover:text-black transition-colors">
            LOGIN
          </button>
        </div>
      </header>
      
      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-80px)] sm:min-h-[calc(100vh-120px)] px-4 sm:px-6 text-center">
        {/* Golden Medal/Badge */}
        <div className="mb-6 sm:mb-8 lg:mb-12">
          <div className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600 rounded-full flex items-center justify-center shadow-2xl relative">
            {/* Yellow Glow Effect */}
            <div className="absolute inset-0 rounded-full bg-yellow-400 opacity-60 blur-xl scale-150 animate-pulse"></div>
            <div className="absolute inset-0 rounded-full bg-yellow-300 opacity-40 blur-2xl scale-200"></div>
            <div className="absolute inset-0 rounded-full bg-yellow-200 opacity-25 blur-3xl scale-300"></div>
            <Award className="w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 text-black" />
          </div>
        </div>
        
        {/* Small Headline */}
        <p className="text-white text-lg sm:text-2xl md:text-3xl lg:text-4xl mb-4 sm:mb-6 lg:mb-8 max-w-2xl font-black uppercase tracking-[0.15em] sm:tracking-[0.3em] relative px-2">
          <span className="relative z-10 bg-gradient-to-r from-cyan-300 via-white to-cyan-300 bg-clip-text text-transparent filter drop-shadow-[0_0_20px_rgba(34,211,238,1)] drop-shadow-[0_0_40px_rgba(34,211,238,0.8)]">
            AI Is The Future
          </span>
          <span className="absolute inset-0 text-cyan-300 blur-md scale-110 opacity-80">AI Is The Future</span>
          <span className="absolute inset-0 text-white blur-sm scale-105 opacity-60">AI Is The Future</span>
        </p>
        
        {/* Main Headline */}
        <h1 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-6xl xl:text-7xl font-black uppercase leading-tight mb-4 sm:mb-6 lg:mb-8 max-w-6xl px-2">
          TURN ANY IDEA INTO $1000 STUDIO-QUALITY ADS IN MINUTES — WITH AI
        </h1>
        
        {/* Sub-headline */}
        <p className="text-gray-300 text-base sm:text-lg lg:text-xl mb-8 sm:mb-12 lg:mb-16 max-w-3xl leading-relaxed px-4">
          Learn how to use it's power to generate an income
        </p>
        
        {/* CTA Button */}
        <button 
          onClick={handleCTAClick}
          className="bg-black border-2 border-yellow-500 text-white px-6 sm:px-8 lg:px-12 py-3 sm:py-4 lg:py-5 text-sm sm:text-lg lg:text-xl font-bold uppercase tracking-wider hover:bg-yellow-500 hover:text-black transition-all shadow-2xl mx-4"
        >
          GET ACCESS THIS WORKFLOW
        </button>
      </div>
      
      {/* Video Content Section */}
      <section className="relative z-10 min-h-screen flex items-center justify-center px-4 sm:px-6 py-12 sm:py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <div className="max-w-7xl mx-auto text-center">
          {/* Section Heading */}
          <h2 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black uppercase mb-2 sm:mb-4 tracking-[0.05em] sm:tracking-[0.1em] leading-tight px-2">
            CREATE CONTENT LIKE THIS
          </h2>
          <h3 className="text-yellow-500 text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-black uppercase mb-8 sm:mb-16 tracking-[0.05em] sm:tracking-[0.1em] leading-tight px-2">
            TO GENERATE AN INCOME
          </h3>
          
          {/* Description Text */}
          <p className="text-gray-200 text-base sm:text-lg lg:text-xl mb-8 sm:mb-12 max-w-4xl mx-auto leading-relaxed font-medium tracking-wide bg-gradient-to-r from-gray-100 via-white to-gray-100 bg-clip-text text-transparent filter drop-shadow-[0_0_10px_rgba(255,255,255,0.3)] relative px-4">
            Just upload a product image + short prompt → Instantly get a professional, studio-quality video ad
            <span className="absolute inset-0 text-gray-300 blur-sm opacity-40">Just upload a product image + short prompt → Instantly get a professional, studio-quality video ad</span>
          </p>
          
          {/* Video Container */}
          <div className="max-w-2xl mx-auto px-4">
            <div style={{position:'relative', width:'100%', height:'0px', paddingBottom:'51.054%'}}>
              <iframe 
                allow="fullscreen;autoplay" 
                allowFullScreen 
                height="100%" 
                src="https://streamable.com/e/mrd0fn?autoplay=1" 
                width="100%" 
                style={{border:'none', width:'100%', height:'100%', position:'absolute', left:'0px', top:'0px', overflow:'hidden'}}
              />
            </div>
          </div>
          
          {/* Second Video Container */}
          <div className="max-w-2xl mx-auto mt-6 sm:mt-8 px-4">
            <div style={{position:'relative', width:'100%', height:'0px', paddingBottom:'59.016%'}}>
              <iframe 
                allow="fullscreen;autoplay" 
                allowFullScreen 
                height="100%" 
                src="https://streamable.com/e/ul1078?autoplay=1" 
                width="100%" 
                style={{border:'none', width:'100%', height:'100%', position:'absolute', left:'0px', top:'0px', overflow:'hidden'}}
              />
            </div>
          </div>
          
          {/* Bottom Description Text */}
          <p className="text-gray-300 text-sm sm:text-base lg:text-lg xl:text-xl mt-8 sm:mt-12 max-w-4xl mx-auto leading-relaxed px-4">
            Whether you're a:
            <br />
            <span className="text-yellow-400 font-semibold tracking-wide sm:tracking-wider filter drop-shadow-[0_0_8px_rgba(255,215,0,0.8)]">- Local business owners</span> (restaurants, gyms, salons...)
            <br />
            <span className="text-yellow-400 font-semibold tracking-wide sm:tracking-wider filter drop-shadow-[0_0_8px_rgba(255,215,0,0.8)]">- Freelancers or marketers</span> who want to offer this service to their clients
            <br />
            <span className="text-yellow-400 font-semibold tracking-wide sm:tracking-wider filter drop-shadow-[0_0_8px_rgba(255,215,0,0.8)]">- Real estate agents</span> (branding or property sales/rentals)
            <br />
            <span className="text-yellow-400 font-semibold tracking-wide sm:tracking-wider filter drop-shadow-[0_0_8px_rgba(255,215,0,0.8)]">- Small marketing agencies</span> wanting AI video services without traditional production costs
            <br /><br />
            <span className="font-medium tracking-wide text-yellow-400 filter drop-shadow-[0_0_12px_rgba(255,215,0,0.8)]">VEO+Social media</span> gives you the power to launch high-converting ads without wasting time or money.
          </p>
          
          {/* CTA Button */}
          <div className="mt-8 sm:mt-12 text-center px-4">
            <button 
              onClick={handleCTAClick}
              className="bg-black border-2 border-yellow-500 text-white px-6 sm:px-8 lg:px-12 py-3 sm:py-4 lg:py-5 text-sm sm:text-lg lg:text-xl font-bold uppercase tracking-wider hover:bg-yellow-500 hover:text-black transition-all shadow-2xl"
            >
              GET ACCESS THIS WORKFLOW
            </button>
          </div>
        </div>
      </section>
      {/* AI Campus Section */}
      <section className="relative z-10 min-h-screen flex items-center justify-center px-4 sm:px-6 py-12 sm:py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900">
        {/* Large Background Number 1 behind FIRST CAMPUS - More Visible */}
        <div className="absolute top-8 sm:top-16 left-1/2 transform -translate-x-1/2 z-0">
          <div className="text-gray-700/20 sm:text-gray-700/40 text-[12rem] sm:text-[20rem] lg:text-[25rem] font-black leading-none select-none pointer-events-none">
            1
          </div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Badge */}
          <div className="flex justify-center mb-8 sm:mb-12 px-4">
            <div className="bg-gradient-to-r from-yellow-800/80 to-yellow-900/90 border border-yellow-600/50 px-4 sm:px-6 py-1.5 sm:py-2 rounded-full backdrop-blur-sm shadow-lg">
              <span className="text-yellow-500 text-xs font-bold tracking-[0.2em] sm:tracking-[0.3em] uppercase">
                FIRST CAMPUS
              </span>
            </div>
          </div>
          
          {/* Main Heading */}
          <h2 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-6xl xl:text-7xl font-black uppercase text-center mb-8 sm:mb-16 tracking-[0.05em] sm:tracking-[0.15em] leading-none px-4">
            MAKE AI WORK FOR YOU
          </h2>
          
          {/* Horizontal Line */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-yellow-600/50 to-transparent mb-8 sm:mb-12 mx-4"></div>
          
          {/* Main Content Container with Yellow Border */}
          <div className="relative bg-gradient-to-r from-gray-900/90 via-gray-800/80 to-yellow-900/60 rounded-xl sm:rounded-2xl overflow-hidden border-2 border-yellow-500/80 mx-4">
            {/* Content Grid */}
            <div className="grid lg:grid-cols-2 gap-0 items-center min-h-[300px] sm:min-h-[400px]">
              {/* Left Side - Features */}
              <div className="p-4 sm:p-6 lg:p-12 space-y-4 sm:space-y-6">
                {/* Section Title */}
                <div className="flex items-center space-x-2 sm:space-x-3 mb-6 sm:mb-8">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-white rounded-sm flex items-center justify-center">
                    <div className="text-black text-xs font-bold">AI</div>
                  </div>
                  <h3 className="text-white text-sm sm:text-lg lg:text-2xl font-black uppercase tracking-[0.05em] sm:tracking-[0.15em]">
                    SCALE WITH AI B2B
                  </h3>
                </div>
                
                {/* Feature Items */}
                <div className="space-y-3 sm:space-y-4">
                  <div className="group bg-gray-800/60 border border-gray-600/50 rounded-full px-3 sm:px-6 py-2 sm:py-4 hover:bg-gray-700/50 hover:border-yellow-500/30 transition-all duration-300 cursor-pointer">
                    <div className="flex items-center space-x-2 sm:space-x-4">
                      <div className="w-4 h-4 sm:w-5 sm:h-5 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <svg className="w-3 h-3 text-white font-bold" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-white text-xs sm:text-sm lg:text-base font-bold uppercase tracking-[0.05em] sm:tracking-[0.1em] leading-tight">
                        TURN ANY B2B PRODUCT OR SERVICE INTO PROFESSIONAL, STUDIO-QUALITY VIDEO ADS IN MINUTES INSTEAD OF WEEKS
                      </span>
                    </div>
                  </div>
                  
                  <div className="group bg-gray-800/60 border border-gray-600/50 rounded-full px-3 sm:px-6 py-2 sm:py-4 hover:bg-gray-700/50 hover:border-yellow-500/30 transition-all duration-300 cursor-pointer">
                    <div className="flex items-center space-x-2 sm:space-x-4">
                      <div className="w-4 h-4 sm:w-5 sm:h-5 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <svg className="w-3 h-3 text-white font-bold" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-white text-xs sm:text-sm lg:text-base font-bold uppercase tracking-[0.05em] sm:tracking-[0.1em] leading-tight">
                        USE THESE VIDEOS IN AUTOMATED CAMPAIGNS TO CONSISTENTLY ATTRACT NEW CLIENTS
                      </span>
                    </div>
                  </div>
                  
                  <div className="group bg-gray-800/60 border border-gray-600/50 rounded-full px-3 sm:px-6 py-2 sm:py-4 hover:bg-gray-700/50 hover:border-yellow-500/30 transition-all duration-300 cursor-pointer">
                    <div className="flex items-center space-x-2 sm:space-x-4">
                      <div className="w-4 h-4 sm:w-5 sm:h-5 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <svg className="w-3 h-3 text-white font-bold" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-white text-xs sm:text-sm lg:text-base font-bold uppercase tracking-[0.05em] sm:tracking-[0.1em] leading-tight">
                        LET VEO+SM WORK FOR YOU 24/7: BRINGING IN LEADS, ENGAGING THEM WITH PERSUASIVE CONTENT, AND CONVERTING THEM INTO REAL CONTRACTS
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Right Side - Realistic Robot Image */}
              <div className="relative h-full min-h-[250px] sm:min-h-[400px] bg-gradient-to-br from-orange-900/60 via-yellow-800/50 to-orange-700/60 overflow-hidden">
                {/* Robot workspace scene */}
                <img 
                  src="https://i.imgur.com/dLR7j3e.jpeg" 
                  alt="AI technology network connections"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Button */}
      <div className="relative z-10 text-center pb-12 sm:pb-20 bg-gradient-to-br from-gray-900 via-black to-gray-900 px-4">
        <button 
          onClick={handleCTAClick}
          className="bg-black border-2 border-yellow-500 text-white px-6 sm:px-8 lg:px-12 py-3 sm:py-4 lg:py-5 text-sm sm:text-lg lg:text-xl font-bold uppercase tracking-wider hover:bg-yellow-500 hover:text-black transition-all shadow-2xl"
        >
          GET ACCESS THIS WORKFLOW
        </button>
      </div>
      
      {/* Second Campus - AI Game Development Section */}
      <section className="relative z-10 min-h-screen flex items-center justify-center px-4 sm:px-6 py-12 sm:py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900">
        {/* Large Background Number 2 behind SECOND CAMPUS - More Visible */}
        <div className="absolute top-8 sm:top-16 left-1/2 transform -translate-x-1/2 z-0">
          <div className="text-gray-700/20 sm:text-gray-700/40 text-[12rem] sm:text-[20rem] lg:text-[25rem] font-black leading-none select-none pointer-events-none">
            2
          </div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto text-center">
          {/* Badge */}
          <div className="flex justify-center mb-8 sm:mb-12 px-4">
            <div className="bg-gradient-to-r from-yellow-800/80 to-yellow-900/90 border border-yellow-600/50 px-4 sm:px-6 py-1.5 sm:py-2 rounded-full backdrop-blur-sm shadow-lg">
              <span className="text-yellow-500 text-xs font-bold tracking-[0.2em] sm:tracking-[0.3em] uppercase">
                SECOND CAMPUS
              </span>
            </div>
          </div>
          
          {/* Main Heading */}
          <h2 className="text-white text-lg sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-black uppercase text-center mb-8 sm:mb-16 tracking-[0.05em] sm:tracking-[0.1em] leading-tight max-w-5xl mx-auto px-4">
            FREE MASTERCLASS ON<br />
            HOW TO MASTER VEO PROMPTING<br />
            FOR PRO VIDEO ADS
          </h2>
          
          {/* Process Flow */}
          <div className="flex flex-col lg:flex-row items-center justify-center space-y-6 sm:space-y-8 lg:space-y-0 lg:space-x-8 xl:space-x-12 max-w-6xl mx-auto px-4">
            {/* Step 1 - Create an Idea */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-800 rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-6 group-hover:bg-gray-700 transition-colors">
                <BrainCircuit className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
              </div>
              <h3 className="text-white text-sm sm:text-lg lg:text-xl xl:text-2xl font-black uppercase tracking-[0.05em] sm:tracking-[0.1em] mb-2 leading-tight">
                CREATE AN IDEA<br />
                USING AI
              </h3>
            </div>
            
            {/* Arrow 1 */}
            <div className="text-white text-2xl sm:text-3xl lg:text-4xl font-bold rotate-90 lg:rotate-0">
              →
            </div>
            
            {/* Step 2 - Build the Game */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-800 rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-6 group-hover:bg-gray-700 transition-colors">
                <Bot className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
              </div>
              <h3 className="text-white text-sm sm:text-lg lg:text-xl xl:text-2xl font-black uppercase tracking-[0.05em] sm:tracking-[0.1em] mb-2 leading-tight">
                BUILD THE GAME<br />
                USING A.I. ONLY
              </h3>
            </div>
            
            {/* Arrow 2 */}
            <div className="text-white text-2xl sm:text-3xl lg:text-4xl font-bold rotate-90 lg:rotate-0">
              →
            </div>
            
            {/* Step 3 - Generate Sales */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-800 rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-6 group-hover:bg-gray-700 transition-colors">
                <svg className="w-8 h-8 sm:w-10 sm:h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12L8.1 13h7.45c.75 0 1.41-.41 1.75-1.03L21.7 4H5.21l-.94-2H1zm16 16c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
                </svg>
              </div>
              <h3 className="text-white text-sm sm:text-lg lg:text-xl xl:text-2xl font-black uppercase tracking-[0.05em] sm:tracking-[0.1em] mb-2 leading-tight">
                GENERATE<br />
                SALES
              </h3>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Button */}
      <div className="relative z-10 text-center pb-12 sm:pb-20 bg-gradient-to-br from-gray-900 via-black to-gray-900 px-4">
        <button 
          onClick={handleCTAClick}
          className="bg-black border-2 border-yellow-500 text-white px-6 sm:px-8 lg:px-12 py-3 sm:py-4 lg:py-5 text-sm sm:text-lg lg:text-xl font-bold uppercase tracking-wider hover:bg-yellow-500 hover:text-black transition-all shadow-2xl"
        >
          GET ACCESS THIS WORKFLOW
        </button>
      </div>
      
      {/* Third Campus - AI Automated Agency Section */}
      <section className="relative z-10 min-h-screen flex items-center justify-center px-4 sm:px-6 py-12 sm:py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900">
        {/* Large Background Number 3 behind THIRD CAMPUS - More Visible */}
        <div className="absolute top-8 sm:top-16 left-1/2 transform -translate-x-1/2 z-0">
          <div className="text-gray-700/20 sm:text-gray-700/40 text-[12rem] sm:text-[20rem] lg:text-[25rem] font-black leading-none select-none pointer-events-none">
            3
          </div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Badge */}
          <div className="flex justify-center mb-8 sm:mb-12 px-4">
            <div className="bg-gradient-to-r from-yellow-800/80 to-yellow-900/90 border border-yellow-600/50 px-4 sm:px-6 py-1.5 sm:py-2 rounded-full backdrop-blur-sm shadow-lg">
              <span className="text-yellow-500 text-xs font-bold tracking-[0.2em] sm:tracking-[0.3em] uppercase">
                THIRD CAMPUS
              </span>
            </div>
          </div>
          
          {/* Main Heading */}
          <h2 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black uppercase text-center mb-8 sm:mb-16 tracking-[0.05em] sm:tracking-[0.15em] leading-none px-4">
            AI AUTOMATED AGENCY
          </h2>
          
          {/* Horizontal Line */}
          <div className="w-full h-px bg-gradient-to-r from-transparent via-yellow-600/50 to-transparent mb-8 sm:mb-12 mx-4"></div>
          
          {/* Main Content Container with Yellow Border */}
          <div className="relative bg-gradient-to-r from-gray-900/90 via-gray-800/80 to-yellow-900/60 rounded-xl sm:rounded-2xl overflow-hidden border-2 border-yellow-500/80 mx-4">
            {/* Content Grid */}
            <div className="grid lg:grid-cols-2 gap-0 items-center min-h-[300px] sm:min-h-[400px]">
              {/* Left Side - Features */}
              <div className="p-4 sm:p-6 lg:p-12 space-y-4 sm:space-y-6">
                {/* Section Title */}
                <div className="flex items-center space-x-2 sm:space-x-3 mb-6 sm:mb-8">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 bg-white rounded-sm flex items-center justify-center">
                    <div className="text-black text-xs font-bold">AI</div>
                  </div>
                  <h3 className="text-white text-sm sm:text-lg lg:text-2xl font-black uppercase tracking-[0.05em] sm:tracking-[0.15em]">
                    CREATE AN AI AGENCY
                  </h3>
                </div>
                
                {/* Feature Items */}
                <div className="space-y-3 sm:space-y-4">
                  <div className="group bg-gray-800/60 border border-gray-600/50 rounded-full px-3 sm:px-6 py-2 sm:py-4 hover:bg-gray-700/50 hover:border-yellow-500/30 transition-all duration-300 cursor-pointer">
                    <div className="flex items-center space-x-2 sm:space-x-4">
                      <div className="w-4 h-4 sm:w-5 sm:h-5 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <svg className="w-3 h-3 text-white font-bold" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-white text-xs sm:text-sm lg:text-base font-bold uppercase tracking-[0.05em] sm:tracking-[0.1em] leading-tight">
                        10X FASTER THAN HUMANS
                      </span>
                    </div>
                  </div>
                  
                  <div className="group bg-gray-800/60 border border-gray-600/50 rounded-full px-3 sm:px-6 py-2 sm:py-4 hover:bg-gray-700/50 hover:border-yellow-500/30 transition-all duration-300 cursor-pointer">
                    <div className="flex items-center space-x-2 sm:space-x-4">
                      <div className="w-4 h-4 sm:w-5 sm:h-5 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <svg className="w-3 h-3 text-white font-bold" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-white text-xs sm:text-sm lg:text-base font-bold uppercase tracking-[0.05em] sm:tracking-[0.1em] leading-tight">
                        YOU CAN HAVE A ROBOT MAKE MONEY FOR YOU WHILE YOU SLEEP
                      </span>
                    </div>
                  </div>
                  
                  <div className="group bg-gray-800/60 border border-gray-600/50 rounded-full px-3 sm:px-6 py-2 sm:py-4 hover:bg-gray-700/50 hover:border-yellow-500/30 transition-all duration-300 cursor-pointer">
                    <div className="flex items-center space-x-2 sm:space-x-4">
                      <div className="w-4 h-4 sm:w-5 sm:h-5 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0">
                        <svg className="w-3 h-3 text-white font-bold" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <span className="text-white text-xs sm:text-sm lg:text-base font-bold uppercase tracking-[0.05em] sm:tracking-[0.1em] leading-tight">
                        SELL YOUR TRAINED AI MODELS TO COMPANIES FOR THOUSANDS A MONTH
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Right Side - Robotic Hand Image */}
              <div className="relative h-full min-h-[250px] sm:min-h-[400px] bg-gradient-to-br from-orange-900/60 via-yellow-800/50 to-orange-700/60 overflow-hidden">
                {/* Robotic hand touching human hand */}
                <img 
                  src="https://i.imgur.com/UGVK1Bm.png" 
                  alt="AI network connections with robotic hand"
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Button */}
      <div className="relative z-10 text-center pb-12 sm:pb-20 bg-gradient-to-br from-gray-900 via-black to-gray-900 px-4">
        <button 
          onClick={handleCTAClick}
          className="bg-black border-2 border-yellow-500 text-white px-6 sm:px-8 lg:px-12 py-3 sm:py-4 lg:py-5 text-sm sm:text-lg lg:text-xl font-bold uppercase tracking-wider hover:bg-yellow-500 hover:text-black transition-all shadow-2xl"
        >
          GET ACCESS THIS WORKFLOW
        </button>
      </div>
      
      {/* Video Content Gallery Section - Final Section */}
      <section className="relative z-10 min-h-screen flex items-center justify-center px-4 sm:px-6 py-12 sm:py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <div className="max-w-7xl mx-auto text-center">
          {/* Section Heading */}
          <h2 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black uppercase mb-2 sm:mb-4 tracking-[0.05em] sm:tracking-[0.1em] leading-tight px-2">
            CREATE CONTENT LIKE THIS
          </h2>
          <h3 className="text-yellow-500 text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-black uppercase mb-8 sm:mb-16 tracking-[0.05em] sm:tracking-[0.1em] leading-tight px-2">
            TO GENERATE AN INCOME
          </h3>
          
          {/* Video Grid - 2 columns on mobile, 2 on tablet, 4 on desktop */}
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 max-w-6xl mx-auto px-2">
            {/* Video 1 */}
            <div className="aspect-[9/16] bg-gray-800 rounded-lg overflow-hidden relative group hover:scale-105 transition-transform duration-300">
              <div style={{position:'relative', width:'100%', height:'0px', paddingBottom:'177.778%'}}>
                <iframe 
                  allow="fullscreen;autoplay" 
                  allowFullScreen 
                  height="100%" 
                  src="https://streamable.com/e/m7a39s?autoplay=1&muted=1" 
                  width="100%" 
                  style={{border:'none', width:'100%', height:'100%', position:'absolute', left:'0px', top:'0px', overflow:'hidden'}}
                />
              </div>
            </div>
            
            {/* Video 2 */}
            <div className="aspect-[9/16] bg-gray-800 rounded-lg overflow-hidden relative group hover:scale-105 transition-transform duration-300">
              <div style={{position:'relative', width:'100%', height:'0px', paddingBottom:'177.778%'}}>
                <iframe 
                  allow="fullscreen;autoplay" 
                  allowFullScreen 
                  height="100%" 
                  src="https://streamable.com/e/wwl177?autoplay=1&muted=1" 
                  width="100%" 
                  style={{border:'none', width:'100%', height:'100%', position:'absolute', left:'0px', top:'0px', overflow:'hidden'}}
                />
              </div>
            </div>
            
            {/* Video 3 */}
            <div className="aspect-[9/16] bg-gray-800 rounded-lg overflow-hidden relative group hover:scale-105 transition-transform duration-300">
              <div style={{position:'relative', width:'100%', height:'0px', paddingBottom:'177.778%'}}>
                <iframe 
                  allow="fullscreen;autoplay" 
                  allowFullScreen 
                  height="100%" 
                  src="https://streamable.com/e/ibj6uz?autoplay=1&muted=1" 
                  width="100%" 
                  style={{border:'none', width:'100%', height:'100%', position:'absolute', left:'0px', top:'0px', overflow:'hidden'}}
                />
              </div>
            </div>
            
            {/* Video 4 */}
            <div className="aspect-[9/16] bg-gray-800 rounded-lg overflow-hidden relative group hover:scale-105 transition-transform duration-300">
              <div style={{position:'relative', width:'100%', height:'0px', paddingBottom:'177.778%'}}>
                <iframe 
                  allow="fullscreen;autoplay" 
                  allowFullScreen 
                  height="100%" 
                  src="https://streamable.com/e/f16xfv?autoplay=1&muted=1" 
                  width="100%" 
                  style={{border:'none', width:'100%', height:'100%', position:'absolute', left:'0px', top:'0px', overflow:'hidden'}}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Button */}
      <div className="relative z-10 text-center pb-12 sm:pb-20 bg-gradient-to-br from-gray-900 via-black to-gray-900 px-4">
        <button 
          onClick={handleCTAClick}
          className="bg-black border-2 border-yellow-500 text-white px-6 sm:px-8 lg:px-12 py-3 sm:py-4 lg:py-5 text-sm sm:text-lg lg:text-xl font-bold uppercase tracking-wider hover:bg-yellow-500 hover:text-black transition-all shadow-2xl"
        >
          GET ACCESS THIS WORKFLOW
        </button>
      </div>
      
      {/* CTA Section */}
      <section className="relative z-10 min-h-screen flex items-center justify-center px-4 sm:px-6 py-12 sm:py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900">
        <div className="max-w-4xl mx-auto">
          {/* Main CTA Card */}
          <div className="relative bg-gray-900/95 border-2 border-red-500/80 rounded-lg p-6 sm:p-8 lg:p-12 mb-8 sm:mb-16 backdrop-blur-sm shadow-2xl mx-4">
            {/* Red glow effect around the card */}
            <div className="absolute inset-0 rounded-lg bg-red-500/10 blur-lg scale-102 -z-10"></div>
            
            {/* Header */}
            <div className="text-center mb-6 sm:mb-8">
              <h2 className="text-white text-2xl sm:text-3xl lg:text-4xl font-black uppercase tracking-[0.15em] sm:tracking-[0.3em] mb-2 sm:mb-3 filter drop-shadow-[0_0_5px_rgba(255,255,255,0.2)]">
                TAKE ACTION
              </h2>
              <p className="text-gray-300 text-base sm:text-lg font-medium">
                Start Earning Today
              </p>
            </div>
            
            {/* Divider Line */}
            <div className="w-full h-px bg-gradient-to-r from-transparent via-gray-500 to-transparent mb-6 sm:mb-8"></div>
            
            {/* Pricing */}
            <div className="text-center mb-6 sm:mb-8">
              <span className="text-gray-500 text-xl sm:text-2xl line-through mr-2 sm:mr-4 font-bold">$65</span>
              <span className="text-yellow-400 text-3xl sm:text-4xl lg:text-5xl font-black filter drop-shadow-[0_0_8px_rgba(255,215,0,0.4)]">$20</span>
            </div>
            
            {/* Features List */}
            <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
              <div className="flex items-center space-x-2 sm:space-x-3">
                <div className="w-4 h-4 sm:w-5 sm:h-5 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 shadow-md shadow-green-500/30">
                  <svg className="w-3 h-3 text-white font-bold" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-white text-sm sm:text-base lg:text-lg font-medium">Access to All workflows n8n to use</span>
              </div>
              
              <div className="flex items-center space-x-2 sm:space-x-3">
                <div className="w-4 h-4 sm:w-5 sm:h-5 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 shadow-md shadow-green-500/30">
                  <svg className="w-3 h-3 text-white font-bold" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-white text-sm sm:text-base lg:text-lg font-medium">Step-by-step tutorial video — from setup to launch</span>
              </div>
              
              <div className="flex items-center space-x-2 sm:space-x-3">
                <div className="w-4 h-4 sm:w-5 sm:h-5 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 shadow-md shadow-green-500/30">
                  <svg className="w-3 h-3 text-white font-bold" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-white text-sm sm:text-base lg:text-lg font-medium">Direct support to help you get started</span>
              </div>
              
              <div className="flex items-center space-x-2 sm:space-x-3">
                <div className="w-4 h-4 sm:w-5 sm:h-5 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 shadow-md shadow-green-500/30">
                  <svg className="w-3 h-3 text-white font-bold" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-white text-sm sm:text-base lg:text-lg font-medium">FREE MASTERCLASS ON HOW TO MASTER VEO prompting</span>
              </div>
              
              <div className="flex items-center space-x-2 sm:space-x-3">
                <div className="w-4 h-4 sm:w-5 sm:h-5 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 shadow-md shadow-green-500/30">
                  <svg className="w-3 h-3 text-white font-bold" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="text-white text-sm sm:text-base lg:text-lg font-medium">One-time purchase</span>
              </div>
              
            </div>
            
            {/* CTA Button */}
            <button 
              onClick={handleCTAClick}
              className="relative w-full bg-gradient-to-r from-red-800 to-red-900 border-2 border-red-500 text-white py-3 sm:py-4 text-sm sm:text-lg font-bold uppercase tracking-wider hover:from-red-700 hover:to-red-800 transition-all shadow-2xl overflow-hidden group"
            >
              {/* Button glow effect */}
              <div className="absolute inset-0 bg-red-500/15 blur-md scale-105 group-hover:scale-110 transition-transform duration-300"></div>
              <span className="relative z-10">
              GET ACCESS THIS WORKFLOW
              </span>
            </button>
          </div>
          
          {/* Warning Section */}
          <div className="text-center">
            {/* Warning Icon */}
            <div className="flex justify-center mb-3 sm:mb-4">
              <div className="relative w-10 h-10 sm:w-12 sm:h-12 bg-red-600 rounded-full flex items-center justify-center shadow-2xl">
                {/* Warning icon glow */}
                <div className="absolute inset-0 bg-red-500/25 rounded-full blur-md scale-125"></div>
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
            
            <p className="text-yellow-400 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] sm:tracking-[0.3em] mb-1 sm:mb-2 filter drop-shadow-[0_0_4px_rgba(255,215,0,0.3)] px-4">
              WARNING: PRICE INCREASING SOON
            </p>
            
            <h3 className="text-white text-2xl sm:text-3xl lg:text-4xl font-black uppercase mb-4 sm:mb-6 leading-tight filter drop-shadow-[0_0_5px_rgba(255,255,255,0.2)] px-4">
              LOCK-IN YOUR<br />
              PRICE OF $20
            </h3>
            
            <p className="text-gray-300 text-sm sm:text-base lg:text-lg mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed font-medium px-4">
              The cost of access to all this workflows will increase to <span className="text-white font-bold text-lg sm:text-xl filter drop-shadow-[0_0_8px_rgba(255,255,255,0.8)] drop-shadow-[0_0_16px_rgba(255,255,255,0.4)]">$65</span><br />
              so lock in your price while you can.
            </p>
            
            {/* Second CTA Button */}
            <button 
              onClick={handleCTAClick}
              className="relative bg-gradient-to-r from-red-800 to-red-900 border-2 border-red-500 text-white px-8 sm:px-12 py-3 sm:py-4 text-sm sm:text-lg font-bold uppercase tracking-wider hover:from-red-700 hover:to-red-800 transition-all shadow-2xl overflow-hidden group"
            >
              {/* Button glow effect */}
              <div className="absolute inset-0 bg-red-500/15 blur-md scale-105 group-hover:scale-110 transition-transform duration-300"></div>
              <span className="relative z-10">
              GET ACCESS THIS WORKFLOW
              </span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;
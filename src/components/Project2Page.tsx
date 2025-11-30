import { Link } from 'react-router-dom';
import { Home, User, Briefcase, MessageSquare, Search, GraduationCap } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export default function Project2Page() {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-x-hidden">
      {/* Background gradient effects */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-600/30 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[800px] h-[800px] bg-red-700/20 rounded-full blur-[200px] pointer-events-none" />

      {/* Left Sidebar */}
      <div className="fixed left-0 top-0 h-screen w-[60px] bg-gradient-to-b from-gray-800/50 to-gray-900/50 backdrop-blur-sm flex flex-col items-center justify-center gap-8 z-50">
        <Link 
          to="/" 
          className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center hover:bg-orange-600 transition"
        >
          <Home className="w-5 h-5" />
        </Link>
        <Link 
          to="/#about" 
          className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center hover:bg-orange-600 transition"
        >
          <User className="w-5 h-5" />
        </Link>
        <Link 
          to="/#work" 
          className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center hover:bg-orange-600 transition"
        >
          <Briefcase className="w-5 h-5" />
        </Link>
        <Link 
          to="/#contact" 
          className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center hover:bg-orange-600 transition"
        >
          <MessageSquare className="w-5 h-5" />
        </Link>
      </div>

      {/* Header */}
      <header className="relative z-10 flex justify-between items-center px-16 py-6 ml-[60px]">
        <Link to="/" className="text-orange-600 tracking-wider hover:text-orange-500 transition">
          Mase
        </Link>
        <nav className="flex gap-12">
          <Link to="/" className="text-gray-400 hover:text-orange-600 transition">Home</Link>
          <a href="#" className="text-gray-400 hover:text-orange-600 transition">About me</a>
          <a href="#" className="text-white hover:text-orange-600 transition">Work</a>
        </nav>
      </header>

      <div className="ml-[60px] px-16 relative z-10">
        {/* Project Title Section */}
        <section className="py-16">
          <h1 className="text-[80px] mb-8">Carregar</h1>
          <div className="flex gap-4 mb-12">
            <span className="px-6 py-2 bg-white/10 border border-gray-600 rounded-full flex items-center gap-2">
              <Search className="w-4 h-4" />
              UI/UX Design
            </span>
            <span className="px-6 py-2 bg-white/10 border border-gray-600 rounded-full flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              Web App
            </span>
          </div>

          {/* Project Overview */}
          <div className="max-w-4xl border border-orange-700/50 bg-black/50 backdrop-blur-sm p-12 rounded-3xl mb-24">
            <p className="text-gray-300 leading-relaxed">
             Carregar is a modern lifestyle brand that is launching a new line of sophisticated, versatile, and durable luggage and bags. The brand's focus is on the dynamic professional, aiming to tell "the story of a brand that moves effortlessly from the boardroom to the airport terminal and beyond," utilizing a world-class e-commerce website as its primary sales channel.
            </p>
          </div>
        </section>

        {/* Problem Statement & Trends Section */}
        <section className="py-16 grid grid-cols-2 gap-8 mb-24">
          {/* Problem Statement Card */}
          <div className="bg-white text-black rounded-3xl p-10">
            <h2 className="text-[32px] mb-8">Problem<br />Statement</h2>
            <p className="text-gray-800 leading-relaxed mb-8">
              Carregar must launch its primary sales channel—an e-commerce site—to compete with established luxury brands (Rimowa, Tumi) and DTC disruptors (Away). The site must overcome the lack of physical touch to justify a premium price point, reduce purchase anxiety, and achieve a sustainable Customer Acquisition Cost (CAC).
            </p>
          </div>

          {/* User Trends Card */}
          <div className="bg-white text-black rounded-3xl p-10">
            <h2 className="text-[32px] mb-8">User Needs &<br />Struggles</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-orange-600 mb-2">User Need</h3>
                <p className="text-gray-800">Lack of Human Assistance: The customer needs immediate, knowledgeable answers to high-value questions</p>
              </div>
              <div>
                <h3 className="text-orange-600 mb-2">User Need</h3>
                <p className="text-gray-800">Friction in Purchase: Slow page loads, mandatory sign-ups, or a confusing multi-step checkout process.</p>
              </div>
              <div>
                <h3 className="text-orange-600 mb-2">Struggle</h3>
                <p className="text-gray-800">Data Inconsistency: The customer expects real-time, accurate information on stock levels and delivery times, and is highly frustrated by unexpected delays or out-of-stock notices during checkout.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Proposed Solution */}
        <section className="py-16 mb-24">
          <div className="border border-gray-700 bg-black/50 backdrop-blur-sm rounded-3xl p-12">
            <h2 className="text-[40px] mb-8">Proposed<br />Solution</h2>
            <p className="text-gray-300 leading-relaxed max-w-4xl">
              Digital Trust & Immersive Quality: Combatting the lack of physical touch through high-fidelity visualization, including AR functionality and 360-degree views, while building trust with clear warranty displays and durability videos.
            </p>
          </div>
        </section>

        {/* Design Thinking Section */}
        <section className="py-16 mb-24">
          <h2 className="text-[56px] mb-12">Design<br />Thinking.</h2>
          <div className="grid grid-cols-5 gap-6">
            {/* Empathy */}
            <div className="bg-white text-black rounded-2xl p-8">
              <h3 className="text-[24px] mb-6">Empathy</h3>
              <p className="text-gray-800">Gather user insights through interviews, observation, personas, and usability testing.</p>
            </div>

            {/* Define */}
            <div className="bg-white text-black rounded-2xl p-8">
              <h3 className="text-[24px] mb-6">Define</h3>
              <p className="text-gray-800"> We will synthesize our empathy data to clearly articulate the human-centered challenge.</p>
            </div>

            {/* Ideate */}
            <div className="bg-white text-black rounded-2xl p-8">
              <h3 className="text-[24px] mb-6">Ideate</h3>
              <p className="text-gray-800">We will brainstorm a wide range of creative e-commerce solutions, such as implementing Augmented Reality.</p>
            </div>

            {/* Prototype */}
            <div className="bg-white text-black rounded-2xl p-8">
              <h3 className="text-[24px] mb-6">Prototype</h3>
              <p className="text-gray-800">We will quickly develop low-cost prototypes, including high-fidelity e-commerce wireframes and 3D models of our bags.</p>
            </div>

            {/* Testing */}
            <div className="bg-white text-black rounded-2xl p-8">
              <h3 className="text-[24px] mb-6">Testing</h3>
              <p className="text-gray-800">We will conduct usability testing on the e-commerce prototype with our target users.</p>
            </div>
          </div>
        </section>

        {/* Wireframes Section */}
        <section className="py-16 mb-24">
          <div className="border border-gray-700 bg-black/50 backdrop-blur-sm rounded-3xl p-12">
            <h2 className="text-[48px] mb-12">Wireframes</h2>
            <div className="grid grid-cols-3 gap-6">
              <div className="bg-white rounded-2xl overflow-hidden aspect-[3/4]">
                <ImageWithFallback 
                  src="https://ik.imagekit.io/36vvvfgygm/image%20kit/Capture8.PNG?updatedAt=1764311986849"
                  alt="Wireframe 1"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-white rounded-2xl overflow-hidden aspect-[3/4]">
                <ImageWithFallback 
                  src="https://ik.imagekit.io/36vvvfgygm/image%20kit/Capture9.PNG?updatedAt=1764311986396"
                  alt="Wireframe 2"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-white rounded-2xl overflow-hidden aspect-[3/4]">
                <ImageWithFallback 
                  src="https://ik.imagekit.io/36vvvfgygm/image%20kit/Capture10.PNG?updatedAt=1764311987103"
                  alt="Wireframe 3"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Prototype Section */}
        <section className="py-16 mb-24">
          <div className="border border-gray-700 bg-black/50 backdrop-blur-sm rounded-3xl p-12">
            <h2 className="text-[48px] mb-12">Prototype.</h2>
            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="bg-white rounded-2xl overflow-hidden aspect-video">
                <ImageWithFallback 
                  src="https://ik.imagekit.io/36vvvfgygm/image%20kit/Capture11.PNG?updatedAt=1764311987841"
                  alt="Prototype 1"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-white rounded-2xl overflow-hidden aspect-video">
                <ImageWithFallback 
                  src="https://ik.imagekit.io/36vvvfgygm/image%20kit/Capture12.PNG?updatedAt=1764311988541"
                  alt="Prototype 2"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-white rounded-2xl overflow-hidden aspect-video">
                <ImageWithFallback 
                  src="https://ik.imagekit.io/36vvvfgygm/image%20kit/Capture21.PNG"
                  alt="Prototype 3"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            {/* Prototype Link */}
            <div className="flex justify-center">
              <a 
                href="https://www.figma.com/proto/0ob0ALn8jjIlJMV1O4DQfx/Carregar-New-file?node-
id=9-119&t=Ysjqn2CD9i3fEF97-1" 
                className="inline-flex items-center gap-3 px-8 py-4 border-2 border-orange-600 hover:border-orange-500 rounded-full transition text-white hover:text-orange-300"
              >
                <span>View Interactive Prototype</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

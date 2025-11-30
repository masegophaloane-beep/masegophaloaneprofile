import { Link } from 'react-router-dom';
import { Home, User, Briefcase, MessageSquare, Search, GraduationCap } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export default function ProjectPage() {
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
          YOUR LOGO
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
          <h1 className="text-[80px] mb-8">GetGo</h1>
          <div className="flex gap-4 mb-12">
            <span className="px-6 py-2 bg-white/10 border border-gray-600 rounded-full flex items-center gap-2">
              <Search className="w-4 h-4" />
              Search Tools
            </span>
            <span className="px-6 py-2 bg-white/10 border border-gray-600 rounded-full flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              Education
            </span>
          </div>

          {/* Problem Statement */}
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
              Users find it difficult to navigate the GetGO platform, particularly when creating campaigns, making donations, registering schools, and locating key information such as fees—resulting in low engagement and reduced fundraising success.
            </p>
            <p className="text-gray-800 leading-relaxed">
              
            </p>
          </div>

          {/* User Trends Card */}
          <div className="bg-white text-black rounded-3xl p-10">
            <h2 className="text-[32px] mb-8">User Trends &<br />Insights</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-orange-600 mb-2">Inconsistent Visual Hierarchy</h3>
                <p className="text-gray-800">Important elements are not always easy to find.</p>
              </div>
              <div>
                <h3 className="text-orange-600 mb-2">Complex Navigation</h3>
                <p className="text-gray-800">Users found it difficult to navigate between sections.</p>
              </div>
              <div>
                <h3 className="text-orange-600 mb-2">Poor Mobile Experience</h3>
                <p className="text-gray-800">Mobile usability issues affected user engagement.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Proposed Solution */}
        <section className="py-16 mb-24">
          <div className="border border-gray-700 bg-black/50 backdrop-blur-sm rounded-3xl p-12">
            <h2 className="text-[40px] mb-8">Proposed<br />Solution</h2>
            <p className="text-gray-300 leading-relaxed max-w-4xl">
              Improve the platform by simplifying navigation, offering step-by-step flows for campaign creation and school registration, increasing visibility of key information, and implementing usability insights to boost trust and engagement.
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
              <p className="text-gray-800">Identify core pain points, refine the problem statement, and map the user journey.</p>
            </div>

            {/* Ideate */}
            <div className="bg-white text-black rounded-2xl p-8">
              <h3 className="text-[24px] mb-6">Ideate</h3>
              <p className="text-gray-800">Brainstorm solutions, sketch concepts, and create initial wireframes for improved flows.</p>
            </div>

            {/* Prototype */}
            <div className="bg-white text-black rounded-2xl p-8">
              <h3 className="text-[24px] mb-6">Prototype</h3>
              <p className="text-gray-800">Develop interactive prototypes, test variations, and refine based on user feedback.</p>
            </div>

            {/* Testing */}
            <div className="bg-white text-black rounded-2xl p-8">
              <h3 className="text-[24px] mb-6">Testing</h3>
              <p className="text-gray-800">.</p>
            </div>
          </div>
        </section>

        {/* Audit Report Section */}
        <section className="py-16 mb-24">
          <div className="border border-gray-700 bg-black/50 backdrop-blur-sm rounded-3xl p-12">
            <h2 className="text-[48px] mb-12">Audit Report</h2>
            <div className="grid grid-cols-3 gap-6">
              <div className="bg-white rounded-2xl overflow-hidden aspect-video">
                <ImageWithFallback 
                  src="https://ik.imagekit.io/36vvvfgygm/image%20kit/heuristic.PNG?updatedAt=1764311988746"
                  alt="Audit Screenshot 1"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-white rounded-2xl overflow-hidden aspect-video p-8 flex items-center justify-center">
                <div className="text-black text-center">
                  <div className="text-[64px] mb-4">📊</div>
                  <p>Usability Analysis</p>
                </div>
              </div>
              <div className="bg-white rounded-2xl overflow-hidden aspect-video">
                <ImageWithFallback 
                  src="https://ik.imagekit.io/36vvvfgygm/image%20kit/Capture%203.PNG"
                  alt="Audit Screenshot 3"
                  className="w-full h-full object-cover"
                />
              </div>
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
                  src="https://ik.imagekit.io/36vvvfgygm/image%20kit/Captur2.PNG"
                  alt="Wireframe 1"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-white rounded-2xl overflow-hidden aspect-[3/4]">
                <ImageWithFallback 
                  src="https://ik.imagekit.io/36vvvfgygm/image%20kit/Captur1.PNG"
                  alt="Wireframe 2"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-white rounded-2xl overflow-hidden aspect-[3/4]">
                <ImageWithFallback 
                  src="https://ik.imagekit.io/36vvvfgygm/image%20kit/Capture6.PNG?updatedAt=1764311986935"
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
                  src=""
                  alt="Prototype 1"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-white rounded-2xl overflow-hidden aspect-video">
                <ImageWithFallback 
                  src="https://ik.imagekit.io/36vvvfgygm/image%20kit/Capture5.PNG?updatedAt=1764311985649"
                  alt="Prototype 2"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-white rounded-2xl overflow-hidden aspect-video">
                <ImageWithFallback 
                  src="https://images.unsplash.com/photo-1748801583975-720cb5e4985e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcHAlMjBwcm90b3R5cGUlMjBzY3JlZW58ZW58MXx8fHwxNzY0MzEyNjkzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Prototype 3"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            {/* Prototype Link */}
            <div className="flex justify-center">
              <a 
                href="#" 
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

import { Link } from 'react-router-dom';
import { Home, User, Briefcase, MessageSquare, Search, GraduationCap } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export default function Project1Page() {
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
          <h1 className="text-[80px] mb-8">GetGo</h1>
          <div className="flex gap-4 mb-12">
            <span className="px-6 py-2 bg-white/10 border border-gray-600 rounded-full flex items-center gap-2">
              <Search className="w-4 h-4" />
              UI/UX Design
            </span>
            <span className="px-6 py-2 bg-white/10 border border-gray-600 rounded-full flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              Web Design
            </span>
          </div>

          {/* Project Overview */}
          <div className="max-w-4xl border border-orange-700/50 bg-black/50 backdrop-blur-sm p-12 rounded-3xl mb-24">
            <p className="text-gray-300 leading-relaxed">
              Users find it difficult to navigate the GetGO platform, particularly when creating campaigns, making donations, registering schools, and locating key information such as fees—resulting in low engagement and reduced fundraising success.
            </p>
          </div>
        </section>

        {/* Problem Statement & Trends Section */}
        <section className="py-16 grid grid-cols-2 gap-8 mb-24">
          {/* Problem Statement Card */}
          <div className="bg-white text-black rounded-3xl p-10">
            <h2 className="text-[32px] mb-8">Problem<br />Statement</h2>
            <p className="text-gray-800 leading-relaxed mb-8">
              Improve the platform by simplifying navigation, offering step-by-step flows for campaign creation and school registration, increasing visibility of key information, and implementing usability insights to boost trust and engagement.
            </p>
          </div>

          {/* User Trends Card */}
          <div className="bg-white text-black rounded-3xl p-10">
            <h2 className="text-[32px] mb-8">User Needs &<br />Struggles</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-orange-600 mb-2">User Need</h3>
                <p className="text-gray-800">Donors: need a quick, simple, and trustworthy way to find and donate to campaign.</p>
              </div>
              <div>
                <h3 className="text-orange-600 mb-2">User Need</h3>
                <p className="text-gray-800">Campaign creators: need a guided and intuitive campaign setup process.</p>
              </div>
              <div>
                <h3 className="text-orange-600 mb-2">Struggle</h3>
                <p className="text-gray-800">Schools: need a clear and easy registration and verification journey.</p>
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
              <p className="text-gray-800">Run usability tests, measure task success, satisfaction, and iterate to optimize the experience..</p>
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
                  src="https://images.unsplash.com/photo-1680016661694-1cd3faf31c3a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1eCUyMHdpcmVmcmFtZSUyMGRlc2lnbnxlbnwxfHx8fDE3NjQzNDczNjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Wireframe 1"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-white rounded-2xl overflow-hidden aspect-[3/4]">
                <ImageWithFallback 
                  src="https://ik.imagekit.io/36vvvfgygm/image%20kit/Captur2.PNG?updatedAt=1764349173632"
                  alt="Wireframe 2"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-white rounded-2xl overflow-hidden aspect-[3/4]">
                <ImageWithFallback 
                  src="https://ik.imagekit.io/36vvvfgygm/image%20kit/Captur1.PNG?updatedAt=1764349173587"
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
                  src="https://ik.imagekit.io/36vvvfgygm/image%20kit/Capture5.PNG?updatedAt=1764311985649"
                  alt="Prototype 1"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-white rounded-2xl overflow-hidden aspect-video">
                <ImageWithFallback 
                  src="https://ik.imagekit.io/36vvvfgygm/image%20kit/Capture6.PNG?updatedAt=1764311986935"
                  alt="Prototype 2"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-white rounded-2xl overflow-hidden aspect-video">
                <ImageWithFallback 
                  src="https://ik.imagekit.io/36vvvfgygm/image%20kit/Capture7.PNG?updatedAt=1764311987975"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            {/* Prototype Links */}
            <div className="flex justify-center gap-6">
              <a 
                href="https://www.figma.com/proto/pMNIupCrNpmgkefhtnDxAO/Untitled?node-id=40-71&p=f&t=K2cCXRvrG1FI0gu6-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1" 
                className="inline-flex items-center gap-3 px-8 py-4 border-2 border-orange-600 hover:border-orange-500 rounded-full transition text-white hover:text-orange-300"
              >
                <span>View Interactive Prototype</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
              <a 
                href="https://www.getgofund.org/" 
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-orange-600 hover:bg-orange-700 rounded-full transition text-white"
              >
                <span>Visit Live Site</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </div>
        </section>

        {/* Reference Section */}
        <section className="py-16 mb-24">
          <div className="border border-gray-700 bg-black/50 backdrop-blur-sm rounded-3xl p-12">
            <h2 className="text-[48px] mb-12">Reference</h2>
            <div className="bg-gradient-to-br from-gray-900 to-black border border-orange-700/50 rounded-2xl p-8 max-w-2xl">
              <h3 className="text-[24px] text-orange-600 mb-6">Project Reference</h3>
              <div className="space-y-4 text-gray-300">
                <div>
                  <p className="text-gray-400 mb-1">Name</p>
                  <p className="text-white">GetGO Ceo:Donna Shefer</p>
                </div>
                <div>
                  <p className="text-gray-400 mb-1">Contact</p>
                  <p className="text-white">+27 837133050</p>
                </div>
                <div>
                  <p className="text-gray-400 mb-1">Email</p>
                  <p className="text-white">donna@getgofund.org</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

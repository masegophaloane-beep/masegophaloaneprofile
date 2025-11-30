import { Link } from 'react-router-dom';
import { Home, User, Briefcase, MessageSquare, Search, GraduationCap } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export default function Project3Page() {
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
          <h1 className="text-[80px] mb-8">MLO</h1>
          <div className="flex gap-4 mb-12">
            <span className="px-6 py-2 bg-white/10 border border-gray-600 rounded-full flex items-center gap-2">
              <Search className="w-4 h-4" />
              UI/UX Design
            </span>
            <span className="px-6 py-2 bg-white/10 border border-gray-600 rounded-full flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              Mobile App
            </span>
          </div>

          {/* Project Overview */}
          <div className="max-w-4xl border border-orange-700/50 bg-black/50 backdrop-blur-sm p-12 rounded-3xl mb-24">
            <p className="text-gray-300 leading-relaxed">
              MLO is the educational initiative you created to support early childhood development specifically within the computer literacy space. It focused on helping young children understand foundational digital concepts such as how computers work, what input and output are, and the role of components like storage and the CPU.
            </p>
          </div>
        </section>

        {/* Problem Statement & Trends Section */}
        <section className="py-16 grid grid-cols-2 gap-8 mb-24">
          {/* Problem Statement Card */}
          <div className="bg-white text-black rounded-3xl p-10">
            <h2 className="text-[32px] mb-8">Problem<br />Statement</h2>
            <p className="text-gray-800 leading-relaxed mb-8">
              Many young children lack foundational computer literacy skills, such as understanding basic computer components, input/output functions, and how digital systems operate. Traditional early learning environments often overlook structured digital literacy, leaving children unprepared for modern technology-driven learning. Existing resources are either too advanced, unengaging, or not tailored to early childhood development principles.
            </p>
          </div>

          {/* User Trends Card */}
          <div className="bg-white text-black rounded-3xl p-10">
            <h2 className="text-[32px] mb-8">User Needs &<br />Struggles</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-orange-600 mb-2">User Need</h3>
                <p className="text-gray-800">Young learners need engaging, age-appropriate digital literacy support.

Parents and educators need reliable tools to introduce computer concepts effectively.</p>
              </div>
              <div>
                <h3 className="text-orange-600 mb-2">User Need</h3>
                <p className="text-gray-800">Limited access to structured, interactive learning materials for early computer skills.</p>
              </div>
              <div>
                <h3 className="text-orange-600 mb-2">Struggle</h3>
                <p className="text-gray-800">Difficulty maintaining learner attention and motivation using traditional teaching methods.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Proposed Solution */}
        <section className="py-16 mb-24">
          <div className="border border-gray-700 bg-black/50 backdrop-blur-sm rounded-3xl p-12">
            <h2 className="text-[40px] mb-8">Proposed<br />Solution</h2>
            <p className="text-gray-300 leading-relaxed max-w-4xl">
              MLO will provide an interactive early childhood development platform focused on computer literacy, integrating playful learning, multimedia resources, and activity-based lessons. The platform will offer books, videos, activities, and guided learning paths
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
              <p className="text-gray-800">Searched and engaged with young learners, parents, and educators to understand their frustrations and needs around early computer literacy.</p>
            </div>

            {/* Define */}
            <div className="bg-white text-black rounded-2xl p-8">
              <h3 className="text-[24px] mb-6">Define</h3>
              <p className="text-gray-800"> Identified key problems: lack of age-appropriate digital literacy resources and difficulty in maintaining children’s engagement with traditional teaching methods.</p>
            </div>

            {/* Ideate */}
            <div className="bg-white text-black rounded-2xl p-8">
              <h3 className="text-[24px] mb-6">Ideate</h3>
              <p className="text-gray-800">Brainstormed creative solutions, including interactive platforms, multimedia activities, and child-centered learning approaches inspired by Montessori and Reggio Emilia.</p>
            </div>

            {/* Prototype */}
            <div className="bg-white text-black rounded-2xl p-8">
              <h3 className="text-[24px] mb-6">Prototype</h3>
              <p className="text-gray-800">Developed initial versions of the platform with basic multimedia lessons and activities to test usability and engagement with target users.</p>
            </div>

            {/* Testing */}
            <div className="bg-white text-black rounded-2xl p-8">
              <h3 className="text-[24px] mb-6">Testing</h3>
              <p className="text-gray-800">Gathered feedback from children, parents, and educators on prototypes, observing how well the content held attention and conveyed computer literacy concepts.</p>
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
                  src="https://ik.imagekit.io/36vvvfgygm/image%20kit/Captu2.PNG"
                  alt="Wireframe 1"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-white rounded-2xl overflow-hidden aspect-[3/4]">
                <ImageWithFallback 
                  src="https://ik.imagekit.io/36vvvfgygm/image%20kit/nu.PNG"
                  alt="Wireframe 2"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-white rounded-2xl overflow-hidden aspect-[3/4]">
                <ImageWithFallback 
                  src="https://ik.imagekit.io/36vvvfgygm/image%20kit/Captu3.PNG"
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
                  src="https://ik.imagekit.io/36vvvfgygm/image%20kit/Capture16.PNG?updatedAt=1764311987379"
                  alt="Prototype 1"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-white rounded-2xl overflow-hidden aspect-video">
                <ImageWithFallback 
                  src="https://ik.imagekit.io/36vvvfgygm/image%20kit/Capture18.PNG?updatedAt=1764311987387"
                  alt="Prototype 2"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-white rounded-2xl overflow-hidden aspect-video">
                <ImageWithFallback 
                  src="https://ik.imagekit.io/36vvvfgygm/image%20kit/Capture17.PNG?updatedAt=1764311987650"
                  alt="Prototype 3"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            {/* Prototype Links */}
            <div className="flex justify-center gap-6">
              <a 
                href="https://app.flutterflow.io/share/learn-cab-mini-hsn55l" 
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 border-2 border-orange-600 hover:border-orange-500 rounded-full transition text-white hover:text-orange-300"
              >
                <span>View Interactive Prototype</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
              <a 
                href="https://drive.google.com/file/d/1o-nZ4wKGYyuhPfl7OCNspLr-l5U5ynkC/view?usp=drive_link" 
                download
                className="inline-flex items-center gap-3 px-8 py-4 bg-orange-600 hover:bg-orange-700 rounded-full transition text-white"
              >
                <span>Download App</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

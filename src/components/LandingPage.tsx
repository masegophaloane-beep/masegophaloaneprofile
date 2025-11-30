import { Link } from 'react-router-dom';
import { Home, User, Briefcase, MessageSquare, Mail, Phone } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-x-hidden">
      {/* Background gradient effects */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-600/30 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-red-700/20 rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-orange-700/20 rounded-full blur-[150px] pointer-events-none" />

      {/* Left Sidebar */}
      <div className="fixed left-0 top-0 h-screen w-[60px] bg-gradient-to-b from-gray-800/50 to-gray-900/50 backdrop-blur-sm flex flex-col items-center justify-center gap-8 z-50">
        <a 
          href="#" 
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center hover:bg-orange-600 transition"
        >
          <Home className="w-5 h-5" />
        </a>
        <a 
          href="#about" 
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center hover:bg-orange-600 transition"
        >
          <User className="w-5 h-5" />
        </a>
        <a 
          href="#work" 
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center hover:bg-orange-600 transition"
        >
          <Briefcase className="w-5 h-5" />
        </a>
        <a 
          href="#contact" 
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center hover:bg-orange-600 transition"
        >
          <MessageSquare className="w-5 h-5" />
        </a>
      </div>

      {/* Header */}
      <header className="relative z-10 flex justify-between items-center px-16 py-6 ml-[60px]">
        <div className="text-orange-600 tracking-wider">Mase</div>
        <nav className="flex gap-12">
          <a href="#" className="text-white hover:text-orange-600 transition">Home</a>
          <a href="#about" className="text-gray-400 hover:text-orange-600 transition">About me</a>
          <a href="#work" className="text-gray-400 hover:text-orange-600 transition">Work</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 px-16 pt-24 pb-32 ml-[60px]">
        <h1 className="text-[120px] leading-[1.1] mb-12">
          Design<br />Portfolio
        </h1>
        <div className="flex gap-6">
          <button className="px-10 py-4 border-2 border-white rounded-full hover:bg-white hover:text-black transition">
            Masego Phaloane
          </button>
          <a 
            href="https://ik.imagekit.io/36vvvfgygm/MASEGO%20cv.pdf" 
            download
            className="px-10 py-4 bg-orange-600 rounded-full hover:bg-orange-700 transition inline-block"
          >
            Download CV
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="relative z-10 px-16 py-24 ml-[60px]">
        <div className="max-w-6xl mx-auto grid grid-cols-2 gap-16 items-center">
          {/* Profile Image */}
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-600/40 to-red-700/40 rounded-full blur-3xl" />
            <div className="relative w-[400px] h-[400px] rounded-full overflow-hidden border-8 border-orange-700/50">
              <ImageWithFallback 
                src="https://ik.imagekit.io/36vvvfgygm/image%20kit/Polish_20251120_114009336-removebg-preview.png"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* About Content */}
          <div>
            <div className="text-orange-600 text-[40px] mb-4">HI</div>
            <h2 className="text-[48px] mb-8 leading-tight">
              I'M MASEGO<br />PHALOANE
            </h2>
            <p className="text-gray-300 mb-12 max-w-md">
              I am deeply passionate by the role that UX elements in technology, dedicated to creating new we solve problems and interact with digital spaces through innovative solutions that truly connect and empower.
            </p>

           

            {/* Contact Box */}
            <div id="contact" className="bg-gradient-to-br from-gray-900 to-black border border-gray-700 rounded-2xl p-8 max-w-md">
              <div className="text-gray-400 mb-4 flex items-center gap-2">
                <div className="w-8 h-[1px] bg-gray-400" />
                Get in touch
                <div className="flex-1 h-[1px] bg-gray-400" />
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <Phone className="w-5 h-5 text-gray-400" />
                  <span className="text-white">071 7801268</span>
                </div>
                <div className="flex items-center gap-4">
                  <Mail className="w-5 h-5 text-gray-400" />
                  <span className="text-white">mphaloane9@gmail.com</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Proficiencies Section */}
      <section className="relative z-10 px-16 py-16 ml-[60px]">
        <div className="max-w-6xl mx-auto space-y-10">
          {/* Technical and design proficiencies */}
          <div>
            <h3 className="text-orange-600 text-[20px] mb-4">Technical and design proficiencies</h3>
            <div className="flex flex-wrap gap-3">
              {['Design software', 'Wireframing and prototyping', 'User research', 'Information architecture', 'Visual design', 'Interaction design', 'Design system tools', 'Usability testing tools', 'Analytics & heat-mapping tools', 'Collaboration & handoff tools'].map((skill, index) => (
                <span key={index} className="px-5 py-2 border border-orange-600/50 rounded-full text-gray-200 hover:border-orange-500 hover:text-white transition cursor-default">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Essential soft skills */}
          <div>
            <h3 className="text-orange-600 text-[20px] mb-4">Essential soft skills</h3>
            <div className="flex flex-wrap gap-3">
              {['Communication', 'Empathy', 'Problem-solving', 'Collaboration', 'Critical thinking'].map((skill, index) => (
                <span key={index} className="px-5 py-2 border border-orange-600/50 rounded-full text-gray-200 hover:border-orange-500 hover:text-white transition cursor-default">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Other valuable proficiencies */}
          <div>
            <h3 className="text-orange-600 text-[20px] mb-4">Other valuable proficiencies</h3>
            <div className="flex flex-wrap gap-3">
              {['Business acumen', 'Basic coding knowledge', 'UX writing'].map((skill, index) => (
                <span key={index} className="px-5 py-2 border border-orange-600/50 rounded-full text-gray-200 hover:border-orange-500 hover:text-white transition cursor-default">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Tools */}
          <div>
            <h3 className="text-orange-600 text-[20px] mb-4">Tools</h3>
            <div className="flex flex-wrap gap-3">
              {['Figma', 'Sketch', 'Adobe XD', 'Adobe Photoshop', 'Adobe Illustrator'].map((tool, index) => (
                <span key={index} className="px-5 py-2 border border-orange-500/70 rounded-full text-white hover:border-orange-400 hover:text-orange-300 transition cursor-default">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Recent Work Section */}
      <section id="work" className="relative z-10 px-16 py-24 ml-[60px]">
        <h2 className="text-[72px] mb-16 text-center">My recent work</h2>
        <div className="max-w-7xl mx-auto grid grid-cols-3 gap-8">
          {/* Project Card 1 */}
          <Link to="/project-1" className="group">
            <div className="bg-white/5 backdrop-blur-sm border border-gray-700 rounded-2xl overflow-hidden hover:border-orange-600 transition">
              <div className="aspect-video bg-white p-8 flex items-center justify-center">
                <ImageWithFallback 
                  src="https://ik.imagekit.io/36vvvfgygm/image%20kit/Capture20.PNG?updatedAt=1764311988255"
                  alt="UI/UX Design"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 bg-gradient-to-r from-orange-700 to-orange-600">
                <h3 className="text-white text-center">GetGo</h3>
              </div>
            </div>
          </Link>

          {/* Project Card 2 */}
          <Link to="/project-2" className="group">
            <div className="bg-white/5 backdrop-blur-sm border border-gray-700 rounded-2xl overflow-hidden hover:border-orange-600 transition">
              <div className="aspect-video bg-white p-8 flex items-center justify-center">
                <ImageWithFallback 
                  src="https://ik.imagekit.io/36vvvfgygm/image%20kit/Capture11.PNG?updatedAt=1764311987841"
                  alt="UI/UX Design"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 bg-gradient-to-r from-orange-700 to-orange-600">
                <h3 className="text-white text-center">Carregar</h3>
              </div>
            </div>
          </Link>

          {/* Project Card 3 */}
          <Link to="/project-3" className="group">
            <div className="bg-white/5 backdrop-blur-sm border border-gray-700 rounded-2xl overflow-hidden hover:border-orange-600 transition">
              <div className="aspect-video bg-white p-8 flex items-center justify-center">
                <ImageWithFallback 
                  src="https://ik.imagekit.io/36vvvfgygm/image%20kit/Capture17.PNG?updatedAt=1764311987650"
                  alt="UI/UX Design"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 bg-gradient-to-r from-orange-700 to-orange-600">
                <h3 className="text-white text-center">MLO</h3>
              </div>
            </div>
          </Link>
        </div>
      </section>

      

      {/* Footer */}
      <footer className="relative z-10 bg-orange-700 py-8 ml-[60px]">
        <div className="px-16 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Home className="w-5 h-5" />
            <span>Home</span>
          </div>
          <div className="flex items-center gap-2">
            <User className="w-5 h-5" />
            <span>About me</span>
          </div>
          <div className="flex items-center gap-2">
            <Briefcase className="w-5 h-5" />
            <span>Work</span>
          </div>
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            <span>Contact</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

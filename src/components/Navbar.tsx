import { Command } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 bg-white/80 backdrop-blur-sm z-50">
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 border border-gray-200 rounded-lg flex items-center justify-center text-gray-900">
             <Command size={20} strokeWidth={1.5} />
        </div>
      </div>
      <div className="flex items-center gap-8">
        <a href="#" className="text-sm font-medium text-gray-600 hover:text-black">Our Team</a>
        <a href="#" className="text-sm font-medium text-gray-600 hover:text-black">Join Us</a>
        <button className="bg-gray-900 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-black transition-colors">
          Get in touch
        </button>
      </div>
    </nav>
  );
}

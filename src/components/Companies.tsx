import { ArrowUpRight } from 'lucide-react';

export default function Companies() {
  return (
    <section className="py-24 px-6 bg-white">
       <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-medium text-gray-900 mb-6 font-serif">
             Companies built <br /> to last
          </h2>
          <p className="text-lg text-gray-500 leading-relaxed font-light max-w-2xl mb-10">
             We partner with founders building infrastructure that becomes essential to how modern enterprises operate.
          </p>
          <button className="bg-white border border-gray-200 text-gray-900 px-6 py-2.5 rounded-md font-medium hover:bg-gray-50 transition-colors flex items-center gap-2 text-sm shadow-sm">
             Get in touch <ArrowUpRight size={16} className="text-gray-400" />
          </button>
       </div>
    </section>
  );
}

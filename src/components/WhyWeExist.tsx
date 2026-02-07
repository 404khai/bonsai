import { ArrowUpRight, Database, Cpu, Layers } from 'lucide-react';

export default function WhyWeExist() {
  return (
    <section className="py-24 px-6 border-b border-gray-200 bg-white">
      <div className="grid md:grid-cols-2 gap-16 max-w-6xl mx-auto">
        {/* Left Content */}
        <div className="relative">
          <h2 className="text-4xl font-medium text-gray-900 mb-8 font-serif">Why we exist</h2>
          
          <div className="absolute -top-6 left-48 hidden md:block">
             <div className="font-hand text-xl text-gray-500 transform -rotate-12">
               Because you <br/> probably asked <br/> so eh...
               <svg className="w-8 h-8 absolute -bottom-4 -left-4 text-gray-400 transform rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
               </svg>
             </div>
          </div>

          <div className="space-y-6 text-gray-600 text-lg leading-relaxed font-light">
            <p>
              The next decade of enterprise value will be created by companies that understand how to build infrastructure for intelligence—not just software.
            </p>
            <p>
              We operate at the intersection of data systems, automation, and artificial intelligence, building companies that are designed to scale with the complexity of modern infrastructure.
            </p>
            <p>
              Our thesis is simple: the winners will be those who can turn raw data into deployed intelligence faster, cheaper, and more reliably than anyone else.
            </p>
          </div>

          <button className="mt-10 bg-white border border-gray-200 text-gray-900 px-6 py-2.5 rounded-md font-medium hover:bg-gray-50 transition-colors flex items-center gap-2 text-sm shadow-sm">
            Get in touch <ArrowUpRight size={16} className="text-gray-400" />
          </button>
        </div>

        {/* Right Diagram */}
        <div className="bg-gray-50 rounded-xl p-8 border border-gray-200 relative">
             <div className="space-y-4">
                 {/* Input Layer */}
                 <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm relative">
                    <div className="absolute top-4 right-4 text-gray-300">...</div>
                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Input Layer</div>
                    <div className="flex items-start gap-3">
                        <Database className="text-orange-400 mt-1" size={20} />
                        <div>
                            <div className="font-medium text-gray-900">Data Infrastructure</div>
                            <div className="text-sm text-gray-500">Collection, storage, transformation</div>
                        </div>
                    </div>
                 </div>

                 {/* Arrow */}
                 <div className="flex justify-center text-gray-300">
                    ↓
                 </div>

                 {/* Processing Layer */}
                 <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm relative">
                    <div className="absolute top-4 right-4 text-gray-300">...</div>
                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Processing Layer</div>
                     <div className="flex items-start gap-3">
                        <Cpu className="text-blue-400 mt-1" size={20} />
                        <div>
                            <div className="font-medium text-gray-900">Intelligence Engine</div>
                            <div className="text-sm text-gray-500">Collection, storage, transformation</div>
                        </div>
                    </div>
                 </div>

                 {/* Arrow */}
                 <div className="flex justify-center text-gray-300">
                    ↓
                 </div>

                 {/* Output Layer */}
                 <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm relative">
                    <div className="absolute top-4 right-4 text-gray-300">...</div>
                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Output Layer</div>
                     <div className="flex items-start gap-3">
                        <Layers className="text-green-400 mt-1" size={20} />
                        <div>
                            <div className="font-medium text-gray-900">Product Delivery</div>
                            <div className="text-sm text-gray-500">APIs, interfaces, outcomes</div>
                        </div>
                    </div>
                    
                    <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center text-xs">
                        <span className="text-blue-500 bg-blue-50 px-2 py-1 rounded">End-to-end latency: 34ms</span>
                        <span className="text-green-500 bg-green-50 px-2 py-1 rounded">99.99% uptime</span>
                    </div>
                 </div>
             </div>
        </div>
      </div>
    </section>
  );
}

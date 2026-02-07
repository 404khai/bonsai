import { ArrowUpRight, TrendingUp, Users, Zap, DollarSign, Target, BarChart3 } from 'lucide-react';

export default function BuiltToScale() {
  return (
    <section className="py-24 px-6 border-b border-gray-200 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 relative">
             <div className="max-w-2xl">
                 <h2 className="text-4xl font-medium text-gray-900 mb-6 font-serif relative inline-block">
                    Built to scale <br /> with precision
                    <div className="absolute -top-8 -right-48 hidden md:block">
                        <div className="font-hand text-lg text-gray-500 transform -rotate-6 w-40">
                            We've got some records you'd really wanna know.
                            <svg className="w-8 h-8 absolute top-8 -left-8 text-gray-400 transform rotate-180 scale-x-[-1]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                        </div>
                    </div>
                 </h2>
                 <p className="text-lg text-gray-500 leading-relaxed font-light">
                    Our portfolio companies operate at levels that define industry standards for performance, reliability, and return on invested capital.
                 </p>
             </div>
             <button className="mt-8 md:mt-0 bg-white border border-gray-200 text-gray-900 px-6 py-2.5 rounded-md font-medium hover:bg-gray-50 transition-colors flex items-center gap-2 text-sm shadow-sm">
                Get in touch <ArrowUpRight size={16} className="text-gray-400" />
             </button>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="p-8 bg-gray-50 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4 mb-6">
                    <div className="p-2 bg-white rounded-md border border-gray-200">
                        <TrendingUp size={20} className="text-gray-700" />
                    </div>
                    <div className="text-sm text-gray-500">Valuation multiple <br/> across portfolio</div>
                </div>
                <div className="mb-2">
                    <span className="text-4xl font-semibold text-gray-900">5.7x</span>
                </div>
                <div className="text-xs text-gray-500">vs. industry avg. of 2.3x</div>
            </div>

            {/* Card 2 */}
            <div className="p-8 bg-gray-50 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4 mb-6">
                    <div className="p-2 bg-white rounded-md border border-gray-200">
                        <Users size={20} className="text-gray-700" />
                    </div>
                    <div className="text-sm text-gray-500">Monthly customers <br/> reached</div>
                </div>
                <div className="mb-2">
                    <span className="text-4xl font-semibold text-gray-900">700</span>
                </div>
                <div className="text-xs text-gray-500">35% growth quarter-over-quarter</div>
            </div>

            {/* Card 3 */}
            <div className="p-8 bg-gray-50 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4 mb-6">
                    <div className="p-2 bg-white rounded-md border border-gray-200">
                        <Zap size={20} className="text-gray-700" />
                    </div>
                    <div className="text-sm text-gray-500">More output with 3.4x <br/> less cost</div>
                </div>
                <div className="mb-2">
                    <span className="text-4xl font-semibold text-gray-900">1.9x</span>
                </div>
                <div className="text-xs text-gray-500">Infrastructure efficiency gain</div>
            </div>

             {/* Card 4 */}
             <div className="p-8 bg-gray-50 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4 mb-6">
                    <div className="p-2 bg-white rounded-md border border-gray-200">
                        <DollarSign size={20} className="text-gray-700" />
                    </div>
                    <div className="text-sm text-gray-500">ROI increase on data <br/> infrastructure</div>
                </div>
                <div className="mb-2">
                    <span className="text-4xl font-semibold text-gray-900">470%</span>
                </div>
                <div className="text-xs text-gray-500">Measured over 18-month period</div>
            </div>

            {/* Card 5 */}
            <div className="p-8 bg-gray-50 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4 mb-6">
                    <div className="p-2 bg-white rounded-md border border-gray-200">
                        <Target size={20} className="text-gray-700" />
                    </div>
                    <div className="text-sm text-gray-500">Integration level <br/> overhead</div>
                </div>
                <div className="mb-2">
                    <span className="text-4xl font-semibold text-gray-900">10%</span>
                </div>
                <div className="text-xs text-gray-500">Best-in-class deployment speed</div>
            </div>

            {/* Card 6 */}
            <div className="p-8 bg-gray-50 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4 mb-6">
                    <div className="p-2 bg-white rounded-md border border-gray-200">
                        <BarChart3 size={20} className="text-gray-700" />
                    </div>
                    <div className="text-sm text-gray-500">System uptime <br/> guarantee</div>
                </div>
                <div className="mb-2">
                    <span className="text-4xl font-semibold text-gray-900">99.99%</span>
                </div>
                <div className="text-xs text-gray-500">Across all production workloads</div>
            </div>
        </div>
      </div>
    </section>
  );
}

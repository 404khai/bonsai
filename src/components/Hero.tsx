import { ArrowUpRight, Activity, Database, Zap, CheckCircle2 } from 'lucide-react';

export default function Hero() {
  return (
    <section className="pt-20 pb-20 px-6 flex flex-col items-center text-center overflow-hidden">
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-gray-900 max-w-4xl mb-6 font-sans">
        The venture lab for next-generation AI & data companies.
      </h1>
      <p className="text-lg text-gray-500 max-w-2xl mb-10 leading-relaxed font-light">
        We build, acquire, and scale companies that redefine how data infrastructure, automation, and intelligence empower the next decade of innovation.
      </p>
      <div className="flex items-center gap-4 mb-20">
        <button className="bg-gray-900 text-white px-6 py-2.5 rounded-md font-medium hover:bg-black transition-colors text-sm">
          View portfolio
        </button>
        <button className="bg-white border border-gray-200 text-gray-900 px-6 py-2.5 rounded-md font-medium hover:bg-gray-50 transition-colors flex items-center gap-2 text-sm shadow-sm">
          Get in touch <ArrowUpRight size={16} className="text-gray-400" />
        </button>
      </div>
      
      {/* Dashboard Mockup */}
      <div className="w-full max-w-5xl relative">
          {/* Background blurred elements */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-pink-100 via-purple-50 to-blue-50 opacity-50 blur-3xl -z-10 rounded-full"></div>
          
          {/* Main Card */}
          <div className="bg-white rounded-xl border border-gray-200 shadow-xl overflow-hidden text-left">
              {/* Card Header */}
              <div className="border-b border-gray-100 bg-gray-50/50 px-6 py-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-400"></div>
                      <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                      <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  </div>
              </div>
              
              {/* Dashboard Content */}
              <div className="p-8">
                  <div className="flex items-center justify-between mb-8">
                      <div>
                          <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Dashboard</div>
                          <h3 className="text-2xl font-medium text-gray-900">Project Overview</h3>
                      </div>
                  </div>

                  {/* Metrics Grid */}
                  <div className="grid grid-cols-3 gap-6 mb-8">
                      {/* Metric 1 */}
                      <div className="p-5 border border-gray-100 rounded-lg bg-white shadow-sm">
                          <div className="flex items-center gap-2 text-gray-500 mb-4">
                              <Activity size={16} />
                              <span className="text-xs font-medium uppercase tracking-wide">Active Models</span>
                          </div>
                          <div className="flex items-end justify-between">
                              <span className="text-4xl font-semibold text-gray-900">247</span>
                              <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">+12% from last month</span>
                          </div>
                      </div>
                      
                      {/* Metric 2 */}
                      <div className="p-5 border border-gray-100 rounded-lg bg-white shadow-sm">
                          <div className="flex items-center gap-2 text-gray-500 mb-4">
                              <Database size={16} />
                              <span className="text-xs font-medium uppercase tracking-wide">Data Processed</span>
                          </div>
                          <div className="flex items-end justify-between">
                              <span className="text-4xl font-semibold text-gray-900">5.7TB</span>
                              <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-full">Across 34 pipelines</span>
                          </div>
                      </div>

                       {/* Metric 3 */}
                       <div className="p-5 border border-gray-100 rounded-lg bg-white shadow-sm">
                          <div className="flex items-center gap-2 text-gray-500 mb-4">
                              <Zap size={16} />
                              <span className="text-xs font-medium uppercase tracking-wide">Inference Speed</span>
                          </div>
                          <div className="flex items-end justify-between">
                              <span className="text-4xl font-semibold text-gray-900">34ms</span>
                              <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">Average response time</span>
                          </div>
                      </div>
                  </div>

                  {/* System Status List */}
                  <div className="border border-gray-100 rounded-lg bg-gray-50/30 p-6">
                      <div className="flex items-center gap-2 text-gray-500 mb-6">
                          <Activity size={16} />
                          <span className="text-xs font-medium uppercase tracking-wide">System Status</span>
                      </div>
                      <div className="space-y-4">
                          {[
                              { name: 'Data Pipeline', status: 'Operational' },
                              { name: 'Model Inference', status: 'Operational' },
                              { name: 'API Gateway', status: 'Operational' }
                          ].map((item, i) => (
                              <div key={i} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0 last:pb-0">
                                  <div className="flex items-center gap-3">
                                      <CheckCircle2 size={18} className="text-gray-900" />
                                      <span className="text-sm font-medium text-gray-700">{item.name}</span>
                                  </div>
                                  <div className="flex items-center gap-2">
                                      <span className="text-sm text-gray-500">{item.status}</span>
                                      <ArrowUpRight size={14} className="text-gray-400" />
                                  </div>
                              </div>
                          ))}
                      </div>
                  </div>
              </div>
          </div>
      </div>
    </section>
  );
}

import React from "react";
import { ACTIVITIES_DATA } from "@/data/nastcData";
import { Calendar, MapPin, Award, CheckCircle, ArrowRight } from "lucide-react";

export const ActivitiesSection: React.FC = () => {
  return (
    <section id="activities" className="py-20 bg-transparent transition-colors border-t border-slate-200/80 dark:border-[#43282c]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
          <div>
            <span className="text-xs font-bold tracking-widest text-[#b31224] dark:text-[#ff4d64] uppercase mb-2 block">
              On-Ground Impact
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
              Our Activities
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-rose-100/80 mt-2 max-w-xl">
              From college auditoriums to grassroots communities, here is where awareness turns into action.
            </p>
          </div>

          <a
            href="mailto:official.nastc@gmail.com?subject=Invite%20NASTC%20for%20Awareness%20Program"
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-5 py-3 rounded-xl bg-[#b31224] text-white hover:bg-[#940d1e] shadow-md shadow-[#b31224]/25 transition-all hover:-translate-y-0.5"
          >
            <span>Invite Us to Your Campus</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Blood-Red Themed Program Showcase Card */}
        <div className="space-y-6">
          {ACTIVITIES_DATA.map((activity, index) => (
            <div
              key={index}
              className="rounded-3xl bg-gradient-to-br from-[#a31223] via-[#850d1b] to-[#5c0812] text-white border border-[#ff6b81]/35 p-7 sm:p-10 shadow-2xl shadow-[#a31223]/30 hover:shadow-[#b81427]/45 transition-all duration-300"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-1.5 rounded-full bg-white text-[#b31224] shadow-sm">
                  <Award className="w-3.5 h-3.5 text-[#b31224]" />
                  {activity.category}
                </span>

                <div className="flex items-center gap-4 text-xs text-rose-100">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#ff6b81]" />
                    {activity.location}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#ff6b81]" />
                    {activity.date}
                  </span>
                </div>
              </div>

              <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mb-3 leading-snug">
                {activity.title}
              </h3>

              <p className="text-sm text-rose-100/90 leading-relaxed mb-6 font-normal">
                {activity.description}
              </p>

              {/* Highlights & Modules Box inside Blood Red Card */}
              <div className="bg-black/25 rounded-2xl p-5 sm:p-6 border border-white/20">
                <h4 className="text-xs font-bold uppercase tracking-wider text-[#ffccd2] mb-3">
                  Key Modules & Student Initiatives
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activity.highlights.map((h, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-2.5 text-xs text-rose-100">
                      <CheckCircle className="w-4 h-4 text-[#ff8f9c] mt-0.5 flex-shrink-0" />
                      <span className="leading-snug">{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

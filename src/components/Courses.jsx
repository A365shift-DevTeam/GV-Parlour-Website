import React from 'react';
import { Clock, CheckCircle2, ChevronRight, BookOpen, UserCheck } from 'lucide-react';
import openChatbot from '../utils/openChatbot';
import { SectionIntro, LightAtmosphere } from './SectionIntro';

export default function Courses({ theme }) {
  const isDark = theme !== 'light';

  const courses = [
    {
      id: 'basic',
      title: 'Basic Level',
      duration: '2 Weeks',
      badge: 'Foundation',
      modules: [
        'Personal Grooming',
        'Threading',
        'Manicure & Pedicure',
        'Hair Wash',
        'Hair Cut',
        '3 Types of Nail Polish',
        'Temporary Nail Fixing',
      ],
      trainingMode: 'Theory + Practical',
    },
    {
      id: 'standard',
      title: 'Standard Level',
      duration: '3 Months',
      badge: 'Most Popular',
      popular: true,
      modules: [
        'All Basic Course modules',
        'Head Spa',
        'Gel Nail Polish',
        'Facial',
        'Luxury Treatments',
        'Product Knowledge',
        'Hair Cut – 6 Types',
      ],
      additionalPerks: ['Spoken English', 'Personality Development', 'Marketing', 'Placement Support'],
      trainingMode: 'Theory + Practical',
    },
    {
      id: 'advanced',
      title: 'Advanced Level',
      duration: '6 Months',
      badge: 'Mastery',
      modules: [
        'Basic modules included',
        'Advanced Skin Treatments',
        'Advanced Hair Treatments',
        'Advanced Nail Techniques',
        'Client consultation mastery',
      ],
      trainingMode: 'Theory + Practical',
    },
  ];

  const specializations = [
    {
      title: 'Bridal & HD Makeover Expert',
      role: 'Clinical & Bridal Makeover',
      desc: 'Professional HD bridal makeup, traditional saree draping, and flawless event styling.',
    },
    {
      title: 'Master Cosmetologist',
      role: 'Founder & Beauty Master',
      desc: 'Certified expert in modern hair aesthetics, skin therapy, and custom beauty consultations.',
    },
    {
      title: 'Hair Aesthetics & Styling',
      role: 'Precision Hair Cut & Color',
      desc: 'Specialist in modern haircuts, balayage hair coloring, keratin smoothing, and hair spa.',
    },
  ];

  return (
    <section
      id="courses"
      className={`py-10 sm:py-12 lg:py-14 transition-colors duration-300 relative overflow-hidden ${
        isDark ? 'bg-[#0A0907] text-stone-100' : 'bg-[#F0E8D9] text-stone-900'
      }`}
    >
      {!isDark && <LightAtmosphere />}

      <div className="section-wrap relative z-10 space-y-8 sm:space-y-10 lg:space-y-12">
        <SectionIntro
          eyebrow="Academy"
          title="Our"
          accent="Courses"
          sub="Certified training tracks — theory plus hands-on practicals. Placement support on Standard track."
          isDark={isDark}
        />

        <div className="space-y-4 sm:space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 items-stretch">
            {courses.map((course, cIdx) => (
              <article
                key={course.id}
                className={`relative rounded-[1.6rem] p-6 sm:p-7 flex flex-col transition-all duration-300 ${
                  course.popular
                    ? isDark
                      ? 'bg-gradient-to-b from-[#1a1710] to-[#0e0c09] border border-[#D4AF37]/50 shadow-[0_0_40px_-12px_rgba(212,175,55,0.4)] md:-translate-y-2'
                      : 'bg-white border border-[#D4AF37]/60 shadow-xl md:-translate-y-2'
                    : isDark
                      ? 'bg-white/[0.03] border border-white/10 hover:border-[#D4AF37]/30'
                      : 'bg-white/80 border border-stone-200 hover:border-[#D4AF37]/40'
                }`}
              >
                {course.popular && (
                  <div className="absolute -top-3 left-6 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-[0.14em] bg-[#D4AF37] text-black shadow-md">
                    {course.badge}
                  </div>
                )}

                <div className="flex items-start justify-between gap-3 mb-5">
                  <div>
                    <span
                      className={`text-4xl font-semibold leading-none ${
                        isDark ? 'text-[#D4AF37]/50' : 'text-[#D4AF37]/70'
                      }`}
                    >
                      0{cIdx + 1}
                    </span>
                    <h4 className={`text-xl font-semibold mt-2 ${isDark ? 'text-white' : 'text-stone-900'}`}>
                      {course.title}
                    </h4>
                    {!course.popular && (
                      <span className={`text-[10px] font-bold uppercase tracking-wider ${isDark ? 'text-stone-500' : 'text-stone-400'}`}>
                        {course.badge}
                      </span>
                    )}
                  </div>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border shrink-0 ${
                      isDark
                        ? 'bg-black/40 border-[#D4AF37]/30 text-[#E7C960]'
                        : 'bg-[#D4AF37]/10 border-[#D4AF37]/30 text-[#8A6D1F]'
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5" />
                    {course.duration}
                  </span>
                </div>

                <div className="gold-rule mb-5" />

                <ul className="space-y-2 flex-1">
                  {course.modules.map((mod) => (
                    <li
                      key={mod}
                      className={`flex items-start gap-2 text-xs sm:text-[13px] ${
                        isDark ? 'text-stone-300' : 'text-stone-700'
                      }`}
                    >
                      <CheckCircle2
                        className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${isDark ? 'text-[#D4AF37]' : 'text-[#8A6D1F]'}`}
                      />
                      <span>{mod}</span>
                    </li>
                  ))}
                </ul>

                {course.additionalPerks && (
                  <p className={`mt-4 text-xs leading-relaxed ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
                    <strong className={isDark ? 'text-[#E7C960]' : 'text-[#8A6D1F]'}>Also includes: </strong>
                    {course.additionalPerks.join(' · ')}
                  </p>
                )}

                <div className={`mt-6 pt-5 border-t space-y-3 ${isDark ? 'border-white/10' : 'border-stone-200'}`}>
                  <span className={`flex items-center gap-1.5 text-[11px] ${isDark ? 'text-stone-500' : 'text-stone-500'}`}>
                    <UserCheck className="w-3.5 h-3.5 text-emerald-500" />
                    {course.trainingMode}
                  </span>
                  <a href="#contact" onClick={openChatbot} className="btn-gold w-full !rounded-xl">
                    Enroll Now
                    <ChevronRight className="w-4 h-4" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Custom course strip */}
          <div
            className={`rounded-[1.6rem] p-5 sm:p-7 border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 ${
              isDark
                ? 'bg-white/[0.03] border-[#D4AF37]/25'
                : 'bg-white/80 border-[#D4AF37]/30'
            }`}
          >
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-12 h-12 rounded-2xl shrink-0 flex items-center justify-center bg-[#D4AF37] text-black">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <p className="section-eyebrow mb-1">Tailored Learning</p>
                <h4 className={`text-lg sm:text-xl font-semibold ${isDark ? 'text-white' : 'text-stone-900'}`}>
                  Prefer a custom syllabus or schedule?
                </h4>
                <p className={`text-xs sm:text-sm mt-1 ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
                  Modules, timing, and budget can be tailored to your goals.
                </p>
              </div>
            </div>
            <a href="#contact" className="btn-ghost shrink-0">
              Enquire for Custom
            </a>
          </div>
        </div>

        {/* Expertise / Specializations — original card layout */}
        <div className="space-y-4 sm:space-y-5">
          <div className="space-y-2 text-center max-w-2xl mx-auto">
            <div>
              <span
                className={`block text-[10px] font-extrabold uppercase tracking-[0.2em] ${
                  isDark ? 'text-[#D4AF37]' : 'text-[#8A6D1F]'
                }`}
              >
                Expertise
              </span>
              <h3 className={`text-xl sm:text-2xl font-bold leading-tight ${isDark ? 'text-white' : 'text-stone-900'}`}>
                Our Specializations
              </h3>
            </div>
            <p className={`text-xs sm:text-sm font-normal ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>
              Where GV Studio goes further than a standard salon.
            </p>
            <div className="gold-rule my-3" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {specializations.map((spec) => (
              <div
                key={spec.title}
                className={`rounded-3xl border p-7 transition-all duration-300 group space-y-3.5 shadow-xl ${
                  isDark
                    ? 'glass-card border-white/12 hover:border-[#D4AF37]/45'
                    : 'bg-white/85 border-stone-200 hover:border-[#D4AF37]/60 backdrop-blur-md'
                }`}
              >
                <span
                  className={`px-3 py-1 rounded-full border text-[10px] font-bold uppercase tracking-[0.15em] inline-block ${
                    isDark
                      ? 'bg-[#D4AF37]/10 border-[#D4AF37]/30 text-[#E7C960]'
                      : 'bg-[#D4AF37]/10 border-[#D4AF37]/40 text-[#8A6D1F]'
                  }`}
                >
                  {spec.role}
                </span>
                <h4 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-stone-900'}`}>
                  {spec.title}
                </h4>
                <p className={`text-xs font-normal leading-relaxed ${isDark ? 'text-stone-300' : 'text-stone-600'}`}>
                  {spec.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

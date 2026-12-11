import React, { useState } from 'react';
import {
  Clock,
  ChevronRight,
  Scissors,
  Wind,
  Palette,
  Droplets,
  Crown,
  Brush,
  Gem,
  Paintbrush,
  Eye,
  Flame,
  Hand,
  Flower2,
  Waves,
  Sparkles,
} from 'lucide-react';
import openChatbot from '../utils/openChatbot';
import { SectionIntro, LightAtmosphere } from './SectionIntro';

/* Client menu — source: GV_Studio_Service_Descriptions/*.xlsx. Row = [name, time, description] */
const HAIR_CARE = 'A professional hair-care service tailored to your preferred style and hair-care needs.';
const HAIRCUT = 'A personalised haircut to suit your preferred style, length and overall look.';
const GLOBAL = 'Global hair colour applies a single, uniform shade from roots to ends across the entire head.';
const NAIL_FINISH = 'A nail finishing service to add a polished look to your nails. Design and finish can be selected at the salon.';
const HONEY_WAX = 'A reliable, budget-friendly hair removal option using warm strip wax with soothing honey extracts.';
const RICA_WAX = 'Removal of unwanted hair using Rica wax — leaves skin nourished and hydrated rather than tacky.';
const MANICURE = 'A hand and nail-care treatment that includes nail grooming and a neat finish.';
const PEDICURE = 'A foot-care treatment that includes nail grooming and a relaxing care routine.';
const SUN_SKIN = 'A skin-care service designed to help refresh the appearance of sun-exposed skin. Suitability can be discussed before the service.';
const BRIGHT_SKIN = 'A skin-care service designed to help refresh the appearance of skin. Enhances skin brightness and smoothness.';
const FACIAL = 'A relaxing facial treatment with cleansing and skin care selected to suit your needs.';

const CATEGORIES = [
  {
    id: 'hair',
    label: 'Hair',
    groups: [
      {
        title: 'Haircuts',
        items: [
          ['Straight Haircut', '30 min', HAIRCUT],
          ['U Haircut', '30 min', HAIRCUT],
          ['V Haircut', '30 min', HAIRCUT],
          ['Style Haircuts', '30 min', HAIRCUT],
        ],
      },
      {
        title: 'Wash & styling',
        items: [
          ['Hair Wash', '20 min', HAIR_CARE],
          ['Blow-dry Setting', '45 min', HAIR_CARE],
          ['Ironing', '45 min', HAIR_CARE],
          ['Tongs', '45 min', HAIR_CARE],
        ],
      },
      {
        title: 'Hair colour',
        items: [
          ['Root Touch-up', '1 hr 15 min', HAIR_CARE],
          ['Highlights [per foil]', '1 hr 30 min', 'Selected sections or strands of hair are lightened or coloured, commonly using foil for structured brightness, and can be done as a partial or full head.'],
          ['Global [short]', '20 min', GLOBAL],
          ['Global [medium]', '20 min', GLOBAL],
          ['Global [long]', '20 min', GLOBAL],
          ['Global + Highlights', '1 hr 30 min', 'A combined service that colours your entire base shade while adding lighter foils for contrast and depth.'],
          ['Balayage Hair Colour', '1 hr 30 min', HAIR_CARE],
        ],
      },
      {
        title: 'Hair spa & treatments',
        items: [
          ['Head Massage', '45 min', HAIR_CARE],
          ['Hair Spa [short]', '45 min', HAIR_CARE],
          ['Hair Spa [medium]', '45 min', HAIR_CARE],
          ['Hair Spa [long mid back]', '45 min', HAIR_CARE],
          ['Hair Spa [long waist]', '45 min', HAIR_CARE],
          ['Split Ends [hair wash included]', '45 min', HAIR_CARE],
          ['Dandruff Treatment', '20 min', 'Includes a gentle exfoliating scrub to clear buildup, a purifying anti-dandruff wash, and a cooling, nutrient-rich scalp mask paired with a relaxing massage.'],
          ['Frizzy Hair Treatment', '1 hr', HAIR_CARE],
        ],
      },
    ],
  },
  {
    id: 'makeup',
    label: 'Makeup',
    groups: [
      {
        title: 'Bridal & engagement',
        items: [
          ['Bridal Makeup', '', 'A luxurious bridal makeup experience designed to make your special day unforgettable. Includes personalised makeup, flawless skin preparation, beautifully defined eyes and a long-lasting finish tailored to your bridal look.'],
          ['Engagement Makeup', '', 'Look radiant and elegant on your engagement day with makeup customised to your outfit, skin tone and personal style. Features flawless base makeup, beautifully defined eyes and a picture-perfect finish.'],
        ],
      },
      {
        title: 'Makeup & draping',
        items: [
          ['Basic Makeup', '', ''],
          ['Saree Draping', '', ''],
        ],
      },
    ],
  },
  {
    id: 'nails',
    label: 'Nails',
    groups: [
      {
        title: 'Polish & extensions',
        items: [
          ['Normal Polish', '20 min', 'Nails are trimmed to your preferred length, edges smoothed and shaped with a nail file, then finished with normal polish.'],
          ['Gel Polish', '30 min', 'Nails are trimmed to your preferred length, edges smoothed and shaped with a nail file, then finished with gel polish.'],
          ['Press-on Nails', '1 hr', 'Style your nails in a quick and easy way. (Lasts one week)'],
          ['Gel Extension', '1 hr 30 min', 'Lightweight, flexible and glossy. Built with a gentle, odour-free gel formula for natural-looking length and lasting shine. (Lasts 3–4 weeks)'],
          ['Polygel', '2 hr', 'Stronger than hard gel, lighter than acrylic. A durable hybrid formula custom-sculpted for extra strength without the weight or fumes. (Lasts 3–4 weeks)'],
        ],
      },
      {
        title: 'Nail art',
        items: [
          ['Nail Art [per finger]', '10 min', NAIL_FINISH],
          ['Chrome Nails [per finger]', '10 min', NAIL_FINISH],
          ['French [per finger]', '15 min', 'Nail art'],
          ['Cat Eye [per finger]', '15 min', 'Nail art'],
          ['French Chrome [per finger]', '15 min', 'Nail art'],
        ],
      },
    ],
  },
  {
    id: 'skin',
    label: 'Skin',
    groups: [
      {
        title: 'Threading',
        items: [
          ['Eyebrows', '10 min', 'Precision threading to clean up stray hairs and define your natural brow arch.'],
          ['Upper Lip', '10 min', 'Quick, gentle hair removal for a smooth, clean finish above the lip.'],
          ['Chin', '10 min', 'Thorough removal of fine or coarse hair along the chin and jawline for smooth skin.'],
          ['Sidelocks', '10 min', 'Removal of stray hairs to give a clean finish on the sidelocks.'],
          ['Full Face without Eyebrows', '20 min', 'Complete facial hair clean-up, leaving your brows untouched, for a defined and smooth look.'],
        ],
      },
      {
        title: 'Waxing',
        items: [
          ['Honey Full Arm Waxing', '30 min', HONEY_WAX],
          ['Honey Half Arm Waxing', '20 min', HONEY_WAX],
          ['Honey Full Legs Waxing', '40 min', HONEY_WAX],
          ['Honey Half Leg Waxing', '30 min', HONEY_WAX],
          ['Rica Full Arm Waxing', '20 min', RICA_WAX],
          ['Rica Half Arm Waxing', '20 min', RICA_WAX],
          ['Rica Full Leg Waxing', '20 min', RICA_WAX],
          ['Rica Half Leg Waxing', '20 min', RICA_WAX],
          ['Waxing below Nape', '20 min', RICA_WAX],
          ['Brazilian Wax Upper Lip', '10 min', 'Upper lip hair removal using stripless hard wax.'],
          ['Brazilian Wax Chin', '10 min', 'Chin hair removal using stripless hard wax.'],
          ['Brazilian Wax Full Face', '30 min', 'Full face hair removal using stripless hard wax.'],
          ['Brazilian Wax Underarms', '20 min', 'Underarm hair removal using stripless hard wax.'],
        ],
      },
      {
        title: 'Manicure & pedicure',
        items: [
          ['Manicure Regular', '45 min', MANICURE],
          ['Manicure Standard', '45 min', MANICURE],
          ['Manicure Premium [paraffin wax]', '45 min', MANICURE],
          ['Pedicure Regular', '45 min', PEDICURE],
          ['Pedicure Standard', '45 min', PEDICURE],
          ['Pedicure Premium [paraffin wax]', '45 min', PEDICURE],
        ],
      },
      {
        title: 'Facials',
        items: [
          ['Cleanup', '30 min', 'A basic skin-cleaning treatment to leave your skin feeling fresh and cared for.'],
          ['Tan Pack', '20 min', SUN_SKIN],
          ['Facial Regular', '45 min', FACIAL],
          ['Facial Standard', '45 min', SUN_SKIN],
          ['Facial Premium', '50 min', `${FACIAL} It includes a tan pack.`],
          ['Korean Glass Skin Facial', '1 hr 15 min', BRIGHT_SKIN],
        ],
      },
      {
        title: 'Hydra facials',
        items: [
          ['Hydra Facial Regular', '45 min', 'A hydrating facial focused on cleansing and adding moisture for a refreshed-looking complexion. Helps unclog pores and reduce congestion.'],
          ['Hydra Facial Standard', '1 hr', BRIGHT_SKIN],
          ['Hydra Facial Premium', '1 hr 15 min', 'Deeply cleanses, exfoliates and extracts impurities while infusing the skin with intense hydration and nourishing serums. Helps improve texture, minimise the appearance of pores, enhance radiance and restore a smooth, healthy-looking glow.'],
          ['Hydra Facial Grand', '1 hr 30 min', 'An indulgent treatment combining advanced cleansing, exfoliation, deep pore extraction, intensive hydration and premium skin-nourishing serums for an elevated, rejuvenating experience.'],
        ],
      },
      {
        title: 'Skin treatments',
        items: [
          ['Under-eye Treatment', '1 hr', SUN_SKIN],
          ['Anti-Tan Treatment', '1 hr 15 min', SUN_SKIN],
          ['Acne Treatment', '1 hr 15 min', SUN_SKIN],
          ['Anti-Ageing Treatment', '1 hr 15 min', SUN_SKIN],
        ],
      },
    ],
  },
];

const GROUP_ICONS = {
  Haircuts: Scissors,
  'Wash & styling': Wind,
  'Hair colour': Palette,
  'Hair spa & treatments': Droplets,
  'Bridal & engagement': Crown,
  'Makeup & draping': Brush,
  'Polish & extensions': Gem,
  'Nail art': Paintbrush,
  Threading: Eye,
  Waxing: Flame,
  'Manicure & pedicure': Hand,
  Facials: Flower2,
  'Hydra facials': Waves,
  'Skin treatments': Sparkles,
};

const countItems = (category) => category.groups.reduce((n, g) => n + g.items.length, 0);
const plural = (n) => `${n} ${n === 1 ? 'service' : 'services'}`;

export default function Services({ theme }) {
  const isDark = theme !== 'light';
  const [activeId, setActiveId] = useState('hair');
  const [groupIdx, setGroupIdx] = useState(0);

  const category = CATEGORIES.find((c) => c.id === activeId);
  const group = category.groups[groupIdx];
  const GroupIcon = GROUP_ICONS[group.title];
  const cellBg = isDark ? 'bg-[#13110D]' : 'bg-white';

  const selectCategory = (id) => {
    setActiveId(id);
    setGroupIdx(0);
  };

  return (
    <section
      id="services"
      className={`py-10 sm:py-12 lg:py-14 transition-colors duration-300 relative overflow-clip ${
        isDark ? 'bg-[#0A0907] text-stone-100' : 'bg-[#F0E8D9] text-stone-900'
      }`}
    >
      {!isDark && <LightAtmosphere />}

      <div className="section-wrap relative z-10 space-y-8 sm:space-y-10 lg:space-y-12">
        <SectionIntro
          eyebrow="Salon"
          title="Our"
          accent="Services"
          sub="Pick a category and a treatment group to see every service and how long it takes."
          isDark={isDark}
        />

        <div className="space-y-6 sm:space-y-8">
          <div className="flex justify-center">
            <div
              role="tablist"
              className={`flex gap-1.5 overflow-x-auto no-scrollbar p-1.5 rounded-2xl border w-full sm:w-fit max-w-full min-w-0 ${
                isDark ? 'bg-black/40 border-[#D4AF37]/25' : 'bg-white/80 border-stone-200'
              }`}
            >
              {CATEGORIES.map((c) => {
                const active = activeId === c.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => selectCategory(c.id)}
                    className={`flex-1 sm:flex-none px-4 sm:px-6 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all shrink-0 ${
                      active
                        ? 'bg-[#D4AF37] text-black shadow-md'
                        : isDark
                          ? 'text-stone-400 hover:text-white hover:bg-white/5'
                          : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100'
                    }`}
                  >
                    {c.label}
                    <span className="ml-1.5 opacity-60">{countItems(c)}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[17rem_minmax(0,1fr)] gap-4 lg:gap-6 items-start">
            {/* Group rail — horizontal chips on mobile, vertical list on desktop */}
            <nav
              aria-label={`${category.label} groups`}
              className="flex lg:flex-col gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 lg:mx-0 lg:px-0 lg:sticky lg:top-28"
            >
              {category.groups.map((g, i) => {
                const Icon = GROUP_ICONS[g.title];
                const active = i === groupIdx;
                return (
                  <button
                    key={g.title}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setGroupIdx(i)}
                    className={`shrink-0 flex items-center gap-3 rounded-2xl border px-3 py-2.5 lg:py-3 text-left transition-colors ${
                      active
                        ? isDark
                          ? 'border-[#D4AF37]/60 bg-[#D4AF37]/10'
                          : 'border-[#D4AF37]/70 bg-white shadow-sm'
                        : isDark
                          ? 'border-white/10 hover:border-[#D4AF37]/35'
                          : 'border-stone-200 bg-white/50 hover:border-[#D4AF37]/50'
                    }`}
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                        active
                          ? 'bg-[#D4AF37] text-black'
                          : isDark
                            ? 'bg-white/[0.05] text-[#E7C960]'
                            : 'bg-[#D4AF37]/10 text-[#8A6D1F]'
                      }`}
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <span className="min-w-0 pr-1">
                      <span className={`block text-sm font-semibold whitespace-nowrap ${isDark ? 'text-white' : 'text-stone-900'}`}>
                        {g.title}
                      </span>
                      <span className="block text-[11px] text-stone-500">{plural(g.items.length)}</span>
                    </span>
                  </button>
                );
              })}
            </nav>

            {/* Menu board — services share hairline gold dividers instead of floating as separate cards */}
            <div
              key={`${activeId}-${groupIdx}`}
              className={`rounded-[1.6rem] border overflow-hidden animate-fadeIn ${
                isDark ? 'border-[#D4AF37]/25 bg-[#13110D]' : 'border-[#D4AF37]/35 bg-white shadow-sm'
              }`}
            >
              <header
                className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 sm:px-7 py-5 border-b ${
                  isDark ? 'border-[#D4AF37]/25' : 'border-[#D4AF37]/30'
                }`}
              >
                <div className="flex items-center gap-4">
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${
                      isDark ? 'border-[#D4AF37]/40 text-[#E7C960]' : 'border-[#D4AF37]/50 text-[#8A6D1F]'
                    }`}
                  >
                    <GroupIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className={`text-xl sm:text-2xl font-semibold leading-tight ${isDark ? 'text-white' : 'text-stone-900'}`}>
                      {group.title}
                    </h3>
                    <p className={`text-xs mt-0.5 ${isDark ? 'text-stone-400' : 'text-stone-500'}`}>
                      {category.label}, {plural(group.items.length)}
                    </p>
                  </div>
                </div>
                <a href="#contact" onClick={openChatbot} className="btn-gold !rounded-xl shrink-0">
                  Book {group.title.toLowerCase()}
                  <ChevronRight className="w-4 h-4" />
                </a>
              </header>

              <ul
                className={`grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-px ${
                  isDark ? 'bg-[#D4AF37]/15' : 'bg-[#D4AF37]/20'
                }`}
              >
                {group.items.map(([name, time, desc]) => (
                  <li key={name} className={`flex flex-col gap-2 p-5 sm:p-6 ${cellBg}`}>
                    <div className="flex items-start justify-between gap-3">
                      <h4 className={`text-[15px] font-semibold leading-snug ${isDark ? 'text-white' : 'text-stone-900'}`}>
                        {name}
                      </h4>
                      {time && (
                        <span
                          className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap pt-0.5 text-xs font-semibold ${
                            isDark ? 'text-[#E7C960]' : 'text-[#8A6D1F]'
                          }`}
                        >
                          <Clock className="w-3.5 h-3.5" />
                          {time}
                        </span>
                      )}
                    </div>
                    {desc && (
                      <p className={`text-xs leading-relaxed ${isDark ? 'text-stone-400' : 'text-stone-600'}`}>{desc}</p>
                    )}
                  </li>
                ))}
                {/* Pad the last row so the gold grid lines never end ragged */}
                {Array.from({ length: (3 - (group.items.length % 3)) % 3 }, (_, i) => (
                  <li key={`pad3-${i}`} aria-hidden className={`hidden xl:block ${cellBg}`} />
                ))}
                {group.items.length % 2 === 1 && <li aria-hidden className={`hidden sm:block xl:hidden ${cellBg}`} />}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

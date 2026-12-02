import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, ChevronDown, ChevronUp, Quote } from 'lucide-react';
import { SmartImage } from '../components/SmartImage';
import { ImageLightbox } from '../components/ImageLightbox';
import { sketchPaintingSculptureArtworks, Artwork } from '../data/portfolio';
import { getWhatsAppUrl } from '../config/site';
import { WhatsAppIcon } from '../components/Icons';
import { SEO } from '../components/SEO';

export const Home: React.FC = () => {
  const [bioExpanded, setBioExpanded] = useState(false);
  const [statementExpanded, setStatementExpanded] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeArtworkIndex, setActiveArtworkIndex] = useState(0);

  // Remaining 9 studies (art-2 & art-10 are featured beside the Academy Study text)
  const additionalStudies = sketchPaintingSculptureArtworks.filter(
    (art) => art.id !== 'art-2' && art.id !== 'art-10'
  );

  const handleCardClick = (artwork: Artwork) => {
    const originalIndex = sketchPaintingSculptureArtworks.findIndex((a) => a.id === artwork.id);
    setActiveArtworkIndex(originalIndex !== -1 ? originalIndex : 0);
    setLightboxOpen(true);
  };

  const handleCardById = (id: string) => {
    const idx = sketchPaintingSculptureArtworks.findIndex((a) => a.id === id);
    if (idx !== -1) {
      setActiveArtworkIndex(idx);
      setLightboxOpen(true);
    }
  };

  return (
    <div className="space-y-0">
      <SEO
        title="Sanjay Rai (Bantawa) — Sculptor, Painter & Contemporary Nepali Artist"
        description="Official portfolio and retrospective archive of Sanjay Rai (Bantawa). Three decades of monumental sculpture, high-fired terracotta, Lokta paper drawings, and Kirat cosmology in Imadol, Lalitpur, Nepal."
        keywords="Sanjay Rai, Sanjay Rai Bantawa, Nepali Sculptor, Nepali Artist, Lalitpur Artist, Imadol Art Studio, Nepal Art Council, Kirat Art, Himalayan Sculpture, Lokta Paper Art, #SanjayRai, #NepaliArt, #ContemporarySculpture, #HimalayanArt"
        canonicalPath="/"
      />

      {/* SECTION 1: ARTIST PROFILE (Photo + Short Bio) */}
      <section className="relative pt-24 pb-12 sm:pt-36 sm:pb-24 overflow-hidden bg-gradient-to-b from-[#FAF8F5] via-white to-[#F8FBFF]">
        {/* Soft ethereal ambient gradients */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-sky-200/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-12 left-10 w-72 h-72 bg-blue-100/30 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-16 items-center">

            {/* Left Col: Artist Headline & Short Bio */}
            <div className="lg:col-span-7 space-y-5 sm:space-y-8 text-center lg:text-left">

              {/* Large Editorial Headline */}
              <div className="space-y-3 sm:space-y-4">
                <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-ink-900 leading-[1.12]">
                  SANJAY RAI <br />
                  <span className="italic font-normal text-stone-600 font-serif text-2xl sm:text-4xl md:text-5xl">(BANTAWA)</span>
                </h1>

                <blockquote className="relative max-w-xl mx-auto lg:mx-0 pt-1 lg:pl-4 lg:border-l-2 lg:border-sky-500/40">
                  <p className="font-serif italic text-base sm:text-lg md:text-[19px] text-ink-700 leading-relaxed">
                    “Art is a creative expression that emerges from the exploration and deep contemplation of emotions, thoughts, intellect, and philosophical concepts, and is transformed into meaningful artistic forms.”
                  </p>
                  <footer className="mt-1.5 text-[11px] sm:text-xs font-mono uppercase tracking-widest text-stone-500 font-semibold">
                    — Sanjay Rai (Bantawa)
                  </footer>
                </blockquote>
              </div>

              {/* Short / Expandable Curatorial Biography Block */}
              <div className="p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-white/90 backdrop-blur-xl border border-stone-200/80 shadow-sm space-y-3 text-left transition-all duration-300">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-[11px] sm:text-xs font-mono tracking-wider text-sky-700 uppercase font-semibold">
                    <Compass className="w-3.5 h-3.5 text-sky-600 shrink-0" />
                    <span>Curatorial Biography</span>
                  </div>
                  <span className="text-[10px] font-mono text-stone-400 uppercase tracking-wider">
                    Artist Profile
                  </span>
                </div>

                <div className="space-y-3 text-[13px] sm:text-sm text-ink-800 leading-relaxed font-sans">
                  <h2 className="font-serif text-base sm:text-lg font-bold text-ink-900">
                    Artist Profile – Sanjay Rai (Bantawa)
                  </h2>

                  <p>
                    Sanjay Rai (Bantawa) is a Nepali visual artist with over 25 years of experience in painting. His artistic practice explores Nepali identity, cultural heritage, indigenous traditions, and human experiences through expressive lines, colours, and contemporary artistic forms.
                  </p>

                  {bioExpanded && (
                    <div className="space-y-3 pt-1 animate-soft-fade text-ink-700">
                      <p>
                        He holds an Intermediate degree in Fine Arts (I.A.), a Bachelor of Fine Arts (B.F.A.) in Painting, a Master’s degree in Sociology (M.A.), and a Master of Fine Arts (M.F.A.) in Painting. His multidisciplinary academic background enriches his artistic exploration of society, culture, identity, and human relationships.
                      </p>

                      <p>
                        He has visited India, Sri Lanka, Denmark, Germany, South Korea, Japan, Belgium, France, and Hong Kong.
                      </p>

                      <p>
                        Sanjay has participated in more than 100 national and international group exhibitions and over 40 painting workshops. He has also presented several solo exhibitions, including <em className="font-serif text-ink-900">Vision 2000</em> at Bamboo Gallery, Kathmandu; <em className="font-serif text-ink-900">My Emotional Intuition</em> at Arupan Art Gallery, Kathmandu (2012 A.D.); <em className="font-serif text-ink-900">Vibes of Struggle</em> at the Nepal Academy of Fine Arts (2014 A.D.); and <em className="font-serif text-ink-900">Relationship</em> at Space Art Gallery, Hong Kong (2015 A.D.).
                      </p>

                      <p>
                        His awards and honours include Third Prize in a poster competition organized by the Ministry of Population and Environment (1994); Second Prize in a National Art Competition (1996); Hemganga Artist Prativa Puraskar (2012); Araniko Youba Kala Puraskar, awarded by the National Youth Service Fund (2012); the Eastern Regional Fine Art Award from the Ministry of Culture, Tourism and Civil Aviation (2014); and Harkajung Chhalisobha Kirant Kala Puraskar (2022).
                      </p>

                      <p>
                        He served as a lecturer at the Fine Arts College, Tribhuvan University, from 2014 to 2023 A.D.
                      </p>

                      <p>
                        He served as a board member of the Artist Society of Nepal from 2004 to 2007 and the Kirant Artist Society–Nepal from 2009 to 2014. He also served as Head of the Painting Department and a council member of the Nepal Academy of Fine Arts, Naxal, Kathmandu.
                      </p>

                      <p>
                        In addition to his painting practice, Sanjay Rai (Bantawa) is the author of the book <em className="font-serif text-ink-900">Bahuayamik Byaktitwo: Manuj Babu Mishra</em> (2022).
                      </p>

                      <p>
                        As a contemporary Nepali artist, Sanjay continues to explore the relationship between cultural memory, indigenous identity, and contemporary artistic expression through his painting practice.
                      </p>
                    </div>
                  )}
                </div>

                {/* Read More / Show Less Toggle */}
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => setBioExpanded(!bioExpanded)}
                    className="inline-flex items-center space-x-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-sky-700 hover:text-sky-900 transition-colors cursor-pointer"
                  >
                    <span>{bioExpanded ? 'Show Less' : 'Read More'}</span>
                    {bioExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                </div>

                <div className="flex flex-wrap gap-2 pt-2.5 border-t border-stone-100">
                  <span className="px-2.5 py-1 rounded-lg bg-stone-50 border border-stone-200/70 text-[11px] sm:text-xs font-mono text-stone-700 font-medium">
                    • 25+ Years Experience
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-stone-50 border border-stone-200/70 text-[11px] sm:text-xs font-mono text-stone-700 font-medium">
                    • 100+ Group Exhibitions
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-stone-50 border border-stone-200/70 text-[11px] sm:text-xs font-mono text-stone-700 font-medium">
                    • 40+ Workshops
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-1 sm:pt-2 w-full">
                <Link
                  to="/original-works"
                  className="inline-flex items-center justify-center space-x-2.5 px-6 py-3.5 rounded-full bg-ink-900 hover:bg-black text-white text-xs sm:text-sm font-semibold tracking-wide shadow-lg shadow-black/10 transition-all hover:scale-105 active:scale-95 text-center"
                >
                  <span>Explore Original Works</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <div className="grid grid-cols-2 sm:flex sm:items-center gap-2.5 sm:gap-3">
                  <Link
                    to="/commission"
                    className="inline-flex items-center justify-center px-4 py-3 sm:py-3.5 rounded-full bg-white hover:bg-stone-50 text-ink-900 text-xs sm:text-sm font-medium border border-stone-200/80 shadow-xs transition-all hover:scale-105 text-center"
                  >
                    <span>Commission</span>
                  </Link>

                  <a
                    href={getWhatsAppUrl("Hello Sanjay Rai, I am visiting your portfolio and would like to connect.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center space-x-1.5 px-4 py-3 sm:py-3.5 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white text-xs sm:text-sm font-semibold shadow-md shadow-emerald-500/20 transition-all hover:scale-105 text-center"
                    aria-label="Direct WhatsApp"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-white" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

            </div>

            {/* Right Col: Artist Portrait Photo (Full uncropped view with clean gallery caption below) */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[380px] sm:max-w-[420px]">
                {/* Decorative border ambient glow */}
                <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-sky-200/50 via-white to-amber-100/40 blur-xl -z-10" />

                <div className="relative rounded-3xl overflow-hidden bg-white shadow-2xl border border-stone-200/70 p-3 sm:p-4 flex flex-col">
                  {/* Photo Frame: Exact same size, full uncropped view of artist */}
                  <div className="relative w-full aspect-[9/14] sm:aspect-[9/13.5] rounded-2xl overflow-hidden bg-[#F5F2ED] flex items-center justify-center p-2.5">
                    <SmartImage
                      src="/images/artist/sanjay-rai-studio.jpg"
                      alt="Sanjay Rai (Bantawa) in studio Imadol, Lalitpur"
                      objectFit="cover"
                      className="w-full h-full flex items-center justify-center bg-transparent rounded-xl"
                      imgClassName="object-cover object-center w-full h-full filter drop-shadow-xs"
                      priority={true}
                    />
                  </div>

                  {/* Clean Editorial Caption (Outside photo area so zero obstruction) */}
                  <div className="pt-3 pb-1 px-1 flex flex-col space-y-1 text-left">
                    <div className="flex items-center justify-end">
                      <span className="text-[10px] font-mono text-stone-400"></span>
                    </div>
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-ink-900 leading-tight">
                      Sanjay Rai (Bantawa)
                    </h3>
                    <p className="text-xs text-stone-500 font-sans">
                      Contemporary Visual Artist · Imadol, Lalitpur Studio
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 2: ARTIST STATEMENT — Professional Editorial Layout */}
      <section className="py-12 sm:py-20 md:py-32 relative bg-white border-t border-stone-200/60 overflow-hidden">

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* ── Heading + Decorative Rule ──────────────────────── */}
          <div className="mb-6 sm:mb-10">
            <h2 className="font-serif text-2xl sm:text-4xl md:text-5xl font-bold text-ink-900 tracking-tight leading-tight mb-4 sm:mb-6">
              Artist Statement
            </h2>
            <div className="flex items-center gap-4">
              <div className="h-px flex-1 bg-gradient-to-r from-sky-400 via-stone-300 to-transparent" />
              <span className="text-[9px] font-mono text-stone-400 tracking-widest uppercase shrink-0">1994 – 2024</span>
            </div>
          </div>

          {/* ── Pull Quote Card ─────────────────────────────────── */}
          <div className="relative mb-6 sm:mb-12 p-4 sm:p-7 rounded-2xl sm:rounded-3xl bg-[#FAF8F5] border border-stone-200/80 shadow-2xs">
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="w-8 h-8 rounded-full bg-sky-100 text-sky-700 flex items-center justify-center shrink-0 mt-0.5">
                <Quote className="w-4 h-4" />
              </div>
              <div className="space-y-1.5 sm:space-y-2">
                <p className="font-serif italic text-base sm:text-2xl md:text-3xl text-ink-900 leading-snug">
                  "For me, colours are a language through which the diverse experiences and possibilities of life are expressed."
                </p>
                <span className="block text-[10px] sm:text-[11px] font-mono text-stone-500 tracking-wider uppercase">— Sanjay Rai (Bantawa)</span>
              </div>
            </div>
          </div>

          {/* ── Body Text — Adaptive Reader: Collapsible on Mobile, Full 2-col on Desktop ── */}
          <div className="relative">
            <div
              className={`columns-1 lg:columns-2 gap-8 lg:gap-12 text-sm sm:text-[15px] text-ink-700 leading-relaxed sm:leading-[1.85] font-sans space-y-4 sm:space-y-5 [column-rule:1px_solid_#e7e5e4] ${!statementExpanded ? 'max-h-[300px] lg:max-h-none overflow-hidden' : ''
                }`}
            >

              {/* Para 1 — drop cap */}
              <p className="break-inside-avoid">
                <span className="float-left font-serif text-[3.5rem] sm:text-[4.5rem] leading-[0.75] mr-2.5 sm:mr-3 mt-1 text-ink-900 font-bold">F</span>
                or me, art is not merely a medium for expressing the emotions, thoughts, and experiences that arise within me. It is also a process of intellectual and philosophical reflection, through which emotions and ideas are explored and transformed into meaningful artistic forms. My fascination with colours began in childhood, when I would become so absorbed in playing with colours that I lost track of time. This natural attraction gradually led me towards painting. My life experiences, social surroundings, and personal circumstances have continuously inspired and shaped my artistic journey.
              </p>

              <p className="break-inside-avoid">
                Throughout my studies and artistic practice, I have explored various subjects, mediums, and styles. In the early stages of my career, I depicted rural landscapes, natural environments, and everyday village life. Later, I moved towards symbolic compositions and portraiture. Following my postgraduate studies, my artistic lines became more dynamic and expressive. Through the figures of horses and women, I began exploring themes of strength, struggle, energy, resistance, and the journey of life. Gradually, I incorporated horse figures into compositions featuring monasteries, temples, and traditional architecture, seeking to explore the relationship between time, movement, and cultural continuity.
              </p>

              <p className="break-inside-avoid">
                In recent years, Nepali traditional culture, cultural memory, and mythology have become central to my artistic practice. In particular, I have been exploring the disappearing cultural symbols, traditions, and myths of Nepal’s indigenous Kirat communities through the language of contemporary painting. The Kirat community’s deep respect for nature, understanding of cultural identity, and philosophy of life, which considers nature an inseparable part of human existence, have profoundly influenced my work. I do not view this cultural heritage merely as a memory of the past, but as a living artistic resource capable of engaging in dialogue with contemporary society.
              </p>

              <p className="break-inside-avoid">
                I believe that lines play a particularly significant role in painting. Lines do not simply construct forms; they also communicate movement, emotions, and ideas. For me, colours are a language through which the diverse experiences and possibilities of life are expressed. Combining traditional symbols with new compositions, lines, colours, and contemporary artistic approaches is an essential part of my creative practice, allowing me to discover new meanings and perspectives within cultural heritage.
              </p>

              <p className="break-inside-avoid">
                I do not believe that art should be limited to the creation of beautiful objects. In my view, art is an independent space for creative freedom, ideas, and critical reflection. Through my paintings, I hope to encourage viewers to think in new ways, reconsider their own cultural identities, and understand the relationship between tradition and contemporary society from fresh perspectives. For me, painting is an ongoing process of exploration, self-expression, and a means of keeping cultural memory alive through new artistic interpretations.
              </p>

            </div>

            {/* Mobile Gradient Fade Out */}
            {!statementExpanded && (
              <div className="lg:hidden absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white via-white/85 to-transparent pointer-events-none" />
            )}

            {/* Mobile Expand / Collapse Button */}
            <div className="lg:hidden mt-4 relative z-10 flex justify-center">
              <button
                type="button"
                onClick={() => setStatementExpanded(!statementExpanded)}
                className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-full bg-stone-900 hover:bg-black text-white text-xs font-semibold tracking-wider uppercase shadow-md transition-all active:scale-95 cursor-pointer"
              >
                <span>{statementExpanded ? 'Show Less' : 'Read Full Statement (3 More Paras)'}</span>
                {statementExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* ── Footer Actions ─────────────────────────────────── */}
          <div className="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-stone-200/60 flex items-center">
            <Link
              to="/media"
              className="group inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-widest text-sky-700 hover:text-sky-900 transition-colors font-semibold"
            >
              <span className="w-5 sm:w-7 h-px bg-sky-500 group-hover:w-10 transition-all duration-300" />
              <span>Read Studio Treatises &amp; Essays</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

        </div>
      </section>

      {/* SECTION 3: ACADEMY STUDY & FORMATIVE PRACTICE (All 11 Archival Studies in Unified Card Style) */}
      <section id="academy-study" className="py-14 sm:py-20 md:py-28 relative bg-[#FAF8F5] border-t border-stone-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            {/* Left Col: 2 Featured Image Boxes of Academic Life Studies */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6 order-2 lg:order-1">

              {/* Image Box 1: Anatomical Écorché */}
              <div
                onClick={() => handleCardById('art-2')}
                className="group cursor-pointer rounded-3xl overflow-hidden bg-white p-3 shadow-md hover:shadow-xl transition-all border border-stone-200/60 flex flex-col"
              >
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#FAF8F5] mb-3">
                  <SmartImage
                    src="/images/artworks/anatomical-study-1998.jpg"
                    alt="Anatomical Écorché & Muscle Architecture"
                    objectFit="contain"
                    className="w-full h-full p-2 bg-[#F5F2EB]"
                  />
                  <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-ink-900/80 backdrop-blur-md text-[9px] font-mono text-white">
                    ACADEMY ARCHIVE · 1998
                  </div>
                </div>
                <div className="px-1.5 space-y-1">
                  <h4 className="font-serif text-base font-bold text-ink-900 group-hover:text-sky-600 transition-colors">
                    Anatomical Écorché
                  </h4>
                  <p className="text-[11px] text-stone-500 font-sans">
                    Ink line &amp; cross-hatch drawing · Musculoskeletal kinetic tension study.
                  </p>
                </div>
              </div>

              {/* Image Box 2: Academic Seated Figure in Light */}
              <div
                onClick={() => handleCardById('art-10')}
                className="group cursor-pointer rounded-3xl overflow-hidden bg-white p-3 shadow-md hover:shadow-xl transition-all border border-stone-200/60 flex flex-col sm:-translate-y-6"
              >
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#FAF8F5] mb-3">
                  <SmartImage
                    src="/images/artworks/seated-figure-1996.jpg"
                    alt="Academic Seated Figure in Light"
                    objectFit="contain"
                    className="w-full h-full p-2 bg-[#F5F2EB]"
                  />
                  <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-ink-900/80 backdrop-blur-md text-[9px] font-mono text-white">
                    STUDIO LIFE STUDY · 1996
                  </div>
                </div>
                <div className="px-1.5 space-y-1">
                  <h4 className="font-serif text-base font-bold text-ink-900 group-hover:text-sky-600 transition-colors">
                    Academic Seated Figure
                  </h4>
                  <p className="text-[11px] text-stone-500 font-sans">
                    Graphite pencil on paper · Exact foreshortening &amp; atmospheric illumination.
                  </p>
                </div>
              </div>

            </div>

            {/* Right Col: Academy Study Text */}
            <div className="lg:col-span-6 space-y-6 order-1 lg:order-2">
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-ink-900 tracking-tight leading-tight">
                Academy Study &amp; Formative Practice
              </h2>

              <p className="text-base text-ink-700 leading-relaxed font-sans">
                Before Sanjay Rai embarked upon monumental stone carving, his visual vocabulary was forged through relentless academic study. In the studios of Lalit Kala Campus during the mid-1990s, the artist executed hundreds of fastidious anatomical écorchés, life drawings, and tonal chiaroscuro exercises.
              </p>

              <div className="p-4 rounded-2xl bg-white border border-stone-200/70 space-y-1">
                <div className="text-xs font-mono font-bold text-sky-700 uppercase">
                  Anatomical Mastery
                </div>
                <p className="text-xs text-ink-600">
                  Understanding skeletal leverage and muscle articulation to ensure sculptural weight is authentic and grounded.
                </p>
              </div>

              <div className="pt-2">
                <Link
                  to="/original-works"
                  className="inline-flex items-center space-x-2 text-xs font-mono uppercase tracking-wider text-sky-700 hover:text-sky-900 transition-colors font-semibold"
                >
                  <span>Browse All Academic &amp; Archival Works</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

            </div>

          </div>

          {/* Remaining 9 Foundational Studies in Exact Same Card Style */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-4 border-t border-stone-200/60">
            {additionalStudies.map((artwork) => (
              <div
                key={artwork.id}
                onClick={() => handleCardClick(artwork)}
                className="group cursor-pointer rounded-3xl overflow-hidden bg-white p-3 shadow-md hover:shadow-xl transition-all border border-stone-200/60 flex flex-col"
              >
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#FAF8F5] mb-3">
                  <SmartImage
                    src={artwork.image}
                    fallbackSrc={artwork.fallbackImage}
                    alt={artwork.title}
                    category={artwork.category}
                    objectFit="contain"
                    className="w-full h-full p-2 bg-[#F5F2EB]"
                  />
                  <div className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-ink-900/80 backdrop-blur-md text-[9px] font-mono text-white uppercase">
                    {artwork.category} · {artwork.year}
                  </div>
                </div>
                <div className="px-1.5 space-y-1 pb-1">
                  <h4 className="font-serif text-base font-bold text-ink-900 group-hover:text-sky-600 transition-colors leading-snug">
                    {artwork.title}
                  </h4>
                  <p className="text-[11px] text-stone-500 font-sans line-clamp-2 leading-relaxed">
                    {artwork.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Lightbox Modal for Fullscreen View */}
          <ImageLightbox
            artworks={sketchPaintingSculptureArtworks}
            currentIndex={activeArtworkIndex}
            isOpen={lightboxOpen}
            onClose={() => setLightboxOpen(false)}
            onNavigate={(idx) => setActiveArtworkIndex(idx)}
          />

        </div>
      </section>

    </div>
  );
};

import React, { useState } from 'react';
import { mediaVideos, mediaPublications, monographCatalogue, Artwork } from '../data/portfolio';
import { SmartImage } from '../components/SmartImage';
import { ImageLightbox } from '../components/ImageLightbox';
import { getWhatsAppUrl } from '../config/site';
import { WhatsAppIcon, WhatsAppColorIcon, YouTubeColorIcon } from '../components/Icons';
import { Video, BookOpen, FileText, Download, ExternalLink, Play, Eye, X } from 'lucide-react';
import { SEO } from '../components/SEO';

export const Media: React.FC = () => {
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState<boolean>(false);
  const [activePubIndex, setActivePubIndex] = useState<number>(0);
  const featuredVideo = mediaVideos[0];

  const pressArtworks: Artwork[] = mediaPublications.map((pub) => ({
    id: pub.id,
    title: pub.title,
    category: 'CANVAS & OIL',
    medium: pub.publication,
    dimensions: pub.date,
    year: pub.year,
    price: pub.tag,
    image: pub.image,
    description: `${pub.author ? `${pub.author} · ` : ''}${pub.summary}`,
  }));

  return (
    <div className="pt-24 pb-16 sm:pt-36 sm:pb-32 bg-[#FAF8F5] min-h-screen">
      <SEO
        title="Media, Press & Monograph — Sanjay Rai (Bantawa) | Walking with Art Documentary"
        description="Archival media, documentaries, press essays, and official 120-page monograph cataloguing thirty years of Sanjay Rai's studio practice and retrospective exhibitions."
        keywords="Walking with Art Documentary, Sanjay Rai Monograph, Fine Arts Journal Nepal, Nepal Art Council Retrospective, Lalitpur Art Archive, #SanjayRaiMedia, #WalkingWithArt"
        canonicalPath="/media"
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 sm:space-y-28">
        
        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-ink-900 leading-tight">
            Media & Publications
          </h1>

          <p className="text-sm sm:text-base text-ink-600 max-w-2xl mx-auto font-sans leading-relaxed">
            Documentary films, studio discourse archives, scholarly publications, critical press reviews, and downloadable retrospective catalogues.
          </p>
        </div>

        {/* SUB-SECTION 1: VIDEO (Widescreen Cinema Presentation — Single Official Video) */}
        <section id="video" className="space-y-8">
          <div className="flex items-center space-x-3 pb-3 border-b border-stone-200">
            <div className="w-9 h-9 rounded-2xl bg-sky-100 text-sky-800 flex items-center justify-center">
              <Video className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink-900">
                1. Video Documentaries & Studio Footage
              </h2>
              <p className="text-xs text-stone-500 font-sans">
                Interviews, philosophical reflections, and archival documentary on Sanjay Rai's studio devotion.
              </p>
            </div>
          </div>

          {/* Grand Featured Cinema Card */}
          {featuredVideo && (
            <div className="w-full">
              
              {/* Cinema Screen Container (Widescreen Cinema Ratio) */}
              <div className="relative w-full aspect-video sm:aspect-[21/9] max-h-[520px] rounded-2xl sm:rounded-[28px] overflow-hidden bg-black shadow-2xl ring-1 ring-black/10">
                {activeVideo === featuredVideo.id ? (
                  <div className="relative w-full h-full">
                    <iframe
                      src={`${featuredVideo.embedUrl}?autoplay=1&mute=1&rel=0&modestbranding=1`}
                      title={featuredVideo.title}
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                    <button
                      onClick={() => setActiveVideo(null)}
                      className="absolute top-4 right-4 z-20 flex items-center space-x-1.5 px-4 py-2 rounded-full bg-black/80 hover:bg-black text-white text-xs font-mono tracking-wider backdrop-blur-md transition-all shadow-lg hover:scale-105 active:scale-95 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                      <span>Close Screen</span>
                    </button>
                  </div>
                ) : (
                  <div 
                    onClick={() => setActiveVideo(featuredVideo.id)}
                    className="relative w-full h-full cursor-pointer group/screen overflow-hidden"
                  >
                    <SmartImage
                      src={featuredVideo.thumbnail}
                      alt={featuredVideo.title}
                      objectFit="cover"
                      className="w-full h-full object-cover group-hover/screen:scale-105 transition-transform duration-700 filter brightness-95"
                    />

                    {/* Subtle Vignette Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30 group-hover/screen:via-black/10 transition-all duration-300" />

                    {/* Centered Clean White Pill Button (Second Image Reference - Simple & Visible) */}
                    <div className="absolute inset-0 flex items-center justify-center z-10">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveVideo(featuredVideo.id);
                        }}
                        className="inline-flex items-center space-x-2.5 px-7 py-3 rounded-full bg-white hover:bg-stone-100 text-ink-900 text-xs sm:text-sm font-semibold tracking-wider uppercase shadow-2xl transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
                      >
                        <Play className="w-4 h-4 fill-current text-ink-900" />
                        <span>Play Video</span>
                      </button>
                    </div>

                    {/* Clean duration chip at bottom-right corner */}
                    <div className="absolute bottom-4 right-4 z-10 px-3 py-1 rounded-full bg-black/75 backdrop-blur-md text-[11px] font-mono text-white/90 font-medium">
                      {featuredVideo.duration} · HD
                    </div>
                  </div>
                )}
              </div>

              {/* Documentary Meta & Controls Bar */}
              <div className="mt-6 pt-5 border-t border-stone-100 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-700 text-[10px] font-mono font-semibold uppercase">
                      Official Documentary
                    </span>
                    <span className="text-xs font-mono text-stone-400">
                      {featuredVideo.director}
                    </span>
                    <span className="text-stone-300">•</span>
                    <span className="text-xs font-mono text-stone-400">
                      Duration: {featuredVideo.duration}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ink-900">
                    {featuredVideo.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-ink-600 font-sans leading-relaxed">
                    {featuredVideo.description}
                  </p>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3 w-full lg:w-auto shrink-0">
                  <button
                    onClick={() => setActiveVideo(activeVideo === featuredVideo.id ? null : featuredVideo.id)}
                    className="inline-flex items-center justify-center space-x-2 px-5 py-3 rounded-full bg-ink-900 hover:bg-black text-white text-xs font-semibold tracking-wide transition-all shadow-md hover:scale-105 active:scale-95 text-center cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>{activeVideo === featuredVideo.id ? 'Close Player' : 'Play Screen Here'}</span>
                  </button>

                  <div className="grid grid-cols-2 sm:flex sm:items-center gap-2.5">
                    {featuredVideo.youtubeUrl && (
                      <a
                        href={featuredVideo.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center space-x-2 px-4 py-3 rounded-full bg-red-50 hover:bg-red-100 text-red-700 border border-red-200/80 text-xs font-semibold transition-all hover:scale-105 active:scale-95 text-center"
                      >
                        <YouTubeColorIcon className="w-5 h-5 shrink-0" />
                        <span>YouTube</span>
                        <ExternalLink className="w-3 h-3 ml-0.5 opacity-60" />
                      </a>
                    )}

                    <a
                      href={getWhatsAppUrl("Hello Sanjay Rai, I watched your documentary 'Walking with Art' and would like to learn more.")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center space-x-2 px-4 py-3 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200/80 text-xs font-semibold transition-all hover:scale-105 active:scale-95 text-center"
                    >
                      <WhatsAppColorIcon className="w-[18px] h-[18px] shrink-0" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>

              </div>

            </div>
          )}
        </section>

        {/* SUB-SECTION 2: PRESS ARCHIVES & EXHIBITION CATALOGUES */}
        <section id="publish" className="space-y-8">
          <div className="flex items-center space-x-3 pb-3 border-b border-stone-200">
            <div className="w-9 h-9 rounded-2xl bg-amber-100 text-amber-900 flex items-center justify-center">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink-900">
                2. Press Archives &amp; Exhibition Catalogues
              </h2>
              <p className="text-xs text-stone-500 font-sans">
                Original newspaper features, solo exhibition catalogues, and historical press clippings (click any image to zoom &amp; read).
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {mediaPublications.map((pub, idx) => (
              <div
                key={pub.id}
                onClick={() => {
                  setActivePubIndex(idx);
                  setLightboxOpen(true);
                }}
                className="group cursor-pointer rounded-3xl bg-white p-4 border border-stone-200/70 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between space-y-4"
              >
                {/* Full Uncropped Archival Press / Catalogue Image */}
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#FAF8F5] flex items-center justify-center p-2.5">
                  <SmartImage
                    src={pub.image}
                    alt={pub.title}
                    objectFit="contain"
                    className="w-full h-full flex items-center justify-center bg-transparent"
                    imgClassName="object-contain w-full h-full filter drop-shadow-xs group-hover:scale-102 transition-transform duration-500"
                  />

                  {/* Hover Zoom Prompt */}
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-xs">
                    <div className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full bg-white text-ink-900 text-xs font-semibold shadow-lg scale-95 group-hover:scale-100 transition-transform">
                      <Eye className="w-3.5 h-3.5" />
                      <span>Read Full Article</span>
                    </div>
                  </div>
                </div>

                {/* Clean Metadata Below Image */}
                <div className="px-1 space-y-1.5">
                  <div className="flex items-center justify-between text-[11px] font-mono text-stone-400">
                    <span className="text-sky-700 font-semibold uppercase tracking-wider">{pub.tag}</span>
                    <span>{pub.date}</span>
                  </div>

                  <h3 className="font-serif text-lg font-bold text-ink-900 group-hover:text-sky-600 transition-colors leading-snug line-clamp-2">
                    {pub.title}
                  </h3>

                  <p className="text-xs text-stone-500 font-sans line-clamp-2 leading-relaxed">
                    {pub.summary}
                  </p>

                  <div className="pt-2 border-t border-stone-100 flex items-center justify-between text-[11px] font-mono text-stone-400">
                    <span className="truncate max-w-[70%]">{pub.publication}</span>
                    <span className="text-sky-700 font-semibold flex items-center space-x-1">
                      <Eye className="w-3 h-3" />
                      <span>Zoom</span>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <ImageLightbox
            artworks={pressArtworks}
            currentIndex={activePubIndex}
            isOpen={lightboxOpen}
            onClose={() => setLightboxOpen(false)}
            onNavigate={(idx) => setActivePubIndex(idx)}
          />
        </section>

        {/* SUB-SECTION 3: CATALOGUE (Downloadable or Viewable PDF Link) */}
        <section id="catalogue" className="space-y-8">
          <div className="flex items-center space-x-3 pb-3 border-b border-stone-200">
            <div className="w-9 h-9 rounded-2xl bg-emerald-100 text-emerald-900 flex items-center justify-center">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-ink-900">
                3. Retrospective Catalogue & Monograph (PDF)
              </h2>
              <p className="text-xs text-stone-500 font-sans">
                Official 120-page comprehensive retrospective exhibition book available for curators and collectors.
              </p>
            </div>
          </div>

          <div className="rounded-3xl bg-white border border-stone-200/90 shadow-md p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              
              {/* Left — Elegant standalone book frame with zoomed portrait */}
              <div className="lg:col-span-4 flex justify-center items-center">
                <div className="relative w-44 sm:w-52 aspect-[9/13.5] rounded-2xl overflow-hidden shadow-2xl border border-stone-200 bg-stone-100 group transition-transform duration-300 hover:scale-[1.02]">
                  <SmartImage
                    src={monographCatalogue.downloadUrl}
                    alt={monographCatalogue.title}
                    objectFit="cover"
                    className="w-full h-full"
                    imgClassName="object-cover object-top w-full h-full scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/85 via-black/40 to-transparent text-center">
                    <span className="text-[10px] font-mono tracking-widest text-amber-300 uppercase block font-semibold">
                      OFFICIAL MONOGRAPH
                    </span>
                    <span className="font-serif text-xs font-bold text-white block mt-0.5">
                      1994 – 2024
                    </span>
                  </div>
                </div>
              </div>

              {/* Right — content area */}
              <div className="lg:col-span-8 space-y-4 text-center lg:text-left">
                <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-stone-100 border border-stone-200 text-stone-700 text-[10px] font-mono tracking-widest uppercase">
                  <span>CURATORIAL ARCHIVE</span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold text-stone-900 leading-tight">
                  {monographCatalogue.title}
                </h3>

                <p className="text-stone-600 text-xs sm:text-sm font-sans leading-relaxed max-w-2xl">
                  {monographCatalogue.description}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 font-mono text-xs py-1 text-left">
                  <div className="p-3 rounded-xl bg-stone-50 border border-stone-200/80">
                    <span className="text-[10px] text-stone-400 block mb-0.5">FORMAT</span>
                    <span className="font-semibold text-stone-800">{monographCatalogue.pages}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-stone-50 border border-stone-200/80">
                    <span className="text-[10px] text-stone-400 block mb-0.5">ISBN</span>
                    <span className="font-semibold text-stone-800">{monographCatalogue.isbn}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-stone-50 border border-stone-200/80 col-span-2 sm:col-span-1">
                    <span className="text-[10px] text-stone-400 block mb-0.5">FILE SIZE</span>
                    <span className="font-semibold text-stone-800">{monographCatalogue.fileSize}</span>
                  </div>
                </div>

                {/* Download / View Buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-2 w-full">
                  <a
                    href={monographCatalogue.downloadUrl}
                    download="Sanjay_Rai_Retrospective_Monograph.jpg"
                    className="inline-flex items-center justify-center space-x-2 px-5 py-3.5 rounded-full bg-stone-900 hover:bg-black text-white text-xs sm:text-sm font-semibold shadow-md transition-all hover:scale-105 active:scale-95 text-center"
                  >
                    <Download className="w-4 h-4 shrink-0" />
                    <span>Download Archival PDF Catalogue</span>
                  </a>

                  <a
                    href={getWhatsAppUrl(`Hello Sanjay Rai, I am requesting a printed/institutional hardbound copy of your Retrospective Monograph Catalogue "${monographCatalogue.title}".`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center space-x-2 px-5 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20BD5A] text-white text-xs sm:text-sm font-semibold shadow-md transition-all hover:scale-105 text-center"
                  >
                    <WhatsAppIcon className="w-4 h-4 text-white shrink-0" />
                    <span>Request Hardbound Monograph</span>
                  </a>
                </div>
              </div>

            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

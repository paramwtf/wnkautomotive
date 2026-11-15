import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { InfiniteCollageGallery, CollageCardItem } from './InfiniteCollageGallery';

export interface ShowcaseProject {
  id: string;
  tag: string;
  title: string;
  vehicle: string;
  image: string;
  secondaryImage?: string;
  slug: string;
  description: string;
  isDetail?: boolean;
}

// Complete studio motorcycle showcase builds across Aprilia, KTM, BMW, and Kawasaki
export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: 'proj-mayhem',
    tag: '01 / MAYHEM',
    title: 'Mayhem Edition',
    vehicle: 'Aprilia / RS 457',
    image: '/assets/images/rs457/web/rs457-mayhem-01.webp',
    secondaryImage: '/assets/images/rs457/web/rs457-mayhem-02.webp',
    slug: 'mayhem-edition-aprilia-rs457',
    description:
      'Bold cyan and magenta graphics bring controlled chaos to the Aprilia RS 457’s sharp bodywork, with fine details up close.',
  },
  {
    id: 'proj-spiderman',
    tag: '02 / SPIDERMAN',
    title: 'Spiderman Miles Edition',
    vehicle: 'Aprilia / RS 457',
    image: '/assets/images/rs457/web/rs457-miles-morales-01.webp',
    secondaryImage: '/assets/images/rs457/web/rs457-miles-morales-02.webp',
    slug: 'spiderman-miles-edition-aprilia-rs457',
    description:
      'Bold red web graphics on deep satin black panels inspired by Miles Morales’ suit, following aerodynamic chassis lines.',
  },
  {
    id: 'proj-venom',
    tag: '03 / VENOM',
    title: 'Venom Edition',
    vehicle: 'Aprilia / RS 457',
    image: '/assets/images/rs457/web/rs457-venom-01.webp',
    secondaryImage: '/assets/images/rs457/web/rs457-venom-02.webp',
    slug: 'venom-edition-aprilia-rs457',
    description:
      'Unleash a darker side with razor-sharp symbiote tooth contours across the lower fairing and blood crimson tendrils on the fuel tank.',
  },
  {
    id: 'proj-marlboro',
    tag: '04 / MARLBORO',
    title: 'Marlboro Edition',
    vehicle: 'Aprilia / RS 457',
    image: '/assets/images/rs457/web/rs457-marlboro-01.webp',
    secondaryImage: '/assets/images/rs457/web/rs457-marlboro-02.webp',
    slug: 'marlboro-edition-aprilia-rs457',
    description:
      'Classic red and white geometric chevron design paying tribute to iconic Grand Prix podium machines.',
  },
  {
    id: 'proj-monzablue',
    tag: '05 / MONZA BLUE',
    title: 'Monza Blue Edition',
    vehicle: 'Aprilia / RS 457',
    image: '/assets/images/rs457/web/rs457-monza-blue-01.webp',
    secondaryImage: '/assets/images/rs457/web/rs457-monza-blue-02.webp',
    slug: 'monza-blue-edition-aprilia-rs457',
    description:
      'Clean lines and a calm blue-grey palette create a composed, circuit-tested Italian supersport aesthetic.',
  },
  {
    id: 'proj-mcqueen',
    tag: '06 / MCQUEEN',
    title: 'Lightning McQueen Edition',
    vehicle: 'Aprilia / RS 457',
    image: '/assets/images/rs457/web/rs457-lightning-mcqueen-01.webp',
    secondaryImage: '/assets/images/rs457/web/rs457-lightning-mcqueen-02.webp',
    slug: 'lightning-mcqueen-edition-aprilia-rs457',
    description:
      'High-gloss racing red with dynamic 95 side-fairing numbers and rear quarter flame graphics.',
  },
  {
    id: 'proj-punisher',
    tag: '07 / PUNISHER',
    title: 'Punisher Edition',
    vehicle: 'KTM / 390 Adventure',
    image: '/assets/images/ktm/web/ktm-adv390-punisher-01.webp',
    secondaryImage: '/assets/images/ktm/web/ktm-adv390-punisher-02.webp',
    slug: 'punisher-edition-ktm-390-adventure',
    description:
      'Dark, tactical weathered skull graphics tailored to resist rock chips and boot scuffs on the KTM 390 Adventure.',
  },
  {
    id: 'proj-pikepeak',
    tag: '08 / PIKE PEAK',
    title: 'Pike Peak Edition',
    vehicle: 'KTM / 390 Adventure',
    image: '/assets/images/ktm/web/ktm-adv390-pikepeak-01.png',
    secondaryImage: '/assets/images/ktm/web/ktm-adv390-pikepeak-02.png',
    slug: 'pike-peak-edition-ktm-390-adventure',
    description:
      'Race-bred performance aesthetics inspired by the world’s most demanding hill climb, tailored to the KTM 390 Adventure chassis.',
  },
  {
    id: 'proj-meridian',
    tag: '09 / MERIDIAN',
    title: 'Meridian Edition',
    vehicle: 'KTM / 390 Adventure',
    image: '/assets/images/ktm/web/ktm-adv390-meridian-01.png',
    secondaryImage: '/assets/images/ktm/web/ktm-adv390-meridian-02.png',
    slug: 'meridian-edition-ktm-390-adventure',
    description:
      'Topographic speed vectors and global expedition livery engineered for the KTM 390 Adventure chassis.',
  },
  {
    id: 'proj-redbull',
    tag: '10 / RED BULL',
    title: 'Red Bull Edition',
    vehicle: 'BMW / F 450 GS',
    image: '/assets/images/bmw/f450gs/bmw-f450gs-redbull-01.png',
    secondaryImage: '/assets/images/bmw/f450gs/bmw-f450gs-redbull-02.png',
    slug: 'red-bull-edition-bmw-f450gs',
    description:
      'A charging bull graphic with red, blue and grey accents gives the BMW F 450 GS a rally-inspired look.',
  },
  {
    id: 'proj-gsdynamic',
    tag: '11 / GS DYNAMIC',
    title: 'GS Dynamic Edition',
    vehicle: 'BMW / F 450 GS',
    image: '/assets/images/bmw/f450gs/bmw-f450gs-gsdynamic-01.png',
    secondaryImage: '/assets/images/bmw/f450gs/bmw-f450gs-gsdynamic-02.png',
    slug: 'gs-dynamic-edition-bmw-f450gs',
    description:
      'M-inspired red and blue accents give the BMW F 450 GS a bold adventure-rally look.',
  },
  {
    id: 'proj-hornet',
    tag: '12 / HORNET',
    title: 'Hornet Edition',
    vehicle: 'BMW / F 450 GS',
    image: '/assets/images/bmw/f450gs/bmw-f450gs-hornet-01.png',
    secondaryImage: '/assets/images/bmw/f450gs/bmw-f450gs-hornet-02.png',
    slug: 'hornet-edition-bmw-f450gs',
    description:
      'Neon-yellow graphics on a dark base give the BMW F 450 GS a rally-inspired look.',
  },
  {
    id: 'proj-topgun',
    tag: '13 / TOP GUN',
    title: 'Top Gun Edition',
    vehicle: 'BMW / F 450 GS',
    image: '/assets/images/bmw/f450gs/bmw-f450gs-topgun-01.png',
    secondaryImage: '/assets/images/bmw/f450gs/bmw-f450gs-topgun-02.png',
    slug: 'top-gun-edition-bmw-f450gs',
    description:
      'Olive-green military graphics and star insignia give the BMW F 450 GS an aviation-inspired look.',
  },
  {
    id: 'proj-explore',
    tag: '14 / EXPLORE',
    title: 'Explore Edition',
    vehicle: 'BMW / F 450 GS',
    image: '/assets/images/bmw/f450gs/bmw-f450gs-explore-01.png',
    secondaryImage: '/assets/images/bmw/f450gs/bmw-f450gs-explore-02.png',
    slug: 'explore-edition-bmw-f450gs',
    description:
      'Pale camouflage and map-inspired graphics give the BMW F 450 GS an expedition-ready look.',
  },
  {
    id: 'proj-beasttiger',
    tag: '15 / BEAST TIGER',
    title: 'Beast Tiger Edition',
    vehicle: 'Kawasaki / Ninja 300',
    image: '/assets/images/kawasaki/kawasaki-ninja300-beast-tiger-01.png',
    secondaryImage: '/assets/images/kawasaki/kawasaki-ninja300-beast-tiger-02.png',
    slug: 'beast-tiger-edition-kawasaki-ninja300',
    description:
      'Neon tiger graphics bring a sharp, high-contrast look to the Kawasaki Ninja 300.',
  },
  {
    id: 'proj-grenoble',
    tag: '16 / GRENOBLE',
    title: 'Grenoble Edition',
    vehicle: 'Kawasaki / Z900',
    image: '/assets/images/kawasaki/kawasaki-z900-grenoble-01.png',
    secondaryImage: '/assets/images/kawasaki/kawasaki-z900-grenoble-02.png',
    slug: 'grenoble-edition-kawasaki-z900',
    description:
      'Layered graphic details give the Kawasaki Z900 a distinctive, performance-inspired look.',
  },
  {
    id: 'proj-phantom',
    tag: '17 / PHANTOM',
    title: 'Phantom Edition',
    vehicle: 'Kawasaki / Ninja ZX-6R',
    image: '/assets/images/kawasaki/kawasaki-zx6r-phantom-01.png',
    secondaryImage: '/assets/images/kawasaki/kawasaki-zx6r-phantom-02.png',
    slug: 'phantom-edition-kawasaki-ninja-zx6r',
    description:
      'Purple and magenta graphics give the Kawasaki Ninja ZX-6R a bold, track-inspired presence.',
  },
  {
    id: 'proj-venomcarnage',
    tag: '18 / VENOM CARNAGE',
    title: 'Venom Carnage Edition',
    vehicle: 'Kawasaki / Z1000, Z1100',
    image: '/assets/images/kawasaki/kawasaki-z1000-venom-carnage-01.png',
    secondaryImage: '/assets/images/kawasaki/kawasaki-z1000-venom-carnage-02.png',
    slug: 'venom-carnage-edition-kawasaki-z1000',
    description:
      'Red-and-black Venom Carnage graphics give the Kawasaki Z1000 a dark, aggressive custom look.',
  },
  {
    id: 'proj-glacierridge',
    tag: '19 / GLACIER RIDGE',
    title: 'Glacier Ridge Edition',
    vehicle: 'BMW / G 310 GS',
    image: '/assets/images/bmw/g310gs/bmw-g310gs-glacier-ridge-01.png',
    secondaryImage: '/assets/images/bmw/g310gs/bmw-g310gs-glacier-ridge-02.png',
    slug: 'glacier-ridge-edition-bmw-g310gs',
    description:
      'Terrain-inspired graphics give the BMW G 310 GS an alpine adventure look.',
  },
  {
    id: 'proj-nomad',
    tag: '20 / NOMAD',
    title: 'Nomad Edition',
    vehicle: 'BMW / G 310 GS',
    image: '/assets/images/bmw/g310gs/bmw-g310gs-nomad-01.png',
    secondaryImage: '/assets/images/bmw/g310gs/bmw-g310gs-nomad-02.png',
    slug: 'nomad-edition-bmw-g310gs',
    description:
      'Travel-inspired graphics give the BMW G 310 GS a rugged, exploratory character.',
  },
  {
    id: 'proj-waypoint',
    tag: '21 / WAYPOINT',
    title: 'Waypoint Edition',
    vehicle: 'BMW / G 310 GS',
    image: '/assets/images/bmw/g310gs/bmw-g310gs-waypoint-01.png',
    secondaryImage: '/assets/images/bmw/g310gs/bmw-g310gs-waypoint-02.png',
    slug: 'waypoint-edition-bmw-g310gs',
    description:
      'Navigation-inspired graphics give the BMW G 310 GS an expedition-ready look.',
  },
  {
    id: 'proj-mozablue',
    tag: '22 / MOZA BLUE BM',
    title: 'Moza Blue BM Edition',
    vehicle: 'BMW / G 310 GS',
    image: '/assets/images/bmw/g310gs/bmw-g310gs-mozablue-01.png',
    secondaryImage: '/assets/images/bmw/g310gs/bmw-g310gs-mozablue-02.png',
    slug: 'moza-blue-bm-edition-bmw-g310gs',
    description:
      'Race-inspired graphics give the BMW G 310 GS a distinctive touring look.',
  },
  {
    id: 'proj-atlasgold',
    tag: '23 / ATLAS GOLD',
    title: 'Atlas Gold Edition',
    vehicle: 'BMW / R 1250 GS',
    image: '/assets/images/bmw/r1250gs/bmw-r1250gs-atlasgold-01.png',
    secondaryImage: '/assets/images/bmw/r1250gs/bmw-r1250gs-atlasgold-02.png',
    slug: 'atlas-gold-edition-bmw-r1250gs',
    description:
      'Precision-inspired contours with compass detailing.',
  },
  {
    id: 'proj-hpmotorsport',
    tag: '24 / HP MOTORSPORT',
    title: 'HP Motorsport Edition',
    vehicle: 'BMW / R 1250 GS',
    image: '/assets/images/bmw/r1250gs/bmw-r1250gs-hpmotorsport-01.png',
    secondaryImage: '/assets/images/bmw/r1250gs/bmw-r1250gs-hpmotorsport-02.png',
    slug: 'hp-motorsport-edition-bmw-r1250gs',
    description:
      'Motorsport graphics with bold racing stripes.',
  },
  {
    id: 'proj-darkknight',
    tag: '25 / DARK KNIGHT',
    title: 'Batman Dark Knight Edition',
    vehicle: 'KTM / Duke 390 Gen 3',
    image: '/assets/images/ktm/duke390gen3/ktm-duke390gen3-darkknight-01.png',
    secondaryImage: '/assets/images/ktm/duke390gen3/ktm-duke390gen3-darkknight-02.png',
    slug: 'batman-dark-knight-edition-ktm-duke-390-gen-3',
    description:
      'Stealthy black-and-grey Wayne tech graphics for a dark, tactical look.',
  },
  {
    id: 'proj-whiteknight',
    tag: '26 / WHITE KNIGHT',
    title: 'Batman White Knight Edition',
    vehicle: 'KTM / Duke 390 Gen 3',
    image: '/assets/images/ktm/duke390gen3/ktm-duke390gen3-whiteknight-01.png',
    secondaryImage: '/assets/images/ktm/duke390gen3/ktm-duke390gen3-whiteknight-02.png',
    slug: 'batman-white-knight-edition-ktm-duke-390-gen-3',
    description:
      'High-contrast white-and-black Wayne tech graphics for a sharp, tactical look.',
  },
  {
    id: 'proj-magmadragon',
    tag: '27 / MAGMA DRAGON',
    title: 'Magma Dragon Edition',
    vehicle: 'KTM / Duke 390 Gen 3',
    image: '/assets/images/ktm/duke390gen3/ktm-duke390gen3-magmadragon-01.png',
    secondaryImage: '/assets/images/ktm/duke390gen3/ktm-duke390gen3-magmadragon-02.png',
    slug: 'magma-dragon-edition-ktm-duke-390-gen-3',
    description:
      'Fiery dragon artwork with blazing orange accents for an aggressive street presence.',
  },
  {
    id: 'proj-punk',
    tag: '28 / PUNK',
    title: 'Punk Edition',
    vehicle: 'KTM / Duke 390 Gen 3',
    image: '/assets/images/ktm/duke390gen3/ktm-duke390gen3-punk-01.png',
    secondaryImage: '/assets/images/ktm/duke390gen3/ktm-duke390gen3-punk-02.png',
    slug: 'punk-edition-ktm-duke-390-gen-3',
    description:
      'Vibrant purple, neon-green, and electric-blue graphics for a bold, edgy street look.',
  },
  {
    id: 'proj-redbullthunder',
    tag: '29 / REDBULL THUNDER',
    title: 'Redbull Thunder Edition',
    vehicle: 'KTM / Duke 390 Gen 3',
    image: '/assets/images/ktm/duke390gen3/ktm-duke390gen3-redbullthunder-01.png',
    secondaryImage: '/assets/images/ktm/duke390gen3/ktm-duke390gen3-redbullthunder-02.png',
    slug: 'redbull-thunder-edition-ktm-duke-390-gen-3',
    description:
      'Charging bull graphics with electric lightning bolts for a high-energy motorsport look.',
  },
  {
    id: 'proj-shredder',
    tag: '30 / SHREDDER',
    title: 'Shredder Edition',
    vehicle: 'KTM / Duke 390 Gen 3',
    image: '/assets/images/ktm/duke390gen3/ktm-duke390gen3-shredder-01.png',
    secondaryImage: '/assets/images/ktm/duke390gen3/ktm-duke390gen3-shredder-02.png',
    slug: 'shredder-edition-ktm-duke-390-gen-3',
    description:
      'Distressed monochrome graphics with sharp orange slashes for a raw, street-ready look.',
  },
  {
    id: 'proj-riot',
    tag: '31 / RIOT',
    title: 'Riot Edition',
    vehicle: 'Kawasaki / Z900',
    image: '/assets/images/kawasaki/kawasaki-z900-riot-01.png',
    secondaryImage: '/assets/images/kawasaki/kawasaki-z900-riot-02.png',
    slug: 'riot-edition-kawasaki-z900',
    description:
      'Pop-art comic graphics give the Kawasaki Z900 a bold, rebellious street look.',
  },
];

const SHOWCASE_BY_SLUG = new Map<string, ShowcaseProject>(
  SHOWCASE_PROJECTS.map((project) => [project.slug, project])
);

interface ModalProjectState {
  title: string;
  vehicle: string;
  image: string;
  secondaryImage?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
  slug: string;
  description: string;
  isCustomStudy?: boolean;
}

export const PerspectiveStack: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ModalProjectState | null>(null);
  const [modalViewIdx, setModalViewIdx] = useState<0 | 1>(0);
  const navigate = useNavigate();

  // Close project modal with Escape key
  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const openProjectModal = useCallback((project: ShowcaseProject, viewIdx: 0 | 1 = 0) => {
    setSelectedProject({
      title: project.title,
      vehicle: project.vehicle,
      image: project.image,
      secondaryImage: project.secondaryImage,
      primaryLabel: '01 · Profile',
      secondaryLabel: '02 · Angle',
      slug: project.slug,
      description: project.description,
      isCustomStudy: false,
    });
    setModalViewIdx(viewIdx === 1 && project.secondaryImage ? 1 : 0);
  }, []);

  const openCollageCardModal = useCallback(
    (card: CollageCardItem) => {
      const catalogMatch = !card.isCustomStudy ? SHOWCASE_BY_SLUG.get(card.slug) : undefined;

      if (catalogMatch) {
        if (card.src === catalogMatch.secondaryImage) {
          openProjectModal(catalogMatch, 1);
        } else if (card.src === catalogMatch.image) {
          openProjectModal(catalogMatch, 0);
        } else {
          setSelectedProject({
            title: catalogMatch.title,
            vehicle: catalogMatch.vehicle,
            image: card.src,
            secondaryImage: catalogMatch.image,
            primaryLabel: '01 · Poster',
            secondaryLabel: '02 · Profile',
            slug: catalogMatch.slug,
            description: catalogMatch.description,
            isCustomStudy: false,
          });
          setModalViewIdx(0);
        }
        return;
      }

      setSelectedProject({
        title: card.title,
        vehicle: card.vehicle,
        image: card.src,
        slug: card.slug,
        description: card.description,
        isCustomStudy: Boolean(card.isCustomStudy),
      });
      setModalViewIdx(0);
    },
    [openProjectModal]
  );

  const archiveGrid = useMemo(
    () => (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {SHOWCASE_PROJECTS.map((project) => (
          <div
            key={project.id}
            onClick={() => openProjectModal(project, 0)}
            className="wnk-project-card group flex flex-col space-y-3 cursor-pointer"
          >
            <div className="aspect-[4/3] bg-[#f4f4f2] border border-line overflow-hidden relative shadow-sm hover:shadow-md hover:-translate-y-1.5 transition-all duration-300">
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                <span className="opacity-0 group-hover:opacity-100 font-mono text-[11px] bg-white px-3 py-1 border border-line shadow-sm transition-opacity">
                  Open window →
                </span>
              </div>
            </div>

            <span className="font-mono text-[9px] uppercase tracking-[0.27px] text-muted">
              {project.tag}
            </span>
            <h3 className="font-sans font-medium text-[20px] text-ink group-hover:text-muted transition-colors leading-tight">
              {project.title}
            </h3>
            <p className="font-sans text-[13px] text-muted">
              {project.vehicle}
            </p>
            <span className="font-sans text-[13px] text-ink underline underline-offset-4">
              Explore project →
            </span>
          </div>
        ))}
      </div>
    ),
    [openProjectModal]
  );

  const activeModalSrc =
    selectedProject && modalViewIdx === 1 && selectedProject.secondaryImage
      ? selectedProject.secondaryImage
      : selectedProject?.image;

  return (
    <div className="relative w-full bg-white flex flex-col items-center">
      {/* 1. Editorial Header */}
      <section className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-[57.6px] pt-10 sm:pt-12 pb-4 sm:pb-6">
        <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.4px] text-muted block mb-2.5">
          SHOWCASE / STUDIO COLLAGE
        </span>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="font-sans font-medium text-[38px] sm:text-[54px] lg:text-[64px] leading-[1.04] tracking-[-1.6px] text-ink">
              Crafted for the road<span className="text-[#e61919]">.</span>
            </h1>
            <p className="font-sans text-[15px] sm:text-[17px] text-secondary mt-3 max-w-2xl leading-relaxed">
              An editorial archive of custom liveries, pre-cut motorcycle kits, and bespoke vehicle concepts from WNK Automotive.
            </p>
          </div>
          <a
            href="#all-projects"
            className="font-sans text-[14px] text-ink underline underline-offset-4 hover:text-muted transition-colors shrink-0 self-start md:self-auto"
          >
            Browse all {SHOWCASE_PROJECTS.length} builds ↓
          </a>
        </div>
      </section>

      {/* 2. Infinite Collage Gallery on Pure White Surface */}
      <section className="w-full bg-white pb-10 sm:pb-14 lg:pb-16">
        <InfiniteCollageGallery
          durationSeconds={56}
          isPaused={Boolean(selectedProject)}
          onCardClick={openCollageCardModal}
        />
      </section>

      {/* 3. ALL PROJECTS Complete Index Grid */}
      <section
        id="all-projects"
        className="w-full border-t border-line py-16 lg:py-20 bg-white"
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-[57.6px]">
          <span className="font-mono text-[10px] uppercase tracking-[0.3px] text-muted block mb-8">
            ALL PROJECTS ({SHOWCASE_PROJECTS.length})
          </span>

          {archiveGrid}
        </div>
      </section>

      {/* 4. Studio Project Window Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-white w-full max-w-[1100px] border border-line shadow-2xl relative my-auto p-6 sm:p-10 lg:p-14"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Close Button */}
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 text-muted hover:text-ink font-mono text-xl w-9 h-9 flex items-center justify-center border border-line bg-surface hover:bg-surface-2 transition-colors cursor-pointer"
              title="Close window (Esc)"
              aria-label="Close project window"
            >
              ✕
            </button>

            {/* Page Title & Vehicle */}
            <div className="flex flex-col gap-2 mb-6 pr-12">
              <span className="font-mono text-[10px] uppercase tracking-[0.3px] text-muted">
                {selectedProject.isCustomStudy ? 'SHOWCASE / BESPOKE STUDY' : 'SHOWCASE / PROJECT'}
              </span>
              <h2 className="font-sans font-medium text-[32px] sm:text-[50px] lg:text-[64px] leading-[1.05] tracking-[-1.2px] text-ink">
                {selectedProject.title}
              </h2>
              <p className="font-sans text-[16px] sm:text-[20px] text-ink">
                {selectedProject.vehicle}
              </p>
            </div>

            {/* Large Vehicle Artwork Image with Primary / Detail Angle Switcher */}
            <div className="w-full h-[300px] sm:h-[440px] lg:h-[500px] bg-[#f4f4f2] border border-line flex items-center justify-center mb-8 overflow-hidden relative shadow-sm">
              <img
                src={activeModalSrc}
                alt={`${selectedProject.title} ${selectedProject.vehicle}`}
                decoding="async"
                className="w-full h-full object-contain object-center"
              />

              {selectedProject.secondaryImage && (
                <div className="absolute bottom-3.5 left-3.5 sm:bottom-5 sm:left-5 flex items-center gap-1.5 bg-white border border-line p-1 shadow-sm">
                  <button
                    type="button"
                    onClick={() => setModalViewIdx(0)}
                    className={`px-3 py-1 font-mono text-[10px] uppercase tracking-[0.3px] cursor-pointer transition-colors ${
                      modalViewIdx === 0
                        ? 'bg-[#010101] text-white'
                        : 'text-ink hover:bg-surface'
                    }`}
                  >
                    {selectedProject.primaryLabel || '01 · Profile'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setModalViewIdx(1)}
                    className={`px-3 py-1 font-mono text-[10px] uppercase tracking-[0.3px] cursor-pointer transition-colors ${
                      modalViewIdx === 1
                        ? 'bg-[#010101] text-white'
                        : 'text-ink hover:bg-surface'
                    }`}
                  >
                    {selectedProject.secondaryLabel || '02 · Angle'}
                  </button>
                </div>
              )}
            </div>

            {/* Story Text Row */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pt-4 border-t border-line">
              <div className="md:col-span-6">
                <h3 className="font-sans font-medium text-[32px] sm:text-[44px] lg:text-[52px] leading-[1.08] tracking-[-1.2px] text-ink">
                  Every line<br />
                  has a purpose<span className="text-[#e61919]">.</span>
                </h3>
              </div>

              <div className="md:col-span-6 flex flex-col space-y-6">
                <p className="font-sans text-[16px] sm:text-[18px] text-secondary leading-relaxed">
                  {selectedProject.description}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (selectedProject.isCustomStudy) {
                        navigate('/custom-wrap');
                      } else {
                        navigate(`/product/${selectedProject.slug}`);
                      }
                    }}
                    className="h-[52px] px-8 bg-[#010101] text-white font-sans text-[14px] hover:bg-charcoal transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>
                      {selectedProject.isCustomStudy
                        ? 'Request custom wrap'
                        : 'Configure this wrap'}
                    </span>
                    <span className="font-mono">→</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    className="h-[52px] px-6 bg-white border border-[#cecece] text-ink font-sans text-[14px] hover:border-ink transition-colors flex items-center justify-center cursor-pointer"
                  >
                    Back to Showcase
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

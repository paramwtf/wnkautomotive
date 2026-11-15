import React, { useEffect, useMemo, useRef, useState } from 'react';

export interface CollageCardItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  vehicle: string;
  description: string;
  slug: string;
  isCustomStudy?: boolean;
  /** Pixel coordinates on the 2560x580 master art-directed collage strip */
  x: number;
  y: number;
  w: number;
  h: number;
  z: number;
  elevated?: boolean;
  objectPosition?: string;
}

const STAGE_WIDTH = 2560;
const STAGE_HEIGHT = 580;

export const COLLAGE_CARDS: CollageCardItem[] = [
  // Cluster 1 — Editorial portrait + landscape composition matching reference flow
  {
    id: 'c00',
    src: '/assets/images/hero/hornet-edition-f-450gs.jpg',
    alt: 'BMW F 450 GS Hornet Edition wrap poster',
    title: 'Hornet Edition',
    vehicle: 'BMW / F 450 GS',
    description:
      'Neon-yellow graphics on a dark base give the BMW F 450 GS a rally-inspired look.',
    slug: 'hornet-edition-bmw-f450gs',
    x: 8,
    y: 34,
    w: 126,
    h: 178,
    z: 5,
    objectPosition: '50% 48%',
  },
  {
    id: 'c01',
    src: '/assets/images/hero/top-gun-edition-f-450gs.jpg',
    alt: 'BMW F 450 GS Top Gun Edition wrap',
    title: 'Top Gun Edition',
    vehicle: 'BMW / F 450 GS',
    description:
      'Olive-green military graphics and star insignia give the BMW F 450 GS an aviation-inspired look.',
    slug: 'top-gun-edition-bmw-f450gs',
    x: 144,
    y: 72,
    w: 122,
    h: 140,
    z: 4,
    objectPosition: '50% 52%',
  },
  {
    id: 'c02',
    src: '/assets/images/rs457/web/rs457-mayhem-01.webp',
    alt: 'Aprilia RS 457 Mayhem Edition livery',
    title: 'Mayhem Edition',
    vehicle: 'Aprilia / RS 457',
    description:
      'Bold cyan and magenta graphics bring controlled chaos to the Aprilia RS 457’s sharp bodywork, with fine details up close.',
    slug: 'mayhem-edition-aprilia-rs457',
    x: 14,
    y: 222,
    w: 238,
    h: 140,
    z: 6,
    objectPosition: '50% 52%',
  },
  {
    id: 'c03',
    src: '/assets/images/ktm/web/ktm-adv390-punisher-02.webp',
    alt: 'KTM 390 Adventure Punisher Edition detail',
    title: 'Punisher Edition',
    vehicle: 'KTM / 390 Adventure',
    description:
      'Dark, tactical weathered skull graphics tailored to resist rock chips and boot scuffs on the KTM 390 Adventure.',
    slug: 'punisher-edition-ktm-390-adventure',
    x: 8,
    y: 372,
    w: 134,
    h: 146,
    z: 4,
    objectPosition: '50% 52%',
  },
  {
    id: 'c04',
    src: '/assets/images/bmw/r1250gs/bmw-r1250gs-atlasgold-01.png',
    alt: 'BMW R 1250 GS Atlas Gold Edition side profile',
    title: 'Atlas Gold Edition',
    vehicle: 'BMW / R 1250 GS',
    description:
      'Precision-inspired contours with compass detailing.',
    slug: 'atlas-gold-edition-bmw-r1250gs',
    x: 276,
    y: 24,
    w: 170,
    h: 112,
    z: 3,
    objectPosition: '50% 52%',
  },
  {
    id: 'c05',
    src: '/assets/images/kawasaki/kawasaki-z900-grenoble-01.png',
    alt: 'Kawasaki Z900 Grenoble Edition',
    title: 'Grenoble Edition',
    vehicle: 'Kawasaki / Z900',
    description:
      'Layered graphic details give the Kawasaki Z900 a distinctive, performance-inspired look.',
    slug: 'grenoble-edition-kawasaki-z900',
    x: 276,
    y: 146,
    w: 170,
    h: 162,
    z: 5,
    objectPosition: '50% 52%',
  },
  {
    id: 'c06',
    src: '/assets/images/virtus-swoosh.png',
    alt: 'Volkswagen Virtus dark stealth concrete studio photography',
    title: 'Virtus — Stealth Architecture',
    vehicle: 'Volkswagen / Virtus',
    description:
      'Bespoke multi-panel racing and stealth livery studies tailored for the Volkswagen Virtus sedan.',
    slug: '/custom-wrap',
    isCustomStudy: true,
    x: 152,
    y: 318,
    w: 294,
    h: 216,
    z: 7,
    elevated: true,
    objectPosition: '50% 55%',
  },
  {
    id: 'c07',
    src: '/assets/images/hero-posters/poster-10.png',
    alt: 'Volkswagen Virtus Stealth Black Orange Swoosh portrait',
    title: 'Virtus Swoosh — Obsidian & Solar',
    vehicle: 'Volkswagen / Virtus',
    description:
      'Custom high-contrast side graphic package developed by WNK Automotive for four-door sports sedans.',
    slug: '/custom-wrap',
    isCustomStudy: true,
    x: 456,
    y: 16,
    w: 288,
    h: 378,
    z: 14,
    elevated: true,
    objectPosition: '50% 58%',
  },
  {
    id: 'c08',
    src: '/assets/images/rs457/web/rs457-venom-01.webp',
    alt: 'Aprilia RS 457 Venom Edition wrap',
    title: 'Venom Edition',
    vehicle: 'Aprilia / RS 457',
    description:
      'Unleash a darker side with razor-sharp symbiote tooth contours across the lower fairing and blood crimson tendrils on the fuel tank.',
    slug: 'venom-edition-aprilia-rs457',
    x: 456,
    y: 404,
    w: 204,
    h: 164,
    z: 8,
    objectPosition: '50% 52%',
  },
  {
    id: 'c09',
    src: '/assets/images/ktm/web/ktm-adv390-pikepeak-01.png',
    alt: 'KTM 390 Adventure Pike Peak Edition',
    title: 'Pike Peak Edition',
    vehicle: 'KTM / 390 Adventure',
    description:
      'Race-bred performance aesthetics inspired by the world’s most demanding hill climb, tailored to the KTM 390 Adventure chassis.',
    slug: 'pike-peak-edition-ktm-390-adventure',
    x: 754,
    y: 48,
    w: 248,
    h: 144,
    z: 5,
    objectPosition: '50% 52%',
  },
  {
    id: 'c10',
    src: '/assets/images/bmw/f450gs/bmw-f450gs-redbull-01.png',
    alt: 'BMW F 450 GS Red Bull Edition wrap',
    title: 'Red Bull Edition',
    vehicle: 'BMW / F 450 GS',
    description:
      'A charging bull graphic with red, blue and grey accents gives the BMW F 450 GS a rally-inspired look.',
    slug: 'red-bull-edition-bmw-f450gs',
    x: 736,
    y: 202,
    w: 368,
    h: 228,
    z: 11,
    elevated: true,
    objectPosition: '50% 52%',
  },
  {
    id: 'c11',
    src: '/assets/images/kawasaki/kawasaki-zx6r-phantom-02.png',
    alt: 'Kawasaki Ninja ZX-6R Phantom Edition angled studio shot',
    title: 'Phantom Edition',
    vehicle: 'Kawasaki / Ninja ZX-6R',
    description:
      'Purple and magenta graphics give the Kawasaki Ninja ZX-6R a bold, track-inspired presence.',
    slug: 'phantom-edition-kawasaki-ninja-zx6r',
    x: 668,
    y: 408,
    w: 184,
    h: 156,
    z: 13,
    elevated: true,
    objectPosition: '50% 52%',
  },
  {
    id: 'c12',
    src: '/assets/images/bmw/g310gs/bmw-g310gs-mozablue-01.png',
    alt: 'BMW G 310 GS Moza Blue BM Edition',
    title: 'Moza Blue BM Edition',
    vehicle: 'BMW / G 310 GS',
    description:
      'Race-inspired graphics give the BMW G 310 GS a distinctive touring look.',
    slug: 'moza-blue-bm-edition-bmw-g310gs',
    x: 862,
    y: 438,
    w: 224,
    h: 132,
    z: 6,
    objectPosition: '50% 52%',
  },

  // Cluster 2 — Bridging directly with varied portrait & horizontal studies
  {
    id: 'c13',
    src: '/assets/images/hero-posters/poster-13.png',
    alt: 'Volkswagen Virtus Crimson Swoosh portrait',
    title: 'Virtus Swoosh — Crimson & White',
    vehicle: 'Volkswagen / Virtus',
    description:
      'High-visibility two-tone vinyl graphic concept engineered to accentuate lower body character lines.',
    slug: '/custom-wrap',
    isCustomStudy: true,
    x: 1114,
    y: 30,
    w: 224,
    h: 296,
    z: 9,
    elevated: true,
    objectPosition: '50% 56%',
  },
  {
    id: 'c14',
    src: '/assets/images/kawasaki/kawasaki-z1000-venom-carnage-01.png',
    alt: 'Kawasaki Z1000 Venom Carnage Edition',
    title: 'Venom Carnage Edition',
    vehicle: 'Kawasaki / Z1000, Z1100',
    description:
      'Red-and-black Venom Carnage graphics give the Kawasaki Z1000 a dark, aggressive custom look.',
    slug: 'venom-carnage-edition-kawasaki-z1000',
    x: 1098,
    y: 336,
    w: 264,
    h: 178,
    z: 10,
    objectPosition: '50% 52%',
  },
  {
    id: 'c15',
    src: '/assets/images/ktm/web/ktm-adv390-meridian-01.png',
    alt: 'KTM 390 Adventure Meridian Edition',
    title: 'Meridian Edition',
    vehicle: 'KTM / 390 Adventure',
    description:
      'Topographic speed vectors and global expedition livery engineered for the KTM 390 Adventure chassis.',
    slug: 'meridian-edition-ktm-390-adventure',
    x: 1348,
    y: 18,
    w: 242,
    h: 156,
    z: 5,
    objectPosition: '50% 52%',
  },
  {
    id: 'c16',
    src: '/assets/images/rs457/web/rs457-marlboro-01.webp',
    alt: 'Aprilia RS 457 Marlboro Edition',
    title: 'Marlboro Edition',
    vehicle: 'Aprilia / RS 457',
    description:
      'Classic red and white geometric chevron design paying tribute to iconic Grand Prix podium machines.',
    slug: 'marlboro-edition-aprilia-rs457',
    x: 1372,
    y: 184,
    w: 334,
    h: 218,
    z: 11,
    elevated: true,
    objectPosition: '50% 52%',
  },
  {
    id: 'c17',
    src: '/assets/images/bmw/g310gs/bmw-g310gs-waypoint-02.png',
    alt: 'BMW G 310 GS Waypoint Edition detail',
    title: 'Waypoint Edition',
    vehicle: 'BMW / G 310 GS',
    description:
      'Navigation-inspired graphics give the BMW G 310 GS an expedition-ready look.',
    slug: 'waypoint-edition-bmw-g310gs',
    x: 1372,
    y: 412,
    w: 186,
    h: 154,
    z: 6,
    objectPosition: '50% 52%',
  },
  {
    id: 'c18',
    src: '/assets/images/hero/corsa-frost-edition-aprilia-rs457.jpg',
    alt: 'Aprilia RS 457 Corsa Frost Edition',
    title: 'Corsa Frost Edition',
    vehicle: 'Aprilia / RS 457',
    description:
      'Bespoke racing blue and turquoise white studio livery study for the Aprilia RS 457.',
    slug: '/custom-wrap',
    isCustomStudy: true,
    x: 1600,
    y: 26,
    w: 136,
    h: 148,
    z: 4,
    objectPosition: '50% 52%',
  },
  {
    id: 'c19',
    src: '/assets/images/hero-posters/poster-11.png',
    alt: 'Volkswagen Virtus Blue & Sand Swoosh portrait',
    title: 'Virtus Swoosh — Cobalt & Sand',
    vehicle: 'Volkswagen / Virtus',
    description:
      'Custom metallic blue and sand-gold vinyl wrap study crafted at WNK Automotive Pune.',
    slug: '/custom-wrap',
    isCustomStudy: true,
    x: 1716,
    y: 58,
    w: 276,
    h: 368,
    z: 14,
    elevated: true,
    objectPosition: '50% 58%',
  },
  {
    id: 'c20',
    src: '/assets/images/kawasaki/kawasaki-ninja300-beast-tiger-01.png',
    alt: 'Kawasaki Ninja 300 Beast Tiger Edition',
    title: 'Beast Tiger Edition',
    vehicle: 'Kawasaki / Ninja 300',
    description:
      'Neon tiger graphics bring a sharp, high-contrast look to the Kawasaki Ninja 300.',
    slug: 'beast-tiger-edition-kawasaki-ninja300',
    x: 1568,
    y: 412,
    w: 256,
    h: 152,
    z: 12,
    elevated: true,
    objectPosition: '50% 52%',
  },
  {
    id: 'c21',
    src: '/assets/images/ktm/duke390gen3/ktm-duke390gen3-darkknight-01.png',
    alt: 'KTM Duke 390 Gen 3 Batman Dark Knight Edition',
    title: 'Batman Dark Knight Edition',
    vehicle: 'KTM / Duke 390 Gen 3',
    description:
      'Stealthy black-and-grey Wayne tech graphics for a dark, tactical look.',
    slug: 'batman-dark-knight-edition-ktm-duke-390-gen-3',
    x: 2002,
    y: 16,
    w: 244,
    h: 152,
    z: 5,
    objectPosition: '50% 52%',
  },
  {
    id: 'c22',
    src: '/assets/images/hero/hilux-martini-collection.jpg',
    alt: 'Toyota Hilux Martini Racing Collection wrap',
    title: 'Martini Collection',
    vehicle: 'Toyota / Hilux',
    description:
      'Custom heritage motorsport stripes engineered for the Toyota Hilux twin-cab flank panels.',
    slug: '/custom-wrap',
    isCustomStudy: true,
    x: 2002,
    y: 178,
    w: 174,
    h: 232,
    z: 8,
    objectPosition: '50% 52%',
  },
  {
    id: 'c23',
    src: '/assets/images/rs457/web/rs457-monza-blue-01.webp',
    alt: 'Aprilia RS 457 Monza Blue Edition',
    title: 'Monza Blue Edition',
    vehicle: 'Aprilia / RS 457',
    description:
      'Clean lines and a calm blue-grey palette create a composed, circuit-tested Italian supersport aesthetic.',
    slug: 'monza-blue-edition-aprilia-rs457',
    x: 1836,
    y: 422,
    w: 248,
    h: 148,
    z: 9,
    objectPosition: '50% 52%',
  },
  {
    id: 'c24',
    src: '/assets/images/hero/glacier-ridge-edition.jpg',
    alt: 'BMW G 310 GS Glacier Ridge Edition portrait',
    title: 'Glacier Ridge Edition',
    vehicle: 'BMW / G 310 GS',
    description:
      'Terrain-inspired graphics give the BMW G 310 GS an alpine adventure look.',
    slug: 'glacier-ridge-edition-bmw-g310gs',
    x: 2186,
    y: 178,
    w: 208,
    h: 266,
    z: 10,
    elevated: true,
    objectPosition: '50% 50%',
  },
  {
    id: 'c25',
    src: '/assets/images/kawasaki/kawasaki-z900-riot-01.png',
    alt: 'Kawasaki Z900 Riot Edition',
    title: 'Riot Edition',
    vehicle: 'Kawasaki / Z900',
    description:
      'Pop-art comic graphics give the Kawasaki Z900 a bold, rebellious street look.',
    slug: 'riot-edition-kawasaki-z900',
    x: 2258,
    y: 20,
    w: 280,
    h: 162,
    z: 4,
    objectPosition: '50% 52%',
  },
  {
    id: 'c26',
    src: '/assets/images/bmw/g310gs/bmw-g310gs-nomad-02.png',
    alt: 'BMW G 310 GS Nomad Edition detail angle',
    title: 'Nomad Edition',
    vehicle: 'BMW / G 310 GS',
    description:
      'Travel-inspired graphics give the BMW G 310 GS a rugged, exploratory character.',
    slug: 'nomad-edition-bmw-g310gs',
    x: 2096,
    y: 446,
    w: 220,
    h: 128,
    z: 6,
    objectPosition: '50% 52%',
  },
  {
    id: 'c27',
    src: '/assets/images/hero/nightshade-edition-kawasaki-ninja-300.jpg',
    alt: 'Kawasaki Ninja 300 Nightshade Edition',
    title: 'Nightshade Edition',
    vehicle: 'Kawasaki / Ninja 300',
    description:
      'Deep violet and midnight black graphic study for the Kawasaki Ninja 300 fairings.',
    slug: '/custom-wrap',
    isCustomStudy: true,
    x: 2404,
    y: 186,
    w: 142,
    h: 184,
    z: 5,
    objectPosition: '50% 50%',
  },
  {
    id: 'c28',
    src: '/assets/images/rs457/web/rs457-miles-morales-02.webp',
    alt: 'Aprilia RS 457 Spiderman Miles Edition angled detail',
    title: 'Spiderman Miles Edition',
    vehicle: 'Aprilia / RS 457',
    description:
      'Bold red web graphics on deep satin black panels inspired by Miles Morales’ suit, following aerodynamic chassis lines.',
    slug: 'spiderman-miles-edition-aprilia-rs457',
    x: 2344,
    y: 378,
    w: 198,
    h: 164,
    z: 8,
    objectPosition: '50% 52%',
  },
];

export interface InfiniteCollageGalleryProps {
  cards?: CollageCardItem[];
  onCardClick?: (card: CollageCardItem) => void;
  durationSeconds?: number;
  isPaused?: boolean;
}

interface PreparedCollageCard {
  card: CollageCardItem;
  boxStyle: React.CSSProperties;
  imgStyle: React.CSSProperties;
  shadowClass: string;
  isAboveFold: boolean;
}

const InfiniteCollageGalleryInner: React.FC<InfiniteCollageGalleryProps> = ({
  cards = COLLAGE_CARDS,
  onCardClick,
  durationSeconds = 56,
  isPaused = false,
}) => {
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [isOffscreen, setIsOffscreen] = useState(false);

  // Automatically pause GPU marquee compositing when scrolled below the gallery fold
  useEffect(() => {
    const el = viewportRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsOffscreen(!entry.isIntersecting);
      },
      { rootMargin: '120px 0px', threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const preparedCards = useMemo<PreparedCollageCard[]>(
    () =>
      cards.map((card) => ({
        card,
        boxStyle: {
          left: `${((card.x / STAGE_WIDTH) * 100).toFixed(4)}%`,
          top: `${((card.y / STAGE_HEIGHT) * 100).toFixed(4)}%`,
          width: `${((card.w / STAGE_WIDTH) * 100).toFixed(4)}%`,
          height: `${((card.h / STAGE_HEIGHT) * 100).toFixed(4)}%`,
          zIndex: card.z,
        },
        imgStyle: {
          objectPosition: card.objectPosition || '50% 50%',
        },
        shadowClass: card.elevated
          ? 'shadow-[0_12px_28px_rgba(0,0,0,0.15)]'
          : 'shadow-[0_8px_20px_rgba(0,0,0,0.11)]',
        isAboveFold: card.x < 1440,
      })),
    [cards]
  );

  const trackViewportStyle = useMemo(
    () =>
      ({
        '--wnk-collage-duration': `${durationSeconds}s`,
      }) as React.CSSProperties,
    [durationSeconds]
  );

  const renderModule = (copyIdx: 0 | 1) => (
    <div
      key={`collage-copy-${copyIdx}`}
      aria-hidden={copyIdx === 1}
      className="wnk-collage-module relative shrink-0 h-[330px] sm:h-[430px] lg:h-[520px] xl:h-[580px] w-[1456px] sm:w-[1898px] lg:w-[2295px] xl:w-[2560px]"
    >
      {preparedCards.map(({ card, boxStyle, imgStyle, shadowClass, isAboveFold }) => (
        <button
          key={`${copyIdx}-${card.id}`}
          type="button"
          tabIndex={copyIdx === 1 ? -1 : 0}
          onClick={() => onCardClick?.(card)}
          aria-label={`${card.title} — ${card.vehicle}`}
          style={boxStyle}
          className={`wnk-collage-card absolute p-[3px] sm:p-[4px] lg:p-[6px] bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#010101] cursor-pointer text-left ${shadowClass}`}
        >
          <div className="w-full h-full overflow-hidden bg-[#ececec]">
            <img
              src={card.src}
              alt={card.alt}
              loading="eager"
              decoding="async"
              fetchPriority={copyIdx === 0 && isAboveFold ? 'high' : 'low'}
              draggable={false}
              style={imgStyle}
              className="wnk-collage-card-img w-full h-full object-cover"
            />
          </div>
        </button>
      ))}
    </div>
  );

  return (
    <div className="w-full bg-white overflow-hidden select-none">
      <div
        ref={viewportRef}
        role="region"
        aria-label="WNK Automotive infinite vehicle photography gallery"
        style={trackViewportStyle}
        className={`wnk-collage-viewport w-full overflow-hidden py-4 sm:py-6 lg:py-8 ${
          isPaused || isOffscreen ? 'is-paused' : ''
        }`}
      >
        <div className="wnk-collage-track">
          {renderModule(0)}
          {renderModule(1)}
        </div>
      </div>
    </div>
  );
};

export const InfiniteCollageGallery = React.memo(InfiniteCollageGalleryInner);

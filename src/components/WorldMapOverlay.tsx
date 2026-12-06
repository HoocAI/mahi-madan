import React, { useMemo } from 'react';
import { geoPath, geoNaturalEarth1 } from 'd3-geo';
import { feature } from 'topojson-client';
import world from 'world-atlas/countries-110m.json';

// ISO 3166-1 numeric codes for all of Europe and Asia
const HIGHLIGHT_COUNTRIES = new Set([
  // Europe
  '008', '020', '040', '056', '070', '100', '112', '191', '196', '203',
  '208', '233', '246', '250', '276', '300', '348', '352', '372', '380',
  '428', '440', '442', '498', '499', '528', '578', '616', '620', '642',
  '643', '688', '703', '705', '724', '752', '756', '804', '807', '826',
  // Asia
  '004', '031', '048', '050', '051', '064', '096', '104', '116', '144',
  '156', '158', '268', '275', '356', '360', '364', '368', '376', '392',
  '398', '400', '408', '410', '414', '417', '418', '422', '458', '462',
  '496', '512', '524', '586', '608', '626', '634', '682', '702', '704',
  '760', '762', '764', '784', '792', '795', '860', '887',
]);

export const WorldMapOverlay: React.FC = () => {
  const { countries: mapData, ludhianaPoint } = useMemo(() => {
    const topology = world as any;
    const countries = feature(topology, topology.objects.countries) as any;
    // Exclude Antarctica (010) for a cleaner corporate banner silhouette
    const filteredFeatures = countries.features.filter(
      (f: any) => String(f.id) !== '010'
    );
    const featureCollection = { ...countries, features: filteredFeatures };
    const projection = geoNaturalEarth1().fitExtent(
      [
        [15, 15],
        [1185, 635],
      ],
      featureCollection
    );
    const pathGenerator = geoPath(projection);

    const indiaFeature = filteredFeatures.find(
      (f: any) => String(f.id).padStart(3, '0') === '356'
    );
    const indiaCentroid = indiaFeature
      ? pathGenerator.centroid(indiaFeature)
      : [820, 310];

    const items = filteredFeatures.map((country: any, index: number) => {
      const id = String(country.id ?? index).padStart(3, '0');
      const isHighlighted = HIGHLIGHT_COUNTRIES.has(id);
      const centroid = pathGenerator.centroid(country);
      const dist =
        isHighlighted && Number.isFinite(centroid[0]) && Number.isFinite(centroid[1])
          ? Math.hypot(centroid[0] - indiaCentroid[0], centroid[1] - indiaCentroid[1])
          : 0;

      return {
        id,
        path: pathGenerator(country) ?? '',
        isHighlighted,
        dist,
      };
    });

    const maxDist = Math.max(
      1,
      ...items.filter((c: any) => c.isHighlighted).map((c: any) => c.dist)
    );

    return {
      countries: items.map((item: any) => ({
        ...item,
        glowDelay: 0.55 + (item.dist / maxDist) * 2.4,
      })),
      ludhianaPoint: projection([75.8573, 30.901]) as [number, number] | null,
    };
  }, []);

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      style={{
        maskImage: "linear-gradient(to right, transparent 0%, black 24%, black 100%)",
        WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 24%, black 100%)",
      }}
    >
      <div className="absolute -right-[3%] top-1/2 -translate-y-1/2 w-[130%] sm:w-[92%] md:w-[70%] lg:w-[58%] lg:min-w-[680px] opacity-85">
        <svg
          viewBox="0 0 1200 650"
          width="100%"
          height="auto"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            {/* Subtle base purple continent fill */}
            <linearGradient id="purpleCountryGradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#4C1D95" stopOpacity="0.16" />
              <stop offset="50%" stopColor="#2F0A5A" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#1A0836" stopOpacity="0.09" />
            </linearGradient>

            {/* Soft glowing purple fill for Europe & Asia */}
            <linearGradient id="activeCountryGradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#A855F7" stopOpacity="0.32" />
              <stop offset="50%" stopColor="#7C3AED" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#5B21B6" stopOpacity="0.2" />
            </linearGradient>

            {/* Soft diffuse ambient glow for highlighted regions */}
            <filter id="activeSoftGlow" x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="10" result="blur1" />
              <feGaussianBlur stdDeviation="3.5" result="blur2" />
              <feMerge>
                <feMergeNode in="blur1" />
                <feMergeNode in="blur2" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
            {/* Intense bright radial glow for Ludhiana HQ point */}
            <radialGradient id="ludhianaGlowGradient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
              <stop offset="25%" stopColor="#F5D0FE" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#E879F9" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#A855F7" stopOpacity="0" />
            </radialGradient>

            <filter id="ludhianaPointGlow" x="-200%" y="-200%" width="500%" height="500%">
              <feGaussianBlur stdDeviation="5" result="blur1" />
              <feGaussianBlur stdDeviation="2" result="blur2" />
              <feMerge>
                <feMergeNode in="blur1" />
                <feMergeNode in="blur2" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Base World Countries (entire map visible initially without glow) */}
          <g>
            {mapData.map((country: any) => (
              <path
                key={country.id}
                d={country.path}
                fill="url(#purpleCountryGradient)"
                stroke="#A78BFA"
                strokeOpacity="0.18"
                strokeWidth="0.75"
                strokeLinejoin="round"
              />
            ))}
          </g>

          {/* Softly Glowing Highlighted Regions spreading gradually from India */}
          <g>
            {mapData
              .filter((c: any) => c.isHighlighted)
              .map((country: any) => (
                <g
                  key={country.id}
                  className="animate-map-country-glow"
                  style={{ animationDelay: `${country.glowDelay.toFixed(2)}s` }}
                >
                  <path
                    d={country.path}
                    fill="url(#activeCountryGradient)"
                    stroke="#C084FC"
                    strokeOpacity="0.35"
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                    filter="url(#activeSoftGlow)"
                    opacity="0.55"
                  />
                  <path
                    d={country.path}
                    fill="url(#activeCountryGradient)"
                    stroke="#C084FC"
                    strokeOpacity="0.55"
                    strokeWidth="1.0"
                    strokeLinejoin="round"
                  />
                </g>
              ))}
          </g>
          {/* Glowing origin beacon in Ludhiana, Punjab, India */}
          {ludhianaPoint && (
            <g
              className="animate-map-country-glow"
              style={{ animationDelay: '0.4s' }}
            >
              <circle
                cx={ludhianaPoint[0]}
                cy={ludhianaPoint[1]}
                r="14"
                fill="url(#ludhianaGlowGradient)"
                className="animate-ludhiana-pulse"
              />
              <circle
                cx={ludhianaPoint[0]}
                cy={ludhianaPoint[1]}
                r="4.2"
                fill="#F0ABFC"
                filter="url(#ludhianaPointGlow)"
              />
              <circle
                cx={ludhianaPoint[0]}
                cy={ludhianaPoint[1]}
                r="1.9"
                fill="#FFFFFF"
              />
            </g>
          )}
        </svg>
      </div>
    </div>
  );
};

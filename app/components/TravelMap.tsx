"use client";

import {
  geoCircle,
  geoGraticule,
  geoInterpolate,
  geoMercator,
  geoNaturalEarth1,
  geoPath,
  type GeoPermissibleObjects,
  type GeoProjection,
} from "d3-geo";
import { feature, mesh } from "topojson-client";
import type {
  GeometryCollection,
  Objects,
  Properties,
  Topology,
} from "topojson-specification";
import { useEffect, useMemo, useRef, useState } from "react";

export interface TravelDestination {
  id: string;
  destination: string;
  shortName: string;
  iata: string;
  period: string;
  startDate?: string;
  category: string;
  categoryGroup: "travel" | "study-abroad" | "home";
  highlights: string;
  coordinates: [number, number];
  badgeColor: string;
  priorityTier: 1 | 2;
  labelOffset?: { x?: number; y?: number; anchor?: "start" | "middle" | "end" };
  isUpcoming?: boolean;
}

export const travelDestinations: TravelDestination[] = [
  {
    id: "tokyo-2027",
    destination: "Tokyo, Japan",
    shortName: "Tokyo",
    iata: "HND",
    period: "Spring 2027 (Upcoming)",
    startDate: "2027-04",
    category: "University Exchange",
    categoryGroup: "study-abroad",
    highlights: "Keio University exchange program.",
    coordinates: [139.6917, 35.6895],
    badgeColor: "#10b981",
    priorityTier: 1,
    isUpcoming: true,
  },
  {
    id: "macau-2026",
    destination: "Macau",
    shortName: "Macau",
    iata: "MFM",
    period: "June 2026",
    startDate: "2026-06",
    category: "Travel",
    categoryGroup: "travel",
    highlights: "Macau Peninsula, Cotai Strip, and local transit networks.",
    coordinates: [113.5439, 22.1987],
    badgeColor: "#f59e0b",
    priorityTier: 2,
    labelOffset: { x: -8, y: 8, anchor: "end" },
  },
  {
    id: "xiamen-2026",
    destination: "Xiamen, China",
    shortName: "Xiamen",
    iata: "XMN",
    period: "May 2026",
    startDate: "2026-05-25",
    category: "Travel",
    categoryGroup: "travel",
    highlights: "Siming District, and Gulangyu Island.",
    coordinates: [118.0894, 24.4798],
    badgeColor: "#f59e0b",
    priorityTier: 2,
    labelOffset: { x: -8, y: 6, anchor: "end" },
  },
  {
    id: "jiangsu-2026",
    destination: "Jiangsu, China",
    shortName: "Jiangsu",
    iata: "NKG",
    period: "May 2026",
    startDate: "2026-05-15",
    category: "CUHK Study Abroad",
    categoryGroup: "study-abroad",
    highlights:
      "EPIN Biotech program. Vists to Nanjing, Suzhou, and Wuxi technology parks and corporate facilities.",
    coordinates: [118.7969, 32.0603],
    badgeColor: "#3b82f6",
    priorityTier: 2,
    labelOffset: { x: -8, y: -6, anchor: "end" },
  },
  {
    id: "taiwan-2026",
    destination: "Taiwan",
    shortName: "Taiwan",
    iata: "TPE",
    period: "April – May 2026",
    startDate: "2026-04",
    category: "Travel",
    categoryGroup: "travel",
    highlights: "Taipei, New Taipei City, Jiufen, and Shifen.",
    coordinates: [121.5654, 25.033],
    badgeColor: "#f59e0b",
    priorityTier: 2,
    labelOffset: { x: 8, y: 3, anchor: "start" },
  },
  {
    id: "kansai-2026",
    destination: "Kansai, Japan",
    shortName: "Kansai",
    iata: "KIX",
    period: "March 2026",
    startDate: "2026-03",
    category: "Travel",
    categoryGroup: "travel",
    highlights: "Osaka, Kyoto, Wakayama, and Shirahama.",
    coordinates: [135.5023, 34.6937],
    badgeColor: "#f59e0b",
    priorityTier: 2,
    labelOffset: { x: -8, y: 8, anchor: "end" },
  },
  {
    id: "beijing-2025",
    destination: "Beijing, China",
    shortName: "Beijing",
    iata: "PEK",
    period: "Dec 2025 – Jan 2026",
    startDate: "2025-12-25",
    category: "Travel",
    categoryGroup: "travel",
    highlights: "798 Art Zone, Sanlitun, and cultural landmarks.",
    coordinates: [116.4074, 39.9042],
    badgeColor: "#f59e0b",
    priorityTier: 2,
  },
  {
    id: "shanghai-2025",
    destination: "Shanghai, China",
    shortName: "Shanghai",
    iata: "PVG",
    period: "December 2025",
    startDate: "2025-12-15",
    category: "CUHK Study Abroad",
    categoryGroup: "study-abroad",
    highlights:
      "Co-op Shanghai program. Site visits to Bilibili, SAIC Volkswagen, Trip.com, and Midea.",
    coordinates: [121.4737, 31.2304],
    badgeColor: "#3b82f6",
    priorityTier: 1,
    labelOffset: { x: 8, y: 3, anchor: "start" },
  },
  {
    id: "guilin-2025",
    destination: "Guilin & Yangshuo, China",
    shortName: "Guilin",
    iata: "KWL",
    period: "December 2025",
    startDate: "2025-12-05",
    category: "Travel",
    categoryGroup: "travel",
    highlights: "Li River cruise and karst landscapes.",
    coordinates: [110.2991, 25.2742],
    badgeColor: "#f59e0b",
    priorityTier: 2,
  },
  {
    id: "chongqing-2025",
    destination: "Chongqing, China",
    shortName: "Chongqing",
    iata: "CKG",
    period: "September 2025",
    startDate: "2025-09-15",
    category: "Travel",
    categoryGroup: "travel",
    highlights:
      "World's largest hotpot restaurant, Hongyadong, Liziba, Raffles City, and Jiefangbei.",
    coordinates: [106.5516, 29.563],
    badgeColor: "#f59e0b",
    priorityTier: 2,
    labelOffset: { x: -8, y: 6, anchor: "end" },
  },
  {
    id: "hong-kong-2025",
    destination: "Hong Kong",
    shortName: "Hong Kong",
    iata: "HKG",
    period: "2025 – 2026",
    startDate: "2025-09-01",
    category: "University Exchange",
    categoryGroup: "study-abroad",
    highlights: "Chinese University of Hong Kong exchange program ",
    coordinates: [114.1694, 22.3193],
    badgeColor: "#10b981",
    priorityTier: 1,
    labelOffset: { x: 8, y: -5, anchor: "start" },
  },
  {
    id: "korea-2026",
    destination: "Busan, South Korea",
    shortName: "Busan",
    iata: "SEL",
    period: "Summer 2025",
    startDate: "2025-06-15",
    category: "UW Study Abroad",
    categoryGroup: "study-abroad",
    highlights:
      "UW Smart Cities academic program. Visited Seoul, Sejong, and Busan.",
    coordinates: [126.978, 37.5665],
    badgeColor: "#3b82f6",
    priorityTier: 1,
  },
  {
    id: "kyoto-hs",
    destination: "Kyoto, Japan",
    shortName: "Kyoto",
    iata: "ITM",
    period: "Summer 2023",
    startDate: "2023-06-01",
    category: "High School Study Abroad",
    categoryGroup: "study-abroad",
    highlights: "CIEE Japanese Language and Culture immersion and homestay.",
    coordinates: [135.7681, 35.0116],
    badgeColor: "#3b82f6",
    priorityTier: 2,
    labelOffset: { x: 8, y: -6, anchor: "start" },
  },
  {
    id: "seattle-home",
    destination: "Seattle, WA, USA",
    shortName: "Seattle",
    iata: "SEA",
    period: "Home",
    startDate: "2020-01-01",
    category: "University Base",
    categoryGroup: "home",
    highlights: "University of Washington — Computer Science & Business.",
    coordinates: [-122.3321, 47.6062],
    badgeColor: "#ef4444",
    priorityTier: 1,
  },
];

type MapView = "eastasia" | "transpac" | "home";

interface TravelMapProps {
  selectedId?: string | null;
  onSelectDestination?: (dest: TravelDestination | null) => void;
  onMapViewChange?: (view: MapView) => void;
}

interface WorldObjects extends Objects<Properties> {
  land: GeometryCollection<Properties>;
  countries: GeometryCollection<Properties>;
}

type WorldTopology = Topology<WorldObjects>;

const HOME_BASE = travelDestinations.find((destination) => destination.id === "seattle-home")!;
const DESTINATIONS = travelDestinations.filter(
  (destination) => destination.categoryGroup !== "home"
);

const FALLBACK_LAND_GEO: GeoPermissibleObjects = {
  type: "FeatureCollection",
  features: [
    { type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: [[[28,70],[65,73],[105,74],[145,70],[170,66],[162,56],[142,54],[136,44],[129,40],[126,35],[124,39],[119,39],[122,36],[120,31],[121,28],[117,24],[113,22],[108,21],[109,13],[104,10],[101,13],[100,6],[104,1],[98,8],[92,22],[80,8],[72,21],[66,25],[56,26],[48,30],[36,36],[26,40],[18,44],[10,44],[2,43],[-9,37],[-9,43],[2,51],[10,55],[18,60],[28,70]]] } },
    { type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: [[[130,31],[132,33],[136,34],[140,35],[141,39],[140,41],[138,38],[135,36],[131,34],[130,31]]] } },
    { type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: [[[140,42],[145,43],[144,45],[141,45],[140,42]]] } },
    { type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: [[[120.2,22],[121.6,25.2],[121.9,24.8],[120.8,21.9],[120.2,22]]] } },
    { type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: [[[120,18],[122.5,18],[124,12],[126,7],[122,6],[120,14],[120,18]]] } },
    { type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: [[[-166,65],[-150,70],[-125,70],[-95,68],[-78,62],[-60,52],[-66,44],[-75,35],[-81,25],[-83,30],[-97,26],[-96,19],[-87,21],[-84,10],[-79,9],[-92,15],[-105,20],[-112,30],[-117,33],[-124,40],[-124,48],[-130,54],[-140,60],[-155,58],[-166,65]]] } },
    { type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: [[[-78,9],[-62,10],[-50,0],[-35,-6],[-38,-14],[-42,-23],[-53,-34],[-65,-42],[-68,-55],[-74,-52],[-72,-35],[-71,-18],[-81,-5],[-78,9]]] } },
    { type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: [[[-17,15],[-6,36],[10,37],[25,32],[33,31],[43,12],[51,11],[41,-2],[35,-24],[20,-35],[15,-26],[12,-6],[5,5],[-8,5],[-17,15]]] } },
    { type: "Feature", properties: {}, geometry: { type: "Polygon", coordinates: [[[-45,60],[-20,70],[-25,82],[-55,82],[-65,75],[-45,60]]] } },
  ],
};

function getProjection(view: MapView): GeoProjection {
  if (view === "home") {
    return geoMercator().center([-122.33, 47.61]).scale(430).translate([480, 300]);
  }
  if (view === "transpac") {
    return geoNaturalEarth1().rotate([-165, 0]).scale(178).translate([480, 300]);
  }
  return geoMercator().center([123, 31]).scale(440).translate([480, 300]);
}

function getCoordinates(destination: TravelDestination) {
  const [longitude, latitude] = destination.coordinates;
  const latDirection = latitude < 0 ? "S" : "N";
  const lonDirection = longitude < 0 ? "W" : "E";
  return `${Math.abs(latitude).toFixed(2)}°${latDirection}, ${Math.abs(longitude).toFixed(2)}°${lonDirection}`;
}

export default function TravelMap({
  selectedId,
  onSelectDestination,
  onMapViewChange,
}: TravelMapProps) {
  const [mapView, setMapView] = useState<MapView>("eastasia");
  const [zoom, setZoom] = useState(1);
  const [worldGeo, setWorldGeo] = useState<{
    land: GeoPermissibleObjects;
    borders: GeoPermissibleObjects | null;
  }>({ land: FALLBACK_LAND_GEO, borders: null });
  const routePaths = useRef(new Map<string, SVGPathElement>());
  const activePlaneRef = useRef<SVGGElement>(null);

  useEffect(() => {
    let active = true;

    const loadLocalWorldData = async () => {
      try {
        const response = await fetch("/countries-110m.json");
        if (!response.ok) {
          throw new Error(`Map data request failed with status ${response.status}`);
        }

        const topology = (await response.json()) as WorldTopology;
        const land = topology.objects.land;
        const countries = topology.objects.countries;
        if (!land || !countries) {
          throw new Error("The local world topology is missing land or country data");
        }

        if (active) {
          setWorldGeo({
            land: feature(topology, land),
            borders: mesh(topology, countries as GeometryCollection, (a, b) => a !== b),
          });
        }
      } catch (error) {
        console.error("Unable to load local world map data; using the inline map fallback.", error);
      }
    };

    void loadLocalWorldData();
    return () => {
      active = false;
    };
  }, []);

  const projection = useMemo(() => getProjection(mapView), [mapView]);
  const pathGenerator = useMemo(() => geoPath().projection(projection), [projection]);
  const graticule = useMemo(
    () => geoGraticule().step(mapView === "transpac" ? [20, 20] : [10, 10])(),
    [mapView]
  );
  const radarRings = useMemo(
    () => [geoCircle().center(HOME_BASE.coordinates).radius(9)(),
      geoCircle().center(HOME_BASE.coordinates).radius(18)(),
      geoCircle().center(HOME_BASE.coordinates).radius(28)()],
    []
  );

  useEffect(() => {
    if (!selectedId || selectedId === HOME_BASE.id) return;
    const path = routePaths.current.get(selectedId);
    const plane = activePlaneRef.current;
    if (!path || !plane) return;

    const totalLength = path.getTotalLength();
    if (!totalLength) return;

    let animationFrame = 0;
    let startTime: number | null = null;
    const duration = 9000;
    const animate = (time: number) => {
      if (startTime === null) startTime = time;
      const progress = ((time - startTime) % duration) / duration;
      const position = path.getPointAtLength(progress * totalLength);
      const next = path.getPointAtLength(Math.min(totalLength, progress * totalLength + 1));
      const angle = (Math.atan2(next.y - position.y, next.x - position.x) * 180) / Math.PI;
      plane.setAttribute(
        "transform",
        `translate(${position.x} ${position.y}) rotate(${angle}) scale(0.75)`
      );
      animationFrame = window.requestAnimationFrame(animate);
    };

    animationFrame = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(animationFrame);
  }, [mapView, selectedId, worldGeo]);

  const changeMapView = (view: MapView) => {
    setMapView(view);
    setZoom(1);
    onMapViewChange?.(view);
  };

  const activeDestination =
    travelDestinations.find((destination) => destination.id === selectedId) ??
    DESTINATIONS[0];

  return (
    <section className="travel-map-shell starlux-card" aria-label="Interactive flight map">
      <div className="map-toolbar">
        <div className="map-sector-switcher" role="group" aria-label="Map sector">
          {([
            ["eastasia", "East Asia"],
            ["transpac", "Trans-Pacific"],
            ["home", "Home Base"],
          ] as const).map(([view, label]) => (
            <button
              aria-pressed={mapView === view}
              className={mapView === view ? "active" : ""}
              key={view}
              onClick={() => changeMapView(view)}
              type="button"
            >
              {label}
            </button>
          ))}
        </div>
        <div className="map-zoom-controls" aria-label="Map zoom controls">
          <button
            aria-label="Zoom out"
            disabled={zoom <= 0.8}
            onClick={() => setZoom((value) => Math.max(0.8, +(value - 0.2).toFixed(1)))}
            type="button"
          >
            −
          </button>
          <span>{zoom.toFixed(1)}×</span>
          <button
            aria-label="Zoom in"
            disabled={zoom >= 2}
            onClick={() => setZoom((value) => Math.min(2, +(value + 0.2).toFixed(1)))}
            type="button"
          >
            +
          </button>
        </div>
      </div>

      <div className="map-stage">
        <svg
          aria-label="World map with Seattle flight routes"
          className="route-map"
          role="img"
          viewBox="0 0 960 600"
        >
          <defs>
            <linearGradient id="activeArcGrad" x1="0%" x2="100%" y1="0%" y2="0%">
              <stop offset="0%" stopColor="#d89b8b" />
              <stop offset="50%" stopColor="var(--accent-bright)" />
              <stop offset="100%" stopColor="#f4efe6" />
            </linearGradient>
            <filter id="routeGlow" height="160%" width="160%" x="-30%" y="-30%">
              <feGaussianBlur result="blur" stdDeviation="2.8" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>
          <g transform={`translate(480 300) scale(${zoom}) translate(-480 -300)`}>
            <path className="map-graticule" d={pathGenerator(graticule) ?? undefined} />
            <path className="map-land" d={pathGenerator(worldGeo.land) ?? undefined} />
            {worldGeo.borders && (
              <path className="map-country-borders" d={pathGenerator(worldGeo.borders) ?? undefined} />
            )}
            {radarRings.map((ring, index) => {
              const center = projection(HOME_BASE.coordinates);
              if (!center || center[0] < -100 || center[0] > 1060) return null;
              return (
                <path className="map-radar-ring" d={pathGenerator(ring) ?? undefined} key={index} />
              );
            })}
            {DESTINATIONS.map((destination) => {
              const destinationPoint = destination.coordinates;
              const interpolate = geoInterpolate(HOME_BASE.coordinates, destinationPoint);
              const coordinates = Array.from({ length: 73 }, (_, index) =>
                interpolate(index / 72)
              );
              const route = {
                type: "LineString" as const,
                coordinates,
              };
              const active = destination.id === activeDestination?.id;
              return (
                <path
                  className={`map-route${active ? " active" : ""}`}
                  d={pathGenerator(route) ?? undefined}
                  id={`route-${destination.id}`}
                  key={destination.id}
                  ref={(element) => {
                    if (element) routePaths.current.set(destination.id, element);
                    else routePaths.current.delete(destination.id);
                  }}
                />
              );
            })}
            {DESTINATIONS.map((destination) => {
              const position = projection(destination.coordinates);
              if (!position || position[0] < -15 || position[0] > 975 || position[1] < -15 || position[1] > 615) {
                return null;
              }
              const active = destination.id === activeDestination?.id;
              const labelX = destination.labelOffset?.x ?? 9;
              const labelY = destination.labelOffset?.y ?? 4;
              const labelAnchor = destination.labelOffset?.anchor ?? "start";
              return (
                <g
                  aria-label={`Select ${destination.destination}, flight CH ${String(800 + DESTINATIONS.indexOf(destination)).padStart(3, "0")}`}
                  className={`map-pin${active ? " active" : ""}`}
                  key={destination.id}
                  onClick={() => onSelectDestination?.(destination)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      onSelectDestination?.(destination);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  transform={`translate(${position[0]} ${position[1]})`}
                >
                  {active && <circle className="map-beacon-ring" r="13" />}
                  <circle className="map-pin-dot" r={active ? 5 : 3.5} />
                  <text textAnchor={labelAnchor} x={labelX} y={labelY}>
                    {destination.iata}
                  </text>
                </g>
              );
            })}
            <g
              aria-label="Seattle home base"
              className={`map-pin map-home${selectedId === HOME_BASE.id ? " active" : ""}`}
              onClick={() => onSelectDestination?.(HOME_BASE)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  onSelectDestination?.(HOME_BASE);
                }
              }}
              role="button"
              tabIndex={0}
              transform={`translate(${projection(HOME_BASE.coordinates)?.join(" ") ?? "0 0"})`}
            >
              <circle className="map-beacon-ring" r="14" />
              <circle className="map-pin-dot" r="5" />
              <text x="9" y="4">SEA</text>
            </g>
            {activeDestination && activeDestination.id !== HOME_BASE.id && (
              <g className="map-plane" ref={activePlaneRef} filter="url(#routeGlow)">
                <path d="M12 0 2-2-4-10h-3l5 8.2-7 .3-3-3h-2l2 4.5-2 4.5h2l3-3 7 .3-5 8.2h3l6-8 10-2z" />
              </g>
            )}
          </g>
        </svg>
        <div className="map-legend">
          <span><i className="legend-home" /> SEA hub</span>
          <span><i className="legend-destination" /> Destination</span>
          <span><i className="legend-route" /> Active route</span>
        </div>
      </div>
    </section>
  );
}

export { getCoordinates };

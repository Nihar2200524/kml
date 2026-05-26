import React, { useState, useEffect, useRef } from 'react';
import { APIProvider, Map, AdvancedMarker, Pin, useMap, useMapsLibrary } from '@vis.gl/react-google-maps';
import { MapPin, Navigation, Car, Footprints, Train, Info, AlertTriangle, ArrowRight } from 'lucide-react';

const WORKSHOP_LAT_LNG = { lat: 17.4325, lng: 78.5170 }; // Sridevi theatre lane chilkalguda
const WORKSHOP_ADDRESS = 'Sridevi Theatre Lane, Chilkalguda, Secunderabad, Telangana 500061';

const API_KEY =
  process.env.GOOGLE_MAPS_PLATFORM_KEY ||
  (import.meta as any).env?.VITE_GOOGLE_MAPS_PLATFORM_KEY ||
  (globalThis as any).GOOGLE_MAPS_PLATFORM_KEY ||
  '';

const hasValidKey = Boolean(API_KEY) && API_KEY !== 'YOUR_API_KEY' && API_KEY !== 'MY_GOOGLE_MAPS_PLATFORM_KEY';

interface LocationMapProps {
  darkMode: boolean;
}

// Inner component to handle routes when Google Maps is fully authenticated
function RouteDisplay({
  origin,
  destination,
  travelMode,
  setRouteSteps,
  setError,
}: {
  origin: string;
  destination: string;
  travelMode: 'DRIVING' | 'WALKING' | 'TRANSIT';
  setRouteSteps: (steps: any[]) => void;
  setError: (err: string) => void;
}) {
  const map = useMap();
  const routesLib = useMapsLibrary('routes');
  const polylinesRef = useRef<google.maps.Polyline[]>([]);

  useEffect(() => {
    if (!routesLib || !map || !origin) return;

    // Clear previous polylines
    polylinesRef.current.forEach((p) => p.setMap(null));
    polylinesRef.current = [];

    routesLib.Route.computeRoutes({
      origin,
      destination,
      travelMode,
      fields: ['path', 'distanceMeters', 'durationMillis', 'viewport', 'legs'],
    })
      .then(({ routes }) => {
        if (routes?.[0]) {
          const firstRoute = routes[0];
          // Create visual line overlays
          const newPolylines = firstRoute.createPolylines();
          newPolylines.forEach((p) => {
            p.setMap(map);
            // Color custom polyline smoothly
            p.setOptions({
              strokeColor: '#6366f1',
              strokeOpacity: 0.85,
              strokeWeight: 5,
            });
          });
          polylinesRef.current = newPolylines;

          // Align the map bounds to focus on the full path
          if (firstRoute.viewport) {
            map.fitBounds(firstRoute.viewport);
          }

          // Extract direction steps if available
          if (firstRoute.legs?.[0]?.steps) {
            setRouteSteps(firstRoute.legs[0].steps);
          } else {
            setRouteSteps([]);
          }
          setError('');
        } else {
          setError('Could not calculate routing for the selected address.');
        }
      })
      .catch((err) => {
        console.error(err);
        setError('Google Routing Service failed. Ensure address entries are descriptive.');
      });

    return () => {
      polylinesRef.current.forEach((p) => p.setMap(null));
    };
  }, [routesLib, map, origin, destination, travelMode]);

  return null;
}

export default function LocationMap({ darkMode }: LocationMapProps) {
  const [startAddress, setStartAddress] = useState('');
  const [travelMode, setTravelMode] = useState<'DRIVING' | 'WALKING' | 'TRANSIT'>('DRIVING');
  const [routeSteps, setRouteSteps] = useState<any[]>([]);
  const [routingError, setRoutingError] = useState('');
  const [calcActive, setCalcActive] = useState(false);
  const [submittingAddress, setSubmittingAddress] = useState('');

  // Fallback directions when key is not active
  const fallbackSteps = [
    { instruction: 'Depart from your location in Secunderabad or Hyderabad toward Chilkalguda.' },
    { instruction: 'Head toward the landmark Sridevi Theatre Lane.' },
    { instruction: 'Turn inside Sridevi Theatre Lane. Our television lab is on the main lane.' },
    { instruction: 'Arrive at Sridevi Theatre Lane Chilkalguda. S. Narender Kumar TV Service counter is active.' },
  ];

  const handleComputeRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!startAddress.trim()) {
      setRoutingError('Please type in a valid starting location.');
      return;
    }
    setCalcActive(true);
    setSubmittingAddress(startAddress);
    if (!hasValidKey) {
      // Create a nice simulated delay
      setRoutingError('');
      setTimeout(() => {
        // Trigger pre-calculated simulation
        setRouteSteps(
          fallbackSteps.map((step, idx) => ({
            navigationInstruction: { instructions: step.instruction },
            localizedValues: { distance: { text: idx === 1 ? '0.8 mi' : '0.2 mi' } },
          }))
        );
      }, 500);
    }
  };

  return (
    <section id="location" className="py-16 px-4 md:px-8 max-w-7xl mx-auto scroll-mt-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Navigation Directions Controls Panel */}
        <div className={`col-span-1 lg:col-span-5 p-6 md:p-8 rounded-3xl border flex flex-col justify-between ${
          darkMode ? 'bg-slate-900/60 border-slate-800 text-white' : 'bg-white border-slate-100 shadow-md text-slate-900'
        }`}>
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="p-2 rounded-xl bg-indigo-500/10 text-indigo-500">
                <Navigation className="w-5 h-5 animate-pulse" />
              </span>
              <h3 className="text-xl font-bold">Directions & Location</h3>
            </div>

            <p className={`text-xs mb-6 ${darkMode ? 'text-slate-400' : 'text-slate-600'} leading-relaxed`}>
              We are located at Sridevi Theatre Lane in Chilkalguda. Bring your TV directly to our main service counter for instant diagnostics.
            </p>

            <div className={`p-4 rounded-2xl mb-6 flex items-start gap-3 ${
              darkMode ? 'bg-slate-950/80 border border-slate-850' : 'bg-slate-50 border border-slate-100'
            }`}>
              <MapPin className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
              <div>
                <span className={`text-[10px] font-mono uppercase tracking-wider block ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                  Workshop Destination Address
                </span>
                <strong className={`text-xs block mt-0.5 ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                  {WORKSHOP_ADDRESS}
                </strong>
                <span className={`text-[10px] block mt-1 ${darkMode ? 'text-emerald-400/80' : 'text-emerald-600/90'} font-semibold`}>
                  ✓ Drop-off Bay Rear Loading Port 2 Open
                </span>
              </div>
            </div>

            <form onSubmit={handleComputeRequest} className="space-y-4">
              <div>
                <label className={`block text-xs font-mono font-semibold uppercase tracking-wider mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  Calculate Custom Route
                </label>
                <div className="relative">
                  <input
                    id="map-input-start"
                    type="text"
                    value={startAddress}
                    onChange={(e) => setStartAddress(e.target.value)}
                    placeholder="Enter starting address (e.g., Pike Place)"
                    className={`w-full py-2.5 pl-4 pr-12 rounded-xl border text-xs focus:outline-none focus:ring-1 focus:ring-indigo-500 ${
                      darkMode ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-200 text-slate-900'
                    }`}
                  />
                  <button
                    id="btn-map-route-arrow"
                    type="submit"
                    className="absolute right-2 top-2 bottom-2 px-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg transition-colors"
                  >
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                {routingError && <p className="text-xs text-rose-500 mt-2 font-medium">⚠️ {routingError}</p>}
              </div>

              {/* Travel Mode Toggle Button Group */}
              <div>
                <span className={`block text-xs font-mono font-semibold uppercase tracking-wider mb-2 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  Routing Mode
                </span>
                <div className={`grid grid-cols-3 p-1 rounded-xl border ${
                  darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}>
                  <button
                    id="btn-mode-driving"
                    type="button"
                    onClick={() => setTravelMode('DRIVING')}
                    className={`py-2 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-all ${
                      travelMode === 'DRIVING'
                        ? 'bg-indigo-600 text-white shadow-md'
                        : darkMode
                        ? 'text-slate-400 hover:text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Car className="w-3.5 h-3.5" /> Drive
                  </button>
                  <button
                    id="btn-mode-walking"
                    type="button"
                    onClick={() => setTravelMode('WALKING')}
                    className={`py-2 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-all ${
                      travelMode === 'WALKING'
                        ? 'bg-indigo-600 text-white shadow-md'
                        : darkMode
                        ? 'text-slate-400 hover:text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Footprints className="w-3.5 h-3.5" /> Walk
                  </button>
                  <button
                    id="btn-mode-transit"
                    type="button"
                    onClick={() => setTravelMode('TRANSIT')}
                    className={`py-2 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-all ${
                      travelMode === 'TRANSIT'
                        ? 'bg-indigo-600 text-white shadow-md'
                        : darkMode
                        ? 'text-slate-400 hover:text-white'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Train className="w-3.5 h-3.5" /> Transit
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Stepper Route Output list */}
          <div className="mt-6 pt-4 border-t border-dashed border-slate-800/10 dark:border-slate-100/10">
            <h4 className={`text-[10px] uppercase font-mono tracking-wider font-bold mb-3 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Calculated Driving Directions
            </h4>
            {routeSteps.length > 0 ? (
              <div className="space-y-3.5 max-h-[160px] overflow-y-auto pr-1">
                {routeSteps.map((step, idx) => (
                  <div key={idx} className="flex gap-2.5 text-xs text-left">
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono font-bold font-semibold shrink-0 ${
                      darkMode ? 'bg-slate-800 text-indigo-400' : 'bg-slate-100 text-indigo-700'
                    }`}>
                      {idx + 1}
                    </span>
                    <div className="flex-1">
                      {/* Clear HTML strings inside instructions */}
                      <p
                        className={darkMode ? 'text-slate-300' : 'text-slate-700'}
                        dangerouslySetInnerHTML={{
                          __html: step.navigationInstruction?.instructions || step.instruction || '',
                        }}
                      />
                      {step.localizedValues?.distance?.text && (
                        <span className="text-[10px] opacity-60 font-mono block mt-0.5">
                          {step.localizedValues?.distance?.text}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6">
                <p className={`text-xs italic ${darkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                  Input your location & compute to render street-by-street maps directions.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Map visual canvas container (with GMP API or Fallback interactive sandbox if key missing) */}
        <div className="col-span-1 lg:col-span-7 h-[420px] lg:h-auto min-h-[420px] relative rounded-3xl overflow-hidden shadow-inner border border-slate-800/10 dark:border-slate-150/10">
          {hasValidKey ? (
            /* Fully functional Google Maps loader */
            <APIProvider apiKey={API_KEY} version="weekly">
              <Map
                defaultCenter={WORKSHOP_LAT_LNG}
                defaultZoom={15}
                mapId="DEMO_MAP_ID"
                style={{ width: '100%', height: '100%' }}
                internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              >
                <AdvancedMarker position={WORKSHOP_LAT_LNG} title="TV Service Center">
                  <Pin background="#6366f1" glyphColor="#ffffff" scale={1.1} />
                </AdvancedMarker>

                {calcActive && submittingAddress && (
                  <RouteDisplay
                    origin={submittingAddress}
                    destination={WORKSHOP_ADDRESS}
                    travelMode={travelMode}
                    setRouteSteps={setRouteSteps}
                    setError={setRoutingError}
                  />
                )}
              </Map>
            </APIProvider>
          ) : (
            /* Styled mock vector maps canvas with detailed instruction setup */
            <div className={`w-full h-full relative flex flex-col justify-between p-6 ${
              darkMode ? 'bg-slate-950 text-slate-200' : 'bg-slate-100 text-slate-800'
            }`}>
              {/* Grid backdrop */}
              <div className="absolute inset-0 bg-[radial-gradient(#30364d_1px,transparent_1px)] dark:bg-[radial-gradient(#2d334e_1.5px,transparent_1.5px)] [background-size:24px_24px] opacity-40 pointers-events-none" />

              {/* Simulated workshop pin */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 text-center select-none pointers-events-none">
                <div className="relative inline-block">
                  <span className="absolute -inset-2 rounded-full bg-indigo-500/30 animate-ping" />
                  <div className="relative p-3 bg-indigo-600 text-white rounded-2xl shadow-xl">
                    <MapPin className="w-6 h-6" />
                  </div>
                </div>
                <div className={`mt-2 py-1 px-3 rounded-lg text-xs font-bold shadow-md truncate ${
                  darkMode ? 'bg-slate-900 border border-slate-800' : 'bg-white border border-slate-200'
                }`}>
                  TV Service Workshop
                </div>
              </div>

              {/* Dynamic simulated polyline path line */}
              {calcActive && (
                <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-80" xmlns="http://www.w3.org/2000/svg">
                  <path
                    d="M 50,80 Q 250,150 210,250 T 400,210"
                    fill="none"
                    stroke="#6366f1"
                    strokeWidth="4"
                    strokeDasharray="8 4"
                    className="animate-dash"
                  />
                </svg>
              )}

              {/* Info banner detailing how to enable actual satellite mapping */}
              <div className={`z-20 p-4 rounded-2xl border ${
                darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white/90 border-slate-200'
              } shadow-lg backdrop-blur-md max-w-md mx-auto`}>
                <div className="flex gap-2.5">
                  <Info className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold">Google Maps API Setup Required</h4>
                    <p className="text-[11px] mt-1 text-slate-400 leading-normal">
                      The live satellite map and directions route renderer is ready to load. Paste your Google Maps API key into AI Studio's Secrets panel:
                    </p>
                    <ul className="list-disc list-inside text-[10px] mt-2 space-y-1 font-mono text-slate-300">
                      <li>Name: <span className="text-indigo-300">GOOGLE_MAPS_PLATFORM_KEY</span></li>
                      <li>Value: <span className="italic">[Your Cloud Console API Key]</span></li>
                    </ul>
                    <p className="text-[9px] mt-2 opacity-60">
                      * The application will dynamically reconstruct once configured.
                    </p>
                  </div>
                </div>
              </div>

              {/* Spacer */}
              <div />

              {/* Footer status indicating fallback mode */}
              <div className="z-10 flex justify-between items-center text-[10px] font-mono select-none">
                <span className="text-indigo-400">⚡ SIMULATOR MODE ACTIVE</span>
                <span className="opacity-60">Chilkalguda Secunderabad Map</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

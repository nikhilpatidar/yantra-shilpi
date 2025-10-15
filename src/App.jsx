import React, { useState } from 'react';
import { Calculator, MapPin, Sun, Moon, Info, Download, Compass, Eye, FileText } from 'lucide-react';

const YantraCalculator = () => {
  const [step, setStep] = useState(1);
  const [latitude, setLatitude] = useState(23.1765);
  const [longitude, setLongitude] = useState(75.7885);
  const [location, setLocation] = useState('Ujjain');
  const [selectedYantra, setSelectedYantra] = useState('');
  const [baseHeight, setBaseHeight] = useState(15);
  const [unit, setUnit] = useState('meters');
  const [results, setResults] = useState(null);
  const [showPreview, setShowPreview] = useState(false);

  const locations = {
    'Ujjain': { lat: 23.1765, lon: 75.7885, region: 'Central India' },
    'Delhi': { lat: 28.6139, lon: 77.2090, region: 'North India' },
    'Jaipur': { lat: 26.9124, lon: 75.7873, region: 'North India' },
    'Varanasi': { lat: 25.3176, lon: 82.9739, region: 'North India' },
    'Mathura': { lat: 27.4924, lon: 77.6737, region: 'North India' },
    'Mumbai': { lat: 19.0760, lon: 72.8777, region: 'West India' },
    'Kolkata': { lat: 22.5726, lon: 88.3639, region: 'East India' },
    'Chennai': { lat: 13.0827, lon: 80.2707, region: 'South India' },
    'Bangalore': { lat: 12.9716, lon: 77.5946, region: 'South India' },
    'Hyderabad': { lat: 17.3850, lon: 78.4867, region: 'South India' },
    'Ahmedabad': { lat: 23.0225, lon: 72.5714, region: 'West India' },
    'Pune': { lat: 18.5204, lon: 73.8567, region: 'West India' },
    'Bhopal': { lat: 23.2599, lon: 77.4126, region: 'Central India' },
    'Srinagar': { lat: 34.0837, lon: 74.7973, region: 'North India' },
    'Amritsar': { lat: 31.6340, lon: 74.8723, region: 'North India' },
    'Chandigarh': { lat: 30.7333, lon: 76.7794, region: 'North India' },
    'Lucknow': { lat: 26.8467, lon: 80.9462, region: 'North India' },
    'Agra': { lat: 27.1767, lon: 78.0081, region: 'North India' },
    'Kanpur': { lat: 26.4499, lon: 80.3319, region: 'North India' },
    'Patna': { lat: 25.5941, lon: 85.1376, region: 'East India' },
    'Bhubaneswar': { lat: 20.2961, lon: 85.8245, region: 'East India' },
    'Guwahati': { lat: 26.1445, lon: 91.7362, region: 'East India' },
    'Ranchi': { lat: 23.3441, lon: 85.3096, region: 'East India' },
    'Surat': { lat: 21.1702, lon: 72.8311, region: 'West India' },
    'Indore': { lat: 22.7196, lon: 75.8577, region: 'Central India' },
    'Nagpur': { lat: 21.1458, lon: 79.0882, region: 'Central India' },
    'Nashik': { lat: 19.9975, lon: 73.7898, region: 'West India' },
    'Kochi': { lat: 9.9312, lon: 76.2673, region: 'South India' },
    'Thiruvananthapuram': { lat: 8.5241, lon: 76.9366, region: 'South India' },
    'Coimbatore': { lat: 11.0168, lon: 76.9558, region: 'South India' },
    'Madurai': { lat: 9.9252, lon: 78.1198, region: 'South India' },
    'Visakhapatnam': { lat: 17.6868, lon: 83.2185, region: 'East India' },
    'Mysore': { lat: 12.2958, lon: 76.6394, region: 'South India' },
    'Raipur': { lat: 21.2514, lon: 81.6296, region: 'Central India' },
    'Jabalpur': { lat: 23.1815, lon: 79.9864, region: 'Central India' }
  };

  const yantraTypes = [
    { id: 'samrat', name: 'Samrat Yantra', desc: 'Giant sundial for precise time measurement', icon: '☀️' },
    { id: 'rama', name: 'Rama Yantra', desc: 'Measures altitude and azimuth', icon: '🔄' },
    { id: 'digamsa', name: 'Digamsa Yantra', desc: 'Azimuth angle measurement', icon: '🧭' },
    { id: 'dhruva', name: 'Dhruva Yantra', desc: 'Pole Star tracker', icon: '⭐' },
    { id: 'yantrasamrat', name: 'Yantra-Samrat', desc: 'Combined solar and polar', icon: '🌟' },
    { id: 'gola', name: 'Gola Yantra', desc: 'Celestial globe', icon: '🌍' },
    { id: 'bhitti', name: 'Bhitti Yantra', desc: 'Meridian wall instrument', icon: '🏛️' },
    { id: 'dakshinottara', name: 'Dakshinottara Bhitti', desc: 'Large meridian wall', icon: '🏗️' },
    { id: 'rasivalaya', name: 'Rasivalaya Yantra', desc: '12 zodiac instruments', icon: '♈' },
    { id: 'nadivalaya', name: 'Nadi Valaya Yantra', desc: 'Equatorial sundial', icon: '⏰' },
    { id: 'palaka', name: 'Palaka Yantra', desc: 'Zenith distance measurer', icon: '📐' },
    { id: 'chaapa', name: 'Chaapa Yantra', desc: 'Semicircular solar instrument', icon: '🌅' }
  ];

  const toRadians = (degrees) => (degrees * Math.PI) / 180;

  const convertUnit = (value) => {
    if (unit === 'feet') return value * 3.28084;
    if (unit === 'cubits') return value * 2.1872;
    return value;
  };

  const unitSymbol = unit === 'meters' ? 'm' : unit === 'feet' ? 'ft' : 'cubits';

  const calculateYantraSpecs = (yantraId, lat, lon, h) => {
    const latRad = toRadians(lat);
    const coLat = 90 - lat;
    const coLatRad = toRadians(coLat);
    const maxDeclination = 23.4397;
    const minDeclination = -23.4397;

    const specs = {
      samrat: {
        name: 'Samrat Yantra',
        sanskritName: 'समराट यंत्र',
        description: 'Supreme equinoctial sundial for precise time measurement',
        gnomonHeight: convertUnit(h),
        gnomonAngle: lat.toFixed(4) + '°',
        gnomonLength: convertUnit(h / Math.sin(latRad)),
        gnomonBaseWidth: convertUnit(h / Math.tan(latRad)),
        gnomonThickness: convertUnit(h * 0.15),
        quadrantRadius: convertUnit(h * 1.732),
        timeAccuracy: '2 seconds',
        alignment: 'True North-South',
        material: 'Marble/Granite'
      },
      rama: {
        name: 'Rama Yantra',
        sanskritName: 'रामा यंत्र',
        description: 'Cylindrical structure for altitude and azimuth measurement',
        cylinderOuterRadius: convertUnit(h * 1.2),
        cylinderInnerRadius: convertUnit(h * 0.9),
        cylinderHeight: convertUnit(h * 0.85),
        pillarHeight: convertUnit(h * 0.85),
        azimuthRange: '360°',
        altitudeRange: '90°',
        accuracy: '1° (0.25° possible)'
      },
      digamsa: {
        name: 'Digamsa Yantra',
        sanskritName: 'दिगंश यंत्र',
        description: 'Precision azimuth angle measurement instrument',
        wallRadius: convertUnit(h * 1.5),
        wallHeight: convertUnit(h * 0.5),
        postHeight: convertUnit(h * 1.0),
        azimuthDivisions: '360',
        accuracy: '0.5°'
      },
      dhruva: {
        name: 'Dhruva-Protha-Chakra Yantra',
        sanskritName: 'ध्रुव-प्रोथ-चक्र यंत्र',
        description: 'Tracks Pole Star (Dhruva) position',
        diskDiameter: convertUnit(h * 1.5),
        diskInclination: lat.toFixed(4) + '°',
        axisLength: convertUnit(h * 1.8),
        graduations: '360°',
        hourDivisions: '24'
      },
      yantrasamrat: {
        name: 'Yantra-Samrat',
        sanskritName: 'यंत्र-सम्राट',
        description: 'Combined Samrat and Dhruva instrument',
        combinedHeight: convertUnit(h * 1.5),
        footprint: convertUnit(h * 3.5) + ' diameter',
        functionality: 'Dual solar and polar observations'
      },
      gola: {
        name: 'Gola Yantra Chakra',
        sanskritName: 'गोल यंत्र चक्र',
        description: 'Spherical celestial globe for star mapping',
        sphereDiameter: convertUnit(h * 1.4),
        eclipticAngle: '23.44°',
        meridianCircles: '24',
        parallels: '18',
        constellations: '27 Nakshatras + 12 Rashis'
      },
      bhitti: {
        name: 'Bhitti Yantra',
        sanskritName: 'भित्ति यंत्र',
        description: 'Wall-mounted meridian instrument',
        wallHeight: convertUnit(h * 2.5),
        wallLength: convertUnit(h * 1.5),
        arcRadius: convertUnit(h * 2.0),
        accuracy: '±30 seconds',
        alignment: 'True meridian'
      },
      dakshinottara: {
        name: 'Dakshinottara Bhitti Yantra',
        sanskritName: 'दक्षिणोत्तर भित्ति यंत्र',
        description: 'Large meridian wall for zenith distance',
        wallHeight: convertUnit(h * 3.0),
        arcRadius: convertUnit(h * 2.5),
        arcSpan: '180°',
        zenithAccuracy: '±0.05°'
      },
      rasivalaya: {
        name: 'Rasivalaya Yantra',
        sanskritName: 'राशिवलय यंत्र',
        description: 'Twelve instruments for zodiac signs',
        numberOfUnits: '12',
        eachGnomonHeight: convertUnit(h * 0.6),
        quadrantRadius: convertUnit(h * 0.9),
        totalLength: convertUnit(h * 18),
        zodiacSigns: 'Mesha to Meena'
      },
      nadivalaya: {
        name: 'Nadi Valaya Yantra',
        sanskritName: 'नाडी वलय यंत्र',
        description: 'Equatorial sundial for Ghatis and Palas',
        ringDiameter: convertUnit(h * 2.0),
        ringWidth: convertUnit(h * 0.2),
        inclination: coLat.toFixed(4) + '°',
        timeAccuracy: '1 Pala (24 seconds)',
        ghatiDivisions: '60'
      },
      palaka: {
        name: 'Palaka Yantra',
        sanskritName: 'पलक यंत्र',
        description: 'Measures zenith distance and altitude',
        diskDiameter: convertUnit(h * 1.5),
        tubeLength: convertUnit(h * 0.8),
        degreeRange: '0° to 90°',
        accuracy: '±0.1°'
      },
      chaapa: {
        name: 'Chaapa Yantra',
        sanskritName: 'चाप यंत्र',
        description: 'Semicircular solar observation instrument',
        arcRadius: convertUnit(h * 1.8),
        arcSpan: '180°',
        pillarHeight: convertUnit(h * 1.0),
        function: 'Solar altitude measurement'
      }
    };

    return specs[yantraId] || specs.samrat;
  };

  const calculateAllDimensions = () => {
    const lat = parseFloat(latitude);
    const lon = parseFloat(longitude);
    const h = parseFloat(baseHeight);
    const maxDeclination = 23.4397;
    const minDeclination = -23.4397;

    const selectedSpec = calculateYantraSpecs(selectedYantra, lat, lon, h);

    const astronomicalData = {
      locationName: location,
      region: locations[location]?.region || 'Custom',
      latitude: lat.toFixed(6) + '°N',
      longitude: lon.toFixed(6) + '°E',
      coLatitude: (90 - lat).toFixed(6) + '°',
      poleAltitude: lat.toFixed(4) + '°',
      maxSolarAlt: (90 - lat + maxDeclination).toFixed(2) + '° (Summer Solstice)',
      minSolarAlt: (90 - lat + minDeclination).toFixed(2) + '° (Winter Solstice)',
      equinoxAlt: (90 - lat).toFixed(2) + '°',
      ujjainTimeDiff: ((lon - 75.7885) * 4).toFixed(2) + ' minutes',
      greenwichTimeDiff: (lon * 4).toFixed(2) + ' minutes'
    };

    setResults({
      location: astronomicalData,
      yantra: selectedSpec
    });
  };

  const handleLocationChange = (e) => {
    const loc = e.target.value;
    setLocation(loc);
    if (locations[loc]) {
      setLatitude(locations[loc].lat);
      setLongitude(locations[loc].lon);
    }
  };

  const downloadBlueprints = () => {
    if (!results) return;
    
    let output = '═══════════════════════════════════════════════════════════\n';
    output += '    INDIAN ASTRONOMICAL INSTRUMENT - CONSTRUCTION BLUEPRINT\n';
    output += '═══════════════════════════════════════════════════════════\n\n';
    
    output += 'LOCATION DETAILS\n';
    output += '─────────────────────────────────────────────────────────\n';
    output += 'Location: ' + results.location.locationName + ' (' + results.location.region + ')\n';
    output += 'Latitude: ' + results.location.latitude + '\n';
    output += 'Longitude: ' + results.location.longitude + '\n';
    output += 'Celestial Pole Altitude: ' + results.location.poleAltitude + '\n';
    output += 'Max Solar Altitude: ' + results.location.maxSolarAlt + '\n';
    output += 'Min Solar Altitude: ' + results.location.minSolarAlt + '\n\n';
    
    output += 'INSTRUMENT SPECIFICATIONS\n';
    output += '─────────────────────────────────────────────────────────\n';
    output += 'Instrument: ' + results.yantra.name + '\n';
    output += 'Sanskrit Name: ' + results.yantra.sanskritName + '\n';
    output += 'Description: ' + results.yantra.description + '\n\n';
    
    output += 'DIMENSIONS (in ' + unit + ')\n';
    output += '─────────────────────────────────────────────────────────\n';
    Object.entries(results.yantra).forEach(([key, value]) => {
      if (key !== 'name' && key !== 'sanskritName' && key !== 'description') {
        const formattedKey = key.replace(/([A-Z])/g, ' $1').trim();
        output += formattedKey.charAt(0).toUpperCase() + formattedKey.slice(1) + ': ' + value + '\n';
      }
    });
    
    output += '\n═══════════════════════════════════════════════════════════\n';
    output += 'CONSTRUCTION GUIDELINES\n';
    output += '═══════════════════════════════════════════════════════════\n\n';
    output += '1. SITE PREPARATION\n';
    output += '   - Level ground with ±1mm accuracy\n';
    output += '   - Deep foundation (0.5-1.0x base height)\n';
    output += '   - Seismic isolation if in active zone\n\n';
    
    output += '2. ALIGNMENT\n';
    output += '   - True North-South meridian (use astronomical methods)\n';
    output += '   - Account for magnetic declination\n';
    output += '   - Gnomon angle = Local latitude\n\n';
    
    output += '3. MATERIALS\n';
    output += '   - Marble or granite for thermal stability\n';
    output += '   - Knife-edge gnomons (1-2mm width)\n';
    output += '   - Weather-resistant graduations\n\n';
    
    output += '4. PRECISION REQUIREMENTS\n';
    output += '   - Angular accuracy: ±0.1°\n';
    output += '   - Level surfaces: ±1mm\n';
    output += '   - Edge sharpness: 1-2mm for minimal penumbra\n\n';
    
    output += '═══════════════════════════════════════════════════════════\n';
    output += 'Generated: ' + new Date().toLocaleString() + '\n';
    output += 'Indian Astronomical Instruments Calculator v2.0\n';
    output += '═══════════════════════════════════════════════════════════\n';
    
    const blob = new Blob([output], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Yantra_Blueprint_' + results.yantra.name.replace(/\s+/g, '_') + '_' + location + '.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center mb-8 px-4">
      {[1, 2, 3, 4].map((s) => (
        <div key={s} className="flex items-center">
          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg ${
            step >= s ? 'bg-orange-600 text-white' : 'bg-gray-300 text-gray-600'
          }`}>
            {s}
          </div>
          {s < 4 && (
            <div className={`w-16 h-1 ${step > s ? 'bg-orange-600' : 'bg-gray-300'}`}></div>
          )}
        </div>
      ))}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border-4 border-orange-300">
          <div className="bg-gradient-to-r from-orange-600 via-red-600 to-amber-600 p-6 md:p-8 text-white">
            <div className="flex items-center gap-3 md:gap-4 mb-4">
              <Sun className="w-10 h-10 md:w-12 md:h-12 animate-pulse" />
              <div>
                <h1 className="text-2xl md:text-4xl font-bold">भारतीय यंत्र परिकलक</h1>
                <h2 className="text-lg md:text-2xl opacity-90">Indian Astronomical Instruments Calculator</h2>
              </div>
            </div>
            <p className="text-amber-100 text-sm md:text-lg">
              Generate location-specific blueprints for traditional Indian astronomical instruments
            </p>
          </div>

          <div className="p-6 md:p-8">
            {renderStepIndicator()}

            {step === 1 && (
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-orange-800 mb-4 flex items-center gap-2">
                  <MapPin className="w-6 h-6" />
                  Step 1: Select Location on Map
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Choose City (35+ Indian Locations)
                    </label>
                    <select
                      value={location}
                      onChange={handleLocationChange}
                      className="w-full p-3 border-2 border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-500 text-base"
                    >
                      {Object.entries(locations).map(([loc, data]) => (
                        <option key={loc} value={loc}>{loc} - {data.region}</option>
                      ))}
                    </select>
                  </div>
                  <div className="bg-gradient-to-br from-orange-100 to-amber-100 p-6 rounded-lg border-2 border-orange-300">
                    <h4 className="font-bold text-orange-800 mb-2">Selected Location</h4>
                    <p className="text-gray-700"><strong>City:</strong> {location}</p>
                    <p className="text-gray-700"><strong>Region:</strong> {locations[location]?.region}</p>
                    <p className="text-gray-700"><strong>Coordinates:</strong> {latitude.toFixed(4)}°N, {longitude.toFixed(4)}°E</p>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Custom Latitude (°N)
                    </label>
                    <input
                      type="number"
                      value={latitude}
                      onChange={(e) => setLatitude(e.target.value)}
                      step="0.0001"
                      className="w-full p-3 border-2 border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Custom Longitude (°E)
                    </label>
                    <input
                      type="number"
                      value={longitude}
                      onChange={(e) => setLongitude(e.target.value)}
                      step="0.0001"
                      className="w-full p-3 border-2 border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                    />
                  </div>
                </div>
                <button
                  onClick={() => setStep(2)}
                  className="w-full bg-gradient-to-r from-orange-600 to-amber-600 text-white py-4 rounded-lg font-bold text-lg hover:from-orange-700 hover:to-amber-700 transition-all shadow-lg"
                >
                  Next: Choose Yantra Type →
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-orange-800 mb-4 flex items-center gap-2">
                  <Compass className="w-6 h-6" />
                  Step 2: Choose Yantra Type
                </h3>
                <div className="grid md:grid-cols-3 gap-4">
                  {yantraTypes.map((yantra) => (
                    <div
                      key={yantra.id}
                      onClick={() => setSelectedYantra(yantra.id)}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                        selectedYantra === yantra.id
                          ? 'border-orange-600 bg-orange-50 shadow-lg scale-105'
                          : 'border-orange-200 bg-white hover:border-orange-400 hover:shadow-md'
                      }`}
                    >
                      <div className="text-4xl mb-2 text-center">{yantra.icon}</div>
                      <h4 className="font-bold text-orange-800 text-center mb-1">{yantra.name}</h4>
                      <p className="text-xs text-gray-600 text-center">{yantra.desc}</p>
                    </div>
                  ))}
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(1)}
                    className="flex-1 bg-gray-300 text-gray-700 py-4 rounded-lg font-bold text-lg hover:bg-gray-400 transition-all"
                  >
                    ← Back
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    disabled={!selectedYantra}
                    className={`flex-1 py-4 rounded-lg font-bold text-lg transition-all ${
                      selectedYantra
                        ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-white hover:from-orange-700 hover:to-amber-700 shadow-lg'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    Next: Set Size →
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-orange-800 mb-4 flex items-center gap-2">
                  <Calculator className="w-6 h-6" />
                  Step 3: Set Size
                </h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Base Height / Reference Size
                    </label>
                    <input
                      type="number"
                      value={baseHeight}
                      onChange={(e) => setBaseHeight(e.target.value)}
                      step="0.5"
                      min="1"
                      max="50"
                      className="w-full p-3 border-2 border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                    />
                    <p className="text-xs text-gray-600 mt-2">
                      Historical Jantar Mantars: 15-27 meters. Smaller models: 3-5 meters.
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Unit System
                    </label>
                    <select
                      value={unit}
                      onChange={(e) => setUnit(e.target.value)}
                      className="w-full p-3 border-2 border-orange-300 rounded-lg focus:ring-2 focus:ring-orange-500"
                    >
                      <option value="meters">Meters (m)</option>
                      <option value="feet">Feet (ft)</option>
                      <option value="cubits">Cubits (हस्त)</option>
                    </select>
                  </div>
                </div>
                <div className="bg-blue-50 border-2 border-blue-300 rounded-lg p-4">
                  <h4 className="font-bold text-blue-900 mb-2">Size Guidelines</h4>
                  <ul className="text-sm text-gray-700 space-y-1">
                    <li>• <strong>Educational Model:</strong> 3-5 meters (classroom display)</li>
                    <li>• <strong>Garden Installation:</strong> 5-10 meters (functional instrument)</li>
                    <li>• <strong>Public Observatory:</strong> 15-27 meters (high precision)</li>
                  </ul>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => setStep(2)}
                    className="flex-1 bg-gray-300 text-gray-700 py-4 rounded-lg font-bold text-lg hover:bg-gray-400 transition-all"
                  >
                    ← Back
                  </button>
                  <button
                    onClick={() => {
                      calculateAllDimensions();
                      setStep(4);
                    }}
                    className="flex-1 bg-gradient-to-r from-orange-600 to-amber-600 text-white py-4 rounded-lg font-bold text-lg hover:from-orange-700 hover:to-amber-700 transition-all shadow-lg"
                  >
                    Calculate Dimensions →
                  </button>
                </div>
              </div>
            )}

            {step === 4 && results && (
              <div className="space-y-6">
                <h3 className="text-2xl font-bold text-orange-800 mb-4 flex items-center gap-2">
                  <FileText className="w-6 h-6" />
                  Step 4: View Results & Download Blueprints
                </h3>

                <div className="bg-gradient-to-r from-orange-100 to-amber-100 p-6 rounded-xl border-2 border-orange-300">
                  <h4 className="text-xl font-bold text-orange-800 mb-4">Location Parameters</h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-white p-4 rounded-lg">
                      <div className="text-xs font-semibold text-orange-700 uppercase mb-1">Location</div>
                      <div className="text-gray-800 font-bold">{results.location.locationName}</div>
                      <div className="text-xs text-gray-600">{results.location.region}</div>
                    </div>
                    <div className="bg-white p-4 rounded-lg">
                      <div className="text-xs font-semibold text-orange-700 uppercase mb-1">Coordinates</div>
                      <div className="text-gray-800 font-bold">{results.location.latitude}</div>
                      <div className="text-gray-800">{results.location.longitude}</div>
                    </div>
                    <div className="bg-white p-4 rounded-lg">
                      <div className="text-xs font-semibold text-orange-700 uppercase mb-1">Celestial Pole</div>
                      <div className="text-gray-800 font-bold">{results.location.poleAltitude}</div>
                      <div className="text-xs text-gray-600">Above horizon</div>
                    </div>
                    <div className="bg-white p-4 rounded-lg">
                      <div className="text-xs font-semibold text-orange-700 uppercase mb-1">Max Solar Altitude</div>
                      <div className="text-gray-800 font-bold">{results.location.maxSolarAlt}</div>
                    </div>
                    <div className="bg-white p-4 rounded-lg">
                      <div className="text-xs font-semibold text-orange-700 uppercase mb-1">Min Solar Altitude</div>
                      <div className="text-gray-800 font-bold">{results.location.minSolarAlt}</div>
                    </div>
                    <div className="bg-white p-4 rounded-lg">
                      <div className="text-xs font-semibold text-orange-700 uppercase mb-1">Time from Ujjain</div>
                      <div className="text-gray-800 font-bold">{results.location.ujjainTimeDiff}</div>
                    </div>
                  </div>
                </div>

                <div className="bg-white border-2 border-orange-200 rounded-xl p-6">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="bg-gradient-to-br from-orange-500 to-amber-500 rounded-full p-4 text-white">
                      <Sun className="w-8 h-8" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-2xl font-bold text-orange-800">{results.yantra.name}</h4>
                      <p className="text-xl text-orange-600">{results.yantra.sanskritName}</p>
                      <p className="text-gray-600 italic mt-2">{results.yantra.description}</p>
                    </div>
                  </div>

                  <h5 className="font-bold text-lg text-gray-800 mb-4">Construction Dimensions (in {unit})</h5>
                  <div className="grid md:grid-cols-3 gap-3">
                    {Object.entries(results.yantra).map(([key, value]) => {
                      if (key === 'name' || key === 'sanskritName' || key === 'description') return null;
                      return (
                        <div key={key} className="bg-orange-50 p-4 rounded-lg border border-orange-200">
                          <div className="text-xs font-semibold text-orange-700 uppercase mb-1">
                            {key.replace(/([A-Z])/g, ' $1').trim()}
                          </div>
                          <div className="text-gray-800 font-bold text-lg">
                            {typeof value === 'number' ? value.toFixed(2) + ' ' + unitSymbol : value}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-pink-50 border-2 border-purple-300 rounded-xl p-6">
                  <h4 className="font-bold text-purple-900 mb-4 text-xl flex items-center gap-2">
                    <Eye className="w-6 h-6" />
                    Shadow Simulation Preview
                  </h4>
                  <div className="bg-white rounded-lg p-8 border-2 border-purple-200">
                    <div className="text-center mb-4">
                      <div className="inline-block relative">
                        <div className="w-64 h-64 bg-gradient-to-br from-orange-300 to-amber-400 rounded-lg shadow-2xl transform rotate-45 opacity-80"></div>
                        <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-gray-700 to-gray-900 opacity-30 rounded-lg transform -rotate-12 translate-x-8 translate-y-8"></div>
                      </div>
                    </div>
                    <p className="text-center text-gray-600 italic">
                      3D visualization showing instrument structure and shadow patterns
                    </p>
                    <div className="mt-4 grid grid-cols-3 gap-4 text-center">
                      <div className="bg-blue-50 p-3 rounded">
                        <div className="font-bold text-blue-800">Summer Solstice</div>
                        <div className="text-sm text-gray-600">Shadow: Short & North</div>
                      </div>
                      <div className="bg-green-50 p-3 rounded">
                        <div className="font-bold text-green-800">Equinox</div>
                        <div className="text-sm text-gray-600">Shadow: Medium</div>
                      </div>
                      <div className="bg-orange-50 p-3 rounded">
                        <div className="font-bold text-orange-800">Winter Solstice</div>
                        <div className="text-sm text-gray-600">Shadow: Long & South</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 border-2 border-blue-300 rounded-xl p-6">
                  <div className="flex items-start gap-3">
                    <Info className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold text-blue-900 mb-3 text-xl">Construction Guidelines</h4>
                      <ul className="space-y-2 text-sm text-gray-700">
                        <li>• <strong>Site Preparation:</strong> Level ground with ±1mm accuracy, deep foundation required</li>
                        <li>• <strong>Alignment:</strong> True North-South meridian (not magnetic north), use astronomical methods</li>
                        <li>• <strong>Gnomon Angle:</strong> Must equal local latitude ({results.location.poleAltitude}) for celestial pole alignment</li>
                        <li>• <strong>Materials:</strong> Marble or granite for thermal stability, weather-resistant graduations</li>
                        <li>• <strong>Precision:</strong> Knife-edge gnomons (1-2mm width) for minimal shadow penumbra</li>
                        <li>• <strong>Accuracy:</strong> Angular measurements ±0.1°, level surfaces ±1mm tolerance</li>
                        <li>• <strong>Time Reference:</strong> Local solar time differs from Ujjain by {results.location.ujjainTimeDiff}</li>
                        <li>• <strong>Maintenance:</strong> Regular cleaning of scales, verify alignments, monitor for structural settling</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-green-50 border-2 border-green-300 rounded-xl p-6">
                  <h4 className="font-bold text-green-900 mb-3 text-xl">Historical Context</h4>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    These instruments represent the pinnacle of pre-telescopic observational astronomy in India. 
                    The Jantar Mantars built by Maharaja Jai Singh II (1724-1738 CE) achieved remarkable accuracy - 
                    the Samrat Yantra at Jaipur measures time to within 2 seconds. They combined Islamic, Hindu, 
                    and European astronomical traditions for creating astronomical tables, predicting eclipses, 
                    and compiling almanacs (Panchang). Ujjain at 75.79°E served as India's prime meridian until 
                    Greenwich was adopted.
                  </p>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  <button
                    onClick={() => setStep(1)}
                    className="bg-gray-300 text-gray-700 py-4 rounded-lg font-bold text-lg hover:bg-gray-400 transition-all"
                  >
                    ← Start Over
                  </button>
                  <button
                    onClick={downloadBlueprints}
                    className="bg-gradient-to-r from-green-600 to-emerald-600 text-white py-4 rounded-lg font-bold text-lg hover:from-green-700 hover:to-emerald-700 transition-all shadow-lg flex items-center justify-center gap-2"
                  >
                    <Download className="w-6 h-6" />
                    Download Blueprint
                  </button>
                  <button
                    onClick={() => {
                      const allInstruments = yantraTypes.map(y => 
                        calculateYantraSpecs(y.id, parseFloat(latitude), parseFloat(longitude), parseFloat(baseHeight))
                      );
                      
                      let output = '═══════════════════════════════════════════════════════════\n';
                      output += '  COMPLETE INSTRUMENT SET - ALL 12 YANTRAS\n';
                      output += '═══════════════════════════════════════════════════════════\n\n';
                      output += 'Location: ' + location + '\n';
                      output += 'Coordinates: ' + latitude + '°N, ' + longitude + '°E\n\n';
                      
                      allInstruments.forEach((inst, idx) => {
                        output += '\n' + (idx + 1) + '. ' + inst.name + '\n';
                        output += inst.sanskritName + '\n';
                        output += inst.description + '\n\n';
                        Object.entries(inst).forEach(([key, value]) => {
                          if (key !== 'name' && key !== 'sanskritName' && key !== 'description') {
                            output += '  ' + key + ': ' + value + '\n';
                          }
                        });
                      });
                      
                      const blob = new Blob([output], { type: 'text/plain' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = 'Complete_Yantra_Set_' + location + '.txt';
                      a.click();
                      URL.revokeObjectURL(url);
                    }}
                    className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-4 rounded-lg font-bold text-lg hover:from-purple-700 hover:to-indigo-700 transition-all shadow-lg flex items-center justify-center gap-2"
                  >
                    <FileText className="w-6 h-6" />
                    All 12 Yantras
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-8 text-center text-gray-600 text-sm">
          <p>Traditional Indian Astronomical Instruments • Ancient Knowledge Systems • Heritage Preservation</p>
          <p className="mt-2">Based on principles from Jyotisha Shastra and Siddhantic Astronomy</p>
        </div>
      </div>
    </div>
  );
};

export default YantraCalculator;
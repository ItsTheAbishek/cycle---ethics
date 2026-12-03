import React from 'react';
import { InfrastructureType } from '../data/infrastructureData';

interface DiagramProps {
  type: InfrastructureType['diagramKey'];
}

export const InfrastructureDiagram: React.FC<DiagramProps> = ({ type }) => {
  switch (type) {
    case 'protected-lane':
      return (
        <svg viewBox="0 0 360 170" className="w-full h-44 rounded-xl bg-[#F5F6EF]" role="img" aria-label="Diagram showing sidewalk, raised curb protected cycle track, planted buffer, and motor lane">
          {/* Sky/backdrop */}
          <rect width="360" height="170" fill="#EDF3EC" />
          {/* Sidewalk */}
          <rect x="0" y="96" width="96" height="44" fill="#DDE8DC" />
          <rect x="92" y="96" width="4" height="44" fill="#C5F36A" />
          {/* Cycle track */}
          <rect x="96" y="108" width="90" height="32" fill="#123C32" />
          <line x1="141" y1="108" x2="141" y2="140" stroke="#C5F36A" strokeDasharray="4 4" strokeWidth="1.5" />
          {/* Raised bioswale curb */}
          <rect x="186" y="98" width="38" height="42" rx="4" fill="#697570" />
          <rect x="190" y="102" width="30" height="24" rx="3" fill="#2A6B52" />
          {/* Tree */}
          <rect x="202" y="64" width="6" height="42" fill="#4E5955" />
          <circle cx="205" cy="54" r="24" fill="#123C32" />
          <circle cx="215" cy="48" r="14" fill="#25614E" />
          {/* Motor road */}
          <rect x="224" y="116" width="136" height="24" fill="#172321" />
          <line x1="292" y1="128" x2="345" y2="128" stroke="#F5F6EF" strokeDasharray="8 6" strokeWidth="1.5" />
          {/* Ground */}
          <rect x="0" y="140" width="360" height="30" fill="#172321" opacity="0.1" />
          {/* Cyclist silhouette */}
          <circle cx="122" cy="98" r="7" fill="none" stroke="#C5F36A" strokeWidth="2.2" />
          <circle cx="144" cy="98" r="7" fill="none" stroke="#C5F36A" strokeWidth="2.2" />
          <path d="M122 98 L131 86 L142 86 L144 98 M131 86 L136 98" fill="none" stroke="#C5F36A" strokeWidth="2" />
          <circle cx="134" cy="76" r="4" fill="#123C32" />
          {/* Pedestrian */}
          <circle cx="44" cy="72" r="4.5" fill="#172321" />
          <path d="M44 77 L44 89 M44 81 L38 86 M44 81 L50 86 M44 89 L40 96 M44 89 L48 96" stroke="#172321" strokeWidth="2" strokeLinecap="round" />
          {/* Car */}
          <rect x="256" y="96" width="56" height="20" rx="5" fill="#4E5955" />
          <rect x="266" y="88" width="34" height="11" rx="3" fill="#697570" />
          <circle cx="268" cy="116" r="5" fill="#172321" />
          <circle cx="300" cy="116" r="5" fill="#172321" />
          {/* Labels */}
          <text x="48" y="156" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#172321">Footpath</text>
          <text x="141" y="156" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#123C32">Protected Track</text>
          <text x="205" y="156" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#123C32">Curb</text>
          <text x="292" y="156" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#172321">Motor Lane</text>
        </svg>
      );

    case 'painted-lane':
      return (
        <svg viewBox="0 0 360 170" className="w-full h-44 rounded-xl bg-[#F5F6EF]" role="img" aria-label="Diagram showing painted cycle lane flush with motor traffic and parked car door risk">
          <rect width="360" height="170" fill="#F2EFEA" />
          {/* Sidewalk */}
          <rect x="0" y="102" width="76" height="38" fill="#DDE8DC" />
          {/* Roadway */}
          <rect x="76" y="116" width="284" height="24" fill="#2B3633" />
          {/* Parked car on right of bike lane or kerb */}
          <rect x="86" y="96" width="54" height="20" rx="4" fill="#697570" />
          <rect x="94" y="88" width="36" height="10" rx="3" fill="#8C9793" />
          <circle cx="98" cy="116" r="4.5" fill="#172321" />
          <circle cx="128" cy="116" r="4.5" fill="#172321" />
          {/* Door zone warning arc */}
          <path d="M140 105 Q158 98 162 114" fill="none" stroke="#D9534F" strokeWidth="2" strokeDasharray="3 2" />
          {/* Paint stripe only */}
          <rect x="150" y="114" width="60" height="4" fill="#FFFFFF" />
          <line x1="210" y1="116" x2="210" y2="140" stroke="#FFFFFF" strokeWidth="2.5" />
          {/* Cyclist squeezed */}
          <circle cx="170" cy="99" r="6.5" fill="none" stroke="#123C32" strokeWidth="2" />
          <circle cx="190" cy="99" r="6.5" fill="none" stroke="#123C32" strokeWidth="2" />
          <path d="M170 99 L179 87 L188 87 L190 99" fill="none" stroke="#123C32" strokeWidth="2" />
          {/* Passing SUV close */}
          <rect x="234" y="90" width="76" height="26" rx="5" fill="#172321" />
          <rect x="246" y="79" width="48" height="14" rx="3" fill="#4E5955" />
          <circle cx="250" cy="116" r="5.5" fill="#172321" />
          <circle cx="294" cy="116" r="5.5" fill="#172321" />
          {/* Warning badge */}
          <rect x="148" y="42" width="124" height="24" rx="12" fill="#FFF3CD" stroke="#D9534F" strokeWidth="1" />
          <text x="210" y="57" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#8A2B26">Paint offers zero barrier</text>
          <text x="112" y="156" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#172321">Door Zone</text>
          <text x="180" y="156" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#8A2B26">Paint Strip</text>
          <text x="275" y="156" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#172321">Fast Traffic</text>
        </svg>
      );

    case 'shared-street':
      return (
        <svg viewBox="0 0 360 170" className="w-full h-44 rounded-xl bg-[#F5F6EF]" role="img" aria-label="Diagram of a low-speed traffic-calmed shared neighbourhood street with tactile edge zone">
          <rect width="360" height="170" fill="#EDF3EC" />
          {/* Trees & benches */}
          <circle cx="48" cy="58" r="22" fill="#123C32" />
          <rect x="45" y="76" width="6" height="36" fill="#4E5955" />
          <circle cx="312" cy="58" r="22" fill="#25614E" />
          <rect x="309" y="76" width="6" height="36" fill="#4E5955" />
          {/* Flush textured street */}
          <rect x="0" y="112" width="360" height="28" fill="#DDE8DC" />
          {/* Tactile comfort zones */}
          <rect x="0" y="112" width="78" height="28" fill="#C9D9C7" />
          <rect x="78" y="112" width="5" height="28" fill="#C5F36A" />
          <rect x="282" y="112" width="78" height="28" fill="#C9D9C7" />
          <rect x="277" y="112" width="5" height="28" fill="#C5F36A" />
          {/* Planter chicane */}
          <rect x="92" y="96" width="26" height="16" rx="3" fill="#123C32" />
          {/* Cyclist and walking person */}
          <circle cx="152" cy="96" r="7" fill="none" stroke="#123C32" strokeWidth="2.2" />
          <circle cx="174" cy="96" r="7" fill="none" stroke="#123C32" strokeWidth="2.2" />
          <path d="M152 96 L162 84 L172 84 L174 96" fill="none" stroke="#123C32" strokeWidth="2" />
          <circle cx="42" cy="84" r="4.5" fill="#172321" />
          <path d="M42 89 L42 103 M42 103 L38 112 M42 103 L46 112" stroke="#172321" strokeWidth="2" strokeLinecap="round" />
          {/* Slow local car */}
          <rect x="210" y="94" width="50" height="18" rx="5" fill="#4E5955" />
          <circle cx="221" cy="112" r="4.5" fill="#172321" />
          <circle cx="249" cy="112" r="4.5" fill="#172321" />
          <rect x="132" y="28" width="96" height="22" rx="11" fill="#123C32" />
          <text x="180" y="42" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#C5F36A">15–20 km/h Zone</text>
          <text x="40" y="156" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#172321">Tactile Edge</text>
          <text x="180" y="156" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#123C32">Traffic-Calmed Shared Space</text>
        </svg>
      );

    case 'intersection':
      return (
        <svg viewBox="0 0 360 170" className="w-full h-44 rounded-xl bg-[#F5F6EF]" role="img" aria-label="Top-down plan diagram of a Dutch protected bicycle intersection with corner refuge islands">
          <rect width="360" height="170" fill="#DDE8DC" />
          {/* Asphalt cross */}
          <rect x="120" y="0" width="120" height="170" fill="#172321" />
          <rect x="0" y="40" width="360" height="90" fill="#172321" />
          {/* Setback Cycle tracks */}
          <rect x="86" y="0" width="24" height="170" fill="#123C32" />
          <rect x="250" y="0" width="24" height="170" fill="#123C32" />
          <rect x="0" y="14" width="360" height="20" fill="#123C32" />
          <rect x="0" y="136" width="360" height="20" fill="#123C32" />
          {/* Cycle crossings */}
          <rect x="115" y="16" width="130" height="16" fill="#2A6B52" />
          <rect x="115" y="138" width="130" height="16" fill="#2A6B52" />
          {/* Corner refuge islands */}
          <rect x="110" y="34" width="18" height="18" rx="6" fill="#C5F36A" />
          <rect x="232" y="34" width="18" height="18" rx="6" fill="#C5F36A" />
          <rect x="110" y="118" width="18" height="18" rx="6" fill="#C5F36A" />
          <rect x="232" y="118" width="18" height="18" rx="6" fill="#C5F36A" />
          {/* Crosswalk bars */}
          <g fill="#F5F6EF">
            <rect x="136" y="38" width="8" height="10" />
            <rect x="152" y="38" width="8" height="10" />
            <rect x="168" y="38" width="8" height="10" />
            <rect x="184" y="38" width="8" height="10" />
            <rect x="200" y="38" width="8" height="10" />
            <rect x="216" y="38" width="8" height="10" />
          </g>
          <rect x="14" y="64" width="66" height="40" rx="8" fill="#FFFFFF" opacity="0.92" />
          <text x="47" y="81" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#123C32">Corner Refuge</text>
          <text x="47" y="93" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#123C32">Island &amp; 90°</text>
          <text x="47" y="103" textAnchor="middle" fontSize="8" fill="#4E5955">Sightline</text>
        </svg>
      );

    case 'parking':
      return (
        <svg viewBox="0 0 360 170" className="w-full h-44 rounded-xl bg-[#F5F6EF]" role="img" aria-label="Diagram of sheltered inverted-U bicycle parking corral positioned in carriageway rather than blocking sidewalk">
          <rect width="360" height="170" fill="#EDF3EC" />
          {/* Building facade */}
          <rect x="16" y="24" width="84" height="116" fill="#DDE8DC" />
          <rect x="34" y="44" width="48" height="32" rx="3" fill="#FFFFFF" />
          <rect x="44" y="96" width="28" height="44" fill="#123C32" />
          {/* Clear footpath */}
          <rect x="100" y="120" width="90" height="20" fill="#C9D9C7" />
          {/* Kerbside sheltered bike corral */}
          <rect x="190" y="120" width="124" height="20" fill="#123C32" />
          {/* Shelter roof */}
          <path d="M196 58 L308 50 L308 58 L196 64 Z" fill="#172321" />
          <rect x="204" y="62" width="4" height="58" fill="#4E5955" />
          <rect x="296" y="56" width="4" height="64" fill="#4E5955" />
          {/* Sheffield inverted-U racks */}
          <path d="M220 120 L220 96 Q220 88 228 88 L236 88 Q244 88 244 96 L244 120" fill="none" stroke="#C5F36A" strokeWidth="3" />
          <path d="M262 120 L262 96 Q262 88 270 88 L278 88 Q286 88 286 96 L286 120" fill="none" stroke="#C5F36A" strokeWidth="3" />
          {/* Lamp glow */}
          <circle cx="252" cy="64" r="5" fill="#C5F36A" />
          <text x="145" y="156" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#172321">Unobstructed Footpath</text>
          <text x="252" y="156" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#123C32">Sheltered Inverted-U Corral</text>
        </svg>
      );

    case 'transit-integration':
      return (
        <svg viewBox="0 0 360 170" className="w-full h-44 rounded-xl bg-[#F5F6EF]" role="img" aria-label="Diagram showing protected cycle track feeding directly into metro transit plaza and cycle parking hub">
          <rect width="360" height="170" fill="#EDF3EC" />
          {/* Metro station canopy */}
          <rect x="18" y="34" width="136" height="84" rx="8" fill="#123C32" />
          <rect x="30" y="48" width="112" height="28" rx="4" fill="#F5F6EF" />
          <rect x="36" y="54" width="32" height="16" rx="2" fill="#123C32" />
          <rect x="74" y="54" width="32" height="16" rx="2" fill="#123C32" />
          <rect x="112" y="54" width="24" height="16" rx="2" fill="#C5F36A" />
          <text x="86" y="102" textAnchor="middle" fontSize="10" fontWeight="700" fill="#C5F36A">METRO / BRT HUB</text>
          {/* Bike dock plaza */}
          <rect x="154" y="114" width="90" height="26" fill="#DDE8DC" />
          <path d="M172 114 L172 98 Q172 92 178 92 L184 92 Q190 92 190 98 L190 114" fill="none" stroke="#123C32" strokeWidth="2.5" />
          <path d="M204 114 L204 98 Q204 92 210 92 L216 92 Q222 92 222 98 L222 114" fill="none" stroke="#123C32" strokeWidth="2.5" />
          {/* Feeder protected cycle lane */}
          <rect x="244" y="114" width="116" height="26" fill="#123C32" />
          <line x1="252" y1="127" x2="348" y2="127" stroke="#C5F36A" strokeDasharray="6 5" strokeWidth="2" />
          {/* Catch radius badge */}
          <rect x="174" y="38" width="160" height="24" rx="12" fill="#FFFFFF" stroke="#123C32" strokeWidth="1" />
          <text x="254" y="53" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#123C32">Expands catchment to 3–5 km</text>
          <text x="199" y="156" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#172321">Secure Docks</text>
          <text x="302" y="156" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="#123C32">Feeder Cycleway</text>
        </svg>
      );
  }
};

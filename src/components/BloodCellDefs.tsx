import React from "react";

export const BloodCellDefs: React.FC = () => {
  return (
    <svg
      width="0"
      height="0"
      className="absolute pointer-events-none"
      style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}
      aria-hidden="true"
    >
      <defs>
        {/* Healthy Red Blood Cell Gradient */}
        <radialGradient id="rbcG" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#6a0b19" />
          <stop offset="24%" stopColor="#8e1224" />
          <stop offset="50%" stopColor="#c42336" />
          <stop offset="78%" stopColor="#e04558" />
          <stop offset="93%" stopColor="#cf3246" />
          <stop offset="100%" stopColor="#8d1425" />
        </radialGradient>

        {/* Central Dimple Shader */}
        <radialGradient id="dim" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3f050d" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#3f050d" stopOpacity="0" />
        </radialGradient>

        {/* Occlusion Shader */}
        <linearGradient id="occ" x1="0" y1="0" x2="1" y2="1">
          <stop offset="35%" stopColor="#2a0309" stopOpacity="0" />
          <stop offset="100%" stopColor="#2a0309" stopOpacity="0.55" />
        </linearGradient>

        {/* Pale Thalassemia Red Blood Cell Gradient */}
        <radialGradient id="rbcP" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f8d3d6" />
          <stop offset="50%" stopColor="#f0a3ad" />
          <stop offset="82%" stopColor="#d9606f" />
          <stop offset="100%" stopColor="#a82237" />
        </radialGradient>

        {/* Sickle Drepanocyte Gradient */}
        <linearGradient id="sclG" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e65866" />
          <stop offset="50%" stopColor="#b21c31" />
          <stop offset="100%" stopColor="#6d0c1a" />
        </linearGradient>

        {/* White Blood Cell (Leukocyte) Gradient */}
        <radialGradient id="wbcG" cx="42%" cy="38%" r="65%">
          <stop offset="0%" stopColor="#eadff2" />
          <stop offset="70%" stopColor="#c6aedb" />
          <stop offset="100%" stopColor="#9c7bbb" />
        </radialGradient>

        {/* Nucleus Gradient */}
        <radialGradient id="nuc" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#7a55b0" />
          <stop offset="100%" stopColor="#3f2468" />
        </radialGradient>

        {/* Surface Specular Highlight */}
        <radialGradient id="hi" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>

        {/* Blur Filter */}
        <filter id="bl">
          <feGaussianBlur stdDeviation="1.6" />
        </filter>

        {/* Organic Cellular Membrane Texture & Drop Shadow */}
        <filter id="cell" x="-30%" y="-30%" width="160%" height="175%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.05"
            numOctaves="2"
            seed="3"
            result="w"
          />
          <feDisplacementMap in="SourceGraphic" in2="w" scale="3" result="d" />
          <feTurbulence
            type="fractalNoise"
            baseFrequency="1.1"
            numOctaves="2"
            seed="8"
            result="g"
          />
          <feColorMatrix
            in="g"
            type="matrix"
            values="0 0 0 0 .1 0 0 0 0 0 0 0 0 0 0 0 0 0 .32 -.08"
            result="ga"
          />
          <feComposite in="ga" in2="d" operator="in" result="gc" />
          <feMerge result="m">
            <feMergeNode in="d" />
            <feMergeNode in="gc" />
          </feMerge>
          <feDropShadow
            in="m"
            dx="1.5"
            dy="4.5"
            stdDeviation="2.8"
            floodColor="#2a0309"
            floodOpacity="0.5"
          />
        </filter>

        {/* Healthy Biconcave Erythrocyte (Full Detail) */}
        <g id="rbc" filter="url(#cell)">
          <circle r="30" fill="url(#rbcG)" />
          <ellipse rx="14" ry="10.5" fill="url(#dim)" />
          <circle
            r="22"
            fill="none"
            stroke="#ff8f9c"
            strokeOpacity="0.3"
            strokeWidth="5"
            filter="url(#bl)"
          />
          <circle r="30" fill="url(#occ)" />
          <ellipse
            cx="-13"
            cy="-15"
            rx="10"
            ry="4.5"
            transform="rotate(-38 -13 -15)"
            fill="url(#hi)"
          />
        </g>

        {/* Thalassemia Pale Microcyte (Full Detail) */}
        <g id="rbcp" filter="url(#cell)">
          <circle r="23" fill="url(#rbcP)" />
          <circle r="8" fill="#8a1426" opacity="0.55" filter="url(#bl)" />
          <circle
            r="15"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.28"
            strokeWidth="3"
            filter="url(#bl)"
          />
          <circle r="23" fill="url(#occ)" opacity="0.7" />
          <ellipse
            cx="-9"
            cy="-11"
            rx="7"
            ry="3"
            transform="rotate(-38 -9 -11)"
            fill="url(#hi)"
          />
        </g>

        {/* Sickle Cell / Drepanocyte (Full Detail) */}
        <g id="scl" filter="url(#cell)">
          <path
            d="M-43 13C-31-30 20-39 45-8C47-5 45-2 42-3C18-20-8-13-36 21C-40 23-44 18-43 13Z"
            fill="url(#sclG)"
          />
          <path
            d="M-43 13C-31-30 20-39 45-8C47-5 45-2 42-3C18-20-8-13-36 21C-40 23-44 18-43 13Z"
            fill="url(#occ)"
            opacity="0.6"
          />
          <path
            d="M-30 2C-12-20 16-24 36-9"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.42"
            strokeWidth="3"
            strokeLinecap="round"
            filter="url(#bl)"
          />
        </g>

        {/* White Blood Cell with Lobed Nucleus */}
        <g id="wbc" filter="url(#cell)">
          <circle r="27" fill="url(#wbcG)" />
          <circle cx="-8" cy="-3" r="10" fill="url(#nuc)" />
          <circle cx="7" cy="-9" r="9" fill="url(#nuc)" />
          <circle cx="6" cy="9" r="9.5" fill="url(#nuc)" />
          <circle cx="-9" cy="12" r="6" fill="url(#nuc)" />
          <g fill="#7d5aa8" opacity="0.5">
            <circle cx="-18" cy="-14" r="1.4" />
            <circle cx="18" cy="2" r="1.4" />
            <circle cx="-20" cy="6" r="1.4" />
            <circle cx="14" cy="20" r="1.4" />
            <circle cx="0" cy="-22" r="1.4" />
          </g>
          <ellipse
            cx="-12"
            cy="-17"
            rx="8"
            ry="3.5"
            transform="rotate(-38 -12 -17)"
            fill="url(#hi)"
          />
        </g>

        {/* Thrombocyte / Platelet */}
        <g id="plt" filter="url(#cell)">
          <ellipse rx="7.5" ry="5.5" transform="rotate(-20)" fill="#c58bb3" />
          <g fill="#7e4a78">
            <circle cx="-2" cy="-1" r="1.2" />
            <circle cx="2" cy="1.5" r="1" />
            <circle cx="0" cy="2.5" r="0.9" />
          </g>
          <ellipse cx="-2.5" cy="-2.5" rx="3" ry="1.4" fill="url(#hi)" />
        </g>

        {/* Light versions for high-fps dynamic simulation */}
        <g id="rbcL">
          <circle r="30" fill="url(#rbcG)" />
          <ellipse rx="14" ry="10.5" fill="url(#dim)" />
          <circle
            r="22"
            fill="none"
            stroke="#ff8f9c"
            strokeOpacity="0.3"
            strokeWidth="5"
            filter="url(#bl)"
          />
          <circle r="30" fill="url(#occ)" />
          <ellipse
            cx="-13"
            cy="-15"
            rx="10"
            ry="4.5"
            transform="rotate(-38 -13 -15)"
            fill="url(#hi)"
          />
        </g>

        <g id="rbcpL">
          <circle r="23" fill="url(#rbcP)" />
          <circle r="8" fill="#8a1426" opacity="0.55" filter="url(#bl)" />
          <circle
            r="15"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.28"
            strokeWidth="3"
            filter="url(#bl)"
          />
          <circle r="23" fill="url(#occ)" opacity="0.7" />
          <ellipse
            cx="-9"
            cy="-11"
            rx="7"
            ry="3"
            transform="rotate(-38 -9 -11)"
            fill="url(#hi)"
          />
        </g>

        <g id="sclL">
          <path
            d="M-43 13C-31-30 20-39 45-8C47-5 45-2 42-3C18-20-8-13-36 21C-40 23-44 18-43 13Z"
            fill="url(#sclG)"
          />
          <path
            d="M-43 13C-31-30 20-39 45-8C47-5 45-2 42-3C18-20-8-13-36 21C-40 23-44 18-43 13Z"
            fill="url(#occ)"
            opacity="0.6"
          />
          <path
            d="M-30 2C-12-20 16-24 36-9"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.42"
            strokeWidth="3"
            strokeLinecap="round"
            filter="url(#bl)"
          />
        </g>

        <g id="wbcL">
          <circle r="27" fill="url(#wbcG)" />
          <circle cx="-8" cy="-3" r="10" fill="url(#nuc)" />
          <circle cx="7" cy="-9" r="9" fill="url(#nuc)" />
          <circle cx="6" cy="9" r="9.5" fill="url(#nuc)" />
          <circle cx="-9" cy="12" r="6" fill="url(#nuc)" />
          <g fill="#7d5aa8" opacity="0.5">
            <circle cx="-18" cy="-14" r="1.4" />
            <circle cx="18" cy="2" r="1.4" />
            <circle cx="-20" cy="6" r="1.4" />
            <circle cx="14" cy="20" r="1.4" />
            <circle cx="0" cy="-22" r="1.4" />
          </g>
          <ellipse
            cx="-12"
            cy="-17"
            rx="8"
            ry="3.5"
            transform="rotate(-38 -12 -17)"
            fill="url(#hi)"
          />
        </g>

        <g id="pltL">
          <ellipse rx="7.5" ry="5.5" transform="rotate(-20)" fill="#c58bb3" />
          <g fill="#7e4a78">
            <circle cx="-2" cy="-1" r="1.2" />
            <circle cx="2" cy="1.5" r="1" />
            <circle cx="0" cy="2.5" r="0.9" />
          </g>
          <ellipse cx="-2.5" cy="-2.5" rx="3" ry="1.4" fill="url(#hi)" />
        </g>
      </defs>
    </svg>
  );
};


export function PiggyBankIcon({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Golden coin on top */}
      <g>
        <ellipse cx="50" cy="20" rx="14" ry="5" fill="#FFD700" opacity="0.6" />
        <circle cx="50" cy="18" r="12" fill="#FFC700" />
        <circle cx="50" cy="18" r="10" fill="#FFD700" />
        <text x="52" y="16" fontSize="12" fontWeight="bold" fill="#DAA520" textAnchor="middle">
          GH₵
        </text>
      </g>

      {/* Piggy bank body */}
      <ellipse cx="50" cy="70" rx="35" ry="20" fill="#E91E63" opacity="0.2" />
      <ellipse cx="50" cy="50" rx="30" ry="25" fill="#E91E63" />
      <ellipse cx="50" cy="48" rx="28" ry="23" fill="#EC407A" />

      {/* Coin slot */}
      <rect x="45" y="35" width="10" height="3" rx="1" fill="#C2185B" />

      {/* Snout */}
      <ellipse cx="75" cy="52" rx="10" ry="8" fill="#EC407A" />
      <ellipse cx="75" cy="52" rx="8" ry="6" fill="#F06292" />
      <ellipse cx="72" cy="52" rx="2" ry="3" fill="#C2185B" />
      <ellipse cx="78" cy="52" rx="2" ry="3" fill="#C2185B" />

      {/* Eye */}
      <circle cx="62" cy="45" r="3" fill="#C2185B" />

      {/* Ear */}
      <ellipse cx="32" cy="40" rx="5" ry="8" fill="#EC407A" />

      {/* Legs */}
      <rect x="35" y="70" width="6" height="12" rx="3" fill="#EC407A" />
      <rect x="50" y="70" width="6" height="12" rx="3" fill="#EC407A" />
      <rect x="65" y="70" width="6" height="12" rx="3" fill="#EC407A" />

      {/* Tail */}
      <path
        d="M 25 55 Q 15 55 15 45 Q 15 40 20 40"
        stroke="#EC407A"
        strokeWidth="3"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  )
}

import React from 'react';

interface IconProps {
  size?: number;
  className?: string;
}

export const EducationalProjectIcon: React.FC<IconProps> = ({ size = 48, className = "" }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 64 64" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} drop-shadow-md`}
    >
      <defs>
        {/* Gradiente para a Lâmpada (Ideia/Inovação) */}
        <linearGradient id="bulbGradient" x1="20" y1="10" x2="44" y2="40" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FBBF24" /> {/* Amber 400 */}
          <stop offset="1" stopColor="#F59E0B" /> {/* Amber 500 */}
        </linearGradient>

        {/* Gradiente para o Livro/Base (Educação) */}
        <linearGradient id="bookGradient" x1="10" y1="30" x2="54" y2="60" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6366F1" /> {/* Indigo 500 */}
          <stop offset="1" stopColor="#4F46E5" /> {/* Indigo 600 */}
        </linearGradient>

        {/* Gradiente para o Brilho */}
        <linearGradient id="glowGradient" x1="0" y1="0" x2="100%" y2="100%">
          <stop stopColor="#FFF" stopOpacity="0.8" />
          <stop offset="1" stopColor="#FFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Brilho de fundo (Glow) */}
      <circle cx="32" cy="32" r="28" fill="url(#bulbGradient)" fillOpacity="0.15" />

      {/* Livro Aberto / Base do Projeto */}
      <path 
        d="M12 40C12 37.7909 13.7909 36 16 36H32V54H16C13.7909 54 12 52.2091 12 50V40Z" 
        fill="url(#bookGradient)" 
      />
      <path 
        d="M52 40C52 37.7909 50.2091 36 48 36H32V54H48C50.2091 54 52 52.2091 52 50V40Z" 
        fill="#4338CA" /* Indigo 700 para dar profundidade na dobra */
      />
      {/* Página interna para efeito 3D */}
      <path 
        d="M32 36H48C49.1046 36 50 36.8954 50 38V48C50 49.1046 49.1046 50 48 50H32V36Z" 
        fill="url(#bookGradient)"
        fillOpacity="0.8"
      />

      {/* Lâmpada / Ideia flutuando acima */}
      <path 
        d="M32 10C26.4772 10 22 14.4772 22 20C22 24.4183 24.8696 28.1664 28.8256 29.539C29.2483 29.6856 29.5 30.1218 29.5 30.605V33H34.5V30.605C34.5 30.1218 34.7517 29.6856 35.1744 29.539C39.1304 28.1664 42 24.4183 42 20C42 14.4772 37.5228 10 32 10Z" 
        fill="url(#bulbGradient)" 
      />
      
      {/* Detalhe do bocal da lâmpada */}
      <rect x="28" y="34" width="8" height="3" rx="1.5" fill="#B45309" />
      
      {/* Raios de luz (Sparks) */}
      <path d="M32 4V7" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
      <path d="M46 12L44 14" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />
      <path d="M18 12L20 14" stroke="#FBBF24" strokeWidth="3" strokeLinecap="round" />

      {/* Reflexo Vidro (Glassmorphism highlight) */}
      <path 
        d="M26 18C26 16.5 28 14 32 14" 
        stroke="white" 
        strokeWidth="2" 
        strokeOpacity="0.6" 
        strokeLinecap="round"
      />
    </svg>
  );
};
import React from 'react'

type IconProps = {
  d: string | string[]
  size?: number
  stroke?: string
  fill?: string
  strokeWidth?: number
}

export const Icon = ({
  d,
  size = 18,
  stroke = 'currentColor',
  fill = 'none',
  strokeWidth = 1.8
}: IconProps) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {Array.isArray(d) ? (
        d.map((path, index) => <path key={index} d={path} />)
      ) : (
        <path d={d} />
      )}
    </svg>
  )
}

// Objeto com os paths reais em SVG (Coordenadas de desenho)
export const icons = {
  user: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',

  mail: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zm18 2l-10 7L2 6',

  phone:
    'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.8 13.6a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.75 3h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.9a16 16 0 0 0 6.09 6.09l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z',

  trash: [
    'M3 6h18',
    'M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2',
    'M10 11v6',
    'M14 11v6'
  ],

  plus: 'M12 5v14M5 12h14',

  x: 'M18 6L6 18M6 6l12 12',

  check: 'M20 6L9 17l-5-5',

  // CORREÇÃO: A chave 'search' adicionada com o path da lupa para a SearchBar
  search: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'
}

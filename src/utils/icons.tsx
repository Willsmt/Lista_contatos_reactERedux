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

export const icons = {
  user: 'user-icon',
  mail: 'mail-icon',
  phone: 'phone-icon',
  trash: ['trash-icon'],
  plus: 'plus-icon',
  x: 'x-icon',
  check: 'check-icon'
}

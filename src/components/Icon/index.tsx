type Props = {
  d: string | string[]

  size?: number

  stroke?: string

  fill?: string

  strokeWidth?: number
}

const Icon = ({
  d,
  size = 18,
  stroke = 'currentColor',
  fill = 'none',
  strokeWidth = 1.8
}: Props) => {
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

export default Icon

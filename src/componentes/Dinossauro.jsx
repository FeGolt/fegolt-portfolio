function Dinossauro({ className = '', confuso = false }) {
  return (
    <svg
      className={className}
      viewBox="0 0 75 60"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="crispEdges"
      role="img"
      aria-labelledby="titulo-dinossauro"
    >
      <title id="titulo-dinossauro">Braquiossauro em pixel art</title>
      <g transform="translate(5 3)">
        <path
          d="M25 35H31V39H30V46H33V48H24V39Z M40 33H46V40H45V46H48V48H39V39Z"
          fill="#628F26"
        />

        <path
          d="M2 27H4V29H7V31H11V32H15V30H19V27H24V25H30V24H38V22H42V18H44V13H46V9H48V6H51V4H58V6H61V9H63V13H60V15H52V19H50V25H49V31H47V36H45V46H48V48H39V37H29V38H24V46H27V48H18V36H15V35H11V34H7V33H4V31H2Z"
          fill="#A3E635"
        />

        <path
          d="M18 32H28V34H38V32H47V36H39V37H29V38H24V36H18Z"
          fill="#000000"
          opacity="0.12"
        />

        <rect x="56" y="7" width="2.1" height="2.1" fill="#0B0B0B" />
        <rect x="56" y="7" width="0.7" height="0.7" fill="#F2F2F2" />
        {confuso && (
          <rect
            x="58"
            y="11.5"
            width="2"
            height="2"
            fill="#628F26"
          />
        )}
      </g>
    </svg>
  )
}

export default Dinossauro

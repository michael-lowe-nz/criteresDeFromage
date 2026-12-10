import { h } from 'preact'

const BODY_COLORS = { 2: '#2e8b57', 1: '#d98a00', 0: '#c0392b' }

const Guy = ({ mood }) => (
    <svg xmlns='http://www.w3.org/2000/svg'
        viewBox='0 0 200 200'
        width='200'
        height='200'
        style={{
            minWidth: '130px'
        }}
    >
        <defs>
            <clipPath id='_clipPath_zgAt5EJ2ZBsGO2Meg5vSZ1ieBC3jNOLX'>
                <rect width='200' height='200' />
            </clipPath>
        </defs>
        <g clipPath='url(#_clipPath_zgAt5EJ2ZBsGO2Meg5vSZ1ieBC3jNOLX)'>
            <path id="guy-body" class="guy-body" d='M 11 99.064 C 11 46.098 62.019 3.097 124.86 3.097 C 187.701 3.097 181.79 7.061 181.79 60.027 C 181.79 112.993 208.629 177.343 124.86 195.032 C 63.903 207.904 11 152.03 11 99.064 Z'
                fill={BODY_COLORS[mood] ?? '#f2b705'}
                style={{ transition: 'fill 300ms ease' }} />
            <path d='M 65.486 17.18 C 32.815 34.056 11 64.43 11 99.064 C 11 152.03 63.903 207.904 124.86 195.032 C 160.157 187.579 175.816 171.841 182.12 152.16 L 65.486 17.18 Z'
                fill='#FFF' opacity='0.16' />
            <g id='Group'>
                <path d='M 50.966 63.501 C 50.966 52.543 63.354 43.646 78.613 43.646 C 93.872 43.646 106.26 52.543 106.26 63.501 C 106.26 74.46 93.872 83.357 78.613 83.357 C 63.354 83.357 50.966 74.46 50.966 63.501 Z'
                    fill='#FFF' />
                <path d='M 67.554 63.501 C 67.554 58.144 72.509 53.794 78.613 53.794 C 84.716 53.794 89.672 58.144 89.672 63.501 C 89.672 68.859 84.716 73.208 78.613 73.208 C 72.509 73.208 67.554 68.859 67.554 63.501 Z'
                />
            </g>
            <g id='Group'>
                <path d='M 105 60.875 C 105 51.951 115.088 44.706 127.514 44.706 C 139.94 44.706 150.029 51.951 150.029 60.875 C 150.029 69.799 139.94 77.045 127.514 77.045 C 115.088 77.045 105 69.799 105 60.875 Z'
                    fill='#FFF' />
                <path d='M 118.509 60.875 C 118.509 56.512 122.544 52.97 127.514 52.97 C 132.485 52.97 136.52 56.512 136.52 60.875 C 136.52 65.238 132.485 68.78 127.514 68.78 C 122.544 68.78 118.509 65.238 118.509 60.875 Z'
                />
            </g>
            {mood === 0 ? (
                <path d='M 47.863 106.314 Q 102.12 86.314 156.378 106.314'
                    vectorEffect='non-scaling-stroke' strokeWidth='3' stroke='#000'
                    strokeLinecap='round' fill='none' />
            ) : mood === 2 ? (
                <path d='M 47.863 96.314 Q 102.12 126.314 156.378 96.314'
                    vectorEffect='non-scaling-stroke' strokeWidth='3' stroke='#000'
                    strokeLinecap='round' fill='none' />
            ) : (
                <line x1='47.863' y1='96.314' x2='156.378' y2='96.314'
                    vectorEffect='non-scaling-stroke' strokeWidth='3' stroke='#000'
                    strokeLinecap='square' />
            )}
        </g>
    </svg>
)

export default Guy;
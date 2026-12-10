const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

function Svg({ size = 24, children, fill = 'none', stroke = 'currentColor', strokeWidth = 1.7, className }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export const HomeIcon = ({ size, filled }) => (
  <Svg size={size} fill={filled ? 'currentColor' : 'none'} stroke={filled ? 'none' : 'currentColor'}>
    <path d="M3.6 10.4 12 3.6l8.4 6.8V20a1 1 0 0 1-1 1h-4.6v-5.4H9.2V21H4.6a1 1 0 0 1-1-1z" />
  </Svg>
);

export const SearchIcon = ({ size, strokeWidth = 2 }) => (
  <Svg size={size} strokeWidth={strokeWidth}>
    <circle cx="10.8" cy="10.8" r="6.4" />
    <path d="m15.6 15.6 4.2 4.2" />
  </Svg>
);

export const HeartIcon = ({ size, filled, strokeWidth = 1.8 }) => (
  <Svg size={size} fill={filled ? 'currentColor' : 'none'} strokeWidth={strokeWidth}>
    <path d="M12 20s-7.6-4.6-7.6-9.6A4.4 4.4 0 0 1 12 7.2a4.4 4.4 0 0 1 7.6 3.2C19.6 15.4 12 20 12 20z" />
  </Svg>
);

export const BagIcon = ({ size, strokeWidth = 1.8 }) => (
  <Svg size={size} strokeWidth={strokeWidth}>
    <path d="M5.4 8.4h13.2l-1 11.2a1.4 1.4 0 0 1-1.4 1.3H7.8a1.4 1.4 0 0 1-1.4-1.3z" />
    <path d="M9 8.4V6.6a3 3 0 0 1 6 0v1.8" />
  </Svg>
);

export const UserIcon = ({ size, strokeWidth = 1.7 }) => (
  <Svg size={size} strokeWidth={strokeWidth}>
    <circle cx="12" cy="8.2" r="3.6" />
    <path d="M4.8 20.4a7.2 7.2 0 0 1 14.4 0" />
  </Svg>
);

export const BellIcon = ({ size, strokeWidth = 1.7 }) => (
  <Svg size={size} strokeWidth={strokeWidth}>
    <path d="M18 16.4V11a6 6 0 1 0-12 0v5.4L4.4 18.6h15.2z" />
    <path d="M10.2 21a2 2 0 0 0 3.6 0" />
  </Svg>
);

export const ArrowRight = ({ size = 18, strokeWidth = 2.2 }) => (
  <Svg size={size} strokeWidth={strokeWidth}>
    <path d="M4.5 12h15" />
    <path d="m13.5 6 6 6-6 6" />
  </Svg>
);

export const ChevronRight = ({ size = 16, strokeWidth = 2.4 }) => (
  <Svg size={size} strokeWidth={strokeWidth}>
    <path d="m9 5 7 7-7 7" />
  </Svg>
);

export const CheckIcon = ({ size = 16, strokeWidth = 2.6 }) => (
  <Svg size={size} strokeWidth={strokeWidth}>
    <path d="m5 12.5 4.5 4.5L19 7" />
  </Svg>
);

export const PlusIcon = ({ size = 16, strokeWidth = 2 }) => (
  <Svg size={size} strokeWidth={strokeWidth}>
    <path d="M12 5v14M5 12h14" />
  </Svg>
);

export const MinusIcon = ({ size = 16, strokeWidth = 2 }) => (
  <Svg size={size} strokeWidth={strokeWidth}>
    <path d="M5 12h14" />
  </Svg>
);

export const CloseIcon = ({ size = 18, strokeWidth = 2 }) => (
  <Svg size={size} strokeWidth={strokeWidth}>
    <path d="M6 6l12 12M18 6 6 18" />
  </Svg>
);

export const SneakerIcon = ({ size = 24 }) => (
  <Svg size={size} strokeWidth={1.5}>
    <path d="M2.4 16.8c-.8 0-1.4-.6-1.4-1.4v-2.5c0-.7.4-1.2 1.1-1.4l2.5-.7 2.2-1.7c.4-.3 1-.3 1.4 0l1.8 1.3c.5.4 1.1.6 1.8.6h3.6c1.7 0 3.3.6 4.5 1.7l1.3 1.2c.6.5.2 1.5-.6 1.5z" />
    <path d="M2.6 19.6h18.8" />
    <path d="m8.2 12.4 1.7 1.4M11.2 12.4l1.7 1.4" />
  </Svg>
);

export const RunningIcon = ({ size = 24 }) => (
  <Svg size={size} strokeWidth={1.6}>
    <circle cx="14.6" cy="4.6" r="2.1" />
    <path d="M12.4 8.6 9.2 11l1.6 2.6-2.4 3.6" />
    <path d="M10.8 13.6l3.4 1.2.8 4.4" />
    <path d="M12.4 8.6l3.4 1.6 2.8-.6" />
    <path d="M6.6 11.4l-2.4 1.6" />
  </Svg>
);

export const GymIcon = ({ size = 24 }) => (
  <Svg size={size} strokeWidth={1.7}>
    <path d="M6.4 8.6v6.8M3.4 10v4M17.6 8.6v6.8M20.6 10v4M6.4 12h11.2" />
  </Svg>
);

export const HoodieIcon = ({ size = 24 }) => (
  <Svg size={size} strokeWidth={1.5}>
    <path d="M9.2 3.4 4.2 5.6 2.4 10l2.8 1.2v7.1c0 .7.6 1.3 1.3 1.3h11c.7 0 1.3-.6 1.3-1.3v-7.1L21.6 10l-1.8-4.4-5-2.2" />
    <path d="M9.2 3.4a2.8 2.8 0 0 0 5.6 0" />
    <path d="M12 6.2v3.2" />
    <path d="M9.6 13.6h4.8v2.4H9.6z" />
  </Svg>
);

export const SockIcon = ({ size = 24 }) => (
  <Svg size={size} strokeWidth={1.5}>
    <path d="M9.6 3.2h4.8v6.1c0 1.2.5 2.3 1.5 2.9l2.4 1.5a3.5 3.5 0 0 1-3.7 5.9l-3.9-2.3a6.4 6.4 0 0 1-3.1-5.5z" />
    <path d="M9.6 6.4h4.8" />
    <path d="M14.4 12.4l-2.6 1.6" />
  </Svg>
);

export const TruckIcon = ({ size = 20 }) => (
  <Svg size={size} strokeWidth={1.6}>
    <path d="M2.6 7.4h9.2v9.2H2.6z" />
    <path d="M11.8 10.6h3.8l3.2 3v3H11.8z" />
    <circle cx="6.4" cy="18.4" r="1.6" />
    <circle cx="16.4" cy="18.4" r="1.6" />
  </Svg>
);

export const ReturnIcon = ({ size = 20 }) => (
  <Svg size={size} strokeWidth={1.6}>
    <path d="M3.6 9.6a8.4 8.4 0 1 1 1.4 6.8" />
    <path d="M3.2 4.6v5h5" />
  </Svg>
);

export const LockIcon = ({ size = 18 }) => (
  <Svg size={size} strokeWidth={1.7}>
    <rect x="4.6" y="10.4" width="14.8" height="10" rx="2.2" />
    <path d="M8.4 10.4V8a3.6 3.6 0 0 1 7.2 0v2.4" />
  </Svg>
);

export const categoryIcons = {
  sneaker: SneakerIcon,
  running: RunningIcon,
  gym: GymIcon,
  hoodie: HoodieIcon,
  sock: SockIcon,
};

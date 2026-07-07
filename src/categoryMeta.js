import {
  PotholeIcon,
  GarbageIcon,
  StreetlightIcon,
  WaterIcon,
  DrainageIcon,
  StrayIcon,
  TreeIcon,
  OtherIcon
} from './components/icons'

// Real 311/civic-reporting apps colour-code issue types so ops teams can scan
// a list at a glance. This is that pattern — each category owns one hue,
// and that hue follows the report through Details -> Confirmation, so the
// whole flow feels bespoke to what the user picked rather than one flat blue.
export const CATEGORY_META = {
  pothole: { color: '#B45309', Icon: PotholeIcon },
  garbage: { color: '#059669', Icon: GarbageIcon },
  streetlight: { color: '#D97706', Icon: StreetlightIcon },
  water: { color: '#0284C7', Icon: WaterIcon },
  drainage: { color: '#0891B2', Icon: DrainageIcon },
  stray: { color: '#92400E', Icon: StrayIcon },
  tree: { color: '#16A34A', Icon: TreeIcon },
  other: { color: '#7C3AED', Icon: OtherIcon }
}

// hex -> "r, g, b" so we can build rgba() tints inline (Tailwind can't purge
// dynamic bg-[${color}]/10 classes reliably, so plain style objects are safer here)
export function hexToRgb(hex) {
  const clean = hex.replace('#', '')
  const bigint = parseInt(clean, 16)
  return `${(bigint >> 16) & 255}, ${(bigint >> 8) & 255}, ${bigint & 255}`
}

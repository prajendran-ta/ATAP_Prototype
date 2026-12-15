export interface ProgressSegment {
  value: number
  color: string
}

export interface SegmentedProgressProps {
  /** Segments drawn left to right, each as wide as its share of the total. Segments with value 0 are skipped. */
  segments: ProgressSegment[]
  /** Percentage (0-100) announced to assistive technology. */
  percent: number
  /** Accessible name, for example "Advertiser mapping: 40% mapped, 4 mapped, 6 unmapped". */
  ariaLabel: string
  /** Bar thickness in px (default 10). */
  height?: number
  /** Colour of a thin dark marker drawn where the first segment ends (shown only when two or more segments are drawn), so the split does not rely on colour alone. */
  markerColor?: string
}

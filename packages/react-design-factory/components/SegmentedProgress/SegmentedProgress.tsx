import React, { FC } from 'react'
import type { SegmentedProgressProps } from './SegmentedProgress.d'
import * as Styled from './SegmentedProgress.styled'

/** A progress bar made of coloured segments (for example mapped / unmapped), announced as a progress bar. */
const SegmentedProgress: FC<SegmentedProgressProps> = ({ segments, percent, ariaLabel, height = 10, markerColor }) => {
  const drawn = segments.filter(s => s.value > 0)
  const total = drawn.reduce((sum, s) => sum + s.value, 0)
  return (
    <Styled.Root role='progressbar' aria-label={ariaLabel} aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent} $height={height}>
      <Styled.Track $height={height}>
        {drawn.map((s, i) => (
          <Styled.Segment key={i} $flex={s.value} $color={s.color} data-testid='progress-segment' />
        ))}
      </Styled.Track>
      {markerColor && drawn.length > 1 && total > 0 && (
        <Styled.Marker aria-hidden $left={(drawn[0].value / total) * 100} $height={height} $color={markerColor} data-testid='progress-marker' />
      )}
    </Styled.Root>
  )
}

export default SegmentedProgress

import React from 'react'
import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import SegmentedProgress from './SegmentedProgress'

describe('SegmentedProgress', () => {
  it('is announced as a progress bar with its label and value', () => {
    render(<SegmentedProgress segments={[{ value: 3, color: 'green' }, { value: 1, color: 'red' }]} percent={75} ariaLabel='Invoice: 75% mapped' />)
    const bar = screen.getByRole('progressbar', { name: 'Invoice: 75% mapped' })
    expect(bar).toHaveAttribute('aria-valuenow', '75')
  })

  it('skips empty segments and draws the marker only when two or more segments are drawn', () => {
    const { rerender } = render(
      <SegmentedProgress segments={[{ value: 2, color: 'green' }, { value: 0, color: 'red' }]} percent={100} ariaLabel='x' markerColor='black' />,
    )
    expect(screen.getAllByTestId('progress-segment')).toHaveLength(1)
    expect(screen.queryByTestId('progress-marker')).toBeNull()
    rerender(<SegmentedProgress segments={[{ value: 1, color: 'green' }, { value: 3, color: 'red' }]} percent={25} ariaLabel='x' markerColor='black' />)
    expect(screen.getAllByTestId('progress-segment')).toHaveLength(2)
    expect(screen.getByTestId('progress-marker')).toBeInTheDocument()
  })
})

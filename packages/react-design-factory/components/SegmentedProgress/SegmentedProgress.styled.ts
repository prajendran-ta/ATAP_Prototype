import styled from '@emotion/styled'
import { colors } from '../../styles/colors'

export const Root = styled.div<{ $height: number }>`
  position: relative;
  height: ${({ $height }) => $height + 8}px;
  display: flex;
  align-items: center;
`

export const Track = styled.div<{ $height: number }>`
  display: flex;
  width: 100%;
  height: ${({ $height }) => $height}px;
  border-radius: ${({ $height }) => $height / 2}px;
  overflow: hidden;
  background: ${colors.cloud_20};
`

export const Segment = styled.div<{ $flex: number; $color: string }>`
  flex: ${({ $flex }) => $flex};
  background: ${({ $color }) => $color};
`

export const Marker = styled.div<{ $left: number; $height: number; $color: string }>`
  position: absolute;
  left: ${({ $left }) => $left}%;
  top: 0;
  height: ${({ $height }) => $height + 8}px;
  width: 4px;
  border-radius: 2px;
  transform: translateX(-50%);
  background: ${({ $color }) => $color};
`

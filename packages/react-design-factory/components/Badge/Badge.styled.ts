import styled from '@emotion/styled'
import { colors } from '../../styles/colors'

export const Badge = styled.span<{ color?: string; $solid?: boolean }>`
  display: inline-flex;
  align-items: center;
  padding: ${({ $solid }) => ($solid ? '2px 10px' : '4px 12px')};
  border-radius: ${({ $solid }) => ($solid ? '9999px' : '16px')};
  border: ${({ $solid, color }) => ($solid ? 'none' : `1px solid ${color || 'none'}`)};
  font-size: ${({ $solid }) => ($solid ? '12px' : '13px')};
  line-height: ${({ $solid }) => ($solid ? '1.2' : 'normal')};
  font-weight: ${({ $solid }) => ($solid ? 400 : 500)};
  white-space: nowrap;
  background-color: ${({ $solid, color }) => ($solid ? color || colors.sky_60 : 'transparent')};
  color: ${({ $solid, color }) => ($solid ? colors.cloud_0 : color || 'none')};

  svg {
    margin-right: 6px;
    font-size: 14px;
  }
`

export const StyledLabel = styled.span<{ color?: string }>`
  white-space: nowrap;
  min-width: fit-content;
`

export const CloseButton = styled.button<{ $solid?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border-radius: 9999px;
  border: none;
  background: transparent;
  color: ${({ $solid }) => ($solid ? colors.cloud_0 : 'inherit')};
  cursor: pointer;
  font-size: 12px;
  line-height: 1;
  padding: 0;
`

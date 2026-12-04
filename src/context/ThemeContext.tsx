import React, { createContext, useContext, useState } from 'react';
import {
  CHILD_SAFE_COLORS,
  DEFAULT_POS_COLORS,
  getSwatchById,
} from '../data/colors';
import { ColorSwatch, PosColorMap, PosType } from '../types/game';

interface ThemeContextValue {
  posColors: PosColorMap;
  getPosSwatch: (pos: PosType) => ColorSwatch;
  setPosColor: (pos: PosType, swatchId: string) => void;
  resetColors: () => void;
  swatches: ColorSwatch[];
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [posColors, setPosColors] = useState<PosColorMap>(DEFAULT_POS_COLORS);

  const getPosSwatch = (pos: PosType) => getSwatchById(posColors[pos]);

  const setPosColor = (pos: PosType, swatchId: string) => {
    setPosColors((prev) => ({ ...prev, [pos]: swatchId }));
  };

  const resetColors = () => setPosColors(DEFAULT_POS_COLORS);

  return (
    <ThemeContext.Provider
      value={{
        posColors,
        getPosSwatch,
        setPosColor,
        resetColors,
        swatches: CHILD_SAFE_COLORS,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export function useThemeColors(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useThemeColors must be used inside ThemeProvider');
  }
  return ctx;
}

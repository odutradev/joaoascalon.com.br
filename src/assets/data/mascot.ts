import type { MascotAnimation, MascotBackground, MascotColor, MascotSize, MascotVariant } from "@utils/types/mascot";

export const mascotName = "João Ascalon";

export const mascotColors: MascotColor[] = [
  { name: "Pelúcia", hex: "#C8A06A", usage: "Pelo, braços e pernas" },
  { name: "Focinho", hex: "#E4C998", usage: "Focinho e partes claras" },
  { name: "Boné", hex: "#2B3A70", usage: "Boné e anel do selo" },
  { name: "Camisa", hex: "#7598DA", usage: "Camisa e mangas" },
  { name: "Lenço", hex: "#6A2785", usage: "Lenço roxo do clã" },
  { name: "Arganel", hex: "#B9733F", usage: "Arganel de couro" },
  { name: "Bermuda", hex: "#232741", usage: "Bermuda" },
  { name: "Contorno", hex: "#2A1F1A", usage: "Linhas e detalhes" }
];

// Cores de marca usadas fora do desenho (fundo da página inicial, destaques)
export const mascotBrand = {
  purple: "#6A2785",
  purpleLight: "#A56CC1",
  navy: "#2B3A70",
  sky: "#7598DA",
  cream: "#FBF5EA"
};

// Largura em px de cada tamanho do componente; a altura segue a proporção da variante
export const mascotSizes: Record<MascotSize, number> = {
  xs: 24,
  sm: 40,
  md: 64,
  lg: 120,
  xl: 200
};

// Proporção altura / largura de cada arquivo (viewBox 400x500 e 400x400)
export const mascotAspectRatios: Record<MascotVariant, number> = {
  full: 1.25,
  badge: 1
};

export const mascotVariantOptions: { value: MascotVariant; label: string }[] = [
  { value: "full", label: "Corpo inteiro" },
  { value: "badge", label: "Selo" }
];

export const mascotAnimationOptions: { value: MascotAnimation; label: string }[] = [
  { value: "none", label: "Parado" },
  { value: "float", label: "Flutuando" },
  { value: "wave", label: "Acenando" },
  { value: "blink", label: "Piscando" }
];

export const mascotBackgroundOptions: { value: MascotBackground; label: string }[] = [
  { value: "transparent", label: "Transparente" },
  { value: "light", label: "Claro" },
  { value: "dark", label: "Escuro" }
];

export const mascotBackgroundColors: Record<Exclude<MascotBackground, "transparent">, string> = {
  light: "#FBF5EA",
  dark: "#1B1B1F"
};

export const mascotPngWidths = [256, 512, 1024, 2048];

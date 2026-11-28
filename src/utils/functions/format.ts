export const formatCurrency = (value: number): string =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value);

// Datas "yyyy-mm-dd" são formatadas sem passar por Date para não sofrer com fuso horário
export const formatDate = (value?: string): string => {
  if (!value) return "-";
  const [year, month, day] = value.slice(0, 10).split("-");
  if (!year || !month || !day) return value;
  return `${day}/${month}/${year}`;
};

export const todayInputValue = (): string => {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
};

export const getAge = (birthDate?: string): number | null => {
  if (!birthDate) return null;
  const [year, month, day] = birthDate.split("-").map(Number);
  if (!year || !month || !day) return null;
  const now = new Date();
  const hasHadBirthday = now.getMonth() + 1 > month || (now.getMonth() + 1 === month && now.getDate() >= day);
  return now.getFullYear() - year - (hasHadBirthday ? 0 : 1);
};

export const normalizeSearch = (value: string): string =>
  value.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

const monthNames = [
  "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
  "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
];

export const formatMonth = (date: Date): string => `${monthNames[date.getMonth()]} ${date.getFullYear()}`;

const pad = (value: number) => String(value).padStart(2, "0");

// ISO -> "yyyy-mm-dd" no fuso local, para inputs de data
export const toDateInputValue = (iso?: string): string => {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
};

// "yyyy-mm-dd" -> ISO ao meio-dia local, para a data não virar o dia anterior em outro fuso
export const fromDateInputValue = (value: string): string => {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day, 12).toISOString();
};

export const isSameMonth = (iso: string, month: Date): boolean => {
  const date = new Date(iso);
  return date.getFullYear() === month.getFullYear() && date.getMonth() === month.getMonth();
};

// Rótulo do dia para agrupar listas: "Hoje", "Ontem" ou "12 de novembro"
export const formatDayLabel = (iso: string): string => {
  const date = new Date(iso);
  const today = new Date();
  const yesterday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1);
  if (toDateInputValue(iso) === toDateInputValue(today.toISOString())) return "Hoje";
  if (toDateInputValue(iso) === toDateInputValue(yesterday.toISOString())) return "Ontem";
  const label = `${date.getDate()} de ${monthNames[date.getMonth()].toLowerCase()}`;
  return date.getFullYear() === today.getFullYear() ? label : `${label} de ${date.getFullYear()}`;
};

export const getInitials = (name: string): string =>
  name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

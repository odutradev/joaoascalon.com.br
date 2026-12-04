const moneyFormatter = new Intl.NumberFormat("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const formatMoneyInput = (value: number): string => moneyFormatter.format(value);

export const maskMoneyInput = (raw: string): string => {
  const digits = raw.replace(/\D/g, "").replace(/^0+/, "").slice(0, 11);
  if (!digits) return "";
  return formatMoneyInput(Number(digits) / 100);
};

export const parseMoneyInput = (value: string): string => value.replace(/\./g, "").replace(",", ".");

import { useI18n } from "../../index";

// ============================================
// DEMO PRICES
// ============================================

const TOMAN_PER_UNIT = 100000;

// Persian visitors see Toman, everyone else dollars
export const useDemoPrice = () => {
  const { language } = useI18n();
  const isToman = language === "fa";

  return {
    currency: isToman ? "toman" : "$",
    amount: (dollars: number) =>
      isToman ? Math.round(dollars * TOMAN_PER_UNIT) : dollars,
  };
};

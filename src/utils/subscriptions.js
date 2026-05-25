import { usageOptions } from "../data/starterSubscriptions";

export function formatRupees(amount) {
  return `Rs. ${Math.round(amount).toLocaleString("en-IN")}`;
}

export function getUsageOption(usage) {
  return usageOptions.find((option) => option.value === usage) ?? usageOptions[0];
}

export function getYearlyCost(subscription) {
  return Number(subscription.monthlyCost) * 12;
}

export function getWasteAmount(subscription) {
  return getYearlyCost(subscription) * getUsageOption(subscription.usage).wasteRate;
}

export function getSubscriptionStatus(subscription) {
  const wasteRate = getUsageOption(subscription.usage).wasteRate;

  if (wasteRate >= 0.8) return "Cancel candidate";
  if (wasteRate >= 0.5) return "Review soon";
  if (wasteRate >= 0.25) return "Watch";
  return "Worth keeping";
}

export function getSummary(subscriptions) {
  return subscriptions.reduce(
    (summary, subscription) => {
      const yearlyCost = getYearlyCost(subscription);
      const wasteAmount = getWasteAmount(subscription);

      return {
        monthlyTotal: summary.monthlyTotal + Number(subscription.monthlyCost),
        yearlyTotal: summary.yearlyTotal + yearlyCost,
        wastedYearly: summary.wastedYearly + wasteAmount,
      };
    },
    { monthlyTotal: 0, yearlyTotal: 0, wastedYearly: 0 }
  );
}

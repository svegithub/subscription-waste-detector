import { useEffect, useMemo, useState } from "react";
import "./App.css";
import { categories, starterSubscriptions, usageOptions } from "./data/starterSubscriptions";
import {
  formatRupees,
  getSubscriptionStatus,
  getSummary,
  getUsageOption,
  getWasteAmount,
  getYearlyCost,
} from "./utils/subscriptions";

const storageKey = "subscription-waste-detector";

const emptyForm = {
  name: "",
  category: "Entertainment",
  monthlyCost: "",
  usage: "weekly",
};

function SummaryCard({ label, value, tone }) {
  return (
    <article className={`summary-card ${tone ?? ""}`}>
      <span>{label}</span>
      <strong>{value}</strong>
    </article>
  );
}

function SubscriptionRow({ subscription, onUsageChange, onDelete }) {
  const usage = getUsageOption(subscription.usage);
  const yearlyCost = getYearlyCost(subscription);
  const wasteAmount = getWasteAmount(subscription);
  const wastePercent = Math.round(usage.wasteRate * 100);
  const status = getSubscriptionStatus(subscription);

  return (
    <article className="subscription-card">
      <div className="subscription-main">
        <div>
          <h3>{subscription.name}</h3>
          <p>{subscription.category}</p>
        </div>
        <span className={`status ${status.toLowerCase().replaceAll(" ", "-")}`}>
          {status}
        </span>
      </div>

      <div className="subscription-grid">
        <div>
          <span>Monthly</span>
          <strong>{formatRupees(subscription.monthlyCost)}</strong>
        </div>
        <div>
          <span>Yearly</span>
          <strong>{formatRupees(yearlyCost)}</strong>
        </div>
        <div>
          <span>Possible waste</span>
          <strong>{formatRupees(wasteAmount)}</strong>
        </div>
      </div>

      <div className="usage-line">
        <label>
          Usage
          <select
            value={subscription.usage}
            onChange={(event) => onUsageChange(subscription.id, event.target.value)}
          >
            {usageOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
        <div className="waste-meter" aria-label={`${wastePercent}% waste risk`}>
          <span style={{ width: `${wastePercent}%` }} />
        </div>
        <button className="text-button" type="button" onClick={() => onDelete(subscription.id)}>
          Remove
        </button>
      </div>
    </article>
  );
}

export default function App() {
  const [subscriptions, setSubscriptions] = useState(() => {
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : starterSubscriptions;
  });
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(subscriptions));
  }, [subscriptions]);

  const summary = useMemo(() => getSummary(subscriptions), [subscriptions]);
  const sortedSubscriptions = useMemo(() => {
    return [...subscriptions].sort((a, b) => getWasteAmount(b) - getWasteAmount(a));
  }, [subscriptions]);
  const topWaste = sortedSubscriptions[0];
  const wasteScore = summary.yearlyTotal
    ? Math.round((summary.wastedYearly / summary.yearlyTotal) * 100)
    : 0;

  function updateForm(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function addSubscription(event) {
    event.preventDefault();

    const cleanName = form.name.trim();
    const monthlyCost = Number(form.monthlyCost);
    if (!cleanName || !monthlyCost || monthlyCost < 1) return;

    setSubscriptions((current) => [
      {
        id: crypto.randomUUID(),
        name: cleanName,
        category: form.category,
        monthlyCost,
        usage: form.usage,
      },
      ...current,
    ]);
    setForm(emptyForm);
  }

  function updateUsage(id, usage) {
    setSubscriptions((current) =>
      current.map((subscription) =>
        subscription.id === id ? { ...subscription, usage } : subscription
      )
    );
  }

  function deleteSubscription(id) {
    setSubscriptions((current) => current.filter((subscription) => subscription.id !== id));
  }

  function resetData() {
    setSubscriptions(starterSubscriptions);
    setForm(emptyForm);
  }

  return (
    <main className="app">
      <header className="hero">
        <div>
          <p className="kicker">Personal finance mini tool</p>
          <h1>Subscription Waste Detector</h1>
          <p className="intro">
            Add subscriptions, set how often you use them, and spot which monthly payments
            are quietly draining your yearly budget.
          </p>
        </div>
        <div className="score-card">
          <span>Waste score</span>
          <strong>{wasteScore}%</strong>
        </div>
      </header>

      <section className="summary-grid" aria-label="Subscription summary">
        <SummaryCard label="Monthly spend" value={formatRupees(summary.monthlyTotal)} />
        <SummaryCard label="Yearly spend" value={formatRupees(summary.yearlyTotal)} />
        <SummaryCard
          label="Estimated yearly waste"
          value={formatRupees(summary.wastedYearly)}
          tone="warning"
        />
        <SummaryCard
          label="Top review item"
          value={topWaste ? topWaste.name : "None yet"}
          tone="calm"
        />
      </section>

      <section className="workspace">
        <form className="add-panel panel" onSubmit={addSubscription}>
          <h2>Add subscription</h2>

          <label>
            Name
            <input
              placeholder="Netflix, Spotify, Gym"
              value={form.name}
              onChange={(event) => updateForm("name", event.target.value)}
            />
          </label>

          <label>
            Monthly cost
            <input
              min="1"
              placeholder="649"
              type="number"
              value={form.monthlyCost}
              onChange={(event) => updateForm("monthlyCost", event.target.value)}
            />
          </label>

          <label>
            Category
            <select value={form.category} onChange={(event) => updateForm("category", event.target.value)}>
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>

          <label>
            Usage
            <select value={form.usage} onChange={(event) => updateForm("usage", event.target.value)}>
              {usageOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <button className="primary-button" type="submit">
            Add subscription
          </button>
          <button className="secondary-button" type="button" onClick={resetData}>
            Reset sample data
          </button>
        </form>

        <section className="list-panel">
          <div className="list-head">
            <div>
              <h2>Your subscriptions</h2>
              <p>Sorted by highest estimated waste first.</p>
            </div>
            <span>{subscriptions.length} active</span>
          </div>

          {sortedSubscriptions.length === 0 ? (
            <div className="empty-state panel">
              <h3>No subscriptions yet</h3>
              <p>Add one from the form to start finding hidden yearly costs.</p>
            </div>
          ) : (
            <div className="subscription-list">
              {sortedSubscriptions.map((subscription) => (
                <SubscriptionRow
                  key={subscription.id}
                  subscription={subscription}
                  onUsageChange={updateUsage}
                  onDelete={deleteSubscription}
                />
              ))}
            </div>
          )}
        </section>
      </section>
    </main>
  );
}

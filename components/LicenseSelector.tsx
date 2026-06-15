"use client";

import { useMemo, useState } from "react";
import { Photo, LicenseTier } from "@/lib/types";
import { toast } from "@/lib/toast";

type CreativeUse = "Advertising" | "Marketing" | "Publishing";
type IndividualSize = "small" | "medium" | "large";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

// Creative/editorial use-cases carry a modest multiplier off the base price.
const USE_MULTIPLIER: Record<CreativeUse, number> = {
  Advertising: 1.4,
  Marketing: 1.0,
  Publishing: 0.8,
};

export default function LicenseSelector({ photo }: { photo: Photo }) {
  const [tier, setTier] = useState<LicenseTier>("creative-editorial");
  const [use, setUse] = useState<CreativeUse>("Advertising");
  const [size, setSize] = useState<IndividualSize>("medium");

  const price = useMemo(() => {
    if (tier === "creative-editorial") {
      return Math.round((photo.creativePrice * USE_MULTIPLIER[use]) / 100) * 100;
    }
    return photo.individual[size];
  }, [tier, use, size, photo]);

  return (
    <div className="space-y-5">
      <h2 className="font-display text-base font-semibold tracking-wide text-navy">
        Select licence
      </h2>

      {/* Tier toggle */}
      <div className="space-y-3">
        <TierRow
          checked={tier === "creative-editorial"}
          onSelect={() => setTier("creative-editorial")}
          title="Creative / Editorial"
          subtitle="Commercial & editorial usage rights"
        >
          {tier === "creative-editorial" && (
            <div className="mt-3 flex flex-wrap gap-2">
              {(["Advertising", "Marketing", "Publishing"] as CreativeUse[]).map((u) => (
                <Chip key={u} active={use === u} onClick={() => setUse(u)}>
                  {u}
                </Chip>
              ))}
            </div>
          )}
        </TierRow>

        <TierRow
          checked={tier === "individual"}
          onSelect={() => setTier("individual")}
          title="Individual"
          subtitle="Personal print — single image"
        >
          {tier === "individual" && (
            <div className="mt-3 flex flex-wrap gap-2">
              {(["small", "medium", "large"] as IndividualSize[]).map((s) => (
                <Chip key={s} active={size === s} onClick={() => setSize(s)}>
                  {s[0].toUpperCase() + s.slice(1)} · {inr(photo.individual[s])}
                </Chip>
              ))}
            </div>
          )}
        </TierRow>
      </div>

      <div className="border-t border-hairline pt-4">
        <div className="flex items-baseline justify-between">
          <span className="text-sm text-muted">Price</span>
          <span className="font-display text-3xl font-bold text-oxblood">{inr(price)}</span>
        </div>

        <div className="mt-4 flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={() => toast("Added to basket (demo)")}
            className="flex-1 rounded-full border-2 border-navy px-5 py-3 text-sm font-semibold text-navy transition-colors hover:bg-navy hover:text-cream"
          >
            Add to Basket
          </button>
          <button
            type="button"
            onClick={() => toast("Checkout coming in the full build")}
            className="flex-1 rounded-full bg-oxblood px-5 py-3 text-sm font-semibold text-cream transition-colors hover:bg-oxblood/90"
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}

function TierRow({
  checked,
  onSelect,
  title,
  subtitle,
  children,
}: {
  checked: boolean;
  onSelect: () => void;
  title: string;
  subtitle: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={`rounded-lg border p-4 transition-colors ${
        checked ? "border-oxblood bg-oxblood/5" : "border-hairline"
      }`}
    >
      <label className="flex cursor-pointer items-start gap-3">
        <input
          type="radio"
          name="tier"
          checked={checked}
          onChange={onSelect}
          className="mt-1 accent-oxblood"
        />
        <span>
          <span className="block text-sm font-semibold text-charcoal">{title}</span>
          <span className="block text-xs text-muted">{subtitle}</span>
        </span>
      </label>
      {children}
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
        active
          ? "bg-navy text-cream"
          : "bg-cream text-charcoal ring-1 ring-hairline hover:ring-navy"
      }`}
    >
      {children}
    </button>
  );
}

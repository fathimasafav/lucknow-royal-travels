"use client";

import { FadeUp } from "@/components/animations";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  BRANCH_LOCATIONS,
  BranchCountry,
  BranchLocation,
  COUNTRY_CONFIGS,
} from "@/data/branches";
import { Building2, MapPin, RotateCcw, Search, X } from "lucide-react";
import dynamic from "next/dynamic";
import React, { useEffect, useMemo, useRef, useState } from "react";

const BranchMapClient = dynamic(
  () => import("./BranchMapClient").then((mod) => mod.BranchMapClient),
  {
    ssr: false,
    loading: () => (
      <div className="h-full w-full bg-[#101A2B]/5 animate-pulse flex items-center justify-center">
        <span className="text-xs sm:text-sm font-sans text-[#101A2B]/60 tracking-wide">
          Loading map...
        </span>
      </div>
    ),
  }
);

const COUNTRY_TABS: BranchCountry[] = ["india", "saudi-arabia"];

export function BranchLocator() {
  const [activeCountry, setActiveCountry] = useState<BranchCountry>("india");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBranch, setSelectedBranch] = useState<BranchLocation | null>(null);
  const [listFocusTrigger, setListFocusTrigger] = useState(0);
  const [resetTrigger, setResetTrigger] = useState(0);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    if (!selectedBranch) return;
    const el = itemRefs.current[selectedBranch.id];
    if (el) {
      el.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  }, [selectedBranch]);

  const countryBranches = useMemo(
    () => BRANCH_LOCATIONS.filter((branch) => branch.country === activeCountry),
    [activeCountry]
  );

  const filteredBranches = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return countryBranches;
    return countryBranches.filter((branch) =>
      branch.city.toLowerCase().includes(query)
    );
  }, [countryBranches, searchQuery]);

  const handleCountryChange = (country: BranchCountry) => {
    if (country === activeCountry) return;
    setActiveCountry(country);
    setSearchQuery("");
    setSelectedBranch(null);
  };

  const handleSelectFromList = (branch: BranchLocation) => {
    setSelectedBranch(branch);
    setListFocusTrigger((prev) => prev + 1);
  };

  const handleSelectFromMap = (branch: BranchLocation) => {
    setSelectedBranch(branch);
  };

  const handleResetView = () => {
    setSelectedBranch(null);
    setResetTrigger((prev) => prev + 1);
  };

  return (
    <section className="bg-[#F7F4EE] py-20 lg:py-28 overflow-hidden">
      <Container>
        <FadeUp distance={25} duration={0.8}>
          <SectionHeading
            badge="Global Footprint"
            title="Our Global Branch Network"
            subtitle="Find your nearest Royal Travels branch across India and Saudi Arabia. Our regional network provides accessible support for international travel, visa processing and overseas recruitment."
            centered
          />
        </FadeUp>

        {/* Country Selection Tabs */}
        <div
          role="tablist"
          aria-label="Select country"
          className="mt-10 flex items-center justify-center gap-3 flex-wrap"
        >
          {COUNTRY_TABS.map((countryKey) => {
            const config = COUNTRY_CONFIGS[countryKey];
            const isActive = activeCountry === countryKey;
            return (
              <button
                key={countryKey}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleCountryChange(countryKey)}
                className={`rounded-full px-6 py-2.5 text-xs font-medium uppercase tracking-wider font-sans transition-all duration-300 border focus:outline-none focus:ring-2 focus:ring-[#0075be] focus:ring-offset-2 focus:ring-offset-[#F7F4EE] cursor-pointer ${
                  isActive
                    ? "bg-[#0075be] text-white border-[#0075be] shadow-md hover:bg-[#0086C2]"
                    : "bg-white text-[#101A2B] border-stone-200 hover:border-[#0075be] hover:text-[#0075be] shadow-sm"
                }`}
              >
                {config.label}
              </button>
            );
          })}
        </div>

        {/* Interactive Map + Searchable Branch List */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Map Container */}
          <div className="lg:col-span-8">
            <div className="relative z-0 isolate h-[380px] sm:h-[460px] lg:h-[580px] w-full rounded-2xl overflow-hidden border border-stone-200/80 shadow-sm bg-white">
              <BranchMapClient
                country={activeCountry}
                branches={countryBranches}
                selectedBranch={selectedBranch}
                listFocusTrigger={listFocusTrigger}
                resetTrigger={resetTrigger}
                onSelectBranch={handleSelectFromMap}
              />

              <button
                type="button"
                onClick={handleResetView}
                aria-label={`Reset map view to ${COUNTRY_CONFIGS[activeCountry].label}`}
                className="absolute top-3 right-3 z-[500] inline-flex items-center gap-1.5 rounded-full bg-white/95 backdrop-blur-sm border border-stone-200/90 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-wider text-[#101A2B] shadow-sm hover:border-[#0075be] hover:text-[#0075be] transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset View</span>
              </button>
            </div>
          </div>

          {/* Searchable Branch List */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-2xl border border-stone-200/80 shadow-sm flex flex-col h-[380px] lg:h-[580px] overflow-hidden">
              <div className="p-5 border-b border-stone-100">
                <h3 className="font-serif text-xl font-semibold text-[#101A2B] mb-3">
                  {COUNTRY_CONFIGS[activeCountry].label}
                </h3>

                <div className="relative">
                  <Search
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search city..."
                    aria-label="Search branch city"
                    className="w-full rounded-xl border border-stone-200 bg-[#F7F4EE]/60 pl-10 pr-9 py-2.5 text-xs sm:text-sm text-[#101A2B] placeholder:text-stone-400 font-sans focus:outline-none focus:border-[#0075be] focus:bg-white focus:ring-2 focus:ring-[#0075be]/15 transition-all"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear search"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-[#101A2B] transition-colors cursor-pointer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>

              <div
                className="flex-1 overflow-y-auto p-3 space-y-1.5"
                role="list"
                aria-label={`${COUNTRY_CONFIGS[activeCountry].label} branches`}
              >
                {filteredBranches.length > 0 ? (
                  filteredBranches.map((branch) => {
                    const isSelected = selectedBranch?.id === branch.id;
                    return (
                      <button
                        key={branch.id}
                        ref={(el) => {
                          itemRefs.current[branch.id] = el;
                        }}
                        type="button"
                        role="listitem"
                        onClick={() => handleSelectFromList(branch)}
                        className={`group w-full flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#0075be]/40 ${
                          isSelected
                            ? "bg-[#0075be] text-white shadow-sm"
                            : "text-[#101A2B] hover:bg-[#F7F4EE] hover:text-[#0075be]"
                        }`}
                      >
                        <span className="flex items-center gap-3 min-w-0">
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                              isSelected
                                ? "bg-white/20 text-white"
                                : "bg-[#0075be]/10 text-[#0075be]"
                            }`}
                          >
                            <Building2 className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <span className="font-sans text-sm font-medium truncate">
                            {branch.city}
                          </span>
                        </span>

                        <MapPin
                          className={`h-4 w-4 shrink-0 transition-opacity ${
                            isSelected
                              ? "text-white opacity-100"
                              : "text-[#0075be] opacity-0 group-hover:opacity-100"
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    );
                  })
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center px-4 py-8">
                    <p className="font-sans text-sm text-[#101A2B]/60">
                      No matching city found.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

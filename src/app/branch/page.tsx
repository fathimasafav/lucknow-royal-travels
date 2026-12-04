import { FadeUp, PageTransition } from "@/components/animations";
import { BranchLocator } from "@/components/branch/BranchLocator";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Container } from "@/components/ui/Container";
import { SubpageHero } from "@/components/ui/SubpageHero";
import React from "react";

export const metadata = {
  title: "Branch Network — Royal Travels | Mumbai HQ, Lucknow, Delhi & Kerala",
  description: "Explore Royal Travels' 30+ branch network across India and the Middle East for visa processing, attestation, and manpower recruitment.",
};

export default function BranchPage() {
  return (
    <>
      <Header />
      <PageTransition>
        <main>
          {/* Subpage Banner */}
          <SubpageHero
            title="30+ Branches Across India & GCC"
            subtitle="Direct local access to Royal Travels' visa submission desks, attestation officers, and recruitment specialists."
            breadcrumbs={[{ label: "Branches" }]}
            bgImage="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=2000&q=85"
          />

          {/* Interactive Global Branch Network Locator */}
          <BranchLocator />

          {/* Authorization Banner */}
          <section className="bg-[#101A2B] text-white py-16 border-t border-white/10 overflow-hidden">
            <Container className="text-center">
              <FadeUp distance={20} duration={0.8}>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white mb-2">
                  Govt. Reg No: B-162 / MUM / PER / 1000+ / 5515 / 2000
                </h3>
                <p className="text-xs sm:text-sm text-stone-400 font-sans max-w-2xl mx-auto">
                  All regional branches are directly synchronized with our Mumbai Headquarters & Ministry of External Affairs portal for fast, secure document tracking.
                </p>
              </FadeUp>
            </Container>
          </section>
        </main>
      </PageTransition>
      <Footer />
    </>
  );
}

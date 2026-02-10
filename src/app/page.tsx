"use client";

import { HeroSection } from "@/components/sections/hero-section";
import { WhyWLCSection } from "@/components/sections/why-wlc-section";
import { VisionMissionSection } from "@/components/sections/vision-mission-section";
import { MeetFounderSection } from "@/components/sections/meet-founder-section";
import { FoundingTeamSection } from "@/components/sections/founding-team-section";
import { AdvisoryBoardSection } from "@/components/sections/advisory-board-section";
import { MemberExperienceSection } from "@/components/sections/member-experience-section";
import { CircleEpisodeSection } from "@/components/sections/circle-episode-section";
import { EndeavorsSection } from "@/components/sections/endeavors-section";
import { PitchRoomSection } from "@/components/sections/pitch-room-section";
import { BookClubSection } from "@/components/sections/book-club-section";
import { FeaturedSection } from "@/components/sections/featured-section";

export default function Home() {
  return (
    <main className="min-h-screen bg-white overflow-x-hidden">
      <HeroSection />

      {/* 2. Why WLC (Dark Section) */}
      <WhyWLCSection />

      {/* 3. Vision & Mission (Split) */}
      <VisionMissionSection />

      {/* 4. Member Experience (New: Using Event1-5 Assets) */}
      <MemberExperienceSection />

      {/* 5. Founder */}
      <MeetFounderSection />

      {/* 5. Founding Team (B&W) */}
      <FoundingTeamSection />

      {/* 6. Advisory Board */}
      <AdvisoryBoardSection />

      {/* 7. Endeavors Overview */}
      <EndeavorsSection />

      {/* Deep Dive Sections */}
      <BookClubSection />
      <CircleEpisodeSection />
      <PitchRoomSection />

      {/* Featured / Events */}
      <FeaturedSection />

      <footer className="w-full border-t py-6 md:py-0 bg-[#1e1d1d] text-white mt-12">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row mx-auto px-4">
          <p className="text-center text-sm leading-loose md:text-left">
            &copy; 2026 Women Leadership Circle. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}

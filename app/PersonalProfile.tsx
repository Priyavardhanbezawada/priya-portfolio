import React, { useState, useEffect } from "react";
import {
  User,
  Lightbulb,
  BarChart3,
  Settings,
  Target,
  Laptop,
  Leaf,
} from "lucide-react";

const PersonalProfile = () => {
  const [isMounted, setIsMounted] = useState(false);
  const [iconSize, setIconSize] = useState(28);
  const [profileIconSize, setProfileIconSize] = useState(32);

  useEffect(() => {
    setIsMounted(true);
    const updateIconSize = () => {
      setIconSize(window.innerWidth <= 768 ? 32 : 34);
      setProfileIconSize(window.innerWidth <= 768 ? 36 : 38);
    };
    updateIconSize();
    window.addEventListener('resize', updateIconSize);
    return () => window.removeEventListener('resize', updateIconSize);
  }, []);
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#02030b] text-white py-12 md:py-14 lg:py-16">

      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -left-40 -top-40 h-[300px] md:h-[500px] w-[300px] md:w-[500px] rounded-full bg-purple-700/30 blur-[100px] md:blur-[140px]" />
        <div className="absolute right-[-100px] md:right-[-200px] bottom-[-100px] md:bottom-[-200px] h-[400px] md:h-[600px] w-[400px] md:w-[600px] rounded-full bg-fuchsia-700/20 blur-[120px] md:blur-[160px]" />
        <div className="absolute left-1/2 top-1/2 h-[300px] md:h-[400px] w-[500px] md:w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-900/10 blur-[100px] md:blur-[130px]" />
      </div>

      {/* Decorative Stars */}
      <div className="absolute left-[8%] top-[10%] h-1 w-1 rounded-full bg-purple-400 shadow-[0_0_15px_5px_rgba(168,85,247,0.7)]" />
      <div className="absolute left-[15%] top-[18%] h-1 w-1 rounded-full bg-fuchsia-400" />
      <div className="absolute right-[15%] top-[20%] h-1 w-1 rounded-full bg-purple-400 shadow-[0_0_15px_5px_rgba(168,85,247,0.5)]" />

      {/* Main Content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-[1600px] flex-col px-4 md:px-5 lg:px-10 xl:px-16 py-8 md:py-10">

        {/* Header */}
        <div className="text-center">

          <div className="mx-auto mb-4 md:mb-4 flex w-fit items-center gap-3 md:gap-4">
            <span className="hidden h-px w-12 md:w-20 bg-gradient-to-r from-transparent to-purple-500 sm:block" />

            <User
              size={iconSize}
              strokeWidth={1.8}
              className="text-purple-400 drop-shadow-[0_0_10px_rgba(168,85,247,0.8)]"
            />

            <span className="hidden h-px w-12 md:w-20 bg-gradient-to-l from-transparent to-purple-500 sm:block" />
          </div>

          <h1 className="text-4xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight">
            Personal{" "}
            <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
              Profile
            </span>
          </h1>

          <p className="mt-4 md:mt-4 text-xs md:text-xs sm:text-sm font-medium uppercase tracking-[0.35em] md:tracking-[0.45em] text-gray-400">
            Get To Know Me
          </p>

          <div className="mx-auto mt-4 md:mt-4 h-1 w-14 md:w-16 rounded-full bg-gradient-to-r from-purple-500 to-fuchsia-500 shadow-[0_0_15px_rgba(168,85,247,0.8)]" />
        </div>

        {/* Main Profile Card */}
        <div className="relative mx-auto mt-6 md:mt-10 w-full max-w-6xl">

          {/* Neon Border Glow */}
          <div className="absolute -inset-[1px] rounded-2xl md:rounded-3xl bg-gradient-to-r from-purple-600 via-fuchsia-500 to-purple-600 opacity-80 blur-[2px]" />

          <div className="relative rounded-2xl md:rounded-3xl border border-purple-400/50 bg-[#080b19]/90 p-4 md:p-7 lg:p-10 xl:p-12 shadow-[0_0_40px_rgba(139,92,246,0.18)] backdrop-blur-xl sm:p-10">

            <div className="flex flex-col gap-6 md:gap-8 lg:flex-row lg:items-center">

              {/* Profile Icon */}
              <div className="flex shrink-0 justify-center lg:justify-start">
                <div className="relative flex h-16 w-16 md:h-20 md:w-20 items-center justify-center rounded-full bg-gradient-to-br from-purple-600/50 to-fuchsia-600/30 shadow-[0_0_35px_rgba(168,85,247,0.45)] ring-1 ring-purple-400/50">
                  <User
                    size={profileIconSize}
                    strokeWidth={1.5}
                    className="text-white"
                  />

                  <span className="absolute inset-[-6px] md:inset-[-8px] rounded-full border border-purple-500/20" />
                  <span className="absolute inset-[-10px] md:inset-[-14px] rounded-full border border-purple-500/10" />
                </div>
              </div>

              {/* Description */}
              <div className="flex-1 text-center lg:text-left">

                <p className="text-sm md:text-lg lg:text-xl xl:text-[22px] leading-6 md:leading-7 lg:leading-8 xl:leading-9 text-gray-200">
                  I am{" "}
                  <span className="font-bold text-fuchsia-400">
                    Bezawada Priyavardhan
                  </span>
                  , a B.Tech student specializing in Artificial Intelligence &
                  Data Science. I am passionate about{" "}
                  <span className="text-purple-300">AI</span>,{" "}
                  <span className="text-purple-300">Machine Learning</span>,
                  Full-Stack Development, and building innovative solutions
                  that solve real-world problems. My interests include Web
                  Development, NLP, Automation, and Data Driven Applications.
                </p>

              </div>
            </div>
          </div>
        </div>

        {/* Bottom Keywords */}
        <div className="mx-auto mt-6 md:mt-10 flex flex-wrap items-center justify-center gap-3 md:gap-5 lg:gap-7 text-[10px] md:text-xs sm:text-sm font-medium uppercase tracking-[0.3em] md:tracking-[0.35em] text-gray-400">

          <span className="transition hover:text-purple-400">AI</span>
          <span className="text-purple-500">|</span>

          <span className="transition hover:text-purple-400">Learn</span>
          <span className="text-purple-500">|</span>

          <span className="transition hover:text-purple-400">Build</span>
          <span className="text-purple-500">|</span>

          <span className="transition hover:text-purple-400">Innovate</span>
          <span className="text-purple-500">|</span>

          <span className="transition hover:text-purple-400">Grow</span>

        </div>

        {/* Left Decorative Area */}
        <div className="pointer-events-none absolute bottom-8 left-0 hidden lg:block">

          {/* Laptop */}
          <div className="relative ml-[-30px] h-44 w-64 rotate-[-5deg]">

            <div className="absolute left-4 top-0 h-36 w-56 rounded-t-xl border border-purple-400/40 bg-gradient-to-br from-[#101326] to-[#03040b] shadow-[0_0_30px_rgba(139,92,246,0.25)]">

              <div className="absolute inset-3 rounded-lg border border-purple-500/20 bg-black/50">
                <div className="p-4 font-mono text-sm leading-6 text-purple-300">
                  <span className="text-fuchsia-400">&gt;</span> Build
                  <br />
                  <span className="text-purple-400">&gt;</span> Create
                  <br />
                  <span className="text-pink-400">&gt;</span> Innovate
                </div>
              </div>

            </div>

            <div className="absolute bottom-0 left-0 h-3 w-64 rounded-full bg-gradient-to-r from-gray-700 via-purple-700 to-gray-700 shadow-[0_0_20px_rgba(139,92,246,0.5)]" />

          </div>

          {/* Plant */}
          <div className="absolute -right-20 bottom-[-15px]">
            <div className="relative h-28 w-20 rounded-b-3xl rounded-t-md bg-gradient-to-b from-purple-300 to-purple-700 shadow-[0_0_25px_rgba(168,85,247,0.35)]">
              <Leaf
                className="absolute -top-24 left-1 text-green-400"
                size={55}
              />
              <Leaf
                className="absolute -top-20 right-[-20px] rotate-45 text-green-500"
                size={50}
              />
              <Leaf
                className="absolute -top-28 right-0 rotate-[-30deg] text-green-400"
                size={45}
              />
            </div>
          </div>
        </div>

        {/* Right Timeline */}
        <div className="pointer-events-none absolute right-4 md:right-8 top-1/2 hidden -translate-y-1/2 xl:block">

          <div className="flex flex-col items-center gap-5 text-purple-300">

            <div className="flex flex-col items-center gap-2">
              <Lightbulb size={30} strokeWidth={1.5} />
              <span className="text-[11px] uppercase tracking-[0.2em]">
                Idea
              </span>
            </div>

            <div className="h-8 w-px bg-purple-500/40" />

            <div className="flex flex-col items-center gap-2">
              <BarChart3 size={30} strokeWidth={1.5} />
              <span className="text-[11px] uppercase tracking-[0.2em]">
                Learn
              </span>
            </div>

            <div className="h-8 w-px bg-purple-500/40" />

            <div className="flex flex-col items-center gap-2">
              <Settings size={30} strokeWidth={1.5} />
              <span className="text-[11px] uppercase tracking-[0.2em]">
                Develop
              </span>
            </div>

            <div className="h-8 w-px bg-purple-500/40" />

            <div className="flex flex-col items-center gap-2">
              <Target size={30} strokeWidth={1.5} />
              <span className="text-[11px] uppercase tracking-[0.2em]">
                Achieve
              </span>
            </div>

          </div>
        </div>

        {/* Decorative Quote - Left */}
        <div className="pointer-events-none absolute left-4 md:left-8 top-20 md:top-24 hidden rotate-[-7deg] font-serif text-base md:text-lg italic text-purple-300/70 lg:block">
          <p>Dream</p>
          <p className="ml-4">Learn</p>
          <p className="ml-7">Build</p>
          <p className="ml-3">Repeat</p>
          <div className="mt-1 h-px w-16 md:w-20 rotate-[-5deg] bg-purple-400/60" />
        </div>

        {/* Decorative Quote - Right */}
        <div className="pointer-events-none absolute bottom-8 md:bottom-10 right-4 md:right-8 hidden rotate-[-8deg] font-serif text-base md:text-lg italic text-purple-300/70 lg:block">
          <p>Better</p>
          <p className="ml-5">Version</p>
          <p className="ml-10">Ahead</p>
        </div>

        {/* Bottom Footer */}
        <div className="mt-auto pt-8 md:pt-12 text-center">
          <div className="mx-auto h-px w-full max-w-4xl md:max-w-5xl bg-gradient-to-r from-transparent via-purple-700/40 to-transparent" />

          <p className="mt-4 md:mt-5 text-[9px] md:text-[10px] sm:text-xs uppercase tracking-[0.3em] md:tracking-[0.35em] text-gray-500">
            Knowledge Today
            <span className="mx-3 md:mx-4 text-purple-500">|</span>
            Innovation Tomorrow
          </p>
        </div>

      </div>
    </section>
  );
};

export default PersonalProfile;
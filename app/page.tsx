
"use client";

import { useState } from "react";
import {
  Music2,
  Sparkles,
  Headphones,
  Play,
  Mic2,
  WandSparkles,
  ChevronDown,
  AudioWaveform,
  Globe2
} from "lucide-react";

const styles = [
  "Assamese Folk",
  "Modern Pop",
  "Romantic",
  "Bihu",
  "Acoustic",
  "Indie",
  "Classical",
  "Cinematic",
  "Lo-fi"
];

const languages = ["Assamese", "Hindi", "English", "Bengali", "Other"];

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [language, setLanguage] = useState("Assamese");
  const [voice, setVoice] = useState("Female");
  const [style, setStyle] = useState("Assamese Folk");
  const [duration, setDuration] = useState("2–3 minutes");

  function handleCreate() {
    if (!prompt.trim()) {
      alert("Please describe the song you want to create.");
      return;
    }

    alert(
      "Your music studio interface is ready! AI song generation will be connected in the next development stage."
    );
  }

  return (
    <main className="min-h-screen px-5 py-6 md:px-12 md:py-10">
      <nav className="mx-auto flex max-w-6xl items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-purple-500/20 p-3">
            <Music2 className="h-6 w-6 text-purple-300" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-wide">
              AsMuAI<span className="text-purple-400">.</span>
            </h1>
            <p className="text-xs text-purple-200/60">
              Assamese Music AI
            </p>
          </div>
        </div>

        <div className="hidden items-center gap-6 text-sm text-gray-400 sm:flex">
          <a href="#studio" className="hover:text-white">Studio</a>
          <a href="#about" className="hover:text-white">About</a>
          <span className="rounded-full border border-purple-400/30 px-4 py-2 text-purple-200">
            Beta Studio
          </span>
        </div>
      </nav>

      <section className="mx-auto mt-16 max-w-4xl text-center md:mt-24">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-purple-400/20 bg-purple-500/10 px-4 py-2 text-xs text-purple-200">
          <Sparkles className="h-4 w-4" />
          Your imagination, turned into music
        </div>

        <h2 className="font-[Outfit] text-4xl font-bold leading-tight tracking-tight md:text-6xl">
          Every language has a
          <span className="block bg-gradient-to-r from-purple-300 via-pink-300 to-purple-400 bg-clip-text text-transparent">
            melody of its own.
          </span>
        </h2>

        <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-gray-400 md:text-base">
          Create original songs with AI. Explore Assamese music,
          discover new sounds and turn your words into melodies.
        </p>
      </section>

      <section id="studio" className="mx-auto mt-14 max-w-3xl">
        <div className="rounded-3xl border border-white/10 bg-[#15111f] p-5 shadow-2xl shadow-purple-950/20 md:p-8">
          <div className="mb-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <WandSparkles className="h-5 w-5 text-purple-300" />
              <h3 className="font-semibold">Create your song</h3>
            </div>
            <span className="text-xs text-gray-500">AI MUSIC STUDIO</span>
          </div>

          <label className="mb-3 block text-sm font-medium text-gray-300">
            Describe your song
          </label>

          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Example: An emotional Assamese folk song about childhood memories, with soulful vocals, flute and acoustic guitar..."
            className="min-h-36 w-full resize-y rounded-2xl border border-white/10 bg-[#0d0a16] p-5 text-sm leading-7 text-white outline-none transition placeholder:text-gray-600 focus:border-purple-400/60"
          />

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm text-gray-300">
                <Globe2 className="mr-2 inline h-4 w-4 text-purple-300" />
                Language
              </label>
              <div className="relative">
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full appearance-none rounded-xl border border-white/10 bg-[#0d0a16] p-4 text-sm text-white outline-none focus:border-purple-400/60"
                >
                  {languages.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-4 top-4 h-4 w-4 text-gray-400" />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm text-gray-300">
                <Mic2 className="mr-2 inline h-4 w-4 text-purple-300" />
                Vocal style
              </label>
              <div className="relative">
                <select
                  value={voice}
                  onChange={(e) => setVoice(e.target.value)}
                  className="w-full appearance-none rounded-xl border border-white/10 bg-[#0d0a16] p-4 text-sm text-white outline-none focus:border-purple-400/60"
                >
                  <option>Female</option>
                  <option>Male</option>
                  <option>Duet</option>
                  <option>Instrumental</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-4 top-4 h-4 w-4 text-gray-400" />
              </div>
            </div>
          </div>

          <div className="mt-7">
            <label className="mb-3 block text-sm text-gray-300">
              Music style
            </label>
            <div className="flex flex-wrap gap-2">
              {styles.map((item) => (
                <button
                  key={item}
                  onClick={() => setStyle(item)}
                  className={`rounded-full border px-4 py-2 text-xs transition ${
                    style === item
                      ? "border-purple-400 bg-purple-500/20 text-purple-200"
                      : "border-white/10 bg-[#0d0a16] text-gray-400 hover:border-purple-400/50"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-7">
            <label className="mb-3 block text-sm text-gray-300">
              Target song length
            </label>
            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#0d0a16] p-4 text-sm text-white outline-none focus:border-purple-400/60"
            >
              <option>2–3 minutes</option>
              <option>3–3.5 minutes</option>
            </select>
          </div>

          <button
            onClick={handleCreate}
            className="mt-8 flex w-full items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-500 py-5 font-semibold text-white shadow-lg shadow-purple-950/40 transition hover:brightness-110 active:scale-[0.99]"
          >
            <Sparkles className="h-5 w-5" />
            Create my song
          </button>

          <p className="mt-4 text-center text-xs text-gray-500">
            Original music. Your language. Your creativity.
          </p>
        </div>
      </section>

      <section id="about" className="mx-auto mb-16 mt-14 max-w-3xl">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#15111f] p-5">
            <AudioWaveform className="mb-4 h-6 w-6 text-purple-300" />
            <h4 className="font-semibold">Original Music</h4>
            <p className="mt-2 text-xs leading-6 text-gray-500">
              Create new melodies from your imagination.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#15111f] p-5">
            <Headphones className="mb-4 h-6 w-6 text-purple-300" />
            <h4 className="font-semibold">Your Sound</h4>
            <p className="mt-2 text-xs leading-6 text-gray-500">
              Explore different vocals, moods and genres.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#15111f] p-5">
            <Play className="mb-4 h-6 w-6 text-purple-300" />
            <h4 className="font-semibold">Listen & Create</h4>
            <p className="mt-2 text-xs leading-6 text-gray-500">
              Build your own music collection.
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-xs text-gray-600">
        © 2026 AsMuAI. Made with creativity and a love for music.
      </footer>
    </main>
  );
}

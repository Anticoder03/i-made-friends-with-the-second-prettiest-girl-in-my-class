import { useEffect, useRef, useState } from 'react'
import { Headphones, Music2, Pause, Play, Volume2, VolumeX } from 'lucide-react'
import { formatTime } from '../lib/format'
import SectionHeading from './SectionHeading'
import Reveal from './Reveal'

const bars = [0.62, 1, 0.46, 0.82, 0.55, 0.9, 0.4]

function rangeStyle(percent) {
  return {
    background: `linear-gradient(to right, #D98F9B ${percent}%, rgba(245,235,221,0.18) ${percent}%)`,
  }
}

export default function Atmosphere() {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [current, setCurrent] = useState(0)
  const [duration, setDuration] = useState(150)
  const [volume, setVolume] = useState(0.65)
  const [muted, setMuted] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return undefined
    const onLoaded = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) setDuration(audio.duration)
    }
    const onTime = () => setCurrent(audio.currentTime)
    const onPlay = () => setPlaying(true)
    const onPause = () => setPlaying(false)
    const onError = () => {
      setError('The ambient track could not be loaded.')
      setPlaying(false)
    }
    audio.addEventListener('loadedmetadata', onLoaded)
    audio.addEventListener('durationchange', onLoaded)
    audio.addEventListener('timeupdate', onTime)
    audio.addEventListener('play', onPlay)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('error', onError)
    return () => {
      audio.removeEventListener('loadedmetadata', onLoaded)
      audio.removeEventListener('durationchange', onLoaded)
      audio.removeEventListener('timeupdate', onTime)
      audio.removeEventListener('play', onPlay)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('error', onError)
    }
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.volume = volume
    audio.muted = muted
  }, [volume, muted])

  const togglePlay = async () => {
    const audio = audioRef.current
    if (!audio || error) return
    try {
      if (audio.paused) {
        await audio.play()
      } else {
        audio.pause()
      }
    } catch {
      setError('Playback was blocked by the browser. Press play again to start the track.')
    }
  }

  const seek = (event) => {
    const audio = audioRef.current
    if (!audio) return
    const next = Number(event.target.value)
    audio.currentTime = next
    setCurrent(next)
  }

  const changeVolume = (event) => {
    const next = Number(event.target.value)
    setVolume(next)
    if (next > 0) setMuted(false)
  }

  const toggleMute = () => setMuted((value) => !value)

  const progress = duration > 0 ? Math.min(100, (current / duration) * 100) : 0
  const volumePercent = muted ? 0 : Math.round(volume * 100)

  return (
    <section
      id="atmosphere"
      className="relative scroll-mt-24 overflow-hidden bg-midnight py-20 text-cream sm:py-24 lg:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_22%_28%,rgba(169,185,203,0.12),transparent_34%),radial-gradient(circle_at_78%_72%,rgba(217,143,155,0.14),transparent_36%)]" />
      <div className="grain-overlay" />
      <div className="pointer-events-none absolute -left-10 bottom-10 font-jp text-[11rem] leading-none text-cream/[0.025]">
        音
      </div>

      <div className="container-x relative z-10 grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-5">
          <SectionHeading
            eyebrow="Music & atmosphere · 音"
            title={
              <>
                A room tone for <span className="italic text-umi-200">two.</span>
              </>
            }
            description="An original ambient loop made for this reading room. No anime music is used. Put on headphones, dim the lights, and stay a while."
            tone="dark"
          />

          <Reveal delay={0.18}>
            <div className="mt-8 flex flex-wrap gap-2">
              {['Original ambient loop', '2:30', 'No anime music', 'Headphones recommended'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-cream/15 bg-cream/[0.04] px-3 py-1.5 text-[8px] font-semibold uppercase tracking-[0.16em] text-cream/50"
                >
                  {tag}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-9 flex items-start gap-4 rounded-2xl border border-cream/10 bg-cream/[0.04] p-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-umi/25 bg-umi/10 text-umi-200">
                <Headphones size={16} />
              </span>
              <div>
                <p className="text-xs font-semibold text-cream/80">A note on the sound</p>
                <p className="mt-1.5 text-[11px] leading-relaxed text-cream/45">
                  This piece was composed and synthesized specifically for this fan project. It is
                  not from the anime, the films, or the official soundtrack.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          <Reveal delay={0.12} y={34}>
            <div className="relative mx-auto max-w-xl">
              <div className="pointer-events-none absolute -inset-8 rounded-full bg-umi/10 blur-3xl" />
              <div className="pointer-events-none absolute -inset-3 rounded-[2.2rem] border border-cream/10" />

              <div className="relative overflow-hidden rounded-[1.8rem] border border-cream/15 bg-cream/[0.06] p-4 shadow-[0_50px_120px_-50px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:p-6">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                  <div className="relative mx-auto h-40 w-40 shrink-0 sm:mx-0 sm:h-44 sm:w-44">
                    <div className="absolute -inset-3 rounded-full border border-cream/10" />
                    <div className="absolute -inset-6 rounded-full border border-cream/[0.06]" />
                    <div className="absolute inset-0 overflow-hidden rounded-2xl border border-cream/20 bg-midnight">
                      <img
                        src="/art/umi-square.webp"
                        alt="Umi Asanagi, album artwork for Room Tone for Two"
                        width="760"
                        height="760"
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-midnight/75 via-transparent to-transparent" />
                      <div className="absolute bottom-3 left-3 rounded-full border border-cream/25 bg-midnight/50 px-2.5 py-1 text-[7px] font-semibold uppercase tracking-[0.18em] text-cream/75 backdrop-blur-sm">
                        Original
                      </div>
                    </div>
                    <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-umi shadow-[0_0_16px_rgba(217,143,155,0.9)]" />
                  </div>

                  <div className="min-w-0 flex-1 text-center sm:text-left">
                    <div className="flex items-center justify-center gap-2 sm:justify-start">
                      <span className={`h-1.5 w-1.5 rounded-full ${playing ? 'animate-pulse bg-umi' : 'bg-cream/25'}`} />
                      <p className="text-[8px] font-semibold uppercase tracking-[0.24em] text-umi-200">
                        {playing ? 'Now playing' : 'Ready when you are'}
                      </p>
                    </div>
                    <h3 className="mt-2 font-display text-[clamp(1.6rem,3vw,2.2rem)] leading-tight text-cream">
                      Room Tone for Two
                    </h3>
                    <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-cream/35">
                      Midnight with Umi · original ambient
                    </p>

                    <div className="mt-4 flex items-end justify-center gap-1 sm:justify-start" aria-hidden="true">
                      {bars.map((height, index) => (
                        <span
                          key={index}
                          className="w-1 origin-bottom rounded-full bg-umi/70 animate-eq"
                          style={{
                            height: `${Math.round(height * 26)}px`,
                            animationDelay: `${index * 0.12}s`,
                            animationPlayState: playing ? 'running' : 'paused',
                            opacity: playing ? 1 : 0.4,
                          }}
                        />
                      ))}
                      <span className="ml-2 text-[9px] uppercase tracking-[0.18em] text-cream/30">
                        ambient
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={togglePlay}
                      disabled={Boolean(error)}
                      className="group grid h-12 w-12 shrink-0 place-items-center rounded-full bg-umi text-midnight transition hover:bg-sunset hover:text-cream disabled:cursor-not-allowed disabled:opacity-40"
                      aria-label={playing ? 'Pause ambient track' : 'Play ambient track'}
                    >
                      {playing ? (
                        <Pause size={18} fill="currentColor" />
                      ) : (
                        <Play size={18} fill="currentColor" className="ml-0.5" />
                      )}
                    </button>

                    <div className="min-w-0 flex-1">
                      <input
                        type="range"
                        min="0"
                        max={duration || 0}
                        step="0.1"
                        value={Math.min(current, duration || 0)}
                        onChange={seek}
                        className="range-umi w-full cursor-pointer"
                        style={rangeStyle(progress)}
                        aria-label="Ambient track progress"
                      />
                      <div className="mt-2 flex items-center justify-between text-[9px] tabular-nums text-cream/35">
                        <span>{formatTime(current)}</span>
                        <span>{formatTime(duration)}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-4 border-t border-cream/10 pt-4">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={toggleMute}
                        className="grid h-8 w-8 place-items-center rounded-full text-cream/55 transition hover:bg-cream/10 hover:text-cream"
                        aria-label={muted ? 'Unmute ambient track' : 'Mute ambient track'}
                      >
                        {muted || volume === 0 ? <VolumeX size={15} /> : <Volume2 size={15} />}
                      </button>
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.01"
                        value={muted ? 0 : volume}
                        onChange={changeVolume}
                        className="range-umi w-24 cursor-pointer"
                        style={rangeStyle(volumePercent)}
                        aria-label="Ambient track volume"
                      />
                    </div>
                    <p className="inline-flex items-center gap-1.5 text-[8px] font-semibold uppercase tracking-[0.18em] text-cream/25">
                      <Music2 size={11} />
                      Generated for this project
                    </p>
                  </div>

                  {error && (
                    <p className="mt-3 rounded-lg border border-umi/20 bg-umi/10 px-3 py-2 text-[10px] text-umi-200">
                      {error}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <audio ref={audioRef} src="/audio/room-tone.mp3" preload="metadata" loop />
    </section>
  )
}

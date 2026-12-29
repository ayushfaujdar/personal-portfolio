import { useEffect, useState } from 'react';
import { BGM_TRACKS, SFX_PRESETS } from '../data/siteData';
import { audioEngine } from '../lib/audioEngine';

export default function SoundPanel({
  open,
  soundOn,
  sfxMode,
  onSelectSfx,
  onToggleSound,
  onClose,
}) {
  const [trackIdx, setTrackIdx] = useState(0);
  const [likedIds, setLikedIds] = useState(() => new Set());
  const [progress, setProgress] = useState(18);
  const track = BGM_TRACKS[trackIdx];

  useEffect(() => {
    if (!soundOn) {
      audioEngine.stopAmbient();
      return undefined;
    }
    audioEngine.startAmbient(track.freq, track.bpm);
    const timer = window.setInterval(() => {
      setProgress((p) => (p >= 100 ? 0 : p + 1.2));
    }, 350);
    return () => {
      clearInterval(timer);
    };
  }, [soundOn, trackIdx, track.freq, track.bpm]);

  if (!open) return null;

  const isLiked = likedIds.has(track.id);
  const toggleLike = () => {
    audioEngine.playSfx(sfxMode);
    setLikedIds((prev) => {
      const next = new Set(prev);
      if (next.has(track.id)) next.delete(track.id);
      else next.add(track.id);
      return next;
    });
  };

  const stepTrack = (delta) => {
    audioEngine.playSfx(sfxMode);
    setProgress(0);
    setTrackIdx((i) => (i + delta + BGM_TRACKS.length) % BGM_TRACKS.length);
  };

  return (
    <aside className="sndp" aria-label="Sound and SFX controls">
      <div className="sndp-top">
        <div>
          <div style={{ fontSize: 11, opacity: 0.55, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Now Playing · 0{trackIdx + 1} / 0{BGM_TRACKS.length}
          </div>
          <div className="sndp-track">{track.title}</div>
        </div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <button
            type="button"
            aria-label={isLiked ? 'Unlike track' : 'Like track'}
            aria-pressed={isLiked}
            onClick={toggleLike}
            style={{ color: isLiked ? '#fb7185' : 'rgba(255,255,255,0.6)', fontSize: 16 }}
          >
            {isLiked ? '♥' : '♡'}
          </button>
          <button
            type="button"
            aria-label="Close sound panel"
            onClick={onClose}
            style={{ fontSize: 14, opacity: 0.65 }}
          >
            ✕
          </button>
        </div>
      </div>

      <div className="sndp-bar" aria-hidden="true">
        <i style={{ width: `${progress}%` }} />
      </div>

      <div className="sndp-controls">
        <div className="sndp-tr">
          <button type="button" className="sndp-btn" aria-label="Previous track" onClick={() => stepTrack(-1)}>
            ⏮
          </button>
          <button
            type="button"
            className="sndp-btn is-primary"
            aria-label={soundOn ? 'Pause' : 'Play'}
            onClick={onToggleSound}
          >
            {soundOn ? '❚❚' : '▶'}
          </button>
          <button type="button" className="sndp-btn" aria-label="Next track" onClick={() => stepTrack(1)}>
            ⏭
          </button>
        </div>
        <span style={{ fontSize: 12, opacity: 0.65 }}>{track.dur}</span>
      </div>

      <div>
        <div style={{ fontSize: 11, opacity: 0.58, marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
          Sound effects
        </div>
        <div className="sndp-sfx-grid" role="group" aria-label="Sound effects">
          {SFX_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              className="sndp-chip"
              aria-pressed={sfxMode === preset.id}
              onClick={() => {
                onSelectSfx(preset.id);
                audioEngine.sfxMode = preset.id;
                audioEngine.playSfx(preset.id);
              }}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}

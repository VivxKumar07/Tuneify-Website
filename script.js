document.addEventListener('DOMContentLoaded', () => {
  initHeroPlayer();
  initWaveform();
  initSurfaceTabs();
});

const SAMPLE_TRACKS = [
  {
    title: 'Satranga',
    artist: 'Arijit Singh · Animal',
    codec: 'OPUS · 160 KBPS',
    elapsed: '1:58',
    total: '4:31',
    progress: 44,
    art: 'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/6e/68/8a/6e688aab-08e5-98f0-fd9d-f2d79c16657b/8903431969415_cover.jpg/800x800bb.jpg'
  },
  {
    title: 'Blinding Lights',
    artist: 'The Weeknd · After Hours',
    codec: 'M4A · 256 KBPS',
    elapsed: '1:14',
    total: '3:20',
    progress: 37,
    art: 'https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/6f/bc/e6/6fbce6c4-c38c-72d8-4fd0-66cfff32f679/20UMGIM12176.rgb.jpg/800x800bb.jpg'
  },
  {
    title: 'Levitating',
    artist: 'Dua Lipa · Future Nostalgia',
    codec: 'OPUS · 160 KBPS',
    elapsed: '2:06',
    total: '3:23',
    progress: 62,
    art: 'https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/6c/11/d6/6c11d681-aa3a-d59e-4c2e-f77e181026ab/190295092665.jpg/800x800bb.jpg'
  }
];

let isPlaying = true;
let activeTrackIdx = 0;

function initHeroPlayer() {
  const playBtn = document.getElementById('heroPlayBtn');
  const statusLabel = document.getElementById('playerStatusLabel');
  const likeBtn = document.getElementById('heroLikeBtn');
  const prevBtn = document.getElementById('heroPrevBtn');
  const nextBtn = document.getElementById('heroNextBtn');
  const chips = document.querySelectorAll('.track-chip');

  const cover = document.getElementById('heroCoverArt');
  const title = document.getElementById('heroTrackName');
  const artist = document.getElementById('heroTrackArtist');
  const codec = document.getElementById('playerCodecLabel');
  const elapsed = document.getElementById('heroTimeElapsed');
  const total = document.getElementById('heroTimeTotal');
  const bar = document.getElementById('heroProgressBar');

  function selectTrack(idx) {
    activeTrackIdx = (idx + SAMPLE_TRACKS.length) % SAMPLE_TRACKS.length;
    const t = SAMPLE_TRACKS[activeTrackIdx];
    if (cover) {
      cover.style.opacity = '0.3';
      setTimeout(() => {
        cover.src = t.art;
        cover.alt = `${t.title} cover art`;
        cover.style.opacity = '1';
      }, 120);
    }
    if (title) title.textContent = t.title;
    if (artist) artist.textContent = t.artist;
    if (codec) codec.textContent = t.codec;
    if (elapsed) elapsed.textContent = t.elapsed;
    if (total) total.textContent = t.total;
    if (bar) bar.style.width = `${t.progress}%`;

    chips.forEach((chip, i) => chip.classList.toggle('active', i === activeTrackIdx));
  }

  if (playBtn) {
    playBtn.addEventListener('click', () => {
      isPlaying = !isPlaying;
      playBtn.innerHTML = isPlaying
        ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>'
        : '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg>';
      playBtn.setAttribute('aria-label', isPlaying ? 'Pause' : 'Play');
      if (statusLabel) statusLabel.textContent = isPlaying ? 'PLAYING' : 'PAUSED';
    });
  }

  if (likeBtn) {
    likeBtn.addEventListener('click', () => likeBtn.classList.toggle('liked'));
  }

  if (prevBtn) prevBtn.addEventListener('click', () => selectTrack(activeTrackIdx - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => selectTrack(activeTrackIdx + 1));

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const idx = Number(chip.dataset.track || 0);
      selectTrack(idx);
    });
  });
}

function initWaveform() {
  const canvas = document.getElementById('heroWaveformCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const count = 40;
  const bars = Array.from({ length: count }, () => ({
    h: 4 + Math.random() * 18,
    target: 4 + Math.random() * 20,
    speed: 0.06 + Math.random() * 0.07
  }));

  function frame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const barW = 3;
    const gap = (canvas.width - count * barW) / (count - 1);

    for (let i = 0; i < count; i++) {
      const b = bars[i];
      if (isPlaying) {
        b.h += (b.target - b.h) * b.speed;
        if (Math.abs(b.target - b.h) < 0.8) {
          b.target = 4 + Math.random() * (canvas.height - 8);
        }
      } else {
        b.h += (3 - b.h) * 0.12;
      }

      const x = i * (barW + gap);
      const y = (canvas.height - b.h) / 2;
      ctx.fillStyle = i < count * 0.44 ? 'rgba(198, 245, 61, 0.78)' : 'rgba(255, 255, 255, 0.16)';
      ctx.beginPath();
      ctx.roundRect(x, y, barW, Math.max(b.h, 2), 1.5);
      ctx.fill();
    }

    requestAnimationFrame(frame);
  }

  frame();
}

function initSurfaceTabs() {
  const tabs = document.querySelectorAll('.surface-tab');
  const views = document.querySelectorAll('.device-view');
  const kicker = document.getElementById('surfaceKicker');
  const title = document.getElementById('surfaceTitle');
  const desc = document.getElementById('surfaceDesc');
  const points = document.getElementById('surfacePoints');

  const content = {
    home: {
      kicker: 'HOME FEED',
      title: 'Rhythmic discovery without clutter.',
      desc: 'The home screen opens with your greeting, hero spotlight cards driven by real listening history, mood filter pills, recently played tracks, and 4-song mix stacks.',
      bullets: [
        'Hero spotlight tracks pulled from your recent history',
        'Mood and genre filter pills at the top of the feed',
        '4-track vertical stack columns mixed with square cards'
      ]
    },
    player: {
      kicker: 'NOW PLAYING',
      title: 'Audio, Video, and Flow in one sheet.',
      desc: 'Switch effortlessly between high-bitrate audio, full YouTube video playback, or vertical short-form Flow without leaving the player.',
      bullets: [
        'Swipe down anywhere on the player to collapse to the mini-dock',
        'Integrated download status, sleep timer, and audio EQ',
        'Reactive dark artwork backdrop that tracks the song'
      ]
    },
    lyrics: {
      kicker: 'SYNCED LYRICS',
      title: 'Word-for-word lyrics across providers.',
      desc: 'Pulls synchronized lines from LrcLib, KuGou, SimpMusic, and YouTube Music with automatic fallback and clean typography.',
      bullets: [
        'Swipe across the artwork to reveal synced lyrics',
        'Supports LrcLib, KuGou, BetterLyrics, and Paxsenix',
        'Smooth auto-scroll aligned to Media3 playback position'
      ]
    },
    together: {
      kicker: 'LISTEN TOGETHER',
      title: 'Shared sessions over WebSockets.',
      desc: 'Create an 8-character room or join a friend to synchronize tracks, queue changes, and playback state in real time.',
      bullets: [
        'Host approval controls for room privacy',
        'Participant queue suggestions & live listener badges',
        'Frosted dark glass UI matching the rest of Tuneify'
      ]
    }
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.surface;
      const item = content[key];
      if (!item) return;

      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('active', active);
        t.setAttribute('aria-selected', String(active));
      });

      views.forEach((v) => v.classList.toggle('active', v.id === `view-${key}`));

      if (kicker) kicker.textContent = item.kicker;
      if (title) title.textContent = item.title;
      if (desc) desc.textContent = item.desc;
      if (points) points.innerHTML = item.bullets.map((b) => `<li>${b}</li>`).join('');
    });
  });
}

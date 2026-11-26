// Tuneify Landing Page Interactions, Multi-Screen Phone Mockup & Audio Visualizer

document.addEventListener('DOMContentLoaded', () => {
  initWaveformVisualizer();
  initTabsAndScreens();
  initDynamicThemingShowcase();
  initHeroPlayerControls();
  initPhoneHomeInteractions();
  initSmoothScroll();
});

// 1. Live Canvas Waveform Animation with Pause/Play Support
let isPlaying = true;
let animationId = null;

function initWaveformVisualizer() {
  const canvas = document.getElementById('heroWaveformCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const barCount = 42;
  const bars = [];

  // Generate initial bar heights
  for (let i = 0; i < barCount; i++) {
    bars.push({
      height: 6 + Math.random() * 26,
      targetHeight: 6 + Math.random() * 26,
      speed: 0.05 + Math.random() * 0.08
    });
  }

  function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const width = canvas.width;
    const height = canvas.height;
    const barWidth = 4;
    const gap = (width - (barCount * barWidth)) / (barCount - 1);

    for (let i = 0; i < barCount; i++) {
      const bar = bars[i];
      if (isPlaying) {
        // Smoothly interpolate towards target
        bar.height += (bar.targetHeight - bar.height) * bar.speed;

        // When close to target, pick new random target
        if (Math.abs(bar.targetHeight - bar.height) < 1) {
          bar.targetHeight = 4 + Math.random() * (height - 8);
        }
      } else {
        // Settle down to minimal line when paused
        bar.height += (4 - bar.height) * 0.1;
      }

      const x = i * (barWidth + gap);
      const y = (height - bar.height) / 2;

      // Create gradient for each bar
      const grad = ctx.createLinearGradient(0, y, 0, y + bar.height);
      grad.addColorStop(0, '#C6F53D');
      grad.addColorStop(1, '#277D43');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.roundRect(x, y, barWidth, Math.max(bar.height, 2), 2);
      ctx.fill();
    }

    animationId = requestAnimationFrame(render);
  }

  render();
}

// 2. Experience Tabs & Synchronized Phone Screen Switching
function initTabsAndScreens() {
  const tabs = document.querySelectorAll('.tab-btn');
  const tabData = {
    home: {
      screenId: "screen-home",
      title: "Material Expressive Rhythms",
      desc: "From the auto-advancing tilted pill hero spotlight to 4-track stack columns and community playlists, the Home feed breaks free of monotonous card grids to deliver YouTube Music's layout variety wrapped in lush emerald glass.",
      features: [
        "✨ Auto-rotating Hero Spotlight with subtle dynamic tilt",
        "🎵 4-Song Column Grid Carousels for rapid browsing",
        "🎛️ Speed Dial compact tiles for instant recall",
        "📦 Rich Featured Playlists with embedded track previews"
      ]
    },
    player: {
      screenId: "screen-player",
      title: "Organic Stadium Media Player",
      desc: "An asymmetrical organic stadium artwork container provides a tactile physical canvas for your album art, surrounded by ambient radial aura reflections and responsive dynamic controls.",
      features: [
        "🌿 Asymmetric stadium artwork container with corner curvature",
        "⚡ Integrated download button with live progress ring",
        "🎚️ Waveform player progress scrubber with customizable styles",
        "💎 Pure frosted glass action pills & controls"
      ]
    },
    dynamic: {
      screenId: "screen-dynamic",
      title: "Harmonic Dynamic Palette Extraction",
      desc: "Tuneify extracts dominant and vibrant harmonic color seeds directly from the current song's high-res artwork, dynamically morphing the entire app's canvas background, glow orbs, and bottom navigation pill.",
      features: [
        "🎨 Reactive whole-app canvas tinting across all screens",
        "🌌 Ambient radial multi-layer blur auras",
        "✨ Animated smooth color transitions between song tracks",
        "🔋 Hardware-accelerated GPU shaders with zero battery drain"
      ]
    },
    gestures: {
      screenId: "screen-gestures",
      title: "Tactile Swipe & Synchronized Lyrics",
      desc: "Effortless, natural gestures keep you focused on the music. Swipe right-to-left directly over the album cover to reveal word-for-word synced lyrics without having to hunt for tiny buttons.",
      features: [
        "👈 Swipe right-to-left on artwork to view synced lyrics",
        "👉 Swipe left-to-right to return instantly to album artwork",
        "🎤 Word-by-word synchronized scrolling lyrics",
        "📱 Zero interference with Android's system back navigation"
      ]
    }
  };

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const targetKey = tab.dataset.tab;
      const data = tabData[targetKey];
      if (!data) return;

      // Update text details on the left
      const titleEl = document.querySelector('.tab-text h3');
      const descEl = document.querySelector('.tab-text p');
      const listEl = document.querySelector('.feature-list');

      if (titleEl && descEl && listEl) {
        titleEl.textContent = data.title;
        descEl.textContent = data.desc;
        listEl.innerHTML = data.features.map(f => `<li>${f}</li>`).join('');
      }

      // Switch the active phone screen on the right
      const allScreens = document.querySelectorAll('.phone-screen');
      allScreens.forEach(s => s.classList.remove('active'));
      const activeScreen = document.getElementById(data.screenId);
      if (activeScreen) {
        activeScreen.classList.add('active');
      }
    });
  });
}

// 3. Interactive Dynamic Theming Color Extraction Showcase
function initDynamicThemingShowcase() {
  const swatchButtons = document.querySelectorAll('.btn-swatch');
  const cardGlow = document.getElementById('dynCardGlow');
  const themeImg = document.getElementById('dynThemeArt');
  const songTitle = document.getElementById('dynSongTitle');
  const artistTitle = document.getElementById('dynArtistTitle');

  const chipDominant = document.querySelector('.c-dominant');
  const chipVibrant = document.querySelector('.c-vibrant');
  const chipSurface = document.querySelector('.c-surface');
  const chipAccent = document.querySelector('.c-accent');

  const themeData = {
    arijit: {
      art: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/6e/68/8a/6e688aab-08e5-98f0-fd9d-f2d79c16657b/8903431969415_cover.jpg/800x800bb.jpg",
      song: "Satranga",
      artist: "Arijit Singh • Animal",
      glow: "radial-gradient(circle at 50% 30%, rgba(198, 245, 61, 0.4) 0%, rgba(7, 18, 12, 0.85) 80%)",
      palette: {
        dominant: "#1B432C",
        vibrant: "#C6F53D",
        surface: "#0D2216",
        accent: "#8BE628"
      }
    },
    weeknd: {
      art: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/6f/bc/e6/6fbce6c4-c38c-72d8-4fd0-66cfff32f679/20UMGIM12176.rgb.jpg/800x800bb.jpg",
      song: "Blinding Lights",
      artist: "The Weeknd • After Hours",
      glow: "radial-gradient(circle at 50% 30%, rgba(255, 51, 75, 0.45) 0%, rgba(24, 4, 8, 0.88) 80%)",
      palette: {
        dominant: "#540B0E",
        vibrant: "#FF334B",
        surface: "#1A0406",
        accent: "#E01E37"
      }
    },
    dua: {
      art: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/6c/11/d6/6c11d681-aa3a-d59e-4c2e-f77e181026ab/190295092665.jpg/800x800bb.jpg",
      song: "Levitating",
      artist: "Dua Lipa • Future Nostalgia",
      glow: "radial-gradient(circle at 50% 30%, rgba(157, 78, 221, 0.45) 0%, rgba(15, 5, 29, 0.88) 80%)",
      palette: {
        dominant: "#3A0CA3",
        vibrant: "#9D4EDD",
        surface: "#0F051D",
        accent: "#4CC9F0"
      }
    },
    diljit: {
      art: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/8a/89/e4/8a89e445-d2c6-f8ac-a828-27818b0c1afe/859749638209_cover.jpg/800x800bb.jpg",
      song: "Lover",
      artist: "Diljit Dosanjh • MoonChild",
      glow: "radial-gradient(circle at 50% 30%, rgba(243, 156, 18, 0.45) 0%, rgba(30, 16, 10, 0.88) 80%)",
      palette: {
        dominant: "#5E3023",
        vibrant: "#F39C12",
        surface: "#1E100A",
        accent: "#F1C40F"
      }
    }
  };

  swatchButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      swatchButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const themeKey = btn.dataset.theme;
      const t = themeData[themeKey];
      if (!t) return;

      if (themeImg) {
        themeImg.style.opacity = '0.4';
        setTimeout(() => {
          themeImg.src = t.art;
          themeImg.style.opacity = '1';
        }, 150);
      }

      if (songTitle) songTitle.textContent = t.song;
      if (artistTitle) artistTitle.textContent = t.artist;
      if (cardGlow) cardGlow.style.background = t.glow;

      if (chipDominant) chipDominant.style.backgroundColor = t.palette.dominant;
      if (chipVibrant) chipVibrant.style.backgroundColor = t.palette.vibrant;
      if (chipSurface) chipSurface.style.backgroundColor = t.palette.surface;
      if (chipAccent) chipAccent.style.backgroundColor = t.palette.accent;
    });
  });
}

// 4. Hero Player Card Interactive Controls (Play/Pause, Like, Scrubbing)
function initHeroPlayerControls() {
  const playBtn = document.querySelector('.btn-play-hero');
  const statusPill = document.querySelector('.pill-status');
  const soundWaves = document.querySelector('.sound-wave-mini');
  const likeBtn = document.querySelector('.btn-like-pill');

  if (playBtn) {
    playBtn.addEventListener('click', () => {
      isPlaying = !isPlaying;

      if (isPlaying) {
        playBtn.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="#0A1F0D"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>';
        playBtn.setAttribute('aria-label', 'Pause');
        if (statusPill) {
          statusPill.textContent = 'NOW PLAYING';
          statusPill.style.color = 'var(--accent-lime)';
        }
        if (soundWaves) soundWaves.style.opacity = '1';
      } else {
        playBtn.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="#0A1F0D"><polygon points="6 3 20 12 6 21 6 3"></polygon></svg>';
        playBtn.setAttribute('aria-label', 'Play');
        if (statusPill) {
          statusPill.textContent = 'PAUSED';
          statusPill.style.color = 'var(--text-tertiary)';
        }
        if (soundWaves) soundWaves.style.opacity = '0.3';
      }
    });
  }

  if (likeBtn) {
    likeBtn.addEventListener('click', () => {
      likeBtn.classList.toggle('active');
      const svg = likeBtn.querySelector('svg');
      if (svg) {
        if (likeBtn.classList.contains('active')) {
          svg.setAttribute('fill', '#C6F53D');
        } else {
          svg.setAttribute('fill', 'rgba(255, 255, 255, 0.4)');
        }
      }
    });
  }
}

// 5. Interactive Phone Screen Home Music Card Clicks
function initPhoneHomeInteractions() {
  const musicCards = document.querySelectorAll('.music-card-poster');
  const miniArt = document.querySelector('.mock-mini-player .mini-art');
  const miniTitle = document.querySelector('.mock-mini-player .mini-title');
  const miniArtist = document.querySelector('.mock-mini-player .mini-artist');

  musicCards.forEach(card => {
    card.addEventListener('click', () => {
      const img = card.querySelector('.music-poster-img');
      const track = card.querySelector('.poster-track-name');
      const artist = card.querySelector('.poster-artist-name');

      if (miniArt && img) miniArt.src = img.src;
      if (miniTitle && track) miniTitle.textContent = track.textContent;
      if (miniArtist && artist) miniArtist.textContent = artist.textContent;

      // Subtle pulse feedback
      const miniPlayer = document.querySelector('.mock-mini-player');
      if (miniPlayer) {
        miniPlayer.style.transform = 'scale(0.97)';
        setTimeout(() => {
          miniPlayer.style.transform = 'scale(1)';
        }, 150);
      }
    });
  });
}

// 6. Smooth scrolling for navigation anchors
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

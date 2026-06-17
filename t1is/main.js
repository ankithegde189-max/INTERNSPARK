/* ==========================================================================
   AURA UX CASE STUDY - LOGIC RUNTIME
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================================
  // STATE DEFINITION
  // ==========================================================================
  const appState = {
    currentScreen: 'splash',
    streak: 5,
    selectedMood: 'neutral',
    meditationPlaying: false,
    meditationTimeRemaining: 300, // 5 minutes in seconds
    meditationDuration: 300,
    breathingCycleInterval: null,
    timerInterval: null,
    breathCycleTime: 0, // seconds within the current cycle
    breathPhase: 'inhale', // inhale, hold, exhale
    hasCompletedSessionToday: false,
    selectedGraphDay: 'Sun'
  };

  // Audio track definitions
  const audioTracks = {
    'Breath Sync': {
      type: 'Mindfulness Sync',
      title: 'Breath Sync',
      subtitle: '5 Minute Breathing Rhythm',
      duration: 300
    },
    'Deep Sleep Soundscape': {
      type: 'Sleep Sync',
      title: 'Deep Sleep Soundscape',
      subtitle: 'Ambient noise & soft chords',
      duration: 1500 // 25 min
    },
    'Stress Release Therapy': {
      type: 'Stress Sync',
      title: 'Stress Release Therapy',
      subtitle: 'Guided physical decompression',
      duration: 720 // 12 min
    }
  };

  // ==========================================================================
  // DOM ELEMENT SELECTORS
  // ==========================================================================
  const screens = {
    splash: document.getElementById('screen-splash'),
    home: document.getElementById('screen-home'),
    player: document.getElementById('screen-player'),
    analytics: document.getElementById('screen-analytics'),
    profile: document.getElementById('screen-profile')
  };

  const pickerBtns = document.querySelectorAll('.screen-picker-btn');
  const navBtns = document.querySelectorAll('.nav-item-btn');
  const splashStartBtn = document.getElementById('splash-start-btn');
  const homeIndicatorBtn = document.getElementById('home-indicator-btn');
  const playerBackBtn = document.getElementById('player-back-btn');
  const recommendedCardBtn = document.getElementById('recommended-card-btn');
  const audioListItems = document.querySelectorAll('.audio-list-item');

  // Breathing elements
  const breatheCircle = document.getElementById('breathe-circle');
  const breatheCircleText = document.getElementById('breathe-circle-text');
  const breatheCircleTimer = document.getElementById('breathe-circle-timer');
  const audioPlayToggleBtn = document.getElementById('audio-play-toggle-btn');
  const playerProgressFill = document.getElementById('player-progress-fill');
  const playerTimeCurrent = document.getElementById('player-time-current');
  const playerTimeTotal = document.getElementById('player-time-total');
  const playerTitle = document.getElementById('now-playing-title');
  const playerSub = document.getElementById('now-playing-sub');
  const playerType = document.getElementById('now-playing-type');

  // Mood / Analytics elements
  const moodBtns = document.querySelectorAll('.mood-btn');
  const streakCounter = document.getElementById('streak-counter');
  const recommendedSessionTitle = document.getElementById('recommended-session-title');
  const recommendedSessionDesc = document.getElementById('recommended-session-desc');
  const chartPoints = document.querySelectorAll('.chart-point');
  const chartLinePath = document.getElementById('chart-line-path');
  const chartAreaPath = document.getElementById('chart-area-path');
  const analyticsCorrelationText = document.getElementById('analytics-correlation-text');

  // Wireframe toggle elements
  const btnToggleSketch = document.getElementById('btn-toggle-sketch');
  const btnToggleMidfi = document.getElementById('btn-toggle-midfi');
  const wfWorkspace = document.getElementById('wf-workspace');

  // Interactive Flow nodes
  const flowNodeGroups = document.querySelectorAll('.flow-node-group');
  const flowExplanationTitle = document.getElementById('flow-exp-title');
  const flowExplanationText = document.getElementById('flow-exp-text');

  // Print PDF button
  const downloadPdfBtn = document.getElementById('download-pdf-btn');

  // Reset button
  const resetBtn = document.getElementById('reset-prototype-btn');

  // Mobile Tabs
  const tabBtnStudy = document.getElementById('tab-btn-study');
  const tabBtnProto = document.getElementById('tab-btn-proto');
  const caseStudyView = document.getElementById('case-study-view');
  const prototypeView = document.getElementById('prototype-view');

  // ==========================================================================
  // NAVIGATION ROUTER
  // ==========================================================================
  function navigateTo(screenId) {
    if (!screens[screenId]) return;

    // Reset previous screen state changes if exiting player
    if (appState.currentScreen === 'player' && screenId !== 'player') {
      pauseMeditation();
    }

    appState.currentScreen = screenId;

    // Toggle active screen visibility
    Object.keys(screens).forEach(key => {
      if (key === screenId) {
        screens[key].classList.add('active');
      } else {
        screens[key].classList.remove('active');
      }
    });

    // Update Device control picker buttons
    pickerBtns.forEach(btn => {
      if (btn.getAttribute('data-screen') === screenId) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // Update active Bottom Nav items inside the phone
    navBtns.forEach(btn => {
      if (btn.getAttribute('data-nav') === screenId) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    // Highlight corresponding Flow node in case study
    highlightFlowNode(screenId);
  }

  // Bind screen pickers & nav buttons
  pickerBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      navigateTo(btn.getAttribute('data-screen'));
    });
  });

  navBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      navigateTo(btn.getAttribute('data-nav'));
    });
  });

  // Action links / Buttons
  splashStartBtn.addEventListener('click', () => navigateTo('home'));
  homeIndicatorBtn.addEventListener('click', () => navigateTo('home'));
  playerBackBtn.addEventListener('click', () => navigateTo('home'));
  
  recommendedCardBtn.addEventListener('click', () => {
    loadTrack('Breath Sync');
    navigateTo('player');
  });

  audioListItems.forEach(item => {
    item.addEventListener('click', () => {
      const trackName = item.getAttribute('data-goto-player');
      loadTrack(trackName);
      navigateTo('player');
    });
  });

  // ==========================================================================
  // AUDIO TRACK LOADER
  // ==========================================================================
  function loadTrack(trackName) {
    const track = audioTracks[trackName];
    if (!track) return;

    appState.meditationPlaying = false;
    appState.meditationDuration = track.duration;
    appState.meditationTimeRemaining = track.duration;

    playerTitle.textContent = track.title;
    playerSub.textContent = track.subtitle;
    playerType.textContent = track.type;
    
    updateTimerDisplay();
    audioPlayToggleBtn.textContent = '▶️';
  }

  function updateTimerDisplay() {
    const totalMin = Math.floor(appState.meditationDuration / 60);
    const totalSec = appState.meditationDuration % 60;
    playerTimeTotal.textContent = `${totalMin}:${totalSec.toString().padStart(2, '0')}`;

    const currentMin = Math.floor((appState.meditationDuration - appState.meditationTimeRemaining) / 60);
    const currentSec = (appState.meditationDuration - appState.meditationTimeRemaining) % 60;
    playerTimeCurrent.textContent = `${currentMin}:${currentSec.toString().padStart(2, '0')}`;

    const progressPercent = ((appState.meditationDuration - appState.meditationTimeRemaining) / appState.meditationDuration) * 100;
    playerProgressFill.style.width = `${progressPercent}%`;
  }

  // ==========================================================================
  // MEDITATION & BREATH SYNC TIMER ENGINE
  // ==========================================================================
  function startMeditation() {
    if (appState.meditationPlaying) return;
    appState.meditationPlaying = true;
    audioPlayToggleBtn.textContent = '⏸️';

    // Timer countdown
    appState.timerInterval = setInterval(() => {
      if (appState.meditationTimeRemaining > 0) {
        appState.meditationTimeRemaining--;
        updateTimerDisplay();
      } else {
        completeMeditation();
      }
    }, 1000);

    // Breathing phase cycle loop: Inhale (4s) -> Hold (2s) -> Exhale (4s)
    appState.breathCycleTime = 0;
    appState.breathPhase = 'inhale';
    triggerBreathAnimation();

    appState.breathingCycleInterval = setInterval(() => {
      appState.breathCycleTime++;
      
      let stepTime = 0;
      if (appState.breathPhase === 'inhale') {
        stepTime = 4 - appState.breathCycleTime;
        breatheCircleTimer.textContent = `${stepTime}s`;
        if (appState.breathCycleTime >= 4) {
          appState.breathPhase = 'hold';
          appState.breathCycleTime = 0;
          triggerBreathAnimation();
        }
      } else if (appState.breathPhase === 'hold') {
        stepTime = 2 - appState.breathCycleTime;
        breatheCircleTimer.textContent = `${stepTime}s`;
        if (appState.breathCycleTime >= 2) {
          appState.breathPhase = 'exhale';
          appState.breathCycleTime = 0;
          triggerBreathAnimation();
        }
      } else if (appState.breathPhase === 'exhale') {
        stepTime = 4 - appState.breathCycleTime;
        breatheCircleTimer.textContent = `${stepTime}s`;
        if (appState.breathCycleTime >= 4) {
          appState.breathPhase = 'inhale';
          appState.breathCycleTime = 0;
          triggerBreathAnimation();
        }
      }
    }, 1000);
  }

  function pauseMeditation() {
    appState.meditationPlaying = false;
    audioPlayToggleBtn.textContent = '▶️';
    clearInterval(appState.timerInterval);
    clearInterval(appState.breathingCycleInterval);
    
    // Stop pulsing animation visually
    breatheCircle.className = 'breathing-sphere';
    breatheCircleText.textContent = 'Paused';
    breatheCircleTimer.textContent = 'Ready';
  }

  function triggerBreathAnimation() {
    breatheCircle.className = 'breathing-sphere';

    if (appState.breathPhase === 'inhale') {
      breatheCircle.classList.add('state-inhale');
      breatheCircleText.textContent = 'Breathe In';
      breatheCircleTimer.textContent = '4s';
    } else if (appState.breathPhase === 'hold') {
      breatheCircle.classList.add('state-hold');
      breatheCircleText.textContent = 'Hold';
      breatheCircleTimer.textContent = '2s';
    } else if (appState.breathPhase === 'exhale') {
      breatheCircle.classList.add('state-exhale');
      breatheCircleText.textContent = 'Breathe Out';
      breatheCircleTimer.textContent = '4s';
    }
  }

  function completeMeditation() {
    pauseMeditation();
    
    // Trigger Success feedback
    alert('✨ Session Completed! You unlocked a daily streak increment.');
    
    if (!appState.hasCompletedSessionToday) {
      appState.streak++;
      streakCounter.textContent = `${appState.streak} Days`;
      appState.hasCompletedSessionToday = true;
      
      // Update graph Sunday node (Active) to Happy 
      updateGraphPointValue('Sun', 35); // Moves point higher (Happy)
    }

    navigateTo('analytics');
  }

  audioPlayToggleBtn.addEventListener('click', () => {
    if (appState.meditationPlaying) {
      pauseMeditation();
    } else {
      startMeditation();
    }
  });

  // ==========================================================================
  // MOOD LOGGER WIDGET
  // ==========================================================================
  moodBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      moodBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const mood = btn.getAttribute('data-mood');
      appState.selectedMood = mood;
      
      updateMoodRecommendation(mood);
    });
  });

  function updateMoodRecommendation(mood) {
    const responses = {
      sad: {
        title: 'Calming Breathing',
        desc: 'Sadness triggers chest tension. A 5-min Breath Sync helps balance your nervous system.',
        graphVal: 95 // Lower position on Y axis
      },
      tired: {
        title: 'Focus Re-sync',
        desc: 'Mental fatigue causes choice block. Tapping into a paced rhythm re-energizes brain cells.',
        graphVal: 80
      },
      neutral: {
        title: 'Centered Presence',
        desc: 'A baseline moment of stillness. Practice a quick breath cycle to reinforce equilibrium.',
        graphVal: 65
      },
      good: {
        title: 'Elevate Heart Rate',
        desc: 'Harness this positive energy. Try a quick guided session or write down 3 grateful things.',
        graphVal: 45
      },
      happy: {
        title: 'Pure Radiance',
        desc: 'High positive focus. A perfect time to share energy with others or journal your accomplishments.',
        graphVal: 25 // Highest position on Y axis (lower coordinates represent higher nodes)
      }
    };

    const details = responses[mood];
    if (details) {
      recommendedSessionTitle.textContent = details.title;
      recommendedSessionDesc.textContent = details.desc;
      
      // Update graph coordinates dynamically for Sunday (today)
      updateGraphPointValue('Sun', details.graphVal);
    }
  }

  // ==========================================================================
  // DYNAMIC MOOD LINE GRAPH (SVG updates)
  // ==========================================================================
  function updateGraphPointValue(day, yValue) {
    // Mon: 20, Tue: 55, Wed: 90, Thu: 125, Fri: 160, Sat: 195, Sun: 230
    const point = Array.from(chartPoints).find(pt => pt.getAttribute('data-day') === day);
    if (point) {
      point.setAttribute('cy', yValue);
      recalculateGraphPath();
    }
  }

  function recalculateGraphPath() {
    // Generate curved line connecting all point elements
    const points = Array.from(chartPoints).map(pt => ({
      x: parseFloat(pt.getAttribute('cx')),
      y: parseFloat(pt.getAttribute('cy'))
    }));

    // Generate path using simplified cubic curves (Q/T shorthand SVG layout)
    let pathD = `M ${points[0].x} ${points[0].y}`;
    let fillD = `M ${points[0].x} ${points[0].y}`;

    // Generate Bezier layout points
    pathD += ` Q 55 ${points[1].y} 90 ${points[2].y} T 160 ${points[4].y} T 230 ${points[6].y}`;
    fillD += ` Q 55 ${points[1].y} 90 ${points[2].y} T 160 ${points[4].y} T 230 ${points[6].y}`;

    // Finish enclosing the fill area so the gradient renders underneath the line
    fillD += ` L 230 110 L 20 110 Z`;

    chartLinePath.setAttribute('d', pathD);
    chartAreaPath.setAttribute('d', fillD);
  }

  chartPoints.forEach(pt => {
    pt.addEventListener('click', () => {
      chartPoints.forEach(p => p.classList.remove('active-point'));
      pt.classList.add('active-point');
      
      const day = pt.getAttribute('data-day');
      const mood = pt.getAttribute('data-mood');
      appState.selectedGraphDay = day;

      const insights = {
        Mon: 'Mon: Anxiety levels peaked during work. Completed 1 meditation cycle to stabilize heart rate.',
        Tue: 'Tue: Sleep deprivation logged. Activity correlated with 25% energy dip in dashboard feedback.',
        Wed: 'Wed: Neutral focus day. Conducted breathing mid-day, tracking recovery metrics.',
        Thu: 'Thu: Stable metrics. User showed consistent stress-tolerance score on analytics scale.',
        Fri: 'Fri: Mood rose by 14% after completing Guided Walking Audio session in afternoon.',
        Sat: 'Sat: High social interactions, good score. No AI interventions needed today.',
        Sun: 'Sun: Highly present state. Completing today\'s mindfulness session unlocked Zen Master achievements.'
      };

      analyticsCorrelationText.innerHTML = `<strong>${day} Log Details:</strong> ${insights[day] || 'Stable trend analysis logged by AI Core.'}`;
    });
  });

  // ==========================================================================
  // CASE STUDY INTERACTIVE SVG USER FLOW DIAGRAM
  // ==========================================================================
  function highlightFlowNode(screenId) {
    flowNodeGroups.forEach(group => {
      const targetScreen = group.getAttribute('data-screen');
      const rect = group.querySelector('.svg-node');
      
      if (targetScreen === screenId) {
        rect.classList.add('active-node');
      } else {
        rect.classList.remove('active-node');
      }
    });
  }

  flowNodeGroups.forEach(group => {
    group.addEventListener('click', () => {
      const screenId = group.getAttribute('data-screen');
      navigateTo(screenId);

      const flowExplanations = {
        splash: {
          title: '1. Onboarding & Focus Intake',
          text: 'The onboarding screen serves to establish immediate visual comfort with calming space-dark gradients. It asks only for core priorities, seeding personalization instantly while avoiding entry forms.'
        },
        home: {
          title: '2. Home Dashboard Hub',
          text: 'The core control hub. Instead of catalog scrolling, it bubbles up a single primary call-to-action based on current mood inputs. In-depth statistics and secondary guides are stacked below.'
        },
        player: {
          title: '3. Breath Sync Player',
          text: 'Features a large, organic breathing sphere. CSS scaling and shadow expansions guide inhalation/exhalation pacing, minimizing visual noise so the user can focus on the session.'
        },
        analytics: {
          title: '4. Mood Trends Analytics',
          text: 'Visualizes qualitative mood states on a quantitative weekly SVG line graph. AI highlights state correlation insights to validate progress and encourage consistent practice.'
        },
        profile: {
          title: '5. Accomplishments & Gamification',
          text: 'Features streak records and unlocking levels. Gamification elements are styled with a sleek, premium design to reinforce mindfulness consistency without adding toxic performance pressure.'
        }
      };

      const info = flowExplanations[screenId];
      if (info) {
        flowExplanationTitle.textContent = info.title;
        flowExplanationText.textContent = info.text;
      }
    });
  });

  // ==========================================================================
  // WIREFRAME SKETCH VS MID-FI TOGGLE
  // ==========================================================================
  btnToggleSketch.addEventListener('click', () => {
    btnToggleSketch.classList.add('active');
    btnToggleSketch.setAttribute('aria-selected', 'true');
    btnToggleMidfi.classList.remove('active');
    btnToggleMidfi.setAttribute('aria-selected', 'false');
    wfWorkspace.className = 'wireframe-canvas mode-sketch';
  });

  btnToggleMidfi.addEventListener('click', () => {
    btnToggleMidfi.classList.add('active');
    btnToggleMidfi.setAttribute('aria-selected', 'true');
    btnToggleSketch.classList.remove('active');
    btnToggleSketch.setAttribute('aria-selected', 'false');
    wfWorkspace.className = 'wireframe-canvas mode-midfi';
  });

  // ==========================================================================
  // MOBILE SCREEN TOGGLE (Case Study vs Prototype View)
  // ==========================================================================
  tabBtnStudy.addEventListener('click', () => {
    tabBtnStudy.classList.add('active');
    tabBtnProto.classList.remove('active');
    caseStudyView.style.display = 'block';
    prototypeView.style.display = 'none';
  });

  tabBtnProto.addEventListener('click', () => {
    tabBtnProto.classList.add('active');
    tabBtnStudy.classList.remove('active');
    caseStudyView.style.display = 'none';
    prototypeView.style.display = 'flex';
  });

  // Reset display handling on window resize (prevent mobile tabs from hiding view on desktop)
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024) {
      caseStudyView.style.display = 'block';
      prototypeView.style.display = 'flex';
    } else {
      if (tabBtnStudy.classList.contains('active')) {
        caseStudyView.style.display = 'block';
        prototypeView.style.display = 'none';
      } else {
        caseStudyView.style.display = 'none';
        prototypeView.style.display = 'flex';
      }
    }
  });

  // Initial call triggers correct view on mobile load
  if (window.innerWidth < 1024) {
    caseStudyView.style.display = 'block';
    prototypeView.style.display = 'none';
  }

  // ==========================================================================
  // PRINT ACTION TRIGGER
  // ==========================================================================
  downloadPdfBtn.addEventListener('click', () => {
    window.print();
  });

  // ==========================================================================
  // RESET ACTIONS
  // ==========================================================================
  resetBtn.addEventListener('click', () => {
    if (confirm('Reset prototype state to default defaults?')) {
      pauseMeditation();
      appState.streak = 5;
      appState.selectedMood = 'neutral';
      appState.meditationTimeRemaining = 300;
      appState.hasCompletedSessionToday = false;
      
      streakCounter.textContent = '5 Days';
      
      moodBtns.forEach(b => {
        if (b.getAttribute('data-mood') === 'neutral') b.classList.add('active');
        else b.classList.remove('active');
      });

      updateMoodRecommendation('neutral');
      updateGraphPointValue('Sun', 65); // Sun reset to Neutral
      loadTrack('Breath Sync');
      navigateTo('splash');
    }
  });

});

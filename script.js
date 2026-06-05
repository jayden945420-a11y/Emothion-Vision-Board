// 2026 Sensible Vision Board Controller

// Predefined Curated High-Definition Warm Unsplash Presets
const PREDEFINED_IMAGES = [
  {
    id: 'growth',
    url: 'https://images.unsplash.com/photo-1516979187457-637abb4f9353?q=80&w=800&auto=format&fit=crop',
    label: '따뜻한 책방',
    description: '배움과 내적인 성장, 지혜를 쌓아가는 따뜻한 서가'
  },
  {
    id: 'health',
    url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop',
    label: '아침 요가',
    description: '빛을 머금은 방, 건강한 몸과 마음의 조화'
  },
  {
    id: 'travel',
    url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop',
    label: '고요한 바다',
    description: '시야를 넓히고 새로운 세상을 향해 나아가는 여행'
  },
  {
    id: 'habits',
    url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800&auto=format&fit=crop',
    label: '오후의 커피 정원',
    description: '소소한 일상에서 찾는 여유와 아늑한 일상의 루틴'
  },
  {
    id: 'peace',
    url: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?q=80&w=800&auto=format&fit=crop',
    label: '피톤치드 숲길',
    description: '마음의 평온함과 자유로운 사색을 즐길 수 있는 자연길'
  },
  {
    id: 'cozy-room',
    url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800&auto=format&fit=crop',
    label: '햇살 비치는 방',
    description: '소유하기보다 채워지는 나만의 온전한 안식처'
  },
  {
    id: 'sea',
    url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=800&auto=format&fit=crop',
    label: '아침 안개 언덕',
    description: '아름다운 도전을 시작하는 상쾌하고 높은 이상향'
  },
  {
    id: 'workspace',
    url: 'https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?q=80&w=800&auto=format&fit=crop',
    label: '미래의 영감 공간',
    description: '스스로의 가능성을 증명하고 꿈을 디자인하는 작업실'
  }
];

// Baseline Default Config
const DEFAULT_SETTINGS = {
  title: "2026년, 내가 꿈꾸는 온전한 미래",
  subtitle: "하루 한 번 가만히 들여다보며, 어제보다 조금 더 다정한 나를 맞이합니다."
};

const DEFAULT_CARDS = [
  {
    id: 'growth-1',
    title: "선명한 지성과 내재적 성장",
    description: "하루에 단 20분이라도 무조건 나를 위한 깊은 독서와 사색을 즐깁니다. 가벼운 배움이 주는 순수한 평화와 단단한 마음의 깊이를 조용히 채워나가겠습니다.",
    imageUrl: PREDEFINED_IMAGES[0].url,
    category: "자기계발 (GROWTH)",
    tags: ["독서와사색", "지적성장", "꾸준함"]
  },
  {
    id: 'health-2',
    title: "신체와 정신의 유기적 균형",
    description: "피로가 쌓이기 전에 따뜻한 차 한 잔과 아침에 마주하는 맑은 호흡 요가를 선물합니다. 내 몸의 한계에 귀 기울이며 항상 부드럽고 다정하게 가꾸겠습니다.",
    imageUrl: PREDEFINED_IMAGES[1].url,
    category: "건강/균형 (WELLNESS)",
    tags: ["아침요가", "정신건강", "수면루틴"]
  },
  {
    id: 'travel-3',
    title: "새로운 세상을 두드리는 모험",
    description: "익숙한 테두리를 비집고 나가 일 년에 한 번 이상 깊은 숨결의 자연길을 걸어봅니다. 바람 소리와 노을빛 아래서 기꺼이 낯설어질 수 있는 찬연한 용기를 가집니다.",
    imageUrl: PREDEFINED_IMAGES[4].url,
    category: "낭만여정 (ADVENTURE)",
    tags: ["자연사색", "혼자여행", "새로운관점"]
  },
  {
    id: 'workspace-4',
    title: "온도 높은 영감의 아지트",
    description: "나만의 고유한 색채와 소소한 취향이 가득 묻어있는 작업대에서 창의적 창작물을 완성합니다. 미루지 않고 깊게 집중하며, 즐겁게 표현하며 증명하는 매일.",
    imageUrl: PREDEFINED_IMAGES[7].url,
    category: "지적희열 (CREATIVE)",
    tags: ["작업실공간", "영감기록", "포트폴리오"]
  }
];

// Warm Korean Quotes for Affirmations
const WARM_QUOTES = [
  {
    text: "별을 노래하는 마음으로 모든 죽어가는 것들을 사랑해야지. 그리고 나한테 주어진 길을 걸어가야겠다.",
    author: "윤동주, <서시>"
  },
  {
    text: "길을 잃는다는 것은 곧 새로운 길을 발견하는 방법이다.",
    author: "헨리 데이비드 소로"
  },
  {
    text: "아름다운 꿈을 오랫동안 간직하는 사람은, 마침내 그 꿈을 닮아간다.",
    author: "프리드리히 니체"
  },
  {
    text: "성장은 무언가 더해가는 것이 아니라, 내 안의 가장 진실된 자신만을 온전히 남기고 비우는 과정이다.",
    author: "작자 미상"
  },
  {
    text: "삶은 정답을 찾는 시험이 아닌, 매 순간 온기 가득한 경험을 모으는 아름다운 여행길입니다.",
    author: "마음 다독이기"
  },
  {
    text: "조급해하지 않아도 괜찮습니다. 당신만의 계절은 반드시 가장 영롱한 모습으로 피어날 테니까요.",
    author: "소중한 나에게"
  },
  {
    text: "매일 조금씩 물을 주고 가꾸는 화분처럼, 지금의 사소한 노력들이 나의 찬란한 미래를 싹 틔웁니다.",
    author: "내면의 목소리"
  },
  {
    text: "마음이 깊어지는 유일한 방법은 가만히 멈춰 서서 지금 이 순간 흘러가는 바람소리에 귀 기울이는 것입니다.",
    author: "하루의 평화"
  }
];

// Active State
let currentSettings = { ...DEFAULT_SETTINGS };
let currentCards = [ ...DEFAULT_CARDS ];
let currentQuoteIndex = 0;

// Breathing Exercise States
let isBreathing = false;
let breathingCycleInterval = null;
let breathPhaseTimeout = null;

// Audio Drone States
let isSoundOn = false;
let audioCtx = null;
let masterGain = null;
let activeOscillators = [];

// Edit Modal State
let activeEditCardId = '';
let localEditSettings = {};
let localEditCards = [];

// Rotated paper physics emulation angles for layout visual rhythm
const rotationStyles = [
  'sm:rotate-[-1.5deg] hover:rotate-0',
  'sm:rotate-[1.2deg] hover:rotate-0',
  'sm:rotate-[-0.8deg] hover:rotate-0',
  'sm:rotate-[1.8deg] hover:rotate-0'
];

// Document Elements
const currentTimeDisplay = document.getElementById('currentTimeDisplay');
const heroMainTitle = document.getElementById('hero-main-title');
const heroMainSubtitle = document.getElementById('hero-main-subtitle');
const boardGridLayout = document.getElementById('board-grid-layout');

// Affirmations
const quoteLineText = document.getElementById('quote-line-text');
const quoteAuthor = document.getElementById('quote-author');
const btnNextQuote = document.getElementById('btn-next-quote');

// Breathing controls
const toggleBreatheBtn = document.getElementById('toggle-breathe-btn');
const breatheBtnText = document.getElementById('breathe-btn-text');
const breatheStateBullet = document.getElementById('breathe-state-bullet');
const toggleDroneBtn = document.getElementById('toggle-drone-btn');
const droneBtnText = document.getElementById('drone-btn-text');
const soundStateBullet = document.getElementById('sound-state-bullet');
const breathingBackCircle = document.getElementById('breathing-back-circle');
const breathingMainCircle = document.getElementById('breathing-main-circle');
const breathingSparkleIcon = document.getElementById('breathing-sparkle-icon');
const breathingTextInner = document.getElementById('breathing-text-inner');
const breathFloatPhase = document.getElementById('breath-float-phase');

// Triggers
const globalEditTrigger = document.getElementById('global-edit-trigger');
const globalResetTrigger = document.getElementById('global-reset-trigger');

// Custom Modal Elements
const editModalOverlay = document.getElementById('edit-modal-overlay');
const closeModalBtn = document.getElementById('close-modal-btn');
const cancelModalBtn = document.getElementById('cancel-modal-btn');
const saveModalBtn = document.getElementById('save-modal-btn');
const resetPresetsBtn = document.getElementById('reset-presets-btn');
const inputTitleText = document.getElementById('input-title-text');
const inputSubtitleText = document.getElementById('input-subtitle-text');
const cardsTabList = document.getElementById('cards-tab-list');
const inputCardTitle = document.getElementById('input-card-title');
const inputCardCat = document.getElementById('input-card-cat');
const inputCardTags = document.getElementById('input-card-tags');
const textareaCardDesc = document.getElementById('textarea-card-desc');
const inputCardUrl = document.getElementById('input-card-url');
const imagePresetsGrid = document.getElementById('image-presets-grid');

// Toast Notice Alert
const warmAmbientToast = document.getElementById('warm-ambient-toast');
const toastMessageText = document.getElementById('toast-message-text');

// 1. Initial Launch Setup
window.addEventListener('DOMContentLoaded', () => {
  loadData();
  startClock();
  renderBoard();
  initAffirmation();
  lucide.createIcons();
});

// Load persistent data from localStorage securely
function loadData() {
  const savedSettings = localStorage.getItem('vision_board_settings');
  const savedCards = localStorage.getItem('vision_board_cards');

  if (savedSettings) {
    try { currentSettings = JSON.parse(savedSettings); } catch (e) { currentSettings = { ...DEFAULT_SETTINGS }; }
  }
  if (savedCards) {
    try { currentCards = JSON.parse(savedCards); } catch (e) { currentCards = [ ...DEFAULT_CARDS ]; }
  }
}

// Save persistent data to localStorage
function saveToLocalStorage() {
  localStorage.setItem('vision_board_settings', JSON.stringify(currentSettings));
  localStorage.setItem('vision_board_cards', JSON.stringify(currentCards));
}

// Start visual ambient header Clock
function startClock() {
  const updateTime = () => {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    currentTimeDisplay.textContent = `오늘의 머무름 ${hours}:${minutes}`;
  };
  updateTime();
  setInterval(updateTime, 60000);
}

// Display Ambient Flash Notice Dialog
function showToast(message) {
  toastMessageText.textContent = message;
  warmAmbientToast.classList.remove('hidden');
  warmAmbientToast.classList.add('flex', 'animate-fade-in-slow');
  
  setTimeout(() => {
    warmAmbientToast.classList.add('hidden');
    warmAmbientToast.classList.remove('flex', 'animate-fade-in-slow');
  }, 4000);
}

// 2. Board Elements Generator (No compilation step)
function renderBoard() {
  // Update Big Titles
  heroMainTitle.textContent = currentSettings.title;
  heroMainSubtitle.textContent = currentSettings.subtitle;

  // Clear current grid items
  boardGridLayout.innerHTML = '';

  currentCards.forEach((card, idx) => {
    const rotation = rotationStyles[idx % rotationStyles.length];
    const tagsHtml = card.tags.map(tag => `
      <span class="text-[11px] text-stone-400 bg-stone-50/70 border border-stone-100 px-2 py-0.5 rounded">#${tag}</span>
    `).join('');

    const cardElement = document.createElement('div');
    cardElement.id = `dream-card-${card.id}`;
    cardElement.className = `group relative glass-panel rounded-2xl p-4 md:p-5 shadow-[0_12px_24px_rgba(142,126,110,0.12)] hover:shadow-[0_20px_32px_rgba(142,126,110,0.18)] transition-all duration-500 ease-out flex flex-col h-full cursor-pointer border border-stone-200/60 bg-white/60 ${rotation}`;
    
    cardElement.innerHTML = `
      <!-- Solid craft paper washi tape decoration -->
      <div class="absolute -top-3 left-[40%] right-[40%] h-6 bg-amber-100/40 backdrop-blur-[1px] border-b border-dashed border-amber-900/10 skew-x-3 shadow-sm transform origin-center z-10 pointer-events-none"></div>

      <!-- Card Image -->
      <div class="relative aspect-video sm:aspect-square w-full rounded-xl overflow-hidden bg-stone-100 shadow-inner group-hover:shadow-md transition-all duration-500">
        <img
          src="${card.imageUrl || 'https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=800&auto=format&fit=crop'}"
          alt="${card.title}"
          referrerpolicy="no-referrer"
          class="w-full h-full object-cover transition-transform duration-[6s] ease-out group-hover:scale-105"
        />
        <!-- Cozy warm emotional overlay -->
        <div class="absolute inset-0 bg-gradient-to-t from-stone-900/40 via-transparent to-stone-900/10 opacity-70 transition-opacity group-hover:opacity-65"></div>
        
        <!-- Category Sticker label -->
        <div class="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] uppercase tracking-wider font-semibold bg-white/90 backdrop-blur-sm text-amber-800 shadow-sm border border-orange-50 font-serif">
          <i data-lucide="flame" class="w-2.5 h-2.5 text-orange-500 fill-orange-500 animate-pulse"></i>
          <span>${card.category}</span>
        </div>

        <!-- Position corner count badge -->
        <div class="absolute bottom-3 right-3 text-white/90 font-hand text-lg pr-1">
          #${idx + 1}
        </div>
      </div>

      <!-- Word Resolution -->
      <div class="mt-5 flex flex-col flex-grow text-left">
        <div class="flex items-start justify-between gap-2">
          <h4 class="text-lg font-serif font-semibold text-stone-800 leading-snug group-hover:text-amber-800 transition-colors">
            ${card.title}
          </h4>
          <span class="text-stone-300 group-hover:text-amber-500 transition-all duration-300 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            <i data-lucide="arrow-up-right" class="w-4 h-4"></i>
          </span>
        </div>

        <p class="mt-2.5 text-sm leading-relaxed text-stone-600 font-serif font-light whitespace-pre-wrap flex-grow">
          "${card.description}"
        </p>

        <!-- Divider & tags list -->
        <div class="mt-4 pt-3.5 border-t border-stone-100 flex flex-wrap gap-1.5">
          ${tagsHtml}
        </div>
      </div>
    `;

    // Click on individual card triggers modification modal directly focused on that index
    cardElement.addEventListener('click', () => {
      openEditModal(card.id);
    });

    boardGridLayout.appendChild(cardElement);
  });

  // Re-instantiate icons correctly
  lucide.createIcons();
}

// 3. Affirmation Quotes Engine
function initAffirmation() {
  currentQuoteIndex = Math.floor(Math.random() * WARM_QUOTES.length);
  updateAffirmationView();

  btnNextQuote.addEventListener('click', () => {
    currentQuoteIndex = (currentQuoteIndex + 1) % WARM_QUOTES.length;
    updateAffirmationView();
  });
}

function updateAffirmationView() {
  const quote = WARM_QUOTES[currentQuoteIndex];
  quoteLineText.style.opacity = '0';
  
  setTimeout(() => {
    quoteLineText.innerHTML = `"${quote.text}"`;
    quoteAuthor.textContent = quote.author;
    quoteLineText.style.opacity = '1';
  }, 250);
}

// 4. Guided Breathing System (In, Hold, Out)
function handleBreathingExercise() {
  if (isBreathing) {
    // Turning Off
    isBreathing = false;
    clearInterval(breathingCycleInterval);
    clearTimeout(breathPhaseTimeout);
    
    // UI states reset to default
    breatheBtnText.textContent = "명상 호흡 연습";
    breatheStateBullet.className = "w-1.5 h-1.5 rounded-full bg-stone-400";
    toggleBreatheBtn.className = "px-3 py-1 text-xs rounded-lg font-medium transition-all text-left flex items-center gap-1 w-28 bg-stone-50 border border-stone-200 text-stone-600 hover:bg-stone-100 cursor-pointer";
    
    breathingBackCircle.className = "absolute rounded-full bg-orange-100/50 blur-[2px] transition-all duration-[4000ms] ease-in-out w-8 h-8 scale-100";
    breathingMainCircle.style.transform = "scale(1)";
    breathingMainCircle.className = "absolute flex items-center justify-center rounded-full cursor-pointer transition-all duration-[4000ms] shadow-inner bg-stone-100 border border-stone-200 w-[42px] h-[42px]";
    
    breathingSparkleIcon.classList.remove('hidden');
    breathingTextInner.classList.add('hidden');
    breathFloatPhase.classList.add('hidden');
  } else {
    // Turning On
    isBreathing = true;
    breatheBtnText.textContent = "가이드 정지";
    breatheStateBullet.className = "w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse";
    toggleBreatheBtn.className = "px-3 py-1 text-xs rounded-lg font-medium transition-all text-left flex items-center gap-1 w-28 bg-amber-100/70 border border-amber-200 text-amber-800 cursor-pointer";
    
    breathingSparkleIcon.classList.add('hidden');
    breathingTextInner.classList.remove('hidden');
    breathFloatPhase.classList.remove('hidden');

    runBreathingLoop();
  }
}

function runBreathingLoop() {
  const steps = () => {
    if (!isBreathing) return;

    // Phase 1: Inhale (4s)
    breathFloatPhase.textContent = "들이마시기(In)...";
    breathingBackCircle.className = "absolute rounded-full bg-orange-100/50 blur-[2px] transition-all duration-[4000ms] ease-in-out w-16 h-16 scale-140";
    breathingMainCircle.style.transform = "scale(1.4)";
    breathingMainCircle.className = "absolute flex items-center justify-center rounded-full cursor-pointer transition-all duration-[4000ms] shadow-inner bg-amber-100 border border-amber-200 w-[42px] h-[42px]";

    // Phase 2: Hold (2s)
    breathPhaseTimeout = setTimeout(() => {
      if (!isBreathing) return;
      breathFloatPhase.textContent = "머무르기(Hold)...";
      
      // Phase 3: Exhale (4s)
      breathPhaseTimeout = setTimeout(() => {
        if (!isBreathing) return;
        breathFloatPhase.textContent = "내쉬기(Out)...";
        breathingBackCircle.className = "absolute rounded-full bg-orange-100/50 blur-[2px] transition-all duration-[4000ms] ease-in-out w-8 h-8 scale-100";
        breathingMainCircle.style.transform = "scale(1)";
        breathingMainCircle.className = "absolute flex items-center justify-center rounded-full cursor-pointer transition-all duration-[4000ms] shadow-inner bg-amber-100 border border-amber-200 w-[42px] h-[42px]";
      }, 2000);
    }, 4000);
  };

  steps();
  breathingCycleInterval = setInterval(steps, 10000); // 4 + 2 + 4 = 10s loop
}

toggleBreatheBtn.addEventListener('click', handleBreathingExercise);
breathingMainCircle.addEventListener('click', handleBreathingExercise);


// 5. Sound Synthesizer (Cozy harmonic drone using pure browser Web Audio API)
function handleAmbientAudio() {
  if (isSoundOn) {
    stopSoundSynth();
  } else {
    startSoundSynth();
  }
}

function startSoundSynth() {
  try {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    masterGain = audioCtx.createGain();
    
    // Slow initial volume fade in (1.5s ramp to prevent clicking audio glitches)
    masterGain.gain.setValueAtTime(0, audioCtx.currentTime);
    masterGain.gain.linearRampToValueAtTime(0.12, audioCtx.currentTime + 1.5);
    masterGain.connect(audioCtx.destination);

    // Warm chord frequencies (Dmajor / Amaj harmonics: A2, E3, A3, C#4)
    const activeFreqs = [110, 165, 220, 275];
    activeOscillators = activeFreqs.map(freq => {
      const osc = audioCtx.createOscillator();
      const oscGain = audioCtx.createGain();
      
      osc.type = 'triangle'; // Pure, soothing wave
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      
      oscGain.gain.setValueAtTime(0.04, audioCtx.currentTime);
      
      // Low Rate Low Frequency Oscillator (LFO) for deep space motion vibration
      const lfo = audioCtx.createOscillator();
      const lfoGain = audioCtx.createGain();
      lfo.frequency.value = 0.15 + Math.random() * 0.1;
      lfoGain.gain.value = 0.6 + Math.random() * 0.4;
      
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);
      
      osc.connect(oscGain);
      oscGain.connect(masterGain);
      
      osc.start();
      lfo.start();
      
      return { osc, lfo };
    });

    isSoundOn = true;
    droneBtnText.textContent = "앰비언트 끄기";
    soundStateBullet.className = "w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse";
    toggleDroneBtn.className = "px-3 py-1 text-xs rounded-lg font-medium transition-all text-left flex items-center gap-1 w-28 bg-orange-100/70 border border-orange-200 text-orange-800 cursor-pointer";
    
    showToast("🎶 우주의 편안한 앰비언트 소리가 재생되기 시작했습니다.");
  } catch(e) {
    console.error("Synthesizer startup failed:", e);
  }
}

function stopSoundSynth() {
  if (masterGain && audioCtx) {
    masterGain.gain.cancelScheduledValues(audioCtx.currentTime);
    masterGain.gain.setValueAtTime(masterGain.gain.value, audioCtx.currentTime);
    // Smooth volume fade out
    masterGain.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 0.8);
    
    setTimeout(() => {
      activeOscillators.forEach(item => {
        try {
          item.osc.stop();
          item.lfo.stop();
        } catch(e) {}
      });
      if (audioCtx) {
        audioCtx.close();
        audioCtx = null;
      }
      activeOscillators = [];
      masterGain = null;
    }, 900);
  }

  isSoundOn = false;
  droneBtnText.textContent = "동기부여 소리";
  soundStateBullet.className = "w-1.5 h-1.5 rounded-full bg-stone-400";
  toggleDroneBtn.className = "px-3 py-1 text-xs rounded-lg font-medium transition-all text-left flex items-center gap-1 w-28 bg-stone-50 border border-stone-200 text-stone-600 hover:bg-stone-100 cursor-pointer";
}

toggleDroneBtn.addEventListener('click', handleAmbientAudio);


// 6. Fully Operational Edit Modal
function openEditModal(preferredCardId) {
  // Setup cloned deep copies
  localEditSettings = { ...currentSettings };
  localEditCards = JSON.parse(JSON.stringify(currentCards));
  activeEditCardId = preferredCardId || currentCards[0].id;

  // Sync general board titles
  inputTitleText.value = localEditSettings.title || '';
  inputSubtitleText.value = localEditSettings.subtitle || '';

  // Draw Card Tab List & Predefined Images & editor fields
  renderModalTabs();
  renderModalImagePresets();
  syncModalFields();

  // Reveal Modal sheet
  editModalOverlay.classList.remove('hidden');
}

function closeEditModal() {
  editModalOverlay.classList.add('hidden');
}

function renderModalTabs() {
  cardsTabList.innerHTML = '';
  localEditCards.forEach((c, idx) => {
    const isActive = activeEditCardId === c.id;
    const tabBtn = document.createElement('button');
    tabBtn.className = `px-3 py-2 text-xs font-serif font-medium border-b-2 whitespace-nowrap transition-all transition-colors cursor-pointer ${
      isActive 
        ? 'border-amber-700 text-amber-800 font-semibold bg-amber-50/30' 
        : 'border-transparent text-stone-400 hover:text-stone-700'
    }`;
    tabBtn.innerHTML = `꿈 카드 ${idx + 1} (${c.title || '제목없음'})`;
    
    tabBtn.addEventListener('click', () => {
      activeEditCardId = c.id;
      // Re-draw Tabs & Field data values
      renderModalTabs();
      renderModalImagePresets();
      syncModalFields();
    });
    
    cardsTabList.appendChild(tabBtn);
  });
}

function syncModalFields() {
  const currentSelectedCard = localEditCards.find(c => c.id === activeEditCardId);
  if (!currentSelectedCard) return;

  // Fill in Inputs
  inputCardTitle.value = currentSelectedCard.title || '';
  inputCardCat.value = currentSelectedCard.category || '';
  inputCardTags.value = currentSelectedCard.tags.join(', ') || '';
  textareaCardDesc.value = currentSelectedCard.description || '';
  inputCardUrl.value = currentSelectedCard.imageUrl || '';
}

function renderModalImagePresets() {
  imagePresetsGrid.innerHTML = '';
  const currentSelectedCard = localEditCards.find(c => c.id === activeEditCardId);
  if (!currentSelectedCard) return;

  PREDEFINED_IMAGES.forEach(img => {
    const isSelected = currentSelectedCard.imageUrl === img.url;
    const presetItem = document.createElement('div');
    presetItem.className = `relative group h-20 rounded-lg overflow-hidden cursor-pointer border-2 transition-all ${
      isSelected ? 'border-amber-600 scale-[0.98]' : 'border-stone-100 hover:border-stone-300'
    }`;
    
    presetItem.innerHTML = `
      <img
        src="${img.url}"
        alt="${img.label}"
        referrerpolicy="no-referrer"
        class="w-full h-full object-cover"
      />
      <div class="absolute inset-0 bg-stone-900/40 flex items-end p-1.5">
        <span class="text-[9px] text-white font-medium line-clamp-1">${img.label}</span>
      </div>
      ${isSelected ? `
        <div class="absolute top-1 right-1 bg-amber-600 text-white rounded-full p-0.5 shadow-sm">
          <i data-lucide="check" class="w-3 h-3"></i>
        </div>
      ` : ''}
    `;

    presetItem.addEventListener('click', () => {
      currentSelectedCard.imageUrl = img.url;
      // Sync URL Input directly matching chose selection
      inputCardUrl.value = img.url;
      // Re-trigger presets highlight
      renderModalImagePresets();
    });

    imagePresetsGrid.appendChild(presetItem);
  });

  // Render newly added checkmark icons
  lucide.createIcons();
}

// 7. Modal Form Field Update Hooks
inputTitleText.addEventListener('input', (e) => {
  localEditSettings.title = e.target.value;
});

inputSubtitleText.addEventListener('input', (e) => {
  localEditSettings.subtitle = e.target.value;
});

// Sync Active Card input boxes backwards to states
[inputCardTitle, inputCardCat, inputCardTags, textareaCardDesc, inputCardUrl].forEach(inputEl => {
  inputEl.addEventListener('input', () => {
    const targetCard = localEditCards.find(c => c.id === activeEditCardId);
    if (!targetCard) return;

    if (inputEl === inputCardTitle) targetCard.title = inputCardTitle.value;
    else if (inputEl === inputCardCat) targetCard.category = inputCardCat.value;
    else if (inputEl === inputCardTags) {
      targetCard.tags = inputCardTags.value.split(',').map(tag => tag.trim()).filter(Boolean);
    }
    else if (inputEl === textareaCardDesc) targetCard.description = textareaCardDesc.value;
    else if (inputEl === inputCardUrl) {
      targetCard.imageUrl = inputCardUrl.value;
      // Trigger images presets glow calculation because custom URL might match preset URL
      renderModalImagePresets();
    }
  });
});

// Action buttons in edit modal
saveModalBtn.addEventListener('click', () => {
  currentSettings = { ...localEditSettings };
  currentCards = JSON.parse(JSON.stringify(localEditCards));
  
  saveToLocalStorage();
  renderBoard();
  closeEditModal();
  showToast("✨ 다짐의 주파수가 영면에 울려 퍼진 것 마냥, 온전히 저장되었습니다.");
});

// Early return cancel hooks
cancelModalBtn.addEventListener('click', closeEditModal);
closeModalBtn.addEventListener('click', closeEditModal);
editModalOverlay.addEventListener('click', (e) => {
  if (e.target === editModalOverlay) closeEditModal();
});

// Reveal Modal trigger hooks
globalEditTrigger.addEventListener('click', () => {
  openEditModal();
});

// Full visual reset cleanup
function resetBoardToBaseline() {
  if (window.confirm("정말로 최초의 보드 기본값으로 복구하시겠습니까?")) {
    currentSettings = { ...DEFAULT_SETTINGS };
    currentCards = JSON.parse(JSON.stringify(DEFAULT_CARDS));
    
    localStorage.removeItem('vision_board_settings');
    localStorage.removeItem('vision_board_cards');
    
    renderBoard();
    closeEditModal();
    showToast("🌿 초기 감성 상태로 무사히 정화되었습니다.");
  }
}

globalResetTrigger.addEventListener('click', resetBoardToBaseline);
resetPresetsBtn.addEventListener('click', resetBoardToBaseline);

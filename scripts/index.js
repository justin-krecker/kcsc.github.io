// Public Western Waveforms playlist snapshot. Each entry contains the video ID, duration in seconds, display credit, and performance date.
const performances = [
    ['dv7-umidlhM', 1613, "Westport Radio", '2026-11-21'],
    ['lp2ROBUjiKs', 1923, "The Delazers", '2026-11-21'],
    ['ZEhgDcOdi2g', 768, "Trace Dylan", '2026-11-21'],
    ['mJC9K4jxpng', 1558, "Gnozis", '2026-11-21'],
    ['BGsqjYOIjQA', 1430, "E_rglr", '2026-10-20'],
    ['voLytd8W4kY', 1542, "Falling Mountain", '2026-10-20'],
    ['VIMTMAN2518', 1526, "Wickeron", '2026-10-20'],
    ['hty16_JjVgk', 939, "Austin Williamson", '2026-10-20'],
    ['A_qKJj3_KOw', 989, "Andrew Sallee", '2026-09-15'],
    ['aPKPhQJ2sy8', 2057, "Since '93", '2026-09-15'],
    ['IcJF3Pb2DJ8', 1579, "Wrker_", '2026-09-15'],
    ['9qsOC7U95tw', 1687, "Gnozis", '2026-09-15'],
    ['cI8kB00UCdo', 1684, "Dusk Runner", '2026-08-18'],
    ['zMDgG11_imY', 1775, "Mark Ronning", '2026-08-18'],
    ['Y4UNAU6JtZc', 1143, "Magnetic Fish", '2026-08-18'],
    ['KOONWC0uXeQ', 1603, "Talkeetna", '2026-07-21'],
    ['hp62tLaxtL0', 1541, "Hautlle", '2026-07-21'],
    ['lpbwUhWlkj8', 1929, "Charlie Brut", '2026-07-21'],
    ['7CHpJVMI0X8', 2084, "BranDaniel", '2026-07-21'],
    ['aNDs8hCeYVE', 2226, "Bobcat Attack", '2026-06-16'],
    ['cLGbWFk3XIE', 1018, "Electrogong", '2026-06-16'],
    ['ffqMm36Sipo', 1471, "Fretless", '2026-06-16'],
    ['tgcLmUpDmWU', 1930, "JSillver", '2026-06-16'],
    ['GcY9udxCgWs', 1596, "Wizard Lips", '2026-05-19'],
    ['oLKxG5TxSPk', 1477, "Rocamr", '2026-05-19'],
    ['Qi7icFrVQfc', 1218, "Dandelion Lakewood", '2026-05-19'],
    ['tEB7wUtDLAE', 1683, "Iocene", '2026-04-21'],
    ['3_-KV_92Za0', 1104, "V. Vecker", '2026-04-21'],
    ['75oJnrI23Bg', 1869, "Les Izmore & The GOATS", '2026-04-21'],
    ['C99CFoADR2o', 1772, "Delta Nimbus", '2026-04-21'],
    ['hnjz_ZHkpSQ', 902, "Sell Counterfeit Coerce", '2026-03-17'],
    ['VoS6-t65ppA', 1449, "E_rglr", '2026-03-17'],
    ['g57QfDOpOlA', 1680, "Citizens of Earth", '2026-03-17'],
    ['xtje1iY0XFw', 1726, "Pink Promise", '2026-03-17'],
    ['Ye5_pkuUMVU', 1954, "Korgtron", '2026-02-20'],
    ['eOdkPRFi-XY', 2297, "Wrker_", '2026-02-20'],
    ['S2qDF99ZVek', 1882, "Gnozis", '2026-02-20'],
    ['gsks9RkFsMU', 1857, "Austin Williamson", '2026-02-20'],
    ['qdyeXvjiVTg', 1598, "Vector Collector feat. Deven, Kenna, and T.", '2026-01-29'],
    ['hs3YXf7OZno', 1514, "Jesus Flytrap", '2026-01-29'],
    ['OZS51s2wnXo', 1627, "An Esperluette", '2026-01-29'],
    ['wckfWTx1th4', 1870, "Blanket Swimming", '2026-01-29'],
    ['ZNn669g8Svw', 2109, "Hubey & MitchMakeBeat", '2025-12-16'],
    ['ArKg6Z81qWg', 1939, "Bobcat Attack", '2025-12-16'],
    ['IJ5xvpejIrc', 1067, "TrenchFloat", '2025-12-16'],
    ['-86rOUNGaKE', 1838, "Extrapedestrian", '2025-12-16'],
    ['JERcvhH7-lk', 2069, "Juliette Frost", '2025-11-18'],
    ['daZpU7JWaSM', 2005, "Mün", '2025-11-18'],
    ['NRj5Q7ddgq4', 1765, "Agrekulture x Altosclef", '2025-11-18'],
    ['lhDFZwUE9bQ', 1269, "Seth Andrew Davis", '2025-11-18'],
    ['ctdAMyzBNwM', 2307, "DJ Ester Diol", '2025-10-21'],
    ['bYR--nKH8yg', 1135, "Talkeetna", '2025-10-21'],
    ['StG6FjNeKlo', 2634, "Sifter: Rhizochrome & High Foodcourt", '2025-10-21'],
    ['PY8D1g5KFnA', 2039, "Hill Dwarf", '2025-10-21'],
    ['_l-rruI4J84', 1162, "DespairDecay", '2025-08-19'],
    ['wVrBLVvOR3Q', 1849, "Extrapedestrian", '2025-08-19'],
    ['ri6BQQYhOEc', 1566, "E_rglr", '2025-09-16'],
    ['GsZs2HjcUe0', 1468, "Vena Cova", '2025-09-16'],
    ['tjgQ7h1sim8', 1571, "Electrolytes!", '2025-09-16'],
    ['u_HlFABs44c', 1555, "Sell Counterfeit Coerce", '2025-09-16'],
    ['JLI_Aj_pSI4', 2463, "Wrker_", '2025-07-15'],
    ['FTzmJ5PZ5ow', 1480, "Dusk Runner", '2025-07-15'],
    ['5Y5_UU2ao6g', 1384, "Sell Counterfeit Coerce", '2025-07-15'],
    ['H1Kc1SSgj1w', 830, "Talkeetna", '2025-07-15'],
    ['OpZnYA8H9N4', 1442, "Canticle", '2025-05-20'],
    ['Ugnv7Mxp5lU', 1501, "Coz Vuton", '2025-05-20'],
    ['wHtH8haQE1s', 1916, "Hubey", '2025-05-20'],
    ['UhWL-cbYucc', 1343, "An Esperluette", '2025-05-20'],
    ['yJvTL6C5MP4', 2258, "Wrker_", '2025-05-16'],
    ['fSShUO48Nu4', 1489, "Alber", '2025-05-16'],
    ['iHNE2GiNfEA', 1688, "MitchMakeBeat", '2025-05-16'],
    ['gGJ3ZDvCbc0', 2048, "Zeitgeese", '2025-04-15'],
    ['pOzNGuvOhkQ', 1858, "Iocene", '2025-04-15'],
    ['UYcZ0hcI7AY', 1685, "HAUTLLE", '2025-04-15'],
    ['UkcTkjhrLA8', 1513, "rocamr", '2025-04-15'],
    ['1352MukUupY', 1803, "MitchMakeBeat", '2025-03-18'],
    ['jmNTR3jaXNo', 2046, "Bobcat Attack", '2025-03-18'],
    ['yIlhnpPBuKk', 2324, "Vector Collector", '2025-03-18'],
    ['ngbOgnGDoBU', 1423, "Wrker_", '2025-03-18'],
    ['VHHmV1NZI2I', 1807, "Novist", '2025-02-21'],
    ['-QWCKYJ5TP0', 1239, "Austin Williamson", '2025-02-21'],
    ['7TnDv8ElyXk', 1787, "Dusk Runner", '2025-02-21'],
    ['7IkiF7b3dXI', 2093, "Night Mode", '2025-02-21'],
    ['5Z_9k8Td3o4', 5258, "Western Waveforms", '2024-12-17'],
    ['ekLt4Eowx9Y', 7331, "Western Waveforms", '2024-11-19'],
    ['M7LIcxHlf_E', 1397, "TrenchFloat + Seab", '2025-01'],
    ['358EiTT_lG8', 1936, "John Wyss + Vena Cova", '2025-01'],
    ['Dt3mEDP9-L0', 849, "Willbe", '2025-01'],
    ['3amPqvdoDfE', 1333, "E_RGLR", '2025-01']
];

function pickPerformance(currentId) {
    const storageKey = 'kcsc-western-waveforms-history';
    let history = [];

    try {
        const saved = JSON.parse(localStorage.getItem(storageKey));
        if (Array.isArray(saved)) {
            history = [...new Set(saved.filter(id => performances.some(([videoId]) => id === videoId)))];
        }
    } catch {
        // Playback still works when browser storage is unavailable.
    }

    const lastPlayed = history.at(-1);
    let choices = performances.filter(([id]) => id !== currentId && !history.includes(id));
    if (!choices.length) {
        history = [];
        choices = performances.filter(([id]) => id !== (currentId ?? lastPlayed));
    }

    const pool = choices.length ? choices : performances;
    const performance = pool[Math.floor(Math.random() * pool.length)];

    try {
        localStorage.setItem(storageKey, JSON.stringify([...history, performance[0]]));
    } catch {
        // The next visit will choose from the full pool.
    }

    return performance;
}

const headingGlyphs = ['sun', 'globe', 'no-entry', 'snowflake'];
const trailingGlyph = headingGlyphs[Math.floor(Math.random() * headingGlyphs.length)];
document.querySelector('#meetups-heading .poster-glyph:last-child').src = `img/rader/${trailingGlyph}.svg`;

const screen = document.querySelector('#waveforms-screen');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
if ('IntersectionObserver' in window) {
    const credit = document.querySelector('.video-credit');
    const artistName = document.querySelector('#video-artist');
    const date = document.querySelector('#video-date');
    const dateValue = document.querySelector('#video-date-value');
    const creditLink = document.querySelector('#video-credit-link');
    const controls = document.querySelector('.video-controls');
    const soundButton = document.querySelector('#video-sound');
    const playButton = document.querySelector('#video-play');
    const poster = screen.querySelector('.poster');
    const fallback = screen.querySelector('.video-fallback');
    const fallbackStatus = fallback.querySelector('[role="status"]');
    const fallbackPlay = fallback.querySelector('button');
    const videoRow = controls.closest('.video-row');
    const waveform = videoRow.querySelector('.waveforms-stripe');
    const canvas = waveform.querySelector('canvas');
    const trace = canvas.getContext('2d');
    const traceColors = ['#3461ed', '#ef4c46', '#ffdc24', '#f4efe5', '#ffdc24', '#ef4c46', '#3461ed'];
    let player;
    let visible = false;
    let loading = false;
    let startPlayback;
    let playerSyncTimer;
    let waveformFrame;
    let selection = selectPerformance();

    function alignArtistColumn() {
        if (!matchMedia('(width > 54rem)').matches) return;
        credit.style.width = 'max-content';
        const creditWidth = credit.getBoundingClientRect().width;
        credit.style.removeProperty('width');
        const columnCount = Number(getComputedStyle(videoRow).getPropertyValue('--layout-columns'));
        const columnWidth = videoRow.getBoundingClientRect().width / columnCount;
        if (!(columnWidth > 0)) return;

        controls.style.width = 'max-content';
        const controlsSpan = Math.ceil(controls.getBoundingClientRect().width / columnWidth);
        controls.style.removeProperty('width');
        const controlsWidth = controlsSpan * columnWidth;
        const contentWidth = creditWidth + controlsWidth;
        const preferredSpans = [columnCount / 3, columnCount / 2, columnCount * 2 / 3];
        const columnSpan = preferredSpans.find(span => span * columnWidth >= contentWidth)
            ?? preferredSpans.at(-1);
        const artistWidth = Math.max(0, columnSpan - controlsSpan) * columnWidth;
        videoRow.style.setProperty('--artist-column', `${artistWidth}px`);
        videoRow.style.setProperty('--controls-column', `${controlsWidth}px`);
    }

    window.addEventListener('resize', alignArtistColumn);
    alignArtistColumn();
    poster.addEventListener('load', () => { poster.hidden = false; });
    poster.addEventListener('error', () => { poster.hidden = true; });
    showLoadingPoster(selection.videoId);
    updateCredit();
    setWaveformMotion('steady');
    if (motion.matches) showPlaybackFallback('Autoplay is paused for reduced motion.');

    function requestPlayback() {
        if (startPlayback) startPlayback(true);
        else player?.playVideo();
    }

    fallbackPlay.addEventListener('click', requestPlayback);
    playButton.addEventListener('click', () => {
        if (player?.getPlayerState() === YT.PlayerState.PLAYING) player.pauseVideo();
        else requestPlayback();
    });


    function showPlaybackFallback(message, canPlayInline = false) {
        const { videoId, startSeconds } = selection;
        fallback.querySelector('a').href = `https://www.youtube.com/watch?v=${videoId}&t=${startSeconds}s`;
        fallbackStatus.textContent = message;
        fallbackPlay.hidden = !canPlayInline;
        fallback.hidden = false;
    }

    function showLoadingPoster(videoId) {
        poster.hidden = true;
        poster.src = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
        screen.classList.remove('has-played', 'show-native-player');
        fallback.hidden = true;
    }

    function playRandomPerformance() {
        selection = selectPerformance(selection.videoId);
        startPlayback = undefined;
        updateCredit();
        const { videoId, startSeconds } = selection;
        showLoadingPoster(videoId);
        setWaveformMotion('steady');
        player.loadVideoById({ videoId, startSeconds });
    }

    controls.querySelector('[data-random-video]').addEventListener('click', playRandomPerformance);

    soundButton.addEventListener('click', () => {
        const muted = player.isMuted();
        if (muted) player.unMute();
        else player.mute();
        syncPlayerControls(player, !muted);
    });

    function syncPlayerControls(target, muted = target.isMuted(), state = target.getPlayerState()) {
        const playing = state === YT.PlayerState.PLAYING;
        playButton.setAttribute('aria-label', playing ? 'Pause video' : 'Play video');
        soundButton.setAttribute('aria-label', muted ? 'Unmute' : 'Mute');
        const showFrequencyTraces = trace && !muted && playing;
        setWaveformMotion(showFrequencyTraces ? 'pulse' : 'steady');
    }

    function setWaveformMotion(mode) {
        waveform.dataset.motion = mode;
        if (mode === 'pulse' && !motion.matches && !waveformFrame) {
            waveformFrame = requestAnimationFrame(drawWaveform);
        }
    }

    function drawWaveform(timestamp) {
        waveformFrame = undefined;
        if (waveform.dataset.motion !== 'pulse' || motion.matches) return;

        const { clientWidth: width, clientHeight: height } = canvas;
        const density = Math.min(window.devicePixelRatio || 1, 2);
        const pixelWidth = Math.round(width * density);
        const pixelHeight = Math.round(height * density);
        if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
            canvas.width = pixelWidth;
            canvas.height = pixelHeight;
        }
        trace.setTransform(density, 0, 0, density, 0, 0);
        trace.clearRect(0, 0, width, height);
        trace.lineWidth = 1.6;
        const time = timestamp / 1000;
        const bandCount = Math.max(4, Math.min(28, Math.round(width / 26)));
        const levels = Array.from({ length: bandCount }, (_, index) => {
            const frequency = index / (bandCount - 1);
            const tempo = 1.8 + frequency * 4.8;
            const localEnergy = waveformNoise(time * tempo, index + 10);
            const sharedEnergy = waveformNoise(time * 2.2 + frequency * 3, 2);
            const energy = localEnergy * .8 + sharedEnergy * .2;
            return height * (.06 + .43 * energy ** 1.5) * (1 - .25 * frequency);
        });
        const points = [];

        for (let x = 0; x <= width + 2; x += 2) {
            const band = Math.min(1, x / Math.max(1, width)) * (bandCount - 1);
            const left = Math.min(bandCount - 2, Math.floor(band));
            const fraction = band - left;
            const blend = fraction * fraction * (3 - 2 * fraction);
            const level = levels[left] + (levels[left + 1] - levels[left]) * blend;
            const spread = Math.min(5, height * (.045 + .135 * level / Math.max(1, height)));
            const pinch = waveformNoise(time * 2.4 + band * .65, 42) ** 2;
            const spacing = Math.max(.75, spread * (1 - .78 * pinch));
            points.push([x, level, spacing]);
        }

        for (const [index, color] of traceColors.entries()) {
            trace.beginPath();
            trace.strokeStyle = color;
            for (const [x, level, spacing] of points) {
                const y = height * .73 - level + (index - 3) * spacing;
                if (x === 0) trace.moveTo(x, y);
                else trace.lineTo(x, y);
            }
            trace.stroke();
        }
        waveformFrame = requestAnimationFrame(drawWaveform);
    }

    function waveformNoise(position, seed) {
        const sample = index => {
            let value = Math.imul(index ^ Math.imul(seed, 0x9e3779b1), 0x85ebca6b);
            value = Math.imul(value ^ (value >>> 13), 0xc2b2ae35);
            return ((value ^ (value >>> 16)) >>> 0) / 0xffffffff;
        };
        const index = Math.floor(position);
        const fraction = position - index;
        const blend = fraction * fraction * (3 - 2 * fraction);
        return sample(index) * (1 - blend) + sample(index + 1) * blend;
    }

    const observer = new IntersectionObserver(([entry]) => {
        visible = entry.intersectionRatio >= 0.5;
        if (visible && !loading && !motion.matches) {
            loading = true;
            loadPerformance();
        }
        if (visible) startPlayback?.();
    }, { threshold: 0.5 });
    observer.observe(screen);
    motion.addEventListener('change', () => {
        if (motion.matches) player?.pauseVideo?.();
    });
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) player?.pauseVideo?.();
        else startPlayback?.();
    });

    function selectPerformance(currentId) {
        const [videoId, duration, artist, performanceDate] = pickPerformance(currentId);
        const intro = duration > 45 ? 15 : 0;
        const end = duration > 45 ? duration - 30 : duration;
        const startSeconds = intro + Math.floor(Math.random() * (end - intro));
        return { videoId, startSeconds, artist, performanceDate };
    }

    function updateCredit() {
        const { videoId, startSeconds, artist, performanceDate } = selection;
        const watchUrl = new URL('https://www.youtube.com/watch');
        watchUrl.searchParams.set('v', videoId);
        watchUrl.searchParams.set('t', `${startSeconds}s`);
        creditLink.href = watchUrl.href;
        artistName.textContent = artist;
        date.removeAttribute('datetime');
        dateValue.textContent = '';
        if (performanceDate) {
            const month = performanceDate.slice(0, 7);
            date.dateTime = month;
            dateValue.textContent = new Intl.DateTimeFormat('en-US', {
                month: 'long',
                year: 'numeric',
                timeZone: 'UTC'
            }).format(new Date(month + '-01'));
        }
        credit.hidden = false;
        alignArtistColumn();
    }

    function loadPerformance() {
        const { videoId, startSeconds } = selection;
        const script = document.createElement('script');
        let playbackTimeout;
        const loadTimeout = setTimeout(() => {
            showPlaybackFallback('YouTube is taking longer than expected to load.');
        }, 8000);
        script.addEventListener('error', () => {
            clearTimeout(loadTimeout);
            showPlaybackFallback('The YouTube player could not load.');
        });

        window.onYouTubeIframeAPIReady = () => {
            const iframe = document.createElement('iframe');
            const parameters = new URLSearchParams({
                enablejsapi: '1',
                origin: location.origin,
                autoplay: visible && !motion.matches && !document.hidden ? '1' : '0',
                mute: '1',
                playsinline: '1',
                controls: '1',
                cc_load_policy: '0',
                start: String(startSeconds),
                rel: '0'
            });
            iframe.src = `https://www.youtube.com/embed/${videoId}?${parameters}`;
            iframe.title = 'Western Waveforms live performance';
            iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
            iframe.allowFullscreen = true;
            iframe.referrerPolicy = 'strict-origin-when-cross-origin';
            screen.append(iframe);
            player = new YT.Player(iframe, {
                events: {
                    onReady({ target }) {
                        clearTimeout(loadTimeout);
                        fallback.hidden = true;
                        target.mute();
                        controls.hidden = false;
                        syncPlayerControls(target, true);
                        clearInterval(playerSyncTimer);
                        // Native YouTube mute changes can occur without a playback-state event.
                        playerSyncTimer = setInterval(() => syncPlayerControls(target), 300);
                        alignArtistColumn();
                        startPlayback = (requested = false) => {
                            if (!requested && (!visible || motion.matches || document.hidden)) return;

                            startPlayback = undefined;
                            if (target.getPlayerState() !== YT.PlayerState.PLAYING) {
                                playbackTimeout = setTimeout(() => {
                                    showPlaybackFallback('Playback did not start automatically.', true);
                                }, 6000);
                                target.playVideo();
                            }
                        };
                        startPlayback();
                    },
                    onAutoplayBlocked() {
                        clearTimeout(playbackTimeout);
                        controls.hidden = false;
                        alignArtistColumn();
                        screen.classList.add('show-native-player');
                        showPlaybackFallback('Tap the video to play.');
                    },
                    onStateChange({ data, target }) {
                        syncPlayerControls(target, target.isMuted(), data);
                        if (data === YT.PlayerState.PLAYING) {
                            clearTimeout(playbackTimeout);
                            fallback.hidden = true;
                            screen.classList.add('has-played');
                        }
                        if (data === YT.PlayerState.ENDED) playRandomPerformance();
                    },
                    onError({ data }) {
                        clearInterval(playerSyncTimer);
                        setWaveformMotion('steady');
                        screen.classList.remove('show-native-player');
                        clearTimeout(loadTimeout);
                        clearTimeout(playbackTimeout);
                        showPlaybackFallback(`YouTube could not play this video (error ${data}).`);
                        controls.hidden = true;
                        alignArtistColumn();
                        startPlayback = undefined;
                        player?.destroy();
                        player = undefined;
                    }
                }
            });
        };

        script.src = 'https://www.youtube.com/iframe_api';
        script.async = true;
        document.head.append(script);
    }
}

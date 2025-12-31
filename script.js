// ===================================
// SPOTIFY WEB PLAYER CLONE - JAVASCRIPT
// Pure Vanilla JS with Audio API
// ===================================

// ===================================
// DATA - Playlists & Songs
// ===================================
const playlistsData = [
    {
        id: 1,
        title: "Today's Top Hits",
        subtitle: "Ed Sheeran is on top of the Hottest 50!",
        image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=300&h=300&fit=crop",
        creator: "Spotify",
        songs: [
            { id: 1, title: "Shape of You", artist: "Ed Sheeran", album: "÷ (Divide)", duration: "3:53", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", lyrics: "The club isn't the best place to find a lover\nSo the bar is where I go..." },
            { id: 2, title: "Blinding Lights", artist: "The Weeknd", album: "After Hours", duration: "3:20", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", lyrics: "I've been on my own for long enough\nMaybe you can show me how to love..." },
            { id: 3, title: "Levitating", artist: "Dua Lipa", album: "Future Nostalgia", duration: "3:23", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", lyrics: "If you wanna run away with me, I know a galaxy\nAnd I can take you for a ride..." },
            { id: 4, title: "Peaches", artist: "Justin Bieber", album: "Justice", duration: "3:18", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", lyrics: "I got my peaches out in Georgia (oh, yeah, shit)\nI get my weed from California..." },
            { id: 5, title: "Save Your Tears", artist: "The Weeknd", album: "After Hours", duration: "3:35", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3", lyrics: "I saw you dancing in a crowded room\nYou look so happy when I'm not with you..." }
        ]
    },
    {
        id: 2,
        title: "RapCaviar",
        subtitle: "New music from Lil Baby, Gunna and Lil Durk.",
        image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
        creator: "Spotify",
        songs: [
            { id: 6, title: "SICKO MODE", artist: "Travis Scott", album: "ASTROWORLD", duration: "5:12", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3", lyrics: "Sun is down, freezin' cold\nThat's how we already know winter's here..." },
            { id: 7, title: "God's Plan", artist: "Drake", album: "Scorpion", duration: "3:18", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3", lyrics: "I been movin' calm, don't start no trouble with me\nTryna keep it peaceful is a struggle for me..." },
            { id: 8, title: "HUMBLE.", artist: "Kendrick Lamar", album: "DAMN.", duration: "2:57", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3", lyrics: "Nobody pray for me\nIt been that day for me..." },
            { id: 9, title: "Rockstar", artist: "Post Malone", album: "beerbongs & bentleys", duration: "3:38", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3", lyrics: "I've been fuckin' hoes and poppin' pillies\nMan, I feel just like a rockstar..." }
        ]
    },
    {
        id: 3,
        title: "All Out 2010s",
        subtitle: "The biggest songs of the 2010s.",
        image: "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?w=300&h=300&fit=crop",
        creator: "Spotify",
        songs: [
            { id: 10, title: "Uptown Funk", artist: "Mark Ronson ft. Bruno Mars", album: "Uptown Special", duration: "4:30", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3", lyrics: "This hit, that ice cold\nMichelle Pfeiffer, that white gold..." },
            { id: 11, title: "Counting Stars", artist: "OneRepublic", album: "Native", duration: "4:17", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", lyrics: "Lately, I've been, I've been losing sleep\nDreaming about the things that we could be..." },
            { id: 12, title: "Radioactive", artist: "Imagine Dragons", album: "Night Visions", duration: "3:06", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", lyrics: "I'm waking up to ash and dust\nI wipe my brow and I sweat my rust..." }
        ]
    },
    {
        id: 4,
        title: "Rock Classics",
        subtitle: "Rock legends & epic songs that continue to inspire generations.",
        image: "https://images.unsplash.com/photo-1498038432885-c6f3f1b912ee?w=300&h=300&fit=crop",
        creator: "Spotify",
        songs: [
            { id: 13, title: "Bohemian Rhapsody", artist: "Queen", album: "A Night at the Opera", duration: "5:55", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", lyrics: "Is this the real life?\nIs this just fantasy?..." },
            { id: 14, title: "Stairway to Heaven", artist: "Led Zeppelin", album: "Led Zeppelin IV", duration: "8:02", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", lyrics: "There's a lady who's sure all that glitters is gold\nAnd she's buying a stairway to heaven..." },
            { id: 15, title: "Hotel California", artist: "Eagles", album: "Hotel California", duration: "6:30", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3", lyrics: "On a dark desert highway\nCool wind in my hair..." }
        ]
    },
    {
        id: 5,
        title: "Chill Hits",
        subtitle: "Kick back to the best new and recent chill hits.",
        image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop",
        creator: "Spotify",
        songs: [
            { id: 16, title: "Sunflower", artist: "Post Malone, Swae Lee", album: "Spider-Man: Into the Spider-Verse", duration: "2:38", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3", lyrics: "Ayy, ayy, ayy, ayy (ooh)\nOoh, ooh, ooh, ooh (ooh)..." },
            { id: 17, title: "Someone You Loved", artist: "Lewis Capaldi", album: "Divinely Uninspired", duration: "3:02", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3", lyrics: "I'm going under and this time I fear there's no one to save me\nThis all or nothing really got a way of driving me crazy..." },
            { id: 18, title: "Circles", artist: "Post Malone", album: "Hollywood's Bleeding", duration: "3:35", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3", lyrics: "We couldn't turn around 'til we were upside down\nI'll be the bad guy now, but no, I ain't too proud..." }
        ]
    },
    {
        id: 6,
        title: "Viva Latino",
        subtitle: "Today's top Latin hits, elevando nuestra música.",
        image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=300&h=300&fit=crop",
        creator: "Spotify",
        songs: [
            { id: 19, title: "Despacito", artist: "Luis Fonsi ft. Daddy Yankee", album: "Vida", duration: "3:47", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-9.mp3", lyrics: "Ay\nFonsi\nDY..." },
            { id: 20, title: "Bailando", artist: "Enrique Iglesias", album: "Sex and Love", duration: "4:03", audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-10.mp3", lyrics: "Yo te miro, se me corta la respiración\nCuando tú me miras se me sube el corazón..." }
        ]
    }
];

// ===================================
// STATE MANAGEMENT
// ===================================
let currentPlaylist = null;
let currentSongIndex = 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;
let audio = new Audio();
let originalPlaylist = [];
let likedSongs = []; // Array to store liked song objects

// ===================================
// DOM ELEMENTS
// ===================================
const playlistsList = document.getElementById('playlistsList');
const playlistGrid = document.getElementById('playlistGrid');
const playlistTitle = document.getElementById('playlistTitle');
const backButton = document.getElementById('backButton');
const contentTitle = document.getElementById('contentTitle');

// Player elements (Mini)
const trackImage = document.getElementById('trackImage');
const trackName = document.getElementById('trackName');
const trackArtist = document.getElementById('trackArtist');
const playButton = document.getElementById('playButton');
const prevButton = document.getElementById('prevButton');
const nextButton = document.getElementById('nextButton');
const shuffleButton = document.getElementById('shuffleButton');
const repeatButton = document.getElementById('repeatButton');
const progressBar = document.getElementById('progressBar');
const progressFill = document.getElementById('progressFill');
const progressThumb = document.getElementById('progressThumb');
const currentTime = document.getElementById('currentTime');
const totalTime = document.getElementById('totalTime');
const volumeSlider = document.getElementById('volumeSlider');
const volumeFill = document.getElementById('volumeFill');
const volumeThumb = document.getElementById('volumeThumb');
const volumeButton = document.getElementById('volumeButton');
const likeButtonMini = document.querySelector('.player-track-info .like-button');
const playerTrackInfo = document.querySelector('.player-track-info'); // For opening full player

// Full Player Elements
const fullPlayer = document.getElementById('fullPlayer');
const closeFullPlayer = document.getElementById('closeFullPlayer');
const fpPlaylistTitle = document.getElementById('fpPlaylistTitle');
const fpImage = document.getElementById('fpImage');
const fpTitle = document.getElementById('fpTitle');
const fpArtist = document.getElementById('fpArtist');
const fpLikeButton = document.getElementById('fpLikeButton');
const fpProgressBar = document.getElementById('fpProgressBar');
const fpProgressFill = document.getElementById('fpProgressFill');
const fpProgressThumb = document.getElementById('fpProgressThumb');
const fpCurrentTime = document.getElementById('fpCurrentTime');
const fpTotalTime = document.getElementById('fpTotalTime');
const fpPlayBtn = document.getElementById('fpPlayBtn');
const fpNextBtn = document.getElementById('fpNextBtn');
const fpPrevBtn = document.getElementById('fpPrevBtn');
const fpShuffleBtn = document.getElementById('fpShuffleBtn');
const fpRepeatBtn = document.getElementById('fpRepeatBtn');
const fpLyrics = document.getElementById('fpLyrics');
const fpCreatorImg = document.getElementById('fpCreatorImg');
const fpCreatorName = document.getElementById('fpCreatorName');
const fpAddToPlaylist = document.getElementById('fpAddToPlaylist');
const fpAddToQueue = document.getElementById('fpAddToQueue');

// Sidebar & Nav Elements
const sidebarToggle = document.getElementById('sidebarToggle');
const sidebarClose = document.getElementById('sidebarClose');
const sidebar = document.getElementById('sidebar');
const navHome = document.getElementById('navHome');
const navSearch = document.getElementById('navSearch');
const navLibrary = document.getElementById('navLibrary');
const searchSection = document.getElementById('searchSection');
const filterCapsules = document.querySelectorAll('.capsule');
const likedSongsCapsule = document.getElementById('likedSongsCapsule');

// ===================================
// INITIALIZATION
// ===================================
function init() {
    renderPlaylists();
    renderPlaylistGrid();
    setupEventListeners();
    setGreeting();

    // Set default volume
    audio.volume = 1;
    updateVolumeUI(1);

    // Load from local storage if needed (optional implementation)
    // For now, start fresh
}

// ===================================
// RENDER FUNCTIONS
// ===================================
function renderPlaylists() {
    if (!playlistsList) return;
    playlistsList.innerHTML = playlistsData.map(playlist => `
        <li class="playlist-item" data-id="${playlist.id}">
            <a href="#" class="playlist-link">${playlist.title}</a>
        </li>
    `).join('');

    // Add click listeners
    document.querySelectorAll('.playlist-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const playlistId = parseInt(item.dataset.id);
            loadPlaylist(playlistId);
            closeMobileMenu();
        });
    });
}

function renderPlaylistGrid() {
    const likedSongsCard = document.getElementById('likedSongsCard');
    const likedSongsHTML = likedSongsCard ? likedSongsCard.outerHTML : '';

    const playlistsHTML = playlistsData.map(playlist => `
        <div class="playlist-card" data-id="${playlist.id}">
            <img src="${playlist.image}" alt="${playlist.title}" class="playlist-card-image">
            <h3 class="playlist-card-title">${playlist.title}</h3>
            <p class="playlist-card-subtitle">${playlist.subtitle}</p>
        </div>
    `).join('');

    playlistGrid.innerHTML = likedSongsHTML + playlistsHTML;

    // Update Liked Songs card count
    const likedCard = document.getElementById('likedSongsCard');
    if (likedCard) {
        likedCard.querySelector('.playlist-card-subtitle').textContent = `${likedSongs.length} liked songs`;
        likedCard.addEventListener('click', () => {
            loadLikedSongs();
        });
    }

    // Add click listeners
    document.querySelectorAll('.playlist-card:not(.liked-songs-card)').forEach(card => {
        card.addEventListener('click', () => {
            const playlistId = parseInt(card.dataset.id);
            loadPlaylist(playlistId);
        });
    });
}

function getSongListSection() {
    let section = document.getElementById('songListSection');
    if (!section) {
        section = document.createElement('section');
        section.id = 'songListSection';
        section.className = 'song-list-section';
        section.style.display = 'none';
        document.querySelector('.main-content').appendChild(section);
    }
    return section;
}

function renderSongList() {
    if (!currentPlaylist) return;

    const section = getSongListSection();
    section.innerHTML = `
        <div class="song-list-header">
            <button class="back-button" id="backBtnInternal">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/></svg>
                Back
            </button>
            <h2 id="playlistTitleInternal">${currentPlaylist.title}</h2>
            <p style="color: #b3b3b3; font-size: 14px; margin-top: 8px;">${currentPlaylist.songs.length} songs</p>
        </div>
        <div class="song-list" id="songListInternal">
            ${currentPlaylist.songs.map((song, index) => {
        const isLiked = likedSongs.some(s => s.id === song.id && s.title === song.title);
        return `
                <div class="song-item ${currentSongIndex === index && isPlaying ? 'playing' : ''}" data-index="${index}">
                    <div class="song-number">${index + 1}</div>
                    <div class="song-info">
                        <div class="song-title ${isLiked ? 'liked' : ''}">${song.title}</div>
                        <div class="song-artist">${song.artist}</div>
                    </div>
                    <div class="song-album">${song.album}</div>
                    <div class="song-duration">${song.duration}</div>
                </div>
            `}).join('')}
        </div>
    `;

    section.querySelector('#backBtnInternal').addEventListener('click', backToHome);

    section.querySelectorAll('.song-item').forEach(item => {
        item.addEventListener('click', () => {
            const index = parseInt(item.dataset.index);
            playSong(index);
        });
    });
}

// ===================================
// PLAYLIST FUNCTIONS
// ===================================
function loadPlaylist(playlistId) {
    currentPlaylist = playlistsData.find(p => p.id === playlistId);
    if (!currentPlaylist) return;

    originalPlaylist = [...currentPlaylist.songs];
    currentSongIndex = 0;

    playlistGrid.style.display = 'none';
    if (searchSection) searchSection.style.display = 'none';
    const section = getSongListSection();
    section.style.display = 'block';

    contentTitle.style.display = 'none';
    renderSongList();
    playSong(0);
}

function loadLikedSongs() {
    if (likedSongs.length === 0) {
        alert("You haven't liked any songs yet!");
        return;
    }

    currentPlaylist = {
        id: 'liked',
        title: 'Liked Songs',
        subtitle: 'Your favorite tracks',
        image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?w=300&h=300&fit=crop',
        creator: 'You',
        songs: [...likedSongs]
    };

    originalPlaylist = [...likedSongs];
    currentSongIndex = 0;

    playlistGrid.style.display = 'none';
    if (searchSection) searchSection.style.display = 'none';
    const section = getSongListSection();
    section.style.display = 'block';

    contentTitle.style.display = 'none';
    renderSongList();
    playSong(0);
    closeMobileMenu();
}

function backToHome() {
    playlistGrid.style.display = 'grid';
    if (searchSection) searchSection.style.display = 'none';
    getSongListSection().style.display = 'none';
    contentTitle.style.display = 'block';
    updateNavSelection(navHome);
    renderPlaylistGrid(); // Update liked count
}

function showSearch() {
    playlistGrid.style.display = 'none';
    getSongListSection().style.display = 'none';
    if (searchSection) searchSection.style.display = 'block';
    contentTitle.style.display = 'none';
    updateNavSelection(navSearch);
    closeMobileMenu();
}

function showLibrary() {
    backToHome();
    updateNavSelection(navLibrary);
    closeMobileMenu();
}

function updateNavSelection(activeNav) {
    [navHome, navSearch, navLibrary].forEach(nav => {
        if (nav) nav.classList.remove('active');
    });
    if (activeNav) activeNav.classList.add('active');
}

// ===================================
// AUDIO PLAYBACK
// ===================================
function playSong(index) {
    if (!currentPlaylist || !currentPlaylist.songs[index]) return;

    currentSongIndex = index;
    const song = currentPlaylist.songs[index];

    audio.src = song.audio;
    audio.play().catch(e => console.log("Audio play error:", e));
    isPlaying = true;

    updatePlayerUI(song);
    updatePlayButtons();
    highlightCurrentSong();
}

function togglePlay() {
    if (!audio.src) {
        if (playlistsData.length > 0) loadPlaylist(playlistsData[0].id);
        return;
    }

    if (isPlaying) {
        audio.pause();
        isPlaying = false;
    } else {
        audio.play();
        isPlaying = true;
    }
    updatePlayButtons();
}

function playNext() {
    if (!currentPlaylist) return;
    if (isShuffle) {
        const nextIndex = Math.floor(Math.random() * currentPlaylist.songs.length);
        playSong(nextIndex);
    } else {
        const nextIndex = (currentSongIndex + 1) % currentPlaylist.songs.length;
        playSong(nextIndex);
    }
}

function playPrev() {
    if (!currentPlaylist) return;
    if (audio.currentTime > 3) {
        audio.currentTime = 0;
        return;
    }
    const prevIndex = currentSongIndex === 0 ? currentPlaylist.songs.length - 1 : currentSongIndex - 1;
    playSong(prevIndex);
}

function toggleShuffle() {
    isShuffle = !isShuffle;
    shuffleButton.classList.toggle('active', isShuffle);
    fpShuffleBtn.classList.toggle('active', isShuffle);
}

function toggleRepeat() {
    isRepeat = !isRepeat;
    repeatButton.classList.toggle('active', isRepeat);
    fpRepeatBtn.classList.toggle('active', isRepeat);
    audio.loop = isRepeat;
}

function toggleLike() {
    if (!currentPlaylist) return;
    const song = currentPlaylist.songs[currentSongIndex];
    if (!song) return;

    const existingIndex = likedSongs.findIndex(s => s.id === song.id && s.title === song.title);

    if (existingIndex > -1) {
        likedSongs.splice(existingIndex, 1); // Unlike
    } else {
        likedSongs.push(song); // Like
    }

    updateLikeButtonState(song);
    renderPlaylistGrid(); // Use safe refresh to update count
}

function updateLikeButtonState(song) {
    const isLiked = likedSongs.some(s => s.id === song.id && s.title === song.title);
    const btns = [likeButtonMini, fpLikeButton];

    btns.forEach(btn => {
        if (!btn) return;
        if (isLiked) {
            btn.innerHTML = `<svg viewBox="0 0 16 16" fill="currentColor" style="color:#1DB954"><path d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314z"/></svg>`;
        } else {
            btn.innerHTML = `<svg viewBox="0 0 16 16" fill="currentColor"><path d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314z"/></svg>`;
        }
    });
}

// ===================================
// UI UPDATE FUNCTIONS
// ===================================
function updatePlayerUI(song) {
    // Mini Player
    trackName.textContent = song.title;
    trackArtist.textContent = song.artist;
    trackImage.src = currentPlaylist.image;

    // Full Player
    fpTitle.textContent = song.title;
    fpArtist.textContent = song.artist;
    fpImage.src = currentPlaylist.image;
    fpPlaylistTitle.textContent = currentPlaylist.title;

    // Extras
    fpLyrics.innerHTML = `<p>${song.lyrics ? song.lyrics.replace(/\n/g, '<br>') : "Lyrics not available for this song."}</p>`;
    fpCreatorName.textContent = currentPlaylist.creator || "Spotify";
    fpCreatorImg.src = currentPlaylist.image; // Use album art as creator placeholder

    updateLikeButtonState(song);
}

function updatePlayButtons() {
    const btns = [playButton, fpPlayBtn];

    btns.forEach(btn => {
        if (!btn) return;
        const playIcon = btn.querySelector('.play-icon');
        const pauseIcon = btn.querySelector('.pause-icon');

        if (isPlaying) {
            if (playIcon) playIcon.style.display = 'none';
            if (pauseIcon) pauseIcon.style.display = 'block';
        } else {
            if (playIcon) playIcon.style.display = 'block';
            if (pauseIcon) pauseIcon.style.display = 'none';
        }
    });
}

function highlightCurrentSong() {
    document.querySelectorAll('.song-item').forEach((item, index) => {
        item.classList.toggle('playing', index === currentSongIndex && isPlaying);
    });
}

function updateProgress() {
    if (!audio.duration) return;
    const progress = (audio.currentTime / audio.duration) * 100;
    const timeStr = formatTime(audio.currentTime);
    const totalStr = formatTime(audio.duration);

    // Mini
    progressFill.style.width = `${progress}%`;
    progressThumb.style.left = `${progress}%`;
    currentTime.textContent = timeStr;
    totalTime.textContent = totalStr;

    // Full
    fpProgressFill.style.width = `${progress}%`;
    fpProgressThumb.style.left = `${progress}%`;
    fpCurrentTime.textContent = timeStr;
    fpTotalTime.textContent = totalStr;
}

function updateVolumeUI(volume) {
    const volumePercent = volume * 100;
    volumeFill.style.width = `${volumePercent}%`;
    volumeThumb.style.left = `${volumePercent}%`;
}

function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function setGreeting() {
    if (contentTitle) contentTitle.textContent = getGreeting();
}

function getGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
}

function closeMobileMenu() {
    sidebar.classList.remove('active');
    document.body.classList.remove('menu-open');
}

function toggleFullPlayer() {
    fullPlayer.classList.toggle('active');
}

// ===================================
// EVENT LISTENERS
// ===================================
function setupEventListeners() {
    // Nav
    if (navHome) navHome.addEventListener('click', (e) => { e.preventDefault(); backToHome(); closeMobileMenu(); });
    if (navSearch) navSearch.addEventListener('click', (e) => { e.preventDefault(); showSearch(); });
    if (navLibrary) navLibrary.addEventListener('click', (e) => { e.preventDefault(); showLibrary(); });

    // Capsules
    filterCapsules.forEach(cap => {
        cap.addEventListener('click', () => {
            filterCapsules.forEach(c => c.classList.remove('active'));
            cap.classList.add('active');
            if (cap.id === 'likedSongsCapsule') loadLikedSongs();
            else backToHome();
        });
    });

    // Audio & Progress
    audio.addEventListener('timeupdate', updateProgress);
    audio.addEventListener('ended', () => !isRepeat ? playNext() : null);
    audio.addEventListener('loadedmetadata', () => {
        const t = formatTime(audio.duration);
        totalTime.textContent = t;
        fpTotalTime.textContent = t;
    });

    // Player Controls (Mini & Full)
    [playButton, fpPlayBtn].forEach(btn => btn && btn.addEventListener('click', (e) => { e.stopPropagation(); togglePlay(); }));
    [nextButton, fpNextBtn].forEach(btn => btn && btn.addEventListener('click', (e) => { e.stopPropagation(); playNext(); }));
    [prevButton, fpPrevBtn].forEach(btn => btn && btn.addEventListener('click', (e) => { e.stopPropagation(); playPrev(); }));
    [shuffleButton, fpShuffleBtn].forEach(btn => btn && btn.addEventListener('click', (e) => { e.stopPropagation(); toggleShuffle(); }));
    [repeatButton, fpRepeatBtn].forEach(btn => btn && btn.addEventListener('click', (e) => { e.stopPropagation(); toggleRepeat(); }));

    // Like Buttons
    [likeButtonMini, fpLikeButton].forEach(btn => btn && btn.addEventListener('click', (e) => { e.stopPropagation(); toggleLike(); }));

    // Open Full Player
    if (playerTrackInfo) {
        playerTrackInfo.addEventListener('click', toggleFullPlayer);
    }
    // Close Full Player
    if (closeFullPlayer) {
        closeFullPlayer.addEventListener('click', toggleFullPlayer);
    }

    // Extras Buttons
    if (fpAddToPlaylist) fpAddToPlaylist.addEventListener('click', () => alert("Added to playlist!"));
    if (fpAddToQueue) fpAddToQueue.addEventListener('click', () => alert("Added to queue!"));

    // Sliders
    [progressBar, fpProgressBar].forEach(bar => {
        if (!bar) return;
        bar.addEventListener('click', (e) => {
            const rect = bar.getBoundingClientRect();
            const percent = (e.clientX - rect.left) / rect.width;
            audio.currentTime = percent * audio.duration;
            e.stopPropagation();
        });
    });

    volumeSlider.addEventListener('click', (e) => {
        const rect = volumeSlider.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;
        audio.volume = Math.max(0, Math.min(1, percent));
        updateVolumeUI(audio.volume);
    });
    volumeButton.addEventListener('click', () => {
        audio.volume = audio.volume > 0 ? 0 : 1;
        updateVolumeUI(audio.volume);
    });

    // Sidebar Logic
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            sidebar.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });
    }
    if (sidebarClose) sidebarClose.addEventListener('click', closeMobileMenu);
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            if (sidebar.classList.contains('active') && !sidebar.contains(e.target) && !sidebarToggle.contains(e.target)) {
                closeMobileMenu();
            }
        }
    });

    // Keyboard
    document.addEventListener('keydown', (e) => {
        if (e.code === 'Space' && e.target === document.body) {
            e.preventDefault();
            togglePlay();
        }
    });
}

// ===================================
// START APPLICATION
// ===================================
init();

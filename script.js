class VibeTunes {
    constructor() {
        this.isPlaying = false;
        this.currentTrack = null;
        this.tracks = [];
        this.currentTrackIndex = 0;
        this.audioPlayer = document.getElementById('audio-player');
        this.currentSeason = this.loadSeason();
        
        this.seasonData = {
            spring: { emoji: '🌸', name: 'Printemps' },
            summer: { emoji: '☀️', name: 'Été' },
            autumn: { emoji: '🍂', name: 'Automne' },
            winter: { emoji: '❄️', name: 'Hiver' }
        };

        this.init();
    }

    init() {
        this.applySeason(this.currentSeason);
        this.setupEventListeners();
        this.updateSeasonDisplay();
    }

    // Season Management
    loadSeason() {
        const saved = localStorage.getItem('vibetunes-season');
        if (saved) return saved;
        
        // Auto-detect season based on current month
        const month = new Date().getMonth() + 1;
        if (month >= 3 && month <= 5) return 'spring';
        if (month >= 6 && month <= 8) return 'summer';
        if (month >= 9 && month <= 11) return 'autumn';
        return 'winter';
    }

    saveSeason(season) {
        localStorage.setItem('vibetunes-season', season);
    }

    applySeason(season) {
        document.body.className = `theme-${season}`;
        this.currentSeason = season;
        this.saveSeason(season);
        this.updateSeasonDisplay();
    }

    updateSeasonDisplay() {
        const data = this.seasonData[this.currentSeason];
        document.getElementById('current-season-emoji').textContent = data.emoji;
        document.getElementById('current-season-text').textContent = data.name;
    }

    // Event Listeners
    setupEventListeners() {
        // Audio player events
        this.audioPlayer.addEventListener('loadedmetadata', () => {
            this.updateTotalTime();
        });

        this.audioPlayer.addEventListener('timeupdate', () => {
            this.updateProgress();
        });

        this.audioPlayer.addEventListener('ended', () => {
            this.nextTrack();
        });

        // Search input enter key
        document.getElementById('search-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.searchMusic();
            }
        });

        // Season selector events
        document.addEventListener('click', (e) => {
            const seasonMenu = document.getElementById('season-menu');
            if (!e.target.closest('.season-selector')) {
                seasonMenu.classList.remove('show');
            }
        });

        // Season option clicks
        document.querySelectorAll('.season-option').forEach(option => {
            option.addEventListener('click', () => {
                const season = option.dataset.season;
                this.applySeason(season);
                document.getElementById('season-menu').classList.remove('show');
            });
        });
    }

    // Music Search (Mock implementation)
    async searchMusic() {
        const query = document.getElementById('search-input').value.trim();
        if (!query) return;

        // Show loading state
        this.showSearchResults();
        
        // Mock search results with test audio files
        const mockResults = [
            {
                id: 1,
                title: "Chanson de Printemps",
                artist: "Artiste Français",
                duration: "3:45",
                preview: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav",
                image: "https://via.placeholder.com/60x60/ff6b6b/ffffff?text=♪"
            },
            {
                id: 2,
                title: "Mélodie d'Été",
                artist: "Compositeur Moderne",
                duration: "4:20",
                preview: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav",
                image: "https://via.placeholder.com/60x60/4ecdc4/ffffff?text=♫"
            },
            {
                id: 3,
                title: "Symphonie d'Automne",
                artist: "Orchestre Classique",
                duration: "2:55",
                preview: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav",
                image: "https://via.placeholder.com/60x60/45b7d1/ffffff?text=♬"
            },
            {
                id: 4,
                title: "Ballade d'Hiver",
                artist: "Pianiste Virtuose",
                duration: "5:12",
                preview: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav",
                image: "https://via.placeholder.com/60x60/96ceb4/ffffff?text=♩"
            },
            {
                id: 5,
                title: "Jazz Contemporain",
                artist: "Quartet Jazz",
                duration: "6:30",
                preview: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav",
                image: "https://via.placeholder.com/60x60/ffeaa7/ffffff?text=♭"
            },
            {
                id: 6,
                title: "Rock Français",
                artist: "Groupe Rock",
                duration: "3:18",
                preview: "https://www.soundjay.com/misc/sounds/bell-ringing-05.wav",
                image: "https://via.placeholder.com/60x60/dda0dd/ffffff?text=♯"
            }
        ];

        this.tracks = mockResults;
        this.displaySearchResults(mockResults);
    }

    showSearchResults() {
        const emptyState = document.querySelector('.empty-state');
        const resultsList = document.querySelector('.results-list');
        
        emptyState.style.display = 'none';
        resultsList.style.display = 'block';
        resultsList.innerHTML = '<p style="text-align: center; padding: 20px;">Recherche en cours...</p>';
    }

    displaySearchResults(tracks) {
        const resultsList = document.querySelector('.results-list');
        
        if (tracks.length === 0) {
            resultsList.innerHTML = '<p style="text-align: center; padding: 20px;">Aucun résultat trouvé</p>';
            return;
        }

        resultsList.innerHTML = tracks.map((track, index) => `
            <div class="track-item fade-in" onclick="vibeTunes.playTrack(${index})">
                <img src="${track.image}" alt="${track.title}" onerror="this.style.display='none'">
                <div class="track-details">
                    <div class="track-title">${track.title}</div>
                    <div class="track-artist">${track.artist}</div>
                </div>
                <div class="track-duration">${track.duration}</div>
            </div>
        `).join('');
    }

    // Music Playback
    playTrack(index) {
        if (index < 0 || index >= this.tracks.length) return;
        
        this.currentTrackIndex = index;
        this.currentTrack = this.tracks[index];
        
        // Update UI
        document.getElementById('track-title').textContent = this.currentTrack.title;
        document.getElementById('track-artist').textContent = this.currentTrack.artist;
        
        // Load and play audio
        if (this.currentTrack.preview) {
            this.audioPlayer.src = this.currentTrack.preview;
            this.audioPlayer.load();
            this.play();
        }
    }

    togglePlay() {
        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    }

    play() {
        if (this.audioPlayer.src) {
            this.audioPlayer.play().catch(e => {
                console.log('Playback failed:', e);
                this.showToast('Échec de la lecture du fichier audio');
            });
            this.isPlaying = true;
            this.updatePlayButton();
        } else {
            this.showToast('Veuillez d\'abord sélectionner une chanson à écouter');
        }
    }

    pause() {
        this.audioPlayer.pause();
        this.isPlaying = false;
        this.updatePlayButton();
    }

    nextTrack() {
        if (this.tracks.length > 0) {
            const nextIndex = (this.currentTrackIndex + 1) % this.tracks.length;
            this.playTrack(nextIndex);
        }
    }

    previousTrack() {
        if (this.tracks.length > 0) {
            const prevIndex = this.currentTrackIndex > 0 ? this.currentTrackIndex - 1 : this.tracks.length - 1;
            this.playTrack(prevIndex);
        }
    }

    // UI Updates
    updatePlayButton() {
        const playBtn = document.getElementById('play-btn');
        const icon = playBtn.querySelector('i');
        
        if (this.isPlaying) {
            icon.className = 'fas fa-pause';
            playBtn.classList.add('playing');
        } else {
            icon.className = 'fas fa-play';
            playBtn.classList.remove('playing');
        }
    }

    updateProgress() {
        if (this.audioPlayer.duration) {
            const progress = (this.audioPlayer.currentTime / this.audioPlayer.duration) * 100;
            document.getElementById('progress').style.width = progress + '%';
            
            const currentTime = this.formatTime(this.audioPlayer.currentTime);
            document.getElementById('current-time').textContent = currentTime;
        }
    }

    updateTotalTime() {
        if (this.audioPlayer.duration) {
            const totalTime = this.formatTime(this.audioPlayer.duration);
            document.getElementById('total-time').textContent = totalTime;
        }
    }

    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    showToast(message) {
        // Simple toast notification
        const toast = document.createElement('div');
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--primary-color);
            color: white;
            padding: 15px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            z-index: 1000;
            font-size: 14px;
            max-width: 300px;
        `;
        toast.textContent = message;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.remove();
        }, 3000);
    }
}

// Global Functions
function toggleSeasonMenu() {
    const menu = document.getElementById('season-menu');
    menu.classList.toggle('show');
}

function searchMusic() {
    vibeTunes.searchMusic();
}

function togglePlay() {
    vibeTunes.togglePlay();
}

function nextTrack() {
    vibeTunes.nextTrack();
}

function previousTrack() {
    vibeTunes.previousTrack();
}

// Initialize the app
let vibeTunes;
document.addEventListener('DOMContentLoaded', () => {
    vibeTunes = new VibeTunes();
});
// Audio Management System
class AudioManager {
    static init() {
        this.sounds = {
            correct: document.getElementById('correctSound'),
            wrong: document.getElementById('wrongSound'),
            success: document.getElementById('successSound'),
            backgroundMusic: document.getElementById('backgroundMusic')
        };

        this.soundEnabled = true;
        this.musicEnabled = true;
        
        // Load settings
        this.loadSettings();
        
        // Set up event listeners
        this.setupEventListeners();
        
        // Create Web Audio API context for better sound control
        this.setupWebAudio();
    }

    static setupWebAudio() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            this.masterGain = this.audioContext.createGain();
            this.masterGain.connect(this.audioContext.destination);
        } catch (e) {
            console.log('Web Audio API not supported, falling back to HTML5 audio');
        }
    }

    static setupEventListeners() {
        // Sound toggle
        const soundToggle = document.getElementById('soundToggle');
        if (soundToggle) {
            soundToggle.checked = this.soundEnabled;
            soundToggle.addEventListener('change', (e) => {
                this.soundEnabled = e.target.checked;
                this.saveSettings();
            });
        }

        // Music toggle
        const musicToggle = document.getElementById('musicToggle');
        if (musicToggle) {
            musicToggle.checked = this.musicEnabled;
            musicToggle.addEventListener('change', (e) => {
                this.musicEnabled = e.target.checked;
                if (this.musicEnabled) {
                    this.playBackgroundMusic();
                } else {
                    this.stopBackgroundMusic();
                }
                this.saveSettings();
            });
        }

        // Handle user interaction for audio context
        document.addEventListener('click', () => {
            if (this.audioContext && this.audioContext.state === 'suspended') {
                this.audioContext.resume();
            }
        }, { once: true });
    }

    static playSound(soundName) {
        if (!this.soundEnabled) return;

        const sound = this.sounds[soundName];
        if (sound) {
            sound.currentTime = 0;
            sound.play().catch(e => console.log('Audio play failed:', e));
        } else {
            // Fallback to Web Audio API generated sounds
            this.playGeneratedSound(soundName);
        }
    }

    static playGeneratedSound(soundName) {
        if (!this.audioContext || !this.soundEnabled) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.masterGain);

        switch (soundName) {
            case 'correct':
                // Happy ascending notes
                oscillator.frequency.setValueAtTime(523.25, this.audioContext.currentTime); // C5
                oscillator.frequency.setValueAtTime(659.25, this.audioContext.currentTime + 0.1); // E5
                oscillator.frequency.setValueAtTime(783.99, this.audioContext.currentTime + 0.2); // G5
                gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.5);
                oscillator.start(this.audioContext.currentTime);
                oscillator.stop(this.audioContext.currentTime + 0.5);
                break;
                
            case 'wrong':
                // Descending notes
                oscillator.frequency.setValueAtTime(392.00, this.audioContext.currentTime); // G4
                oscillator.frequency.setValueAtTime(349.23, this.audioContext.currentTime + 0.1); // F4
                oscillator.frequency.setValueAtTime(293.66, this.audioContext.currentTime + 0.2); // D4
                gainNode.gain.setValueAtTime(0.2, this.audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.4);
                oscillator.start(this.audioContext.currentTime);
                oscillator.stop(this.audioContext.currentTime + 0.4);
                break;
                
            case 'success':
                // Victory fanfare
                this.playVictoryFanfare();
                break;
                
            case 'transition':
                // Gentle transition sound
                oscillator.frequency.setValueAtTime(440, this.audioContext.currentTime);
                oscillator.frequency.exponentialRampToValueAtTime(880, this.audioContext.currentTime + 0.2);
                gainNode.gain.setValueAtTime(0.1, this.audioContext.currentTime);
                gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.3);
                oscillator.start(this.audioContext.currentTime);
                oscillator.stop(this.audioContext.currentTime + 0.3);
                break;
        }
    }

    static playVictoryFanfare() {
        if (!this.audioContext || !this.soundEnabled) return;

        const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
        const duration = 0.15;
        
        notes.forEach((frequency, index) => {
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.masterGain);
            
            oscillator.frequency.setValueAtTime(frequency, this.audioContext.currentTime);
            gainNode.gain.setValueAtTime(0.2, this.audioContext.currentTime + index * duration);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + (index + 1) * duration);
            
            oscillator.start(this.audioContext.currentTime + index * duration);
            oscillator.stop(this.audioContext.currentTime + (index + 1) * duration);
        });
    }

    static playBackgroundMusic() {
        if (!this.musicEnabled) return;

        const music = this.sounds.backgroundMusic;
        if (music) {
            music.volume = 0.3;
            music.play().catch(e => {
                console.log('Background music play failed:', e);
                // Fallback to generated ambient music
                this.playGeneratedAmbientMusic();
            });
        } else {
            this.playGeneratedAmbientMusic();
        }
    }

    static playGeneratedAmbientMusic() {
        if (!this.audioContext || !this.musicEnabled) return;

        // Create a simple ambient background tone
        this.ambientOscillator = this.audioContext.createOscillator();
        this.ambientGain = this.audioContext.createGain();
        
        this.ambientOscillator.connect(this.ambientGain);
        this.ambientGain.connect(this.masterGain);
        
        this.ambientOscillator.frequency.setValueAtTime(220, this.audioContext.currentTime);
        this.ambientOscillator.type = 'sine';
        this.ambientGain.gain.setValueAtTime(0.05, this.audioContext.currentTime);
        
        this.ambientOscillator.start();
        
        // Add some gentle frequency modulation
        this.modulateAmbientMusic();
    }

    static modulateAmbientMusic() {
        if (!this.ambientOscillator || !this.musicEnabled) return;

        const frequencies = [220, 246.94, 261.63, 293.66, 329.63]; // A3, B3, C4, D4, E4
        let currentIndex = 0;
        
        this.ambientInterval = setInterval(() => {
            if (this.ambientOscillator && this.musicEnabled) {
                currentIndex = (currentIndex + 1) % frequencies.length;
                this.ambientOscillator.frequency.exponentialRampToValueAtTime(
                    frequencies[currentIndex], 
                    this.audioContext.currentTime + 2
                );
            }
        }, 4000);
    }

    static stopBackgroundMusic() {
        const music = this.sounds.backgroundMusic;
        if (music) {
            music.pause();
            music.currentTime = 0;
        }

        if (this.ambientOscillator) {
            this.ambientOscillator.stop();
            this.ambientOscillator = null;
        }

        if (this.ambientInterval) {
            clearInterval(this.ambientInterval);
            this.ambientInterval = null;
        }
    }

    static pauseBackgroundMusic() {
        const music = this.sounds.backgroundMusic;
        if (music) {
            music.pause();
        }

        if (this.ambientGain) {
            this.ambientGain.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.5);
        }
    }

    static resumeBackgroundMusic() {
        if (!this.musicEnabled) return;

        const music = this.sounds.backgroundMusic;
        if (music) {
            music.play().catch(e => console.log('Resume music failed:', e));
        }

        if (this.ambientGain) {
            this.ambientGain.gain.exponentialRampToValueAtTime(0.05, this.audioContext.currentTime + 0.5);
        }
    }

    static saveSettings() {
        localStorage.setItem('kidsGame_soundEnabled', this.soundEnabled);
        localStorage.setItem('kidsGame_musicEnabled', this.musicEnabled);
    }

    static loadSettings() {
        const soundSetting = localStorage.getItem('kidsGame_soundEnabled');
        const musicSetting = localStorage.getItem('kidsGame_musicEnabled');
        
        this.soundEnabled = soundSetting !== null ? soundSetting === 'true' : true;
        this.musicEnabled = musicSetting !== null ? musicSetting === 'true' : true;
    }

    static setMasterVolume(volume) {
        if (this.masterGain) {
            this.masterGain.gain.setValueAtTime(volume, this.audioContext.currentTime);
        }
    }

    // Fun sound effects for different actions
    static playClickSound() {
        this.playGeneratedSound('transition');
    }

    static playHoverSound() {
        if (!this.audioContext || !this.soundEnabled) return;

        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.masterGain);
        
        oscillator.frequency.setValueAtTime(800, this.audioContext.currentTime);
        oscillator.type = 'sine';
        gainNode.gain.setValueAtTime(0.05, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.1);
        
        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + 0.1);
    }

    static playStarEarnedSound() {
        if (!this.audioContext || !this.soundEnabled) return;

        // Magical star sound
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.masterGain);
        
        oscillator.frequency.setValueAtTime(1000, this.audioContext.currentTime);
        oscillator.frequency.exponentialRampToValueAtTime(2000, this.audioContext.currentTime + 0.3);
        oscillator.type = 'sine';
        gainNode.gain.setValueAtTime(0.2, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + 0.5);
        
        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + 0.5);
    }
}


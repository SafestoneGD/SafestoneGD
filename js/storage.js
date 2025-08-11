// Local Storage Management System
class StorageManager {
    static saveProgress(gameType, level, stars, score) {
        const progress = this.loadProgress();
        
        if (!progress[gameType]) {
            progress[gameType] = {};
        }
        
        // Only save if this is better than previous attempt
        const currentData = progress[gameType][level];
        if (!currentData || stars > currentData.stars || (stars === currentData.stars && score > currentData.score)) {
            progress[gameType][level] = {
                stars: stars,
                score: score,
                completed: true,
                timestamp: Date.now()
            };
            
            localStorage.setItem('kidsGame_progress', JSON.stringify(progress));
        }
        
        // Update statistics
        this.updateStatistics(gameType, level, stars, score);
    }

    static loadProgress() {
        const saved = localStorage.getItem('kidsGame_progress');
        return saved ? JSON.parse(saved) : {};
    }

    static getGameProgress(gameType) {
        const progress = this.loadProgress();
        return progress[gameType] || {};
    }

    static getLevelProgress(gameType, level) {
        const gameProgress = this.getGameProgress(gameType);
        return gameProgress[level] || { stars: 0, score: 0, completed: false };
    }

    static isLevelUnlocked(gameType, level) {
        if (level === 1) return true; // First level is always unlocked
        
        const gameProgress = this.getGameProgress(gameType);
        const previousLevel = gameProgress[level - 1];
        
        return previousLevel && previousLevel.completed;
    }

    static getTotalStarsForGame(gameType) {
        const gameProgress = this.getGameProgress(gameType);
        let totalStars = 0;
        
        Object.values(gameProgress).forEach(levelData => {
            totalStars += levelData.stars || 0;
        });
        
        return totalStars;
    }

    static getOverallProgress() {
        const progress = this.loadProgress();
        let totalLevels = 0;
        let completedLevels = 0;
        let totalStars = 0;
        let totalScore = 0;
        
        Object.keys(progress).forEach(gameType => {
            Object.values(progress[gameType]).forEach(levelData => {
                totalLevels++;
                if (levelData.completed) {
                    completedLevels++;
                }
                totalStars += levelData.stars || 0;
                totalScore += levelData.score || 0;
            });
        });
        
        return {
            totalLevels,
            completedLevels,
            totalStars,
            totalScore,
            completionPercentage: totalLevels > 0 ? Math.round((completedLevels / totalLevels) * 100) : 0
        };
    }

    static updateStatistics(gameType, level, stars, score) {
        const stats = this.loadStatistics();
        
        // Update game-specific stats
        if (!stats.games[gameType]) {
            stats.games[gameType] = {
                levelsCompleted: 0,
                totalStars: 0,
                totalScore: 0,
                bestStreak: 0,
                currentStreak: 0,
                averageStars: 0,
                firstPlayDate: Date.now(),
                lastPlayDate: Date.now()
            };
        }
        
        const gameStats = stats.games[gameType];
        gameStats.levelsCompleted++;
        gameStats.totalStars += stars;
        gameStats.totalScore += score;
        gameStats.lastPlayDate = Date.now();
        gameStats.averageStars = gameStats.totalStars / gameStats.levelsCompleted;
        
        // Update streak
        if (stars >= 2) { // Good performance
            gameStats.currentStreak++;
            gameStats.bestStreak = Math.max(gameStats.bestStreak, gameStats.currentStreak);
        } else {
            gameStats.currentStreak = 0;
        }
        
        // Update overall stats
        stats.overall.totalGamesPlayed++;
        stats.overall.totalStarsEarned += stars;
        stats.overall.totalScore += score;
        stats.overall.lastPlayDate = Date.now();
        
        // Update play time (approximate)
        const sessionStart = sessionStorage.getItem('kidsGame_sessionStart');
        if (sessionStart) {
            const sessionTime = Date.now() - parseInt(sessionStart);
            stats.overall.totalPlayTime += sessionTime;
        }
        
        this.saveStatistics(stats);
    }

    static loadStatistics() {
        const saved = localStorage.getItem('kidsGame_statistics');
        if (saved) {
            return JSON.parse(saved);
        }
        
        // Default statistics structure
        return {
            overall: {
                totalGamesPlayed: 0,
                totalStarsEarned: 0,
                totalScore: 0,
                totalPlayTime: 0,
                firstPlayDate: Date.now(),
                lastPlayDate: Date.now(),
                favoriteGameType: null
            },
            games: {}
        };
    }

    static saveStatistics(stats) {
        // Update favorite game type
        let maxLevels = 0;
        let favoriteGame = null;
        
        Object.keys(stats.games).forEach(gameType => {
            if (stats.games[gameType].levelsCompleted > maxLevels) {
                maxLevels = stats.games[gameType].levelsCompleted;
                favoriteGame = gameType;
            }
        });
        
        stats.overall.favoriteGameType = favoriteGame;
        
        localStorage.setItem('kidsGame_statistics', JSON.stringify(stats));
    }

    static getStatistics() {
        return this.loadStatistics();
    }

    static exportProgress() {
        const data = {
            progress: this.loadProgress(),
            statistics: this.loadStatistics(),
            achievements: JSON.parse(localStorage.getItem('kidsGame_achievements') || '[]'),
            settings: {
                soundEnabled: localStorage.getItem('kidsGame_soundEnabled'),
                musicEnabled: localStorage.getItem('kidsGame_musicEnabled')
            },
            exportDate: new Date().toISOString()
        };
        
        return JSON.stringify(data, null, 2);
    }

    static importProgress(jsonData) {
        try {
            const data = JSON.parse(jsonData);
            
            if (data.progress) {
                localStorage.setItem('kidsGame_progress', JSON.stringify(data.progress));
            }
            
            if (data.statistics) {
                localStorage.setItem('kidsGame_statistics', JSON.stringify(data.statistics));
            }
            
            if (data.achievements) {
                localStorage.setItem('kidsGame_achievements', JSON.stringify(data.achievements));
            }
            
            if (data.settings) {
                if (data.settings.soundEnabled !== null) {
                    localStorage.setItem('kidsGame_soundEnabled', data.settings.soundEnabled);
                }
                if (data.settings.musicEnabled !== null) {
                    localStorage.setItem('kidsGame_musicEnabled', data.settings.musicEnabled);
                }
            }
            
            return true;
        } catch (error) {
            console.error('Failed to import progress:', error);
            return false;
        }
    }

    static resetAllProgress() {
        const confirmReset = confirm('Are you sure you want to reset all progress? This cannot be undone!');
        
        if (confirmReset) {
            localStorage.removeItem('kidsGame_progress');
            localStorage.removeItem('kidsGame_statistics');
            localStorage.removeItem('kidsGame_achievements');
            localStorage.removeItem('kidsGame_persistence');
            localStorage.removeItem('kidsGame_usedHint');
            localStorage.removeItem('kidsGame_playDays');
            sessionStorage.clear();
            
            // Reload the page to reset the game state
            window.location.reload();
        }
    }

    static getPlayStreak() {
        const stats = this.loadStatistics();
        const today = new Date().toDateString();
        const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000).toDateString();
        const lastPlay = new Date(stats.overall.lastPlayDate).toDateString();
        
        if (lastPlay === today) {
            return this.calculateStreak();
        } else if (lastPlay === yesterday) {
            return this.calculateStreak();
        } else {
            return 0; // Streak broken
        }
    }

    static calculateStreak() {
        const playDays = JSON.parse(localStorage.getItem('kidsGame_playDays') || '[]');
        let streak = 0;
        const today = new Date();
        
        for (let i = 0; i < playDays.length; i++) {
            const checkDate = new Date(today.getTime() - (i * 24 * 60 * 60 * 1000));
            const checkDateString = checkDate.toDateString();
            
            if (playDays.includes(checkDateString)) {
                streak++;
            } else {
                break;
            }
        }
        
        return streak;
    }

    static startSession() {
        sessionStorage.setItem('kidsGame_sessionStart', Date.now().toString());
    }

    static endSession() {
        sessionStorage.removeItem('kidsGame_sessionStart');
    }

    // Backup and restore functionality
    static createBackup() {
        const backup = {
            timestamp: Date.now(),
            data: this.exportProgress()
        };
        
        const backups = JSON.parse(localStorage.getItem('kidsGame_backups') || '[]');
        backups.push(backup);
        
        // Keep only the last 5 backups
        if (backups.length > 5) {
            backups.shift();
        }
        
        localStorage.setItem('kidsGame_backups', JSON.stringify(backups));
    }

    static getBackups() {
        return JSON.parse(localStorage.getItem('kidsGame_backups') || '[]');
    }

    static restoreBackup(backupIndex) {
        const backups = this.getBackups();
        if (backups[backupIndex]) {
            return this.importProgress(backups[backupIndex].data);
        }
        return false;
    }
}

// Initialize session when the page loads
window.addEventListener('load', () => {
    StorageManager.startSession();
});

// End session when the page unloads
window.addEventListener('beforeunload', () => {
    StorageManager.endSession();
});


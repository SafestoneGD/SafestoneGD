// Achievement Management System
class AchievementManager {
    static init() {
        this.achievements = this.getAllAchievements();
        this.unlockedAchievements = this.loadUnlockedAchievements();
    }

    static getAllAchievements() {
        return {
            firstSteps: {
                id: 'firstSteps',
                title: 'First Steps! 👶',
                description: 'Complete your first level',
                icon: '🎯',
                condition: (gameType, score, level) => level >= 1,
                unlocked: false
            },
            mathWiz: {
                id: 'mathWiz',
                title: 'Math Wizard! 🧙‍♂️',
                description: 'Complete all Number Land levels',
                icon: '🔢',
                condition: (gameType, score, level) => gameType === 'numbers' && level > 3,
                unlocked: false
            },
            letterLover: {
                id: 'letterLover',
                title: 'Letter Lover! 📚',
                description: 'Complete all Alphabet Forest levels',
                icon: '🔤',
                condition: (gameType, score, level) => gameType === 'letters' && level > 2,
                unlocked: false
            },
            colorMaster: {
                id: 'colorMaster',
                title: 'Color Master! 🎨',
                description: 'Complete all Rainbow Valley levels',
                icon: '🌈',
                condition: (gameType, score, level) => gameType === 'colors' && level > 2,
                unlocked: false
            },
            memoryChamp: {
                id: 'memoryChamp',
                title: 'Memory Champion! 🧠',
                description: 'Complete all Memory Palace levels',
                icon: '🏆',
                condition: (gameType, score, level) => gameType === 'memory' && level > 2,
                unlocked: false
            },
            perfectScore: {
                id: 'perfectScore',
                title: 'Perfect Score! ⭐',
                description: 'Get 100% on any level',
                icon: '💯',
                condition: (gameType, score, level) => score >= 50, // 5 questions * 10 points each
                unlocked: false
            },
            speedster: {
                id: 'speedster',
                title: 'Speed Learner! ⚡',
                description: 'Complete 5 levels in one session',
                icon: '🏃‍♂️',
                condition: (gameType, score, level) => this.getSessionLevelsCompleted() >= 5,
                unlocked: false
            },
            explorer: {
                id: 'explorer',
                title: 'Explorer! 🗺️',
                description: 'Try all 4 game types',
                icon: '🧭',
                condition: (gameType, score, level) => this.getTriedGameTypes().length >= 4,
                unlocked: false
            },
            persistent: {
                id: 'persistent',
                title: 'Never Give Up! 💪',
                description: 'Complete a level after getting an answer wrong',
                icon: '🔄',
                condition: (gameType, score, level) => this.hasShownPersistence(),
                unlocked: false
            },
            starCollector: {
                id: 'starCollector',
                title: 'Star Collector! ⭐',
                description: 'Earn 15 stars total',
                icon: '🌟',
                condition: (gameType, score, level) => this.getTotalStars() >= 15,
                unlocked: false
            },
            helpfulHint: {
                id: 'helpfulHint',
                title: 'Hint Helper! 💡',
                description: 'Use a hint to solve a problem',
                icon: '🤔',
                condition: (gameType, score, level) => this.hasUsedHint(),
                unlocked: false
            },
            socialLearner: {
                id: 'socialLearner',
                title: 'Social Learner! 👥',
                description: 'Play for 3 different days',
                icon: '📅',
                condition: (gameType, score, level) => this.getPlayDays().length >= 3,
                unlocked: false
            }
        };
    }

    static checkAchievements(gameType, score, level) {
        const newUnlocks = [];
        
        Object.values(this.achievements).forEach(achievement => {
            if (!this.unlockedAchievements.includes(achievement.id)) {
                if (achievement.condition(gameType, score, level)) {
                    this.unlockAchievement(achievement.id);
                    newUnlocks.push(achievement);
                }
            }
        });

        // Show achievement notifications
        newUnlocks.forEach(achievement => {
            this.showAchievementNotification(achievement);
        });

        return newUnlocks;
    }

    static unlockAchievement(achievementId) {
        if (!this.unlockedAchievements.includes(achievementId)) {
            this.unlockedAchievements.push(achievementId);
            this.saveUnlockedAchievements();
            
            // Play achievement sound
            if (typeof AudioManager !== 'undefined') {
                AudioManager.playStarEarnedSound();
            }
        }
    }

    static showAchievementNotification(achievement) {
        // Create achievement popup
        const popup = document.createElement('div');
        popup.className = 'achievement-popup';
        popup.innerHTML = `
            <div class="achievement-popup-content">
                <div class="achievement-popup-icon">${achievement.icon}</div>
                <div class="achievement-popup-text">
                    <h3>Achievement Unlocked!</h3>
                    <h4>${achievement.title}</h4>
                    <p>${achievement.description}</p>
                </div>
            </div>
        `;

        // Add styles
        popup.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(45deg, #ffeaa7, #fdcb6e);
            border-radius: 15px;
            padding: 1rem;
            box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
            z-index: 10000;
            animation: slideInRight 0.5s ease-out, fadeOut 0.5s ease-in 3s forwards;
            max-width: 300px;
        `;

        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes fadeOut {
                from { opacity: 1; }
                to { opacity: 0; }
            }
            .achievement-popup-content {
                display: flex;
                align-items: center;
                gap: 1rem;
            }
            .achievement-popup-icon {
                font-size: 2rem;
            }
            .achievement-popup-text h3 {
                margin: 0 0 0.5rem 0;
                color: #333;
                font-size: 1rem;
            }
            .achievement-popup-text h4 {
                margin: 0 0 0.25rem 0;
                color: #333;
                font-size: 0.9rem;
            }
            .achievement-popup-text p {
                margin: 0;
                color: #666;
                font-size: 0.8rem;
            }
        `;

        document.head.appendChild(style);
        document.body.appendChild(popup);

        // Remove popup after animation
        setTimeout(() => {
            if (popup.parentNode) {
                popup.parentNode.removeChild(popup);
            }
            if (style.parentNode) {
                style.parentNode.removeChild(style);
            }
        }, 4000);
    }

    static displayAchievements() {
        const container = document.getElementById('achievementsList');
        if (!container) return;

        container.innerHTML = '';

        Object.values(this.achievements).forEach(achievement => {
            const isUnlocked = this.unlockedAchievements.includes(achievement.id);
            
            const achievementEl = document.createElement('div');
            achievementEl.className = `achievement-item ${isUnlocked ? 'unlocked' : 'locked'}`;
            
            achievementEl.innerHTML = `
                <div class="achievement-icon">${isUnlocked ? achievement.icon : '🔒'}</div>
                <div class="achievement-info">
                    <h4>${achievement.title}</h4>
                    <p>${achievement.description}</p>
                    ${isUnlocked ? '<span class="achievement-status">✅ Unlocked!</span>' : '<span class="achievement-status">🔒 Locked</span>'}
                </div>
            `;

            container.appendChild(achievementEl);
        });
    }

    static saveUnlockedAchievements() {
        localStorage.setItem('kidsGame_achievements', JSON.stringify(this.unlockedAchievements));
    }

    static loadUnlockedAchievements() {
        const saved = localStorage.getItem('kidsGame_achievements');
        return saved ? JSON.parse(saved) : [];
    }

    // Helper methods for achievement conditions
    static getSessionLevelsCompleted() {
        const sessionData = sessionStorage.getItem('kidsGame_sessionLevels');
        return sessionData ? JSON.parse(sessionData).length : 0;
    }

    static addSessionLevel(gameType, level) {
        const sessionData = sessionStorage.getItem('kidsGame_sessionLevels');
        const levels = sessionData ? JSON.parse(sessionData) : [];
        levels.push({ gameType, level, timestamp: Date.now() });
        sessionStorage.setItem('kidsGame_sessionLevels', JSON.stringify(levels));
    }

    static getTriedGameTypes() {
        const progress = JSON.parse(localStorage.getItem('kidsGame_progress') || '{}');
        return Object.keys(progress);
    }

    static hasShownPersistence() {
        return localStorage.getItem('kidsGame_persistence') === 'true';
    }

    static markPersistence() {
        localStorage.setItem('kidsGame_persistence', 'true');
    }

    static getTotalStars() {
        const progress = JSON.parse(localStorage.getItem('kidsGame_progress') || '{}');
        let totalStars = 0;
        
        Object.values(progress).forEach(gameProgress => {
            Object.values(gameProgress).forEach(levelData => {
                totalStars += levelData.stars || 0;
            });
        });
        
        return totalStars;
    }

    static hasUsedHint() {
        return localStorage.getItem('kidsGame_usedHint') === 'true';
    }

    static markHintUsed() {
        localStorage.setItem('kidsGame_usedHint', 'true');
    }

    static getPlayDays() {
        const playDays = JSON.parse(localStorage.getItem('kidsGame_playDays') || '[]');
        const today = new Date().toDateString();
        
        if (!playDays.includes(today)) {
            playDays.push(today);
            localStorage.setItem('kidsGame_playDays', JSON.stringify(playDays));
        }
        
        return playDays;
    }

    static getAchievementProgress() {
        const total = Object.keys(this.achievements).length;
        const unlocked = this.unlockedAchievements.length;
        return { unlocked, total, percentage: Math.round((unlocked / total) * 100) };
    }

    static resetAchievements() {
        this.unlockedAchievements = [];
        localStorage.removeItem('kidsGame_achievements');
        localStorage.removeItem('kidsGame_persistence');
        localStorage.removeItem('kidsGame_usedHint');
        localStorage.removeItem('kidsGame_playDays');
        sessionStorage.removeItem('kidsGame_sessionLevels');
    }

    // Special achievement triggers
    static triggerWrongAnswerPersistence() {
        this.markPersistence();
    }

    static triggerHintUsage() {
        this.markHintUsed();
    }

    static triggerLevelCompletion(gameType, level) {
        this.addSessionLevel(gameType, level);
    }
}


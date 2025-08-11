// Main Game Controller
class KidsLearningGame {
    constructor() {
        this.currentScreen = 'mainMenu';
        this.currentLevel = 1;
        this.currentGameType = null;
        this.score = 0;
        this.lives = 3;
        this.isPaused = false;
        this.canvas = null;
        this.ctx = null;
        this.gameData = null;
        this.currentQuestion = null;
        this.questionIndex = 0;
        this.particles = [];
        this.animationId = null;
        
        this.init();
    }

    init() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.loadProgress();
        this.updateStars();
        this.startBackgroundAnimation();
        
        // Initialize audio
        if (typeof AudioManager !== 'undefined') {
            AudioManager.init();
        }
        
        // Initialize achievements
        if (typeof AchievementManager !== 'undefined') {
            AchievementManager.init();
        }
    }

    showScreen(screenId) {
        // Hide all screens
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        
        // Show target screen
        document.getElementById(screenId).classList.add('active');
        this.currentScreen = screenId;
        
        // Play transition sound
        if (typeof AudioManager !== 'undefined') {
            AudioManager.playSound('transition');
        }
    }

    startGame(gameType) {
        this.currentGameType = gameType;
        this.currentLevel = 1;
        this.score = 0;
        this.lives = 3;
        this.questionIndex = 0;
        
        this.showScreen('gameScreen');
        this.loadGameData();
        this.updateUI();
        this.nextQuestion();
        
        // Start background music
        if (typeof AudioManager !== 'undefined') {
            AudioManager.playBackgroundMusic();
        }
    }

    loadGameData() {
        if (typeof LevelManager !== 'undefined') {
            this.gameData = LevelManager.getLevelData(this.currentGameType, this.currentLevel);
        }
    }

    nextQuestion() {
        if (!this.gameData || this.questionIndex >= this.gameData.questions.length) {
            this.completeLevel();
            return;
        }

        this.currentQuestion = this.gameData.questions[this.questionIndex];
        this.displayQuestion();
        this.questionIndex++;
    }

    displayQuestion() {
        const questionEl = document.getElementById('question');
        const optionsEl = document.getElementById('options');
        const feedbackEl = document.getElementById('feedback');

        questionEl.textContent = this.currentQuestion.question;
        feedbackEl.textContent = '';
        
        // Clear previous options
        optionsEl.innerHTML = '';
        
        // Create option buttons
        this.currentQuestion.options.forEach((option, index) => {
            const button = document.createElement('button');
            button.className = 'option-btn';
            button.textContent = option;
            button.onclick = () => this.selectAnswer(index);
            optionsEl.appendChild(button);
        });

        // Draw question visual if available
        this.drawQuestionVisual();
    }

    drawQuestionVisual() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw background gradient
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
        gradient.addColorStop(0, '#74b9ff');
        gradient.addColorStop(1, '#0984e3');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw visual elements based on game type
        switch (this.currentGameType) {
            case 'numbers':
                this.drawNumberVisual();
                break;
            case 'letters':
                this.drawLetterVisual();
                break;
            case 'colors':
                this.drawColorVisual();
                break;
            case 'memory':
                this.drawMemoryVisual();
                break;
        }

        // Draw particles
        this.updateParticles();
    }

    drawNumberVisual() {
        if (this.currentQuestion.visual) {
            const count = this.currentQuestion.visual.count || 5;
            const emoji = this.currentQuestion.visual.emoji || '🌟';
            
            this.ctx.font = '48px Arial';
            this.ctx.textAlign = 'center';
            
            const cols = Math.ceil(Math.sqrt(count));
            const rows = Math.ceil(count / cols);
            const startX = (this.canvas.width - (cols * 80)) / 2 + 40;
            const startY = (this.canvas.height - (rows * 80)) / 2 + 40;
            
            for (let i = 0; i < count; i++) {
                const col = i % cols;
                const row = Math.floor(i / cols);
                const x = startX + col * 80;
                const y = startY + row * 80;
                
                this.ctx.fillText(emoji, x, y);
            }
        }
    }

    drawLetterVisual() {
        if (this.currentQuestion.visual) {
            const letter = this.currentQuestion.visual.letter || 'A';
            
            this.ctx.font = 'bold 120px Arial';
            this.ctx.fillStyle = '#ffffff';
            this.ctx.strokeStyle = '#333333';
            this.ctx.lineWidth = 4;
            this.ctx.textAlign = 'center';
            this.ctx.textBaseline = 'middle';
            
            const x = this.canvas.width / 2;
            const y = this.canvas.height / 2;
            
            this.ctx.strokeText(letter, x, y);
            this.ctx.fillText(letter, x, y);
        }
    }

    drawColorVisual() {
        if (this.currentQuestion.visual) {
            const colors = this.currentQuestion.visual.colors || ['#ff6b6b'];
            const shapes = this.currentQuestion.visual.shapes || ['circle'];
            
            const centerX = this.canvas.width / 2;
            const centerY = this.canvas.height / 2;
            
            colors.forEach((color, index) => {
                this.ctx.fillStyle = color;
                const shape = shapes[index] || shapes[0];
                const offset = (index - colors.length / 2) * 100;
                
                if (shape === 'circle') {
                    this.ctx.beginPath();
                    this.ctx.arc(centerX + offset, centerY, 40, 0, Math.PI * 2);
                    this.ctx.fill();
                } else if (shape === 'square') {
                    this.ctx.fillRect(centerX + offset - 40, centerY - 40, 80, 80);
                } else if (shape === 'triangle') {
                    this.ctx.beginPath();
                    this.ctx.moveTo(centerX + offset, centerY - 40);
                    this.ctx.lineTo(centerX + offset - 40, centerY + 40);
                    this.ctx.lineTo(centerX + offset + 40, centerY + 40);
                    this.ctx.closePath();
                    this.ctx.fill();
                }
            });
        }
    }

    drawMemoryVisual() {
        // Memory game visual will be handled separately
        this.ctx.font = '48px Arial';
        this.ctx.fillStyle = '#ffffff';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'middle';
        this.ctx.fillText('🧠 Memory Challenge! 🧠', this.canvas.width / 2, this.canvas.height / 2);
    }

    selectAnswer(answerIndex) {
        const isCorrect = answerIndex === this.currentQuestion.correctAnswer;
        const buttons = document.querySelectorAll('.option-btn');
        const feedbackEl = document.getElementById('feedback');
        
        // Disable all buttons
        buttons.forEach(btn => btn.disabled = true);
        
        if (isCorrect) {
            buttons[answerIndex].classList.add('correct');
            feedbackEl.textContent = this.currentQuestion.feedback?.correct || '🎉 Correct! Great job!';
            feedbackEl.className = 'feedback-correct';
            this.score += 10;
            this.createCelebrationParticles();
            
            if (typeof AudioManager !== 'undefined') {
                AudioManager.playSound('correct');
            }
            
            // Check for achievements
            if (typeof AchievementManager !== 'undefined') {
                AchievementManager.checkAchievements(this.currentGameType, this.score, this.currentLevel);
            }
            
        } else {
            buttons[answerIndex].classList.add('wrong');
            buttons[this.currentQuestion.correctAnswer].classList.add('correct');
            feedbackEl.textContent = this.currentQuestion.feedback?.wrong || '❌ Try again! The correct answer is highlighted.';
            feedbackEl.className = 'feedback-wrong';
            this.lives--;
            
            if (typeof AudioManager !== 'undefined') {
                AudioManager.playSound('wrong');
            }
            
            if (this.lives <= 0) {
                setTimeout(() => this.gameOver(), 2000);
                return;
            }
        }
        
        this.updateUI();
        
        // Move to next question after delay
        setTimeout(() => {
            this.nextQuestion();
        }, 2000);
    }

    createCelebrationParticles() {
        for (let i = 0; i < 20; i++) {
            this.particles.push({
                x: this.canvas.width / 2,
                y: this.canvas.height / 2,
                vx: (Math.random() - 0.5) * 10,
                vy: (Math.random() - 0.5) * 10,
                life: 60,
                color: `hsl(${Math.random() * 360}, 70%, 60%)`
            });
        }
    }

    updateParticles() {
        this.particles = this.particles.filter(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.vy += 0.2; // gravity
            particle.life--;
            
            this.ctx.fillStyle = particle.color;
            this.ctx.globalAlpha = particle.life / 60;
            this.ctx.fillRect(particle.x, particle.y, 4, 4);
            this.ctx.globalAlpha = 1;
            
            return particle.life > 0;
        });
    }

    completeLevel() {
        const stars = this.calculateStars();
        this.saveProgress(stars);
        this.showSuccessScreen(stars);
        
        if (typeof AudioManager !== 'undefined') {
            AudioManager.playSound('success');
        }
    }

    calculateStars() {
        const accuracy = (this.score / (this.questionIndex * 10)) * 100;
        if (accuracy >= 90) return 3;
        if (accuracy >= 70) return 2;
        return 1;
    }

    showSuccessScreen(stars) {
        const messageEl = document.getElementById('successMessage');
        const starsEl = document.getElementById('earnedStars');
        
        messageEl.textContent = `You completed ${this.currentGameType} Level ${this.currentLevel}!`;
        starsEl.textContent = '⭐'.repeat(stars);
        
        this.showScreen('successScreen');
    }

    gameOver() {
        alert('Game Over! Don\'t worry, you can try again!');
        this.showScreen('levelSelect');
    }

    updateUI() {
        document.getElementById('currentLevel').textContent = `${this.currentGameType} - Level ${this.currentLevel}`;
        document.getElementById('score').textContent = `Score: ${this.score}`;
        document.getElementById('lives').textContent = '❤️'.repeat(this.lives);
    }

    pauseGame() {
        this.isPaused = true;
        this.showScreen('pauseScreen');
        
        if (typeof AudioManager !== 'undefined') {
            AudioManager.pauseBackgroundMusic();
        }
    }

    resumeGame() {
        this.isPaused = false;
        this.showScreen('gameScreen');
        
        if (typeof AudioManager !== 'undefined') {
            AudioManager.resumeBackgroundMusic();
        }
    }

    restartLevel() {
        this.questionIndex = 0;
        this.score = 0;
        this.lives = 3;
        this.loadGameData();
        this.updateUI();
        this.nextQuestion();
        this.showScreen('gameScreen');
    }

    nextLevel() {
        this.currentLevel++;
        this.questionIndex = 0;
        this.lives = 3;
        this.loadGameData();
        
        if (this.gameData) {
            this.updateUI();
            this.nextQuestion();
            this.showScreen('gameScreen');
        } else {
            alert('Congratulations! You\'ve completed all levels!');
            this.showScreen('levelSelect');
        }
    }

    showHint() {
        if (this.currentQuestion && this.currentQuestion.hint) {
            alert(`💡 Hint: ${this.currentQuestion.hint}`);
        } else {
            alert('💡 Think carefully about the question!');
        }
    }

    skipQuestion() {
        if (confirm('Are you sure you want to skip this question?')) {
            this.nextQuestion();
        }
    }

    saveProgress(stars) {
        if (typeof StorageManager !== 'undefined') {
            StorageManager.saveProgress(this.currentGameType, this.currentLevel, stars, this.score);
        }
    }

    loadProgress() {
        if (typeof StorageManager !== 'undefined') {
            return StorageManager.loadProgress();
        }
        return {};
    }

    updateStars() {
        const progress = this.loadProgress();
        
        document.querySelectorAll('.star').forEach(star => {
            const level = star.dataset.level;
            const starNum = parseInt(star.dataset.star);
            const levelProgress = progress[level];
            
            if (levelProgress && levelProgress.stars >= starNum) {
                star.classList.add('earned');
            }
        });
    }

    startBackgroundAnimation() {
        const animate = () => {
            if (this.currentScreen === 'gameScreen' && !this.isPaused) {
                this.drawQuestionVisual();
            }
            this.animationId = requestAnimationFrame(animate);
        };
        animate();
    }
}

// Global functions for HTML onclick events
function showMainMenu() {
    game.showScreen('mainMenu');
}

function showLevelSelect() {
    game.showScreen('levelSelect');
}

function showSettings() {
    game.showScreen('settingsScreen');
}

function showAchievements() {
    game.showScreen('achievementsScreen');
    if (typeof AchievementManager !== 'undefined') {
        AchievementManager.displayAchievements();
    }
}

function startGame(gameType) {
    game.startGame(gameType);
}

function pauseGame() {
    game.pauseGame();
}

function resumeGame() {
    game.resumeGame();
}

function restartLevel() {
    game.restartLevel();
}

function nextLevel() {
    game.nextLevel();
}

function showHint() {
    game.showHint();
}

function skipQuestion() {
    game.skipQuestion();
}

// Initialize game when page loads
let game;
window.addEventListener('load', () => {
    game = new KidsLearningGame();
});


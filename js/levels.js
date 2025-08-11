// Level Management System
class LevelManager {
    static getLevelData(gameType, level) {
        const levels = this.getAllLevels();
        return levels[gameType] && levels[gameType][level] ? levels[gameType][level] : null;
    }

    static getAllLevels() {
        return {
            numbers: {
                1: {
                    title: "Counting Fun",
                    description: "Learn to count from 1 to 10",
                    questions: [
                        {
                            question: "How many stars do you see? ⭐",
                            options: ["3", "4", "5", "6"],
                            correctAnswer: 2,
                            visual: { count: 5, emoji: "⭐" },
                            hint: "Count each star carefully!",
                            feedback: {
                                correct: "🎉 Perfect! You counted 5 stars!",
                                wrong: "🤔 Count again! Look at each star."
                            }
                        },
                        {
                            question: "What comes after 7?",
                            options: ["6", "8", "9", "10"],
                            correctAnswer: 1,
                            hint: "Think about counting: 1, 2, 3, 4, 5, 6, 7, ?",
                            feedback: {
                                correct: "🌟 Great! 8 comes after 7!",
                                wrong: "🔢 Remember the counting order!"
                            }
                        },
                        {
                            question: "How many apples? 🍎",
                            options: ["2", "3", "4", "5"],
                            correctAnswer: 1,
                            visual: { count: 3, emoji: "🍎" },
                            hint: "Count the red apples!",
                            feedback: {
                                correct: "🍎 Excellent! 3 delicious apples!",
                                wrong: "🍎 Count each apple one by one!"
                            }
                        },
                        {
                            question: "What is 2 + 3?",
                            options: ["4", "5", "6", "7"],
                            correctAnswer: 1,
                            hint: "Use your fingers to help count!",
                            feedback: {
                                correct: "🧮 Amazing! 2 + 3 = 5!",
                                wrong: "🤲 Try using your fingers to add!"
                            }
                        },
                        {
                            question: "Which number is bigger: 6 or 4?",
                            options: ["4", "6", "They're the same", "I don't know"],
                            correctAnswer: 1,
                            hint: "Think about which comes later when counting!",
                            feedback: {
                                correct: "📏 Perfect! 6 is bigger than 4!",
                                wrong: "📊 Remember: bigger numbers come later when counting!"
                            }
                        }
                    ]
                },
                2: {
                    title: "Addition Adventure",
                    description: "Learn simple addition",
                    questions: [
                        {
                            question: "What is 4 + 2?",
                            options: ["5", "6", "7", "8"],
                            correctAnswer: 1,
                            visual: { count: 4, emoji: "🟦" },
                            hint: "Count 4 blue squares, then add 2 more!",
                            feedback: {
                                correct: "🎯 Fantastic! 4 + 2 = 6!",
                                wrong: "🧮 Try counting step by step!"
                            }
                        },
                        {
                            question: "How many toys in total? 🧸🧸 + 🚗🚗🚗",
                            options: ["4", "5", "6", "7"],
                            correctAnswer: 1,
                            hint: "Count the teddy bears, then count the cars, then add them together!",
                            feedback: {
                                correct: "🎪 Super! 2 bears + 3 cars = 5 toys!",
                                wrong: "🧸 Count each group separately, then add!"
                            }
                        },
                        {
                            question: "What is 1 + 1 + 1?",
                            options: ["2", "3", "4", "5"],
                            correctAnswer: 1,
                            hint: "Add one at a time!",
                            feedback: {
                                correct: "🎊 Brilliant! Three ones make 3!",
                                wrong: "1️⃣ Add each 1 carefully!"
                            }
                        },
                        {
                            question: "If you have 3 cookies and get 4 more, how many do you have?",
                            options: ["6", "7", "8", "9"],
                            correctAnswer: 1,
                            visual: { count: 3, emoji: "🍪" },
                            hint: "Start with 3 cookies and add 4 more!",
                            feedback: {
                                correct: "🍪 Yummy! 3 + 4 = 7 cookies!",
                                wrong: "🍪 Count your starting cookies, then add the new ones!"
                            }
                        },
                        {
                            question: "What is 5 + 0?",
                            options: ["0", "5", "10", "50"],
                            correctAnswer: 1,
                            hint: "When you add zero, what happens?",
                            feedback: {
                                correct: "🎈 Perfect! Adding zero doesn't change the number!",
                                wrong: "0️⃣ Zero means nothing is added!"
                            }
                        }
                    ]
                },
                3: {
                    title: "Subtraction Station",
                    description: "Learn simple subtraction",
                    questions: [
                        {
                            question: "What is 5 - 2?",
                            options: ["2", "3", "4", "7"],
                            correctAnswer: 1,
                            visual: { count: 5, emoji: "🌟" },
                            hint: "Start with 5 stars and take away 2!",
                            feedback: {
                                correct: "⭐ Excellent! 5 - 2 = 3!",
                                wrong: "➖ Start with 5 and count backwards 2 steps!"
                            }
                        },
                        {
                            question: "You have 8 balloons and 3 fly away. How many are left?",
                            options: ["4", "5", "6", "11"],
                            correctAnswer: 1,
                            hint: "Start with 8 and take away 3!",
                            feedback: {
                                correct: "🎈 Great! 8 - 3 = 5 balloons left!",
                                wrong: "🎈 Count how many balloons stay with you!"
                            }
                        },
                        {
                            question: "What is 10 - 1?",
                            options: ["8", "9", "10", "11"],
                            correctAnswer: 1,
                            hint: "What number comes just before 10?",
                            feedback: {
                                correct: "🔟 Perfect! 10 - 1 = 9!",
                                wrong: "🔢 Think about counting backwards from 10!"
                            }
                        },
                        {
                            question: "If you eat 2 of your 6 candies, how many are left?",
                            options: ["3", "4", "5", "8"],
                            correctAnswer: 1,
                            visual: { count: 6, emoji: "🍬" },
                            hint: "Start with 6 candies and eat 2!",
                            feedback: {
                                correct: "🍭 Sweet! 6 - 2 = 4 candies left!",
                                wrong: "🍬 Count what's left after eating some!"
                            }
                        },
                        {
                            question: "What is 7 - 7?",
                            options: ["0", "7", "14", "1"],
                            correctAnswer: 0,
                            hint: "What happens when you take away everything?",
                            feedback: {
                                correct: "🎯 Amazing! When you take away everything, you have 0!",
                                wrong: "0️⃣ If you take away all 7, nothing is left!"
                            }
                        }
                    ]
                }
            },
            letters: {
                1: {
                    title: "Alphabet Adventure",
                    description: "Learn the first letters A-F",
                    questions: [
                        {
                            question: "What letter is this?",
                            options: ["A", "B", "C", "D"],
                            correctAnswer: 0,
                            visual: { letter: "A" },
                            hint: "This is the very first letter of the alphabet!",
                            feedback: {
                                correct: "🅰️ Awesome! This is the letter A!",
                                wrong: "🔤 This is A, the first letter!"
                            }
                        },
                        {
                            question: "Which letter comes after A?",
                            options: ["A", "B", "C", "Z"],
                            correctAnswer: 1,
                            hint: "Sing the alphabet song: A, B, C...",
                            feedback: {
                                correct: "🅱️ Beautiful! B comes after A!",
                                wrong: "🎵 Remember the alphabet song!"
                            }
                        },
                        {
                            question: "What sound does 'C' make?",
                            options: ["Buh", "Cuh", "Duh", "Aah"],
                            correctAnswer: 1,
                            visual: { letter: "C" },
                            hint: "Think of the word 'Cat'!",
                            feedback: {
                                correct: "🐱 Correct! C makes the 'Cuh' sound like in Cat!",
                                wrong: "🔊 Think about how 'Cat' starts!"
                            }
                        },
                        {
                            question: "Which letter looks like a circle with a line?",
                            options: ["A", "B", "D", "O"],
                            correctAnswer: 2,
                            hint: "It's like the letter O but with a straight line!",
                            feedback: {
                                correct: "🌟 Brilliant! D looks like a circle with a line!",
                                wrong: "👀 Look for the letter that's round with a straight edge!"
                            }
                        },
                        {
                            question: "What letter does 'Elephant' start with?",
                            options: ["A", "B", "C", "E"],
                            correctAnswer: 3,
                            hint: "Listen to the first sound: Eh-lephant!",
                            feedback: {
                                correct: "🐘 Excellent! Elephant starts with E!",
                                wrong: "🐘 Listen to the beginning sound of Elephant!"
                            }
                        }
                    ]
                },
                2: {
                    title: "Letter Sounds",
                    description: "Match letters with their sounds",
                    questions: [
                        {
                            question: "What letter does 'Ball' start with?",
                            options: ["A", "B", "C", "D"],
                            correctAnswer: 1,
                            hint: "Listen: Buh-all!",
                            feedback: {
                                correct: "⚽ Brilliant! Ball starts with B!",
                                wrong: "🏀 Listen to the first sound: Buh!"
                            }
                        },
                        {
                            question: "Which word starts with 'F'?",
                            options: ["Dog", "Cat", "Fish", "Bird"],
                            correctAnswer: 2,
                            hint: "Think about what swims in water!",
                            feedback: {
                                correct: "🐠 Fantastic! Fish starts with F!",
                                wrong: "🐟 Which animal swims and starts with 'Fff'?"
                            }
                        },
                        {
                            question: "What sound does 'G' make?",
                            options: ["Juh", "Guh", "Huh", "Fuh"],
                            correctAnswer: 1,
                            visual: { letter: "G" },
                            hint: "Think of the word 'Goat'!",
                            feedback: {
                                correct: "🐐 Great! G makes the 'Guh' sound!",
                                wrong: "🔊 Think about how 'Goat' begins!"
                            }
                        },
                        {
                            question: "Which letter comes before 'J'?",
                            options: ["H", "I", "K", "G"],
                            correctAnswer: 1,
                            hint: "Count the alphabet: G, H, ?, J",
                            feedback: {
                                correct: "🎯 Perfect! I comes before J!",
                                wrong: "🔤 Remember: H, I, J!"
                            }
                        },
                        {
                            question: "What letter does 'Hat' start with?",
                            options: ["G", "H", "I", "J"],
                            correctAnswer: 1,
                            hint: "Listen: Huh-at!",
                            feedback: {
                                correct: "👒 Hooray! Hat starts with H!",
                                wrong: "🎩 Listen to the beginning: Huh!"
                            }
                        }
                    ]
                }
            },
            colors: {
                1: {
                    title: "Rainbow Colors",
                    description: "Learn basic colors",
                    questions: [
                        {
                            question: "What color is this?",
                            options: ["Blue", "Red", "Green", "Yellow"],
                            correctAnswer: 1,
                            visual: { colors: ["#ff6b6b"], shapes: ["circle"] },
                            hint: "This is the color of strawberries and roses!",
                            feedback: {
                                correct: "🌹 Wonderful! This is red!",
                                wrong: "🍓 Think about strawberries and roses!"
                            }
                        },
                        {
                            question: "What color do you get when you mix red and yellow?",
                            options: ["Purple", "Orange", "Green", "Pink"],
                            correctAnswer: 1,
                            hint: "Think about the color of oranges!",
                            feedback: {
                                correct: "🍊 Outstanding! Red + Yellow = Orange!",
                                wrong: "🎨 Think about what color oranges are!"
                            }
                        },
                        {
                            question: "What color is the sun?",
                            options: ["Blue", "Red", "Yellow", "Purple"],
                            correctAnswer: 2,
                            hint: "Look up at the bright sun in the sky!",
                            feedback: {
                                correct: "☀️ Brilliant! The sun is yellow!",
                                wrong: "🌞 Think about the bright color of sunshine!"
                            }
                        },
                        {
                            question: "Which shape is blue?",
                            options: ["Circle", "Square", "Triangle", "All of them"],
                            correctAnswer: 1,
                            visual: { colors: ["#ff6b6b", "#74b9ff", "#00b894"], shapes: ["circle", "square", "triangle"] },
                            hint: "Look for the square shape!",
                            feedback: {
                                correct: "🟦 Perfect! The square is blue!",
                                wrong: "🔷 Look for the four-sided shape!"
                            }
                        },
                        {
                            question: "What color is grass?",
                            options: ["Blue", "Red", "Green", "Purple"],
                            correctAnswer: 2,
                            hint: "Think about the color of leaves and trees!",
                            feedback: {
                                correct: "🌱 Great! Grass is green!",
                                wrong: "🌿 Think about nature and plants!"
                            }
                        }
                    ]
                },
                2: {
                    title: "Color Mixing",
                    description: "Learn how colors mix together",
                    questions: [
                        {
                            question: "What color do you get when you mix blue and yellow?",
                            options: ["Purple", "Orange", "Green", "Pink"],
                            correctAnswer: 2,
                            hint: "Think about the color of leaves!",
                            feedback: {
                                correct: "🌿 Excellent! Blue + Yellow = Green!",
                                wrong: "🎨 Mix the colors in your mind!"
                            }
                        },
                        {
                            question: "What color do you get when you mix red and blue?",
                            options: ["Orange", "Green", "Purple", "Yellow"],
                            correctAnswer: 2,
                            hint: "Think about the color of grapes!",
                            feedback: {
                                correct: "🍇 Perfect! Red + Blue = Purple!",
                                wrong: "🎨 Think about mixing these two colors!"
                            }
                        },
                        {
                            question: "Which color is NOT a primary color?",
                            options: ["Red", "Blue", "Green", "Yellow"],
                            correctAnswer: 2,
                            hint: "Primary colors can't be made by mixing other colors!",
                            feedback: {
                                correct: "🎯 Right! Green is made by mixing blue and yellow!",
                                wrong: "🎨 Primary colors are red, blue, and yellow!"
                            }
                        },
                        {
                            question: "What color is made by mixing all colors together?",
                            options: ["White", "Black", "Brown", "Gray"],
                            correctAnswer: 2,
                            hint: "Think about what happens when you mix paint colors!",
                            feedback: {
                                correct: "🎨 Amazing! Mixing all colors makes brown!",
                                wrong: "🖌️ When you mix lots of paint colors, they get muddy!"
                            }
                        },
                        {
                            question: "What color do you see when there's no light?",
                            options: ["White", "Black", "Gray", "Brown"],
                            correctAnswer: 1,
                            hint: "Think about nighttime when it's very dark!",
                            feedback: {
                                correct: "🌙 Correct! Black is the absence of light!",
                                wrong: "🌚 Think about what you see in complete darkness!"
                            }
                        }
                    ]
                }
            },
            memory: {
                1: {
                    title: "Memory Match",
                    description: "Remember and match patterns",
                    questions: [
                        {
                            question: "Which emoji was in the sequence: 🐶, 🐱, ?, 🐸",
                            options: ["🐭", "🐰", "🐻", "🐼"],
                            correctAnswer: 1,
                            hint: "Think about cute animals!",
                            feedback: {
                                correct: "🐰 Perfect memory! It was the bunny!",
                                wrong: "🧠 Try to remember the sequence!"
                            }
                        },
                        {
                            question: "What color was shown first: Red, Blue, ?, Green",
                            options: ["Yellow", "Purple", "Orange", "Pink"],
                            correctAnswer: 0,
                            hint: "Think about rainbow colors!",
                            feedback: {
                                correct: "🌈 Great memory! Yellow was third!",
                                wrong: "🎨 Try to remember the color order!"
                            }
                        },
                        {
                            question: "How many stars were shown? ⭐⭐⭐",
                            options: ["2", "3", "4", "5"],
                            correctAnswer: 1,
                            hint: "Count carefully!",
                            feedback: {
                                correct: "⭐ Excellent counting and memory!",
                                wrong: "🔢 Look again and count each star!"
                            }
                        },
                        {
                            question: "Which number was missing: 1, 2, ?, 4, 5",
                            options: ["2", "3", "4", "6"],
                            correctAnswer: 1,
                            hint: "Count in order!",
                            feedback: {
                                correct: "🔢 Perfect! 3 was missing!",
                                wrong: "📊 Count from 1 to 5!"
                            }
                        },
                        {
                            question: "What shape came after the circle: ⭕, 🔺, ?",
                            options: ["⭕", "🔺", "⬜", "🔶"],
                            correctAnswer: 2,
                            hint: "Look at the pattern!",
                            feedback: {
                                correct: "🔲 Amazing pattern recognition!",
                                wrong: "👀 Look at what shapes were shown!"
                            }
                        }
                    ]
                },
                2: {
                    title: "Pattern Power",
                    description: "Complete the patterns",
                    questions: [
                        {
                            question: "Complete the pattern: 🔴, 🔵, 🔴, 🔵, ?",
                            options: ["🔴", "🔵", "🟡", "🟢"],
                            correctAnswer: 0,
                            hint: "Look at what comes next in the repeating pattern!",
                            feedback: {
                                correct: "🎯 Perfect! The pattern repeats: red, blue, red, blue, red!",
                                wrong: "🔄 Look for the repeating pattern!"
                            }
                        },
                        {
                            question: "What comes next: 1, 2, 3, 1, 2, 3, ?",
                            options: ["1", "2", "3", "4"],
                            correctAnswer: 0,
                            hint: "The pattern repeats every 3 numbers!",
                            feedback: {
                                correct: "🔢 Brilliant! The pattern starts over with 1!",
                                wrong: "🔄 Look for the repeating sequence!"
                            }
                        },
                        {
                            question: "Complete: Big, Small, Big, Small, ?",
                            options: ["Big", "Small", "Medium", "Tiny"],
                            correctAnswer: 0,
                            hint: "What size comes next in the pattern?",
                            feedback: {
                                correct: "📏 Excellent! Big comes next!",
                                wrong: "📐 Look at the alternating pattern!"
                            }
                        },
                        {
                            question: "What's next: 🌙, ⭐, 🌙, ⭐, ?",
                            options: ["🌙", "⭐", "☀️", "🌍"],
                            correctAnswer: 0,
                            hint: "Night sky pattern!",
                            feedback: {
                                correct: "🌙 Wonderful! Moon comes next!",
                                wrong: "🌌 Look at the night sky pattern!"
                            }
                        },
                        {
                            question: "Complete: A, B, A, B, ?",
                            options: ["A", "B", "C", "D"],
                            correctAnswer: 0,
                            hint: "Letter pattern repeating!",
                            feedback: {
                                correct: "🔤 Amazing! A comes next in the pattern!",
                                wrong: "📝 Look at the alternating letters!"
                            }
                        }
                    ]
                }
            }
        };
    }

    static getMaxLevel(gameType) {
        const levels = this.getAllLevels();
        return levels[gameType] ? Object.keys(levels[gameType]).length : 0;
    }

    static getAllGameTypes() {
        return ['numbers', 'letters', 'colors', 'memory'];
    }

    static getGameTypeInfo() {
        return {
            numbers: {
                title: "Number Land",
                description: "Learn counting and basic math!",
                icon: "🔢",
                color: "#74b9ff"
            },
            letters: {
                title: "Alphabet Forest",
                description: "Discover letters and words!",
                icon: "🔤",
                color: "#00b894"
            },
            colors: {
                title: "Rainbow Valley",
                description: "Explore colors and shapes!",
                icon: "🎨",
                color: "#fd79a8"
            },
            memory: {
                title: "Memory Palace",
                description: "Test your memory skills!",
                icon: "🧠",
                color: "#fdcb6e"
            }
        };
    }
}


// ============ HAMBURGER MENU ============
        const hamburger = document.getElementById('hamburger');
        const navLinks = document.getElementById('navLinks');

        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        // Close menu when link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });

        // ============ INTERSECTION OBSERVER ============
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        document.querySelectorAll('.card').forEach(card => {
            observer.observe(card);
        });

        // ============ GAME ============
        const gameData = [
            { spirit: 'Chochoł', character: 'Poecie', meaning: 'Śpiąca siła polskości' },
            { spirit: 'Widmo', character: 'Marysi', meaning: 'Ideał honoru i czynu' },
            { spirit: 'Stańczyk', character: 'Dziennikarzowi', meaning: 'Intelektualne przebudzenie' },
            { spirit: 'Zawisza Czarny', character: 'Isia', meaning: 'Ideał honoru i czynu' },
            { spirit: 'Upiór', character: 'Marysi', meaning: 'Zbrodnie i zdrada Polski' },
            { spirit: 'Hetman', character: 'Panu Młodemu', meaning: 'Przeszłość i pycha' },
            { spirit: 'Wernyhora', character: 'Gospodarzowi', meaning: 'Nadzieja na odrodzenie' }
        ];

        let gameState = {
            selected: { spirit: null, character: null, meaning: null },
            pairs: []
        };

        function initializeGame() {
            const spiritsContainer = document.getElementById('gameSpirits');
            const charactersContainer = document.getElementById('gameCharacters');
            const meaningsContainer = document.getElementById('gameMeanings');

            spiritsContainer.innerHTML = '';
            charactersContainer.innerHTML = '';
            meaningsContainer.innerHTML = '';

            gameData.forEach((pair, index) => {
                const spiritDiv = createGameItem(pair.spirit, 'spirit', index);
                const characterDiv = createGameItem(pair.character, 'character', index);
                const meaningDiv = createGameItem(pair.meaning, 'meaning', index);

                spiritsContainer.appendChild(spiritDiv);
                charactersContainer.appendChild(characterDiv);
                meaningsContainer.appendChild(meaningDiv);
            });

            gameState = {
                selected: { spirit: null, character: null, meaning: null },
                pairs: []
            };

            document.getElementById('gameResult').classList.remove('show');
        }

        function createGameItem(text, type, correctIndex) {
            const div = document.createElement('div');
            div.className = 'game-item';
            div.textContent = text;
            div.dataset.type = type;
            div.dataset.index = correctIndex;

            div.addEventListener('click', () => selectItem(div, type));

            return div;
        }

        function selectItem(element, type) {
            const currentSelected = document.querySelector(`.game-item[data-type="${type}"].selected`);
            if (currentSelected && currentSelected !== element) {
                currentSelected.classList.remove('selected');
            }

            element.classList.toggle('selected');
            gameState.selected[type] = element.classList.contains('selected') ? element : null;

            checkSelection();
        }

        function checkSelection() {
            if (gameState.selected.spirit && gameState.selected.character && gameState.selected.meaning) {
                const spiritIndex = gameState.selected.spirit.dataset.index;
                const characterIndex = gameState.selected.character.dataset.index;
                const meaningIndex = gameState.selected.meaning.dataset.index;

                if (spiritIndex === characterIndex && characterIndex === meaningIndex) {
                    // Correct!
                    gameState.selected.spirit.classList.add('correct');
                    gameState.selected.character.classList.add('correct');
                    gameState.selected.meaning.classList.add('correct');

                    gameState.pairs.push({
                        spirit: gameState.selected.spirit,
                        character: gameState.selected.character,
                        meaning: gameState.selected.meaning
                    });

                    // Disable correct items
                    gameState.selected.spirit.style.pointerEvents = 'none';
                    gameState.selected.character.style.pointerEvents = 'none';
                    gameState.selected.meaning.style.pointerEvents = 'none';

                    setTimeout(() => {
                        gameState.selected = { spirit: null, character: null, meaning: null };
                    }, 300);
                } else {
                    // Incorrect
                    gameState.selected.spirit.classList.add('incorrect');
                    gameState.selected.character.classList.add('incorrect');
                    gameState.selected.meaning.classList.add('incorrect');

                    setTimeout(() => {
                        gameState.selected.spirit?.classList.remove('incorrect', 'selected');
                        gameState.selected.character?.classList.remove('incorrect', 'selected');
                        gameState.selected.meaning?.classList.remove('incorrect', 'selected');
                        gameState.selected = { spirit: null, character: null, meaning: null };
                    }, 500);
                }
            }
        }

        document.getElementById('checkBtn').addEventListener('click', () => {
            const score = gameState.pairs.length;
            const total = gameData.length;
            const resultDiv = document.getElementById('gameResult');
            const scoreDisplay = document.getElementById('scoreDisplay');

            scoreDisplay.textContent = `${score}/${total}`;
            resultDiv.classList.add('show');
        });

        document.getElementById('resetBtn').addEventListener('click', () => {
            initializeGame();
        });

        // Initialize game on page load
        initializeGame();
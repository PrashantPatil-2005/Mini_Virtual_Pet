document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const petEl = document.getElementById('pet');
    const happinessBar = document.getElementById('happiness-bar');
    const hungerBar = document.getElementById('hunger-bar');
    const feedButton = document.getElementById('feed-button');
    const playButton = document.getElementById('play-button');
    const resetButton = document.getElementById('reset-button');
    
    // Pet State
    let pet = {
        happiness: 50,
        hunger: 50,
    };

    // --- State Management ---
    function saveState() {
        localStorage.setItem('virtualPetState', JSON.stringify(pet));
    }

    function loadState() {
        const savedState = localStorage.getItem('virtualPetState');
        if (savedState) {
            pet = JSON.parse(savedState);
        }
    }

    // --- UI Update Functions ---
    function updateUI() {
        // Update progress bars
        happinessBar.value = pet.happiness;
        hungerBar.value = pet.hunger;
        
        // Update hunger bar color based on value
        if(pet.hunger < 30) {
            hungerBar.style.setProperty('--progress-color', '#f44336'); // Red for low hunger (good)
        } else if (pet.hunger < 70) {
            hungerBar.style.setProperty('--progress-color', '#ffeb3b'); // Yellow for medium
        } else {
            hungerBar.style.setProperty('--progress-color', '#4CAF50'); // Green for high hunger (bad)
        }


        // Update pet's face based on mood
        if (pet.happiness > 70 && pet.hunger < 50) {
            petEl.textContent = '😄'; // Very Happy
        } else if (pet.happiness > 40) {
            petEl.textContent = '😊'; // Content
        } else if (pet.hunger > 70) {
            petEl.textContent = '😠'; // Hungry
        } else {
            petEl.textContent = '😐'; // Neutral/Sad
        }
        
        checkGameOver();
    }
    
    function triggerAnimation(animationClass) {
        petEl.classList.add(animationClass);
        // Remove class after animation ends to allow re-triggering
        setTimeout(() => {
            petEl.classList.remove(animationClass);
        }, 500); // Duration should match CSS animation time
    }

    // --- Game Logic ---
    function feed() {
        pet.hunger = Math.max(0, pet.hunger - 15);
        pet.happiness = Math.min(100, pet.happiness + 5);
        triggerAnimation('animate-eat');
        updateAndSave();
    }

    function play() {
        pet.happiness = Math.min(100, pet.happiness + 15);
        pet.hunger = Math.min(100, pet.hunger + 10);
        triggerAnimation('animate-happy');
        updateAndSave();
    }
    
    function timePasses() {
        pet.happiness = Math.max(0, pet.happiness - 3);
        pet.hunger = Math.min(100, pet.hunger + 3);
        updateAndSave();
    }
    
    function checkGameOver() {
        if (pet.happiness <= 0 || pet.hunger >= 100) {
            petEl.textContent = '👻';
            alert('Oh no! Your pet ran away. Create a new one.');
            resetPet();
        }
    }

    function resetPet() {
        pet.happiness = 50;
        pet.hunger = 50;
        updateAndSave();
    }
    
    function updateAndSave() {
        updateUI();
        saveState();
    }

    // --- Event Listeners and Initialization ---
    feedButton.addEventListener('click', feed);
    playButton.addEventListener('click', play);
    resetButton.addEventListener('click', resetPet);

    // Load saved state and start game loop
    loadState();
    setInterval(timePasses, 5000); // Time passes every 5 seconds
    updateUI(); // Initial UI render
});
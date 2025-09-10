document.addEventListener('DOMContentLoaded', () => {

    // --- Element Selections ---
    const ingredientsTextInput = document.getElementById('ingredients-text');
    const ingredientImageInput = document.getElementById('ingredient-image');
    const findRecipesBtn = document.getElementById('find-recipes-btn');
    const showFavoritesBtn = document.getElementById('show-favorites-btn');
    const resultsSection = document.getElementById('results-section');
    const recipeResultsContainer = document.getElementById('recipe-results');
    const loader = document.getElementById('loader');
    const noResults = document.getElementById('no-results');
    const resultsTitle = document.getElementById('results-title');
    const modal = document.getElementById('recipe-modal');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const modalContent = document.getElementById('modal-content');
    const difficultyFilter = document.getElementById('difficulty-filter');
    const timeFilter = document.getElementById('time-filter');
    const dietaryCheckboxes = document.querySelectorAll('input[type="checkbox"]');

    let favorites = JSON.parse(localStorage.getItem('favoriteRecipes')) || [];

    /**
     * Waits for external data (from recipes.js) to be loaded, then initializes the app.
     * This prevents errors caused by script load order.
     */
    function waitForDataAndInit() {
        if (typeof recipeDatabase !== 'undefined' && typeof ingredientSubstitutions !== 'undefined') {
            // Data is loaded, safe to initialize the application
            initializeApp();
        } else {
            // Data not loaded yet, check again in 100ms
            setTimeout(waitForDataAndInit, 100);
        }
    }

    /**
     * Attaches all event listeners and sets up the main application logic.
     */
    function initializeApp() {
        findRecipesBtn.addEventListener('click', findRecipes);
        ingredientImageInput.addEventListener('change', handleImageUpload);
        closeModalBtn.addEventListener('click', closeModal);
        window.addEventListener('click', (event) => {
            if (event.target === modal) {
                closeModal();
            }
        });
        showFavoritesBtn.addEventListener('click', displayFavoriteRecipes);
        difficultyFilter.addEventListener('change', findRecipes);
        timeFilter.addEventListener('change', findRecipes);
        dietaryCheckboxes.forEach(checkbox => checkbox.addEventListener('change', handleDietaryCheckboxChange));
        console.log("Application Initialized Successfully.");
    }


    /**
     * Handles the logic for dietary preference checkboxes to ensure mutual exclusivity
     * between vegetarian/vegan and non-vegetarian options.
     */
    function handleDietaryCheckboxChange(e) {
        const changedCheckbox = e.target;
        const isChecked = changedCheckbox.checked;
        const value = changedCheckbox.value;

        const vegetarianCheckbox = document.querySelector('input[value="vegetarian"]');
        const veganCheckbox = document.querySelector('input[value="vegan"]');
        const nonVegetarianCheckbox = document.querySelector('input[value="non-vegetarian"]');

        if (isChecked) {
            if (value === 'non-vegetarian') {
                vegetarianCheckbox.checked = false;
                veganCheckbox.checked = false;
            } else if (value === 'vegetarian' || value === 'vegan') {
                nonVegetarianCheckbox.checked = false;
                if (value === 'vegan') vegetarianCheckbox.checked = true; // Vegan is a subset of vegetarian
            }
        }
    }
    
    /**
     * Handles the image upload, converts it to base64, and triggers ingredient recognition.
     */
    async function handleImageUpload(event) {
        const file = event.target.files[0];
        if (!file) return;

        loader.classList.remove('hidden');
        resultsSection.classList.add('hidden');
        noResults.classList.add('hidden');
        
        const reader = new FileReader();
        reader.onloadend = async () => {
            const base64Data = reader.result.split(',')[1];
            try {
                const ingredients = await recognizeIngredients(base64Data);
                ingredientsTextInput.value = ingredients;
                findRecipes(); // Automatically find recipes after recognition
            } catch (error) {
                console.error("Error recognizing ingredients:", error);
                let errorMessage = "Could not recognize ingredients. ";
                if (error.message.includes('status 500')) {
                    errorMessage += "A server error occurred. Please check the Netlify function logs and ensure your API key is set correctly.";
                } else if (error.message.includes('status 400')) {
                    errorMessage += "There might be an issue with the image or API key.";
                } else {
                    errorMessage += "Please try again or enter them manually.";
                }
                resultsSection.classList.remove('hidden');
                noResults.classList.remove('hidden');
                noResults.textContent = errorMessage;
                loader.classList.add('hidden');
            }
        };
        reader.readAsDataURL(file);
    }

    /**
     * Calls the serverless function to recognize ingredients from a base64 encoded image.
     */
    async function recognizeIngredients(base64ImageData) {
        const functionUrl = '/.netlify/functions/recognize-ingredients';

        const response = await fetch(functionUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ imageData: base64ImageData })
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error("Serverless function error response:", errorText);
            try {
                const errorData = JSON.parse(errorText);
                throw new Error(errorData.error || `Request failed with status ${response.status}`);
            } catch (e) {
                 throw new Error(`Request failed with status ${response.status}. Could not parse error response.`);
            }
        }

        const result = await response.json();
        const text = result.ingredients;
        
        if (text && text.toLowerCase().trim() !== 'none') {
            return text.trim();
        } else {
            throw new Error("No ingredients recognized by the API.");
        }
    }

    /**
     * Main function to find and display recipes based on user input and filters.
     */
    function findRecipes() {
        loader.classList.remove('hidden');
        resultsSection.classList.remove('hidden');
        recipeResultsContainer.innerHTML = '';
        noResults.classList.add('hidden');
        resultsTitle.textContent = "Suggested Recipes";

        const userIngredients = ingredientsTextInput.value
            .toLowerCase()
            .split(',')
            .map(item => item.trim())
            .filter(item => item);

        if (userIngredients.length === 0) {
            loader.classList.add('hidden');
            noResults.classList.remove('hidden');
            noResults.textContent = "Please enter some ingredients to get started.";
            return;
        }

        const selectedDietary = Array.from(dietaryCheckboxes)
            .filter(checkbox => checkbox.checked)
            .map(checkbox => checkbox.value);
        
        const difficulty = difficultyFilter.value;
        const maxTime = parseInt(timeFilter.value, 10);

        setTimeout(() => {
            const matchedRecipes = recipeDatabase.filter(recipe => {
                 const dietMatch = selectedDietary.length === 0 || selectedDietary.every(diet => {
                    if (diet === 'non-vegetarian') {
                        return !recipe.dietary.includes('vegetarian') && !recipe.dietary.includes('vegan');
                    }
                    return recipe.dietary.includes(diet);
                });

                const difficultyMatch = difficulty === 'all' || recipe.difficulty === difficulty;
                const timeMatch = isNaN(maxTime) || recipe.time <= maxTime;

                if (!dietMatch || !difficultyMatch || !timeMatch) {
                    return false;
                }

                let matchCount = 0;
                const requiredIngredients = recipe.ingredients.map(ing => ing.toLowerCase());

                userIngredients.forEach(userIng => {
                    if (requiredIngredients.includes(userIng)) {
                        matchCount++;
                    }
                });
                
                recipe.matchCount = matchCount;
                return matchCount > 0;
            });

            matchedRecipes.sort((a, b) => b.matchCount - a.matchCount);
            displayRecipes(matchedRecipes, userIngredients);
            loader.classList.add('hidden');
        }, 500);
    }
    
    /**
     * Displays a list of recipes in the results container.
     */
    function displayRecipes(recipes, userIngredients = []) {
        recipeResultsContainer.innerHTML = '';
        if (recipes.length === 0) {
            noResults.classList.remove('hidden');
            noResults.textContent = "No recipes found matching your criteria.";
        } else {
            noResults.classList.add('hidden');
        }

        recipes.forEach(recipe => {
            const isFavorite = favorites.some(fav => fav.title === recipe.title);
            const card = document.createElement('div');
            card.className = 'recipe-card bg-white rounded-lg shadow-md overflow-hidden transform hover:scale-105 transition-transform duration-300 relative';
           
            const missingIngredients = recipe.ingredients.filter(ing => !userIngredients.includes(ing.toLowerCase()));
            
            let ingredientsHtml = `
                <p class="text-gray-600"><strong class="font-semibold">You have:</strong> ${recipe.matchCount} / ${recipe.ingredients.length} ingredients</p>
            `;

            if (missingIngredients.length > 0) {
                 ingredientsHtml += `<p class="text-sm text-red-500 mt-1"><strong>Missing:</strong> ${missingIngredients.join(', ')}</p>`;
            }

            card.innerHTML = `
                <div class="p-6">
                    <h3 class="text-xl font-bold mb-2">${recipe.title}</h3>
                    <div class="text-sm text-gray-500 mb-4">
                        <span>${recipe.time} mins</span> | <span>${recipe.difficulty}</span>
                    </div>
                    ${ingredientsHtml}
                     <button class="view-recipe-btn mt-4 bg-green-500 text-white py-2 px-4 rounded-full hover:bg-green-600 transition-colors">View Recipe</button>
                </div>
                <i class="favorite-icon ${isFavorite ? 'fas' : 'far'} fa-heart text-red-500" data-title="${recipe.title}"></i>
            `;

            card.querySelector('.view-recipe-btn').addEventListener('click', () => showRecipeDetails(recipe, userIngredients));
            card.querySelector('.favorite-icon').addEventListener('click', (e) => toggleFavorite(e, recipe));
            recipeResultsContainer.appendChild(card);
        });
    }

    /**
     * Toggles a recipe's favorite status and updates the UI and local storage.
     */
    function toggleFavorite(e, recipe) {
        e.stopPropagation();
        const icon = e.target;
        const isFavorited = favorites.some(fav => fav.title === recipe.title);

        if (isFavorited) {
            favorites = favorites.filter(fav => fav.title !== recipe.title);
            icon.classList.remove('fas');
            icon.classList.add('far');
        } else {
            favorites.push(recipe);
            icon.classList.add('fas');
            icon.classList.remove('far');
        }
        localStorage.setItem('favoriteRecipes', JSON.stringify(favorites));
    }

    /**
     * Displays the user's saved favorite recipes.
     */
    function displayFavoriteRecipes() {
        resultsSection.classList.remove('hidden');
        resultsTitle.textContent = "Your Favorite Recipes";
        difficultyFilter.value = 'all';
        timeFilter.value = 'all';
        dietaryCheckboxes.forEach(cb => cb.checked = false);
        displayRecipes(favorites);
    }
    
    /**
     * Shows a modal with the detailed recipe information.
     */
    function showRecipeDetails(recipe, userIngredients) {
        const missingIngredients = recipe.ingredients.filter(ing => !userIngredients.includes(ing.toLowerCase()));
        
        let substitutionsHtml = '';
        if (missingIngredients.length > 0) {
            const suggestions = getSubstitutionSuggestions(missingIngredients);
            if (Object.keys(suggestions).length > 0) {
                substitutionsHtml = `
                    <div class="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 mt-4 rounded-md">
                        <h4 class="font-bold text-lg mb-2">Substitution Suggestions</h4>
                        <ul class="list-disc list-inside">
                            ${Object.entries(suggestions).map(([ing, sub]) => `<li><strong>${ing}:</strong> You could try using ${sub}.</li>`).join('')}
                        </ul>
                    </div>
                `;
            }
        }

        modalContent.innerHTML = `
            <h2 class="text-3xl font-bold mb-4">${recipe.title}</h2>
            <div class="flex flex-wrap gap-4 text-sm text-gray-600 mb-6">
                <span><i class="fas fa-clock mr-2"></i>${recipe.time} mins</span>
                <span><i class="fas fa-utensils mr-2"></i>${recipe.difficulty}</span>
                <span class="capitalize"><i class="fas fa-leaf mr-2"></i>${recipe.dietary.join(', ') || 'Standard'}</span>
            </div>
            
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
                <div>
                    <h3 class="text-xl font-semibold mb-3 border-b pb-2">Ingredients</h3>
                    <ul class="list-disc list-inside space-y-1">
                        ${recipe.ingredients.map(ing => `<li class="${userIngredients.includes(ing.toLowerCase()) ? 'text-green-600 font-semibold' : 'text-red-500'}">${ing}</li>`).join('')}
                    </ul>
                </div>
                <div>
                     <h3 class="text-xl font-semibold mb-3 border-b pb-2">Nutritional Info (per serving)</h3>
                     <ul class="space-y-1 text-gray-700">
                        <li><strong>Calories:</strong> ${recipe.nutrition.calories}</li>
                        <li><strong>Protein:</strong> ${recipe.nutrition.protein}</li>
                        <li><strong>Fat:</strong> ${recipe.nutrition.fat}</li>
                        <li><strong>Carbs:</strong> ${recipe.nutrition.carbs}</li>
                     </ul>
                </div>
            </div>

            ${substitutionsHtml}

            <div>
                <h3 class="text-xl font-semibold mb-3 border-b pb-2">Instructions</h3>
                <ol class="list-decimal list-inside space-y-3">
                    ${recipe.instructions.map(step => `<li>${step}</li>`).join('')}
                </ol>
            </div>
        `;
        modal.style.display = 'flex';
    }
    
    /**
     * Gets substitution suggestions for a list of missing ingredients.
     */
    function getSubstitutionSuggestions(missingIngredients) {
        const suggestions = {};
        missingIngredients.forEach(ing => {
            const lowerIng = ing.toLowerCase();
            if (ingredientSubstitutions[lowerIng]) {
                suggestions[ing] = ingredientSubstitutions[lowerIng];
            }
        });
        return suggestions;
    }

    /**
     * Hides the recipe detail modal.
     */
    function closeModal() {
        modal.style.display = 'none';
    }

    // Start the application by waiting for data
    waitForDataAndInit();
});


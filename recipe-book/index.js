const API_KEY="cd93cbcb98b24e81b29b46d64956104a";
const recipelistel=document.getElementById('recipe-list')
function displayRecipes(recipes)
{
    recipelistel.innerHTML="";
    recipes.forEach(recipe => {
        const recipeItemel=document.createElement("li");
        recipeItemel.classList.add("recipe-item");
        const recipeimg=document.createElement('img');
        recipeimg.src=recipe.image;
        recipeimg.alt="recipe image";
        const recipetitle=document.createElement('h2')
        recipetitle.innerText=recipe.title;
       const recipeIngrediants=document.createElement('p')
       recipeIngrediants.innerHTML=`
     <strong>Ingredients:</strong> ${recipe.extendedIngredients
        .map((ingredient) => ingredient.original) // FIX: original (not orginal)
        .join(", ")} 

    }
       
       
       `


       const recipeLinkel=document.createElement('a');
       recipeLinkel.href=recipe.sourceUrl;
       recipeLinkel.innerText="View Recipe"



       recipeItemel.appendChild(recipeimg)
       recipeItemel.appendChild(recipetitle)
       recipeItemel.appendChild(recipeIngrediants)
       recipeItemel.appendChild(recipeLinkel)
recipelistel.appendChild(recipeItemel);
    });
}

async function getRecipes()
{
    const response=await fetch(
        `https://api.spoonacular.com/recipes/random?number=20&apiKey=${API_KEY}`
    )
    const data=await response.json()
    return data.recipes;
}
async function init() {
    const recipes=await getRecipes();
    displayRecipes(recipes);
    
}
init();
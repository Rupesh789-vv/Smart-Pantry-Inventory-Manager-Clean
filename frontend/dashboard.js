import { authApi, pantryApi } from "./api.js";

const elements = {
  shell: document.querySelector("#dashboard-shell"),
  loading: document.querySelector("#dashboard-loading"),
  alert: document.querySelector("#dashboard-alert"),
  welcomeName: document.querySelector("#welcome-name"),
  profileName: document.querySelector("#profile-name"),
  profileAvatar: document.querySelector("#profile-avatar"),
  metricItems: document.querySelector("#metric-items"),
  metricExpiring: document.querySelector("#metric-expiring"),
  metricShopping: document.querySelector("#metric-shopping"),
  notificationButton: document.querySelector("#notification-button"),
  notificationCount: document.querySelector("#notification-count"),
  expiryGrid: document.querySelector("#expiry-grid"),
  expirySampleLabel: document.querySelector("#expiry-sample-label"),
  recipes: document.querySelector("#recipes"),
  recipeGrid: document.querySelector("#recipe-grid"),
  recipeStatus: document.querySelector("#recipe-status"),
  shoppingForm: document.querySelector("#shopping-form"),
  shoppingInput: document.querySelector("#shopping-input"),
  shoppingItems: document.querySelector("#shopping-items"),
  shoppingCount: document.querySelector("#shopping-list-count"),
  shoppingNote: document.querySelector("#shopping-list-note"),
  clearCompleted: document.querySelector("#clear-completed"),
  recipeDialog: document.querySelector("#recipe-dialog"),
  recipeDetails: document.querySelector("#recipe-details"),
  scannerDialog: document.querySelector("#scanner-dialog"),
  scanStatus: document.querySelector("#scan-status"),
  scannerVideo: document.querySelector("#scanner-video"),
  barcodeImage: document.querySelector("#barcode-image"),
  menuToggle: document.querySelector("#menu-toggle"),
  navigation: document.querySelector("#primary-navigation")
};

const categoryIds = {
  Fruits: "category-fruits",
  Vegetables: "category-vegetables",
  Dairy: "category-dairy",
  Grains: "category-grains",
  Snacks: "category-snacks",
  Beverages: "category-beverages",
  "Frozen Foods": "category-frozen-foods",
  Spices: "category-spices"
};

const categoryImages = {
  fruit: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?auto=format&fit=crop&w=480&q=80",
  vegetable: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=480&q=80",
  dairy: "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=480&q=80",
  grain: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=480&q=80",
  berry: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=480&q=80",
  bowl: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=80",
  pasta: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=700&q=80",
  soup: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=80",
  toast: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=700&q=80"
};

const sampleShoppingItems = [
  "Bananas", "Baby spinach", "Greek yogurt", "Eggs",
  "Rolled oats", "Lemons", "Cherry tomatoes", "Almond milk"
];

const recipes = [
  { id: "green-bowl", name: "Green garden bowl", category: "Fresh & easy", minutes: 20, difficulty: "Easy", match: 86, image: categoryImages.bowl, ingredients: ["spinach", "avocado", "tomato", "lemon"], steps: ["Wash and dry the greens. Slice the avocado and tomatoes.", "Whisk lemon juice with olive oil, salt, and pepper.", "Toss everything together and finish with the dressing."] },
  { id: "tomato-pasta", name: "Roasted tomato pasta", category: "Weeknight favorite", minutes: 30, difficulty: "Easy", match: 74, image: categoryImages.pasta, ingredients: ["tomato", "pasta", "garlic", "olive oil"], steps: ["Roast tomatoes with garlic and olive oil until soft.", "Cook pasta in salted water until just tender.", "Toss pasta with the roasted tomatoes and a splash of pasta water."] },
  { id: "spinach-frittata", name: "Spinach & feta frittata", category: "Brunch", minutes: 25, difficulty: "Easy", match: 68, image: categoryImages.vegetable, ingredients: ["spinach", "eggs", "feta", "onion"], steps: ["Whisk eggs with a pinch of salt and pepper.", "Soften the onion, then wilt the spinach in an oven-safe pan.", "Pour in the eggs, scatter over feta, and cook until just set."] },
  { id: "rainbow-toast", name: "Rainbow garden toast", category: "Quick bite", minutes: 15, difficulty: "Easy", match: 82, image: categoryImages.toast, ingredients: ["bread", "avocado", "tomato", "yogurt"], steps: ["Toast slices of bread until golden.", "Mash avocado with lemon juice and a little salt.", "Spread over toast and top with tomato and a spoon of yogurt."] },
  { id: "cozy-lentil-soup", name: "Cozy lentil soup", category: "Comfort food", minutes: 40, difficulty: "Easy", match: 63, image: categoryImages.soup, ingredients: ["lentils", "carrot", "tomato", "onion"], steps: ["Soften onion and carrot in a pot.", "Add lentils, tomato, spices, and vegetable stock.", "Simmer until the lentils are tender, then season to taste."] },
  { id: "berry-oats", name: "Berry breakfast oats", category: "Breakfast", minutes: 12, difficulty: "Easy", match: 79, image: categoryImages.berry, ingredients: ["oats", "milk", "berries", "honey"], steps: ["Simmer oats and milk until creamy.", "Spoon into a bowl and top with berries.", "Finish with honey or your favorite seeds."] },
  { id: "lemony-greens", name: "Lemony greens & grains", category: "Lunch", minutes: 25, difficulty: "Easy", match: 71, image: categoryImages.bowl, ingredients: ["quinoa", "spinach", "lemon", "cucumber"], steps: ["Cook the grains according to the package.", "Fold through sliced cucumber and leafy greens.", "Dress with lemon, olive oil, and cracked pepper."] },
  { id: "creamy-veg-pasta", name: "Creamy veggie pasta", category: "Weeknight favorite", minutes: 28, difficulty: "Easy", match: 66, image: categoryImages.pasta, ingredients: ["pasta", "milk", "spinach", "parmesan"], steps: ["Cook pasta until al dente.", "Warm milk with parmesan and a little black pepper.", "Add spinach and pasta, then stir until glossy."] },
  { id: "tomato-bean-salad", name: "Tomato & white bean salad", category: "Fresh & easy", minutes: 15, difficulty: "Easy", match: 77, image: categoryImages.bowl, ingredients: ["tomato", "beans", "parsley", "lemon"], steps: ["Drain and rinse the beans.", "Chop tomatoes and parsley, then combine with the beans.", "Dress with lemon juice and olive oil."] },
  { id: "crispy-chickpeas", name: "Crispy spiced chickpeas", category: "Snack", minutes: 35, difficulty: "Easy", match: 72, image: categoryImages.vegetable, ingredients: ["chickpeas", "paprika", "olive oil", "yogurt"], steps: ["Dry the chickpeas and toss with oil and paprika.", "Roast until crisp, shaking the tray once.", "Serve with a cool yogurt dip."] },
  { id: "apple-yogurt", name: "Apple & yogurt crunch", category: "Breakfast", minutes: 10, difficulty: "Easy", match: 80, image: categoryImages.berry, ingredients: ["apple", "yogurt", "oats", "cinnamon"], steps: ["Spoon yogurt into a bowl.", "Slice an apple and scatter it over the yogurt.", "Top with oats and a pinch of cinnamon."] },
  { id: "garden-vegetable-soup", name: "Garden vegetable soup", category: "Comfort food", minutes: 35, difficulty: "Easy", match: 62, image: categoryImages.soup, ingredients: ["carrot", "potato", "celery", "stock"], steps: ["Chop the vegetables into bite-size pieces.", "Simmer in stock until everything is tender.", "Taste, season, and serve with crusty bread."] }
];

const sampleExpiryItems = [
  { name: "Baby spinach", category: "Vegetables", quantity: 1, unit: "bag", days: 1, image: categoryImages.vegetable },
  { name: "Greek yogurt", category: "Dairy", quantity: 2, unit: "cups", days: 3, image: categoryImages.dairy },
  { name: "Strawberries", category: "Fruits", quantity: 1, unit: "punnet", days: 5, image: categoryImages.berry }
];

const state = {
  email: "",
  pantryItems: [],
  pantryItemsLoaded: false,
  shoppingItems: [],
  shoppingSample: false,
  shoppingStorageKey: "",
  showAllRecipes: false,
  bestRecipeId: null,
  scanStream: null,
  scanActive: false
};

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function showAlert(message) {
  elements.alert.textContent = message;
  elements.alert.hidden = !message;
}

function displayName(email) {
  const name = String(email || "").split("@")[0]
    .split(/[._-]+/)
    .filter(Boolean)
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
  return name || "there";
}

function dateOffset(days) {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + days);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function daysUntil(value) {
  if (!value) return null;
  const [year, month, day] = value.split("-").map(Number);
  const expiry = Date.UTC(year, month - 1, day);
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((expiry - today) / 86400000);
}

function formatDate(value) {
  if (!value) return "No expiry date";
  const [year, month, day] = value.split("-").map(Number);
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" })
    .format(new Date(year, month - 1, day));
}

function getExpiringItems(items) {
  return items
    .filter(item => Number(item.quantity) > 0 && item.expiryDate)
    .map(item => ({ ...item, days: daysUntil(item.expiryDate) }))
    .filter(item => item.days !== null && item.days >= 0 && item.days <= 7)
    .sort((a, b) => a.days - b.days);
}

function imageForItem(item) {
  const text = `${item.name || ""} ${item.category || ""}`.toLowerCase();
  if (/fruit|berry|apple|banana|lemon|orange|avocado/.test(text)) return categoryImages.fruit;
  if (/dairy|milk|yogurt|cheese|butter/.test(text)) return categoryImages.dairy;
  if (/grain|bread|oat|rice|pasta|flour/.test(text)) return categoryImages.grain;
  return categoryImages.vegetable;
}

function renderExpiry(items) {
  const sampleMode = items.length === 0;
  const displayedItems = sampleMode
    ? sampleExpiryItems.map(item => ({ ...item, expiryDate: dateOffset(item.days), sample: true }))
    : items.slice(0, 3);

  elements.expirySampleLabel.hidden = !sampleMode;
  elements.expiryGrid.innerHTML = displayedItems.map(item => {
    const days = item.days;
    const tone = days <= 1 ? "urgent" : days <= 3 ? "soon" : "fresh";
    const label = item.status === "EXPIRED" || days < 0
      ? "Expired"
      : days === 0 ? "Use today" : days <= 1 ? "Use soon" : days <= 3 ? "Coming up" : "Fresh";
    const remaining = days < 0
      ? `Expired ${Math.abs(days)} ${Math.abs(days) === 1 ? "day" : "days"} ago`
      : days === 0 ? "Expires today" : `${days} ${days === 1 ? "day" : "days"} left`;
    const unit = `${item.quantity ?? ""} ${item.unit || ""}`.trim();
    return `<article class="expiry-card">
      <div class="expiry-image-wrap"><img class="expiry-image" src="${escapeHtml(item.image || imageForItem(item))}" alt="${escapeHtml(item.name)}" loading="lazy" /></div>
      <div class="expiry-details">
        <div class="expiry-topline"><h3 class="expiry-name">${escapeHtml(item.name)}</h3><span class="expiry-status expiry-status-${tone}">${label}</span></div>
        <p class="expiry-meta">${escapeHtml(unit)} · ${escapeHtml(item.category || "Pantry item")}</p>
        <div class="expiry-date"><span>Best before ${escapeHtml(formatDate(item.expiryDate))}</span><span class="expiry-remaining ${tone}">${escapeHtml(remaining)}</span></div>
      </div>
    </article>`;
  }).join("");
}

function recipeMatch(recipe) {
  const availableItems = state.pantryItems.filter(item => Number(item.quantity) > 0);
  if (!state.pantryItemsLoaded || availableItems.length === 0) {
    return { percentage: recipe.match, matched: 0, sample: true };
  }
  const pantryTerms = availableItems.map(item => `${item.name} ${item.category}`.toLowerCase());
  const matchedIngredients = recipe.ingredients.filter(ingredient => {
    const normalized = ingredient.toLowerCase().replace(/s$/, "");
    return pantryTerms.some(term => term.includes(normalized));
  });
  return {
    percentage: Math.round(matchedIngredients.length / recipe.ingredients.length * 100),
    matched: matchedIngredients.length,
    sample: false
  };
}

function renderRecipes() {
  const orderedRecipes = [...recipes].sort((a, b) => {
    if (a.id === state.bestRecipeId) return -1;
    if (b.id === state.bestRecipeId) return 1;
    return 0;
  });
  const visibleRecipes = state.showAllRecipes ? orderedRecipes : orderedRecipes.slice(0, 4);

  elements.recipeGrid.innerHTML = visibleRecipes.map(recipe => {
    const match = recipeMatch(recipe);
    return `<article class="recipe-card${recipe.id === state.bestRecipeId ? " is-best-match" : ""}" data-recipe-card="${recipe.id}">
      <div class="recipe-image-wrap">
        <img class="recipe-image" src="${escapeHtml(recipe.image)}" alt="${escapeHtml(recipe.name)}" loading="lazy" />
        <span class="match-badge">${match.sample ? "Sample match · " : "Pantry match · "}${match.percentage}%</span>
      </div>
      <div class="recipe-body">
        <p class="recipe-category">${escapeHtml(recipe.category)}</p>
        <h3 class="recipe-name">${escapeHtml(recipe.name)}</h3>
        <div class="recipe-meta"><span>◷ ${recipe.minutes} min</span><span>✦ ${escapeHtml(recipe.difficulty)}</span></div>
        <button class="recipe-view-button" type="button" data-view-recipe="${recipe.id}">View recipe</button>
      </div>
    </article>`;
  }).join("");

  const showAllButton = document.querySelector("#show-all-recipes");
  showAllButton.hidden = state.showAllRecipes;
}

function normalizeShoppingItem(item, index) {
  if (!item || typeof item.name !== "string" || typeof item.done !== "boolean") {
    throw new Error(`Shopping list item ${index + 1} has an invalid format.`);
  }
  return { id: String(item.id || `saved-${index}`), name: item.name, done: item.done };
}

function loadShoppingList(email) {
  state.shoppingStorageKey = `smart-pantry-shopping-list:${email.toLowerCase()}`;
  const stored = window.localStorage.getItem(state.shoppingStorageKey);
  if (stored === null) {
    state.shoppingSample = true;
    return sampleShoppingItems.map((name, index) => ({ id: `starter-${index}`, name, done: false }));
  }

  const parsed = JSON.parse(stored);
  if (!Array.isArray(parsed)) throw new Error("The saved shopping list is not a valid list.");
  state.shoppingSample = false;
  return parsed.map(normalizeShoppingItem);
}

function saveShoppingList(items) {
  state.shoppingItems = items;
  state.shoppingSample = false;
  try {
    window.localStorage.setItem(state.shoppingStorageKey, JSON.stringify(items));
    elements.shoppingNote.textContent = "Saved in this browser for this account; shopping-list sync is not connected yet.";
  } catch (error) {
    elements.shoppingNote.textContent = "This list is updated for this visit, but your browser could not save it.";
    showAlert(`Shopping list changes could not be saved in this browser: ${error.message}`);
  }
  renderShoppingList();
}

function renderShoppingList() {
  elements.shoppingItems.innerHTML = state.shoppingItems.length
    ? state.shoppingItems.map(item => `<li class="shopping-item${item.done ? " is-complete" : ""}">
        <input type="checkbox" data-shopping-check="${escapeHtml(item.id)}" ${item.done ? "checked" : ""} aria-label="Mark ${escapeHtml(item.name)} as ${item.done ? "needed" : "complete"}" />
        <span class="shopping-item-label">${escapeHtml(item.name)}</span>
        <button class="shopping-remove" type="button" data-shopping-remove="${escapeHtml(item.id)}" aria-label="Remove ${escapeHtml(item.name)} from shopping list">×</button>
      </li>`).join("")
    : '<li class="shopping-empty">Your list is clear. Add something you need above.</li>';
  elements.shoppingCount.textContent = state.shoppingItems.length;
  elements.metricShopping.textContent = state.shoppingItems.length;
  elements.clearCompleted.disabled = !state.shoppingItems.some(item => item.done);
  if (state.shoppingSample) {
    elements.shoppingNote.textContent = "Starter items are examples. Changes are saved in this browser only.";
  }
}

function updateCategoryCounts(items) {
  Object.entries(categoryIds).forEach(([category, id]) => {
    const count = items.filter(item => String(item.category).toLowerCase() === category.toLowerCase()).length;
    document.getElementById(id).textContent = `${count} ${count === 1 ? "item" : "items"}`;
  });
}

function renderRecipeDetails(recipe) {
  elements.recipeDetails.innerHTML = `<img class="dialog-recipe-image" src="${escapeHtml(recipe.image)}" alt="${escapeHtml(recipe.name)}" />
    <div class="dialog-recipe-meta"><span>${recipe.minutes} minutes</span><span>${escapeHtml(recipe.difficulty)}</span><span>${recipeMatch(recipe).percentage}% ingredient match</span></div>
    <h3 class="dialog-section-title">Ingredients</h3>
    <ul class="dialog-ingredients">${recipe.ingredients.map(item => `<li>${escapeHtml(item)}</li>`).join("")}</ul>
    <h3 class="dialog-section-title">Method</h3>
    <ol class="dialog-steps">${recipe.steps.map(step => `<li>${escapeHtml(step)}</li>`).join("")}</ol>`;
  elements.recipeDialog.showModal();
}

function generateRecipe() {
  const sorted = [...recipes].sort((a, b) => recipeMatch(b).percentage - recipeMatch(a).percentage);
  const best = sorted[0];
  state.bestRecipeId = best.id;
  state.showAllRecipes = false;
  renderRecipes();
  elements.recipeStatus.textContent = state.pantryItems.length
    ? `Best pantry match: ${best.name}, with ${recipeMatch(best).percentage}% of its ingredients on hand. Suggestions use ingredient matching; a separate AI service is not connected.`
    : "Showing sample recipe matches. Add pantry items to personalize these suggestions; AI generation is not connected yet.";
  elements.recipes.scrollIntoView({ behavior: "smooth", block: "start" });
  renderRecipeDetails(best);
}

function showScanStatus(message, type = "") {
  elements.scanStatus.textContent = message;
  elements.scanStatus.className = `scan-status${type ? ` is-${type}` : ""}`;
}

function stopCameraScan() {
  state.scanActive = false;
  if (state.scanStream) {
    state.scanStream.getTracks().forEach(track => track.stop());
    state.scanStream = null;
  }
  elements.scannerVideo.pause();
  elements.scannerVideo.srcObject = null;
  elements.scannerVideo.hidden = true;
}

function handleBarcode(value) {
  stopCameraScan();
  showScanStatus(`Barcode ${value} detected. Product lookup is not connected, so enter the item details manually.`, "success");
}

async function startCameraScan() {
  if (!("BarcodeDetector" in window) || !navigator.mediaDevices?.getUserMedia) {
    showScanStatus("Barcode scanning is not supported in this browser. You can choose a barcode image or enter the item manually.", "error");
    return;
  }

  try {
    const detector = new window.BarcodeDetector();
    state.scanStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } } });
    elements.scannerVideo.srcObject = state.scanStream;
    elements.scannerVideo.hidden = false;
    await elements.scannerVideo.play();
    state.scanActive = true;
    showScanStatus("Point your camera at a barcode.");

    const scanFrame = async () => {
      if (!state.scanActive) return;
      try {
        const results = await detector.detect(elements.scannerVideo);
        if (results.length) {
          handleBarcode(results[0].rawValue);
          return;
        }
      } catch (error) {
        stopCameraScan();
        showScanStatus(`Could not read the camera frame: ${error.message}`, "error");
        return;
      }
      if (state.scanActive) window.setTimeout(scanFrame, 350);
    };
    void scanFrame();
  } catch (error) {
    stopCameraScan();
    showScanStatus(`Could not start the camera: ${error.message}`, "error");
  }
}

async function scanBarcodeImage(file) {
  if (!file) return;
  if (!("BarcodeDetector" in window) || typeof window.createImageBitmap !== "function") {
    showScanStatus("Image barcode scanning is not supported in this browser. Enter the item details manually.", "error");
    return;
  }
  let bitmap;
  try {
    bitmap = await window.createImageBitmap(file);
    const detector = new window.BarcodeDetector();
    const results = await detector.detect(bitmap);
    if (results.length) {
      handleBarcode(results[0].rawValue);
    } else {
      showScanStatus("No barcode found in that image. Try a clearer photo or enter the item manually.", "error");
    }
  } catch (error) {
    showScanStatus(`Could not scan that image: ${error.message}`, "error");
  } finally {
    if (bitmap) bitmap.close();
  }
}

async function loadPantryData() {
  const [summaryResult, itemsResult] = await Promise.allSettled([
    pantryApi.summary(),
    pantryApi.list()
  ]);
  const errors = [summaryResult, itemsResult]
    .filter(result => result.status === "rejected")
    .map(result => result.reason);
  if (errors.some(error => error.status === 401)) {
    window.location.replace("./login.html");
    return;
  }

  if (summaryResult.status === "fulfilled") {
    elements.metricItems.textContent = summaryResult.value.totalItems;
  }
  if (itemsResult.status === "fulfilled") {
    state.pantryItems = itemsResult.value;
    state.pantryItemsLoaded = true;
    if (summaryResult.status === "rejected") {
      elements.metricItems.textContent = state.pantryItems.length;
    }
    const expiringItems = getExpiringItems(state.pantryItems);
    elements.metricExpiring.textContent = expiringItems.length;
    elements.notificationCount.textContent = expiringItems.length;
    elements.notificationButton.setAttribute("aria-label", `View ${expiringItems.length} items expiring within seven days`);
    renderExpiry(expiringItems);
    updateCategoryCounts(state.pantryItems);
  } else {
    elements.metricItems.textContent = summaryResult.status === "fulfilled"
      ? summaryResult.value.totalItems
      : "—";
    elements.metricExpiring.textContent = "—";
    elements.notificationCount.textContent = "!";
    elements.notificationButton.setAttribute("aria-label", "Pantry expiry reminders could not be loaded");
    renderExpiry([]);
  }

  renderRecipes();
  if (errors.length) {
    showAlert(`Live pantry data could not be fully loaded: ${errors.map(error => error.message).join(" ")}`);
  }
}

async function initializeDashboard() {
  try {
    const user = await authApi.me();
    state.email = user.email;
    elements.welcomeName.textContent = displayName(user.email);
    elements.profileName.textContent = user.email;
    elements.profileAvatar.textContent = String(user.email || "S").charAt(0).toUpperCase();
    state.shoppingStorageKey = `smart-pantry-shopping-list:${user.email.toLowerCase()}`;

    try {
      state.shoppingItems = loadShoppingList(user.email);
    } catch (error) {
      state.shoppingItems = [];
      showAlert(`Shopping list could not be loaded: ${error.message}`);
    }

    renderShoppingList();
    elements.shell.hidden = false;
    elements.loading.hidden = true;
    await loadPantryData();
  } catch (error) {
    if (error.status === 401) {
      window.location.replace("./login.html");
      return;
    }
    elements.shell.hidden = false;
    elements.loading.hidden = true;
    showAlert(`Could not verify your account: ${error.message}. Check that the pantry API is running, then try again.`);
    elements.metricItems.textContent = "—";
    elements.metricExpiring.textContent = "—";
    elements.metricShopping.textContent = "—";
    elements.shoppingCount.textContent = "—";
    elements.shoppingNote.textContent = "Sign in to load your account’s shopping list.";
    elements.shoppingItems.innerHTML = '<li class="shopping-empty">Shopping list is unavailable until your account is verified.</li>';
    elements.clearCompleted.disabled = true;
    renderExpiry([]);
    renderRecipes();
  }
}

elements.menuToggle.addEventListener("click", () => {
  const open = elements.menuToggle.getAttribute("aria-expanded") !== "true";
  elements.menuToggle.setAttribute("aria-expanded", String(open));
  elements.menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  elements.navigation.classList.toggle("is-open", open);
});

elements.navigation.addEventListener("click", event => {
  if (event.target.closest("a")) {
    elements.menuToggle.setAttribute("aria-expanded", "false");
    elements.menuToggle.setAttribute("aria-label", "Open navigation");
    elements.navigation.classList.remove("is-open");
  }
});

elements.notificationButton.addEventListener("click", () => {
  document.querySelector("#expiring").scrollIntoView({ behavior: "smooth", block: "start" });
});

document.querySelector("#sign-out-button").addEventListener("click", async () => {
  try {
    await authApi.logout();
    window.location.replace("./login.html");
  } catch (error) {
    if (error.status === 401) {
      window.location.replace("./login.html");
      return;
    }
    showAlert(`Could not sign out: ${error.message}`);
  }
});

document.querySelector("#create-shopping-list").addEventListener("click", () => {
  document.querySelector("#shopping-list").scrollIntoView({ behavior: "smooth", block: "start" });
  elements.shoppingInput.focus({ preventScroll: true });
});

elements.shoppingForm.addEventListener("submit", event => {
  event.preventDefault();
  const name = elements.shoppingInput.value.trim();
  if (!name) {
    elements.shoppingInput.focus();
    return;
  }
  const item = { id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, name, done: false };
  saveShoppingList([...state.shoppingItems, item]);
  elements.shoppingInput.value = "";
  elements.shoppingInput.focus();
});

elements.shoppingItems.addEventListener("change", event => {
  const checkbox = event.target.closest("[data-shopping-check]");
  if (!checkbox) return;
  const items = state.shoppingItems.map(item => item.id === checkbox.dataset.shoppingCheck
    ? { ...item, done: checkbox.checked }
    : item);
  saveShoppingList(items);
});

elements.shoppingItems.addEventListener("click", event => {
  const button = event.target.closest("[data-shopping-remove]");
  if (!button) return;
  saveShoppingList(state.shoppingItems.filter(item => item.id !== button.dataset.shoppingRemove));
});

elements.clearCompleted.addEventListener("click", () => {
  saveShoppingList(state.shoppingItems.filter(item => !item.done));
});

document.querySelector("#generate-recipe").addEventListener("click", generateRecipe);
document.querySelector("#refresh-recipes").addEventListener("click", generateRecipe);
document.querySelector("#show-all-recipes").addEventListener("click", () => {
  state.showAllRecipes = true;
  renderRecipes();
});

elements.recipeGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-view-recipe]");
  if (!button) return;
  const recipe = recipes.find(item => item.id === button.dataset.viewRecipe);
  if (recipe) renderRecipeDetails(recipe);
});

document.querySelector("#scan-barcode").addEventListener("click", () => {
  showScanStatus("Ready to scan a barcode.");
  elements.scannerDialog.showModal();
});
document.querySelector("#start-camera-scan").addEventListener("click", startCameraScan);
elements.barcodeImage.addEventListener("change", () => {
  void scanBarcodeImage(elements.barcodeImage.files[0]);
  elements.barcodeImage.value = "";
});
document.querySelector("[data-close-scanner]").addEventListener("click", () => {
  stopCameraScan();
  elements.scannerDialog.close();
});
elements.scannerDialog.addEventListener("close", stopCameraScan);

document.querySelectorAll("[data-close-dialog]").forEach(button => {
  button.addEventListener("click", () => elements.recipeDialog.close());
});
elements.recipeDialog.addEventListener("click", event => {
  if (event.target === elements.recipeDialog) elements.recipeDialog.close();
});
elements.scannerDialog.addEventListener("click", event => {
  if (event.target === elements.scannerDialog) {
    stopCameraScan();
    elements.scannerDialog.close();
  }
});

window.addEventListener("pagehide", stopCameraScan);

initializeDashboard();
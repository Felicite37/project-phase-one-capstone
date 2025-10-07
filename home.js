
document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("searchInput");
  const searchButton = document.getElementById("searchButton");
  const clearSearchBtn = document.getElementById("clearSearch");
  const booksSection = document.getElementById("books");
  const searchResultsSection = document.getElementById("searchResults");
  const searchResultsGrid = document.getElementById("searchResultsGrid");

  async function searchGoogleBooks(query) {
    if (!query.trim()) {
      showDefaultBooks();
      return;
    }

    try {
      searchResultsGrid.innerHTML =
        '<p class="col-span-full text-center text-gray-500 text-lg py-8">Searching books...</p>';
      booksSection.style.display = "none";
      searchResultsSection.style.display = "block";

      const books = await fetchBooks(query);

      if (books && books.length > 0) {
        displaySearchResults(books);
      } else {
        searchResultsGrid.innerHTML =
          '<p class="col-span-full text-center text-gray-500 text-lg py-8">No books found. Try a different search term.</p>';
      }

      searchResultsSection.scrollIntoView({ behavior: "smooth" });
    } catch (error) {
      searchResultsGrid.innerHTML =
        '<p class="col-span-full text-center text-red-500 text-lg py-8">Error searching books. Please try again.</p>';
      console.error("Search error:", error);
    }
  }

  function displaySearchResults(books) {
    searchResultsGrid.innerHTML = "";

    books.forEach((book) => {
      const volumeInfo = book.volumeInfo;
      const title = volumeInfo.title || "Unknown Title";
      const authors = volumeInfo.authors
        ? volumeInfo.authors.join(", ")
        : "Unknown Author";
      const thumbnail =
        volumeInfo.imageLinks?.thumbnail ||
        "https://via.placeholder.com/400x600/FF6B35/FFFFFF?text=No+Cover";

      const bookCard = document.createElement("div");
      bookCard.className =
        "bg-white rounded-xl shadow hover:shadow-lg overflow-hidden";
      bookCard.innerHTML = `
        <img src="${thumbnail}" alt="${title}" class="h-60 w-full object-cover">
        <div class="p-4">
          <h4 class="font-semibold line-clamp-2">${title}</h4>
          <p class="text-sm text-gray-500 line-clamp-1">By ${authors}</p>
          <button class="mt-3 bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700 add-favorite-btn-api" 
                  data-title="${title}" 
                  data-author="${authors}" 
                  data-image="${thumbnail}">
            Add to Favorites
          </button>
        </div>
      `;
      searchResultsGrid.appendChild(bookCard);
    });

    attachFavoriteListeners();
  }

  function showDefaultBooks() {
    booksSection.style.display = "block";
    searchResultsSection.style.display = "none";
    searchInput.value = "";
  }

  searchButton.addEventListener("click", () => {
    searchGoogleBooks(searchInput.value);
  });

  searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      searchGoogleBooks(searchInput.value);
    }
  });

  clearSearchBtn.addEventListener("click", showDefaultBooks);

  async function loadFeaturedBooks() {
    try {
      const books = await fetchBooks("cooking kitchen recipes");
      if (books && books.length > 0) {
        displayFeaturedBooks(books.slice(0, 8));
      }
    } catch (error) {
      console.error("Error loading featured books:", error);
    }
  }

  function displayFeaturedBooks(books) {
    const booksGrid = document.querySelector("#books .grid");
    booksGrid.innerHTML = "";

    books.forEach((book) => {
      const volumeInfo = book.volumeInfo;
      const title = volumeInfo.title || "Unknown Title";
      const authors = volumeInfo.authors
        ? volumeInfo.authors.join(", ")
        : "Unknown Author";
      const thumbnail =
        volumeInfo.imageLinks?.thumbnail ||
        "https://via.placeholder.com/400x600/FF6B35/FFFFFF?text=No+Cover";

      const bookCard = document.createElement("div");
      bookCard.className =
        "bg-white rounded-xl shadow hover:shadow-lg overflow-hidden";
      bookCard.innerHTML = `
        <img src="${thumbnail}" alt="${title}" class="h-60 w-full object-cover">
        <div class="p-4">
          <h4 class="font-semibold line-clamp-2">${title}</h4>
          <p class="text-sm text-gray-500 line-clamp-1">By ${authors}</p>
          <button class="mt-3 bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700 add-favorite-btn-featured" 
                  data-title="${title}" 
                  data-author="${authors}" 
                  data-image="${thumbnail}">
            Add to Favorites
          </button>
        </div>
      `;
      booksGrid.appendChild(bookCard);
    });

    attachFeaturedFavoriteListeners();
  }

  const browseBooksBtn = document.getElementById("browseBooksBtn");
  if (browseBooksBtn) {
    browseBooksBtn.addEventListener("click", function (e) {
      e.preventDefault();
      loadFeaturedBooks();
      setTimeout(() => {
        document.getElementById("books").scrollIntoView({ behavior: "smooth" });
      }, 500);
    });
  }

  function attachFeaturedFavoriteListeners() {
    const featuredButtons = document.querySelectorAll(
      ".add-favorite-btn-featured"
    );
    featuredButtons.forEach((button) => {
      button.addEventListener("click", function () {
        addToFavorites(this);
      });
    });
  }

  function attachFavoriteListeners() {
    const apiFavoriteButtons = document.querySelectorAll(
      ".add-favorite-btn-api"
    );
    apiFavoriteButtons.forEach((button) => {
      button.addEventListener("click", function () {
        addToFavorites(this);
      });
    });
  }

  function addToFavorites(button) {
    const title = button.getAttribute("data-title");
    const author = button.getAttribute("data-author");
    const image = button.getAttribute("data-image");
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    const exists = favorites.some(
      (book) => book.title === title && book.author === author
    );

    if (exists) {
      alert("This book is already in your favorites!");
    } else {
      favorites.push({ title, author, image });
      localStorage.setItem("favorites", JSON.stringify(favorites));

      button.textContent = "✓ Added!";
      button.classList.remove("bg-orange-600");
      button.classList.add("bg-green-600");

      setTimeout(() => {
        button.textContent = "Add to Favorites";
        button.classList.remove("bg-green-600");
        button.classList.add("bg-orange-600");
      }, 2000);
    }
  }
});

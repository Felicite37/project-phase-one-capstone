
ocument.addEventListener("DOMContentLoaded", function () {
  const favoritesGrid = document.getElementById("favorites-grid");

  const favorites = JSON.parse(localStorage.getItem("favorites")) || [];

  if (favorites.length === 0) {
    favoritesGrid.innerHTML =
      '<p class="col-span-full text-center text-gray-500 text-lg py-8">You have no favorite books yet. Search and add books from the Home page!</p>';
  } else {
    favorites.forEach((book, index) => {
      const card = document.createElement("div");
      card.className =
        "bg-white rounded-xl shadow hover:shadow-lg overflow-hidden";
      card.innerHTML = `
        <img src="${book.image}" class="h-60 w-full object-cover" alt="${book.title}">
        <div class="p-4">
          <h4 class="font-semibold">${book.title}</h4>
          <p class="text-sm text-gray-500">By ${book.author}</p>
          <button class="mt-3 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 remove-btn" data-index="${index}">Remove</button>
        </div>
      `;
      favoritesGrid.appendChild(card);

      card.querySelector(".remove-btn").addEventListener("click", function () {
        const idx = parseInt(this.getAttribute("data-index"));
        favorites.splice(idx, 1);
        localStorage.setItem("favorites", JSON.stringify(favorites));
        location.reload();
      });
    });
  }
});

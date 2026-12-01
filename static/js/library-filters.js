document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("recipe-search");
  const artistFilter = document.getElementById("artist-filter");
  const toneFilter = document.getElementById("tone-filter");
  const tuningFilter = document.getElementById("tuning-filter");
  const clearButton = document.getElementById("clear-filters");
  const countDisplay = document.getElementById("recipe-count");
  const noResults = document.getElementById("no-results");

  const cards = Array.from(
    document.querySelectorAll("#recipe-grid .recipe-card")
  );

  if (!searchInput || !artistFilter || !toneFilter ||
      !tuningFilter || !clearButton || !countDisplay ||
      !noResults) {
    return;
  }

  // Build dropdowns from the published recipe metadata.
  function populateOptions(select, values) {
    const uniqueValues = [...new Set(values.filter(Boolean))]
      .sort((a, b) => a.localeCompare(b));

    uniqueValues.forEach(value => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = value;
      select.appendChild(option);
    });
  }

  populateOptions(
    artistFilter,
    cards.map(card => card.dataset.artist)
  );

  populateOptions(
    toneFilter,
    cards.map(card => card.dataset.tone)
  );

  populateOptions(
    tuningFilter,
    cards.map(card => card.dataset.tuning)
  );

  // Read artist from homepage links, e.g. ?artist=Deftones.
  function applyArtistFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const requestedArtist = params.get("artist");

    if (!requestedArtist) return;

    const matchingOption = Array.from(artistFilter.options)
      .find(option =>
        option.value.toLowerCase() ===
        requestedArtist.trim().toLowerCase()
      );

    if (matchingOption) {
      artistFilter.value = matchingOption.value;
    }
  }

  // Keep the URL in sync with the selected artist.
  function updateArtistUrl() {
    const url = new URL(window.location.href);

    if (artistFilter.value) {
      url.searchParams.set("artist", artistFilter.value);
    } else {
      url.searchParams.delete("artist");
    }

    window.history.replaceState(null, "", url);
  }

  function filterRecipes() {
    const query = searchInput.value.trim().toLowerCase();
    const selectedArtist = artistFilter.value;
    const selectedTone = toneFilter.value;
    const selectedTuning = tuningFilter.value;

    let visibleCount = 0;

    cards.forEach(card => {
      const searchText = (card.dataset.search || "")
        .toLowerCase();

      const artist = card.dataset.artist || "";
      const tone = card.dataset.tone || "";
      const tuning = card.dataset.tuning || "";

      const matchesSearch = searchText.includes(query);
      const matchesArtist = !selectedArtist ||
                            artist === selectedArtist;
      const matchesTone = !selectedTone ||
                          tone === selectedTone;
      const matchesTuning = !selectedTuning ||
                            tuning === selectedTuning;

      const visible =
        matchesSearch &&
        matchesArtist &&
        matchesTone &&
        matchesTuning;

      card.hidden = !visible;

      if (visible) visibleCount++;
    });

    countDisplay.textContent =
      `${visibleCount} ${visibleCount === 1 ? "recipe" : "recipes"} found`;

    noResults.hidden = visibleCount !== 0;
  }

  searchInput.addEventListener("input", filterRecipes);

  artistFilter.addEventListener("change", () => {
    updateArtistUrl();
    filterRecipes();
  });

  toneFilter.addEventListener("change", filterRecipes);
  tuningFilter.addEventListener("change", filterRecipes);

  clearButton.addEventListener("click", () => {
    searchInput.value = "";
    artistFilter.value = "";
    toneFilter.value = "";
    tuningFilter.value = "";

    updateArtistUrl();
    filterRecipes();
    searchInput.focus();
  });

  // Apply URL selection before the first filter.
  applyArtistFromUrl();
  filterRecipes();
});

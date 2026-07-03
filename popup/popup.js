const FAVORITES_STORAGE_KEY = FAVORITES_STORAGE_KEY_BASE;

const createDeleteButton = (name, parent, key) => {
    const deleteButton = document.createElement('button');
    deleteButton.className = 'delete-button';
    deleteButton.innerHTML = svgDeleteIcon;
    deleteButton.addEventListener('click', async () => {
        const favorites = await loadFavorites(key);
        const newFavorites = favorites.filter((favorite) => favorite.name !== name);
        await saveFavorites(key, newFavorites);
        parent.remove();
    });
    return deleteButton;
};

const setActivePoeSection = (section) => {
    if (chrome.storage.local) {
        chrome.storage.local.set({ ['active-poe']: section });
    }
};

const renderFavorites = async (key = FAVORITES_STORAGE_KEY) => {
    if (!chrome?.storage?.local) return;

    const favorites = await loadFavorites(key);
    const favoritesList = document.querySelector('.favorites-list');

    favoritesList.innerHTML = '';

    favorites.forEach((favorite) => {
        const favoriteItem = document.createElement('div');
        const deleteButton = createDeleteButton(favorite.name, favoriteItem, key);
        favoriteItem.className = 'favorite-item';
        favoriteItem.innerHTML = `<a target="_blank" href="${favorite.link}"><img class="favoriteItemIcon" src="${getIconUrl(favorite.image)}" />${favorite.name}</a>`;
        favoriteItem.appendChild(deleteButton);
        favoritesList.appendChild(favoriteItem);
    });
};

function poeSwitchButtonHandler(event) {
    const targetButton = event.target.getAttribute('data-active');

    if (!targetButton) return;

    setActivePoeSection(targetButton);

    document.querySelectorAll('.poe-switch-button').forEach((button) => {
        if (button.getAttribute('data-active') === targetButton) {
            button.classList.add('active');
        } else {
            button.classList.remove('active');
        }
    });
    renderFavorites(targetButton);
}

const setButtonActive = async () => {
    const activePoeSection = await chrome.storage.local.get('active-poe');

    const targetSection = activePoeSection['active-poe'] || 'favorites';
    const targetButton = document.querySelector(`.poe-switch-button[data-active="${targetSection}"]`);

    if (targetButton) {
        targetButton.classList.add('active');
        renderFavorites(targetSection);
    }
};

renderFavorites('favorites');
setButtonActive();

window.addEventListener('click', poeSwitchButtonHandler);

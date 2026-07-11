const FAVORITES_STORAGE_KEY = getFavoritesStorageKeyForTradePage();

let generateIdCounter = 0;

const getFavorites = async () => loadFavorites(FAVORITES_STORAGE_KEY);

const addFavorite = async (value) => {
    const favorites = await getFavorites()
    const targetFavorites = favorites.filter(item => item.name !== value.name) 
    targetFavorites.push(value)

    await saveFavorites(FAVORITES_STORAGE_KEY, targetFavorites);
}

const deleteFavoriteHandler = async (parent) => {
    const favorites = await getFavorites()

    const newFavorites = favorites.filter(favorite => favorite.name !== parent.dataset.id)

    await saveFavorites(FAVORITES_STORAGE_KEY, newFavorites);
    parent.remove();
}

// ПРоверка на существование поиска в избранном
const isExistFavoriteValue = async (name) => {
    const favorites = await getFavorites()

    const targetName = name.trim();
    
    const isExist = favorites?.length && favorites.some((item) => {
        return item.name.toLowerCase() === targetName.toLowerCase()
    })

    if(isExist){
        return 0
    } else {
        return 1
    }

}

const createFavoriteItem = (item) => {
    const deleteFavoriteItem = document.createElement('button');


    const editFavoriteHandler = () => {
        console.log('редактировать');
    }

    deleteFavoriteItem.className = 'favoriteItemAction';
    deleteFavoriteItem.title = languageBook[locale].delete;
    deleteFavoriteItem.innerHTML = svgDeleteIcon;
    deleteFavoriteItem.addEventListener('click', (event) => {
        deleteFavoriteHandler(event.target.closest('.favoriteItem'))
    });

    // КНОПКА РЕДАКТИРОВАНИЯ ФИЛЬТРА
    const editFavoriteItem = document.createElement('button');
    editFavoriteItem.className = 'favoriteItemAction';
    editFavoriteItem.title = languageBook[locale].edit;
    editFavoriteItem.innerHTML = svgpencilicon;
    editFavoriteItem.addEventListener('click', (event) => {
        editFavoriteHandler()
    });

    const imageSrc = getIconUrl(item?.image)
    // САМ ЭЛЕМЕНТ ФИЛЬТРа
    const favoriteItem = document.createElement('div');
    favoriteItem.className = 'favoriteItem';
    favoriteItem.dataset.id = item.name;
    favoriteItem.innerHTML = `
      <a href="${item.link}" class="favoriteItemLink">
        <img class="favoriteItemIcon" src="${imageSrc}" />
        ${item.name}
      </a>
        <div class="favoriteItemActions"></div>`;

       const actions = favoriteItem.querySelector('.favoriteItemActions');
    //    actions.append(editFavoriteItem);
       actions.append(deleteFavoriteItem);

    return favoriteItem;
};



const addControls = (panel,) => {    

    const favoritesListModal = document.createElement('div');

    favoritesListModal.className = 'favoritesListModal';
    favoritesListModal.innerHTML = `
        <div class="favoritesListModalWrap">
            <div class="favoritesListContent">
                <h3 class="favoritesListTitle">${languageBook[locale].favoriteFilters}</h3>
                <div class="favoritesListItems"></div>
            </div>
            <div class="favoritesInfoText">${languageBook[locale].openInNewTabTooltip}</div>
        </div>
    `;



    const favoritesListItems = favoritesListModal.querySelector('.favoritesListItems');

    const removeModal = () => {
        favoritesListModal.style.display = 'none';
        favoritesListItems.innerHTML = ''; 
    }

    // СООБЩЕНИЕ О ОТСУТСТВИИ ФИЛЬТРОВ
    const favoritesEmptyMessage = document.createElement('div');
    favoritesEmptyMessage.className = 'empty';
    favoritesEmptyMessage.innerHTML = 'тут пока ничего нет но ты можешь сохранить текущий (сокро сделаю)';

    favoritesListModal.addEventListener('click', (event) => {
        if(event.target.classList.contains('favoritesListModal')){
            removeModal()
        }
    });

   
    const openFavoriteModal = async () => {
        const favorites = await getFavorites()

        favoritesListModal.style.display = 'flex';
        favoritesListItems.innerHTML = ''; 
        if(favorites?.length){
            //добавляем список избранных фильтров
             favorites.forEach(item => {
                favoritesListItems.append(createFavoriteItem(item))
            });
        }else{
            //добавляем сообщение о том что ничего нет
            favoritesListItems.append(favoritesEmptyMessage)
        }
    }

    // ПОПАП СОХРАНЕНИЯ ФИЛЬТРА
    const savePopup = document.createElement('div');
    savePopup.className = 'savePopupOverlay';
    savePopup.innerHTML = `
    <div class="savePopupContent">
        <h3>${languageBook[locale].saveTooltip}</h3>
        <div class="savePopupField"></div>
    </div>
    `;

    
    // КНОПКА СОХРАНЕНИЯ ФИЛЬТРА 
    const saveFavoritesButton = document.createElement('button');
    saveFavoritesButton.className = 'savePopupBtn';
    saveFavoritesButton.disabled = true;
    saveFavoritesButton.textContent = languageBook[locale].saveButton;

    
    // ИНПУТ ДЛЯ НАЗВАНИЯ ФИЛЬТРА
    const savePopupInput = document.createElement('input');
    savePopupInput.className = 'savePopupInput';
    savePopupInput.placeholder = languageBook[locale].filterNamePlaceholder;
    savePopupInput.type = 'text';
    savePopupInput.addEventListener('input', (event) => {
        if(event.target.value){
            saveFavoritesButton.disabled = false;
        }else{
            saveFavoritesButton.disabled = true;
        }
    });

    // АЛЕРТ ЕСЛИ ПОИСК УЖЕ СУЩЕСТВУЕТ
    const savePopupAlert = document.createElement('div');
    savePopupAlert.className = 'savePopupAlert';
    savePopupAlert.innerHTML = languageBook[locale].existAlert;


    // ТРИГЕР СЕЛЕКТА В КОТОРОМ ХРАНИТСЯ ЗНАЧЕНИЕ ИЗОБРАЖЕНИЯ
    const trigger = document.createElement('button');
    trigger.innerHTML = `<img src="" />`;
    trigger.className = 'savePopupSelectValue';
    trigger.setAttribute('data-value', '');

    saveFavoritesButton.addEventListener('click', async () => {
        const imageValue = trigger.getAttribute('data-value');
        const result =  await isExistFavoriteValue(savePopupInput.value);
        if(result){
            addFavorite({name: savePopupInput.value, link: window.location.href, image: imageValue})
            removePopup()
        } else {
            savePopupAlert.style.display = 'block';
        }

    });

    
    // ФУНКЦИЯ ЗАКРЫТИЯ ПОПАПА
    const removePopup = () => {
        savePopupInput.value = '';
        trigger.setAttribute('data-value', '');
        trigger.innerHTML = `<img src="" />`;
        savePopup.style.display = 'none';
        savePopupAlert.style.display = 'none';
    }

    // КНОПКА ЗАМЕНЫ ПОИСКА
    const replaceButton = document.createElement('button');
    replaceButton.className = 'replacePopupBtn';
    replaceButton.textContent = 'Заменить';
    replaceButton.addEventListener('click', () => {
        const targetName = savePopupInput.value.trim();
        const targetImage = trigger.getAttribute('data-value');
        addFavorite({name: targetName, link: window.location.href, image: targetImage})
        removePopup()
    });

    savePopupAlert.appendChild(replaceButton);


    const savePopupField = savePopup.querySelector('.savePopupField');
    const iconKeys =  ['', ...Object.keys(icons)]
    

    const values = document.createElement('div');
    values.className = 'savePopupValues';

    // КНОПКА ВЫБОРА ИЗОБРАЖЕНИЯ, в ней будет значение хранится текущего выбора 
    const savePopupImagValue = document.createElement('button');
    savePopupImagValue.className = 'savePopupSelectValue';
    savePopupImagValue.innerHTML = `<img src="" />`;


    iconKeys.forEach((key) => {
        const src = key ? getIconUrl(key) : '';
        const savePopupSelectItem = document.createElement('button');
        savePopupSelectItem.className = 'savePopupSelectItem';
        savePopupSelectItem.innerHTML = `<img src="${src}" alt="${key}" />`;
        savePopupSelectItem.setAttribute('data-value', key);

        savePopupSelectItem.addEventListener('click', () => {

 
            trigger.setAttribute('data-value', key);
            trigger.innerHTML = `<img src="${src}" alt="${key}" />`;
            values.classList.remove('active');
        });

        values.appendChild(savePopupSelectItem)
    })

    // ОТКРЫВАЕМ СЕЛЕКТ ПРИ СОХРАНЕНИИ ФИЛЬТРА
    trigger.addEventListener('click', () => {
        const targetSelect = document.querySelector('.savePopupValues');
        if(targetSelect.classList.contains('active')){
            targetSelect.classList.remove('active');
        } else {
            targetSelect.classList.add('active');
        }
    });

    const setupCloseOnClickOutside = (dropdown, boundary) => {
        document.addEventListener('click', (event) => {
            if (!dropdown.classList.contains('active')) return;
            if (boundary.contains(event.target)) return;
            dropdown.classList.remove('active');
        });
    };

    const select = document.createElement('div');
    select.className = 'savePopupSelect';
    select.append(trigger);
    select.append(values);
    setupCloseOnClickOutside(values, select);

    savePopupField.append(savePopupInput, saveFavoritesButton);
    savePopupField.prepend(select);

    const savePopupContent = savePopup.querySelector('.savePopupContent');
    savePopupContent.append(savePopupAlert);

    //закрываем сохранение при клике на оверлей
    savePopup.addEventListener('click', (event) => {
        if(event.target.classList.contains('savePopupOverlay')){
            removePopup()
        }
    });


    // КОНЕЦ ПОПАПА СОХРАНЕНИЯ ПОИСКА
    document.body.appendChild(favoritesListModal);
    document.body.appendChild(savePopup);

    window.addEventListener('keydown', (event) => {
        if(event.key === 'Escape'){
            removePopup();
            removeModal()
        }
    });

    /**
     * CONTROLS
     */
    const controls = panel.querySelector('.controls');
    const center = controls.querySelector('.controls-center');
    const input = center.querySelector('input.multiselect__input');
    const submitButton = controls.querySelector('.search-btn');
    document.addEventListener('keyup', (event) => {
        // 13 = enter
        if(event.key === 13){
            if(input.value.length ){
                submitButton.click();
            }
        }
    });

    //кнопка сохранения на панели
    const saveButton = document.createElement('button');
    saveButton.className = 'saveBtn';
    saveButton.innerHTML = svgsaveicon;
    saveButton.addEventListener('click', () => {
        savePopup.style.display = 'flex';
    });
    saveButton.setAttribute('title', languageBook[locale].saveTooltip);

    controls.appendChild(saveButton);

    //кнопка избранного на панели
    const favoritesButton = document.createElement('button');

    favoritesButton.className = 'favoritesBtn';
    favoritesButton.innerHTML =  languageBook[locale].saved;
    favoritesButton.addEventListener('click', () => {
        openFavoriteModal();
    });


    const boxShadowElement = document.createElement('div');
    boxShadowElement.className = 'boxShadow';
    controls.appendChild(favoritesButton);
    document.body.appendChild(boxShadowElement);
 
}


// МОДАЛКА ФИЛЬТРОВ
const customizingRightPanelFilters = (panelElement) => {
    
    // ПРАВАЯ СТОРОНА ФИЛЬТРОВ
    const advancedPanelRight = panelElement.querySelector('.search-panel .search-advanced-pane.brown');

    const advancedSubmitButton = document.createElement('button');
    advancedSubmitButton.className = 'advancedSubmitBtn btn search-btn';
    advancedSubmitButton.innerHTML = languageBook[locale].search;

    advancedSubmitButton.addEventListener('click', () => {
        submitButton.click();
    });


    const filterPaddedContainer = document.createElement('div');
    filterPaddedContainer.className = 'filterPaddedOptionList';
    const subOptionsSelect = advancedPanelRight.querySelector('.filter-body .multiselect.filter-select.filter-group-select');

    subOptionsSelect.parentElement.style.display = 'none';
    

    const subOptionsSelectContent = subOptionsSelect.querySelector('.multiselect__content-wrapper .multiselect__content');


    const subOptionsLiTexts = Array
        .from(subOptionsSelectContent.querySelectorAll('li.multiselect__element'))
        .map((li) => {
            const span = li.querySelector('span');
            if (span?.classList?.contains('multiselect__option--disabled')) return null;
            li.setAttribute('data-value', span?.textContent.trim())
            return span?.textContent.trim();
        })
        
    subOptionsLiTexts.forEach((option) => {
        if(!option) return;
        const optionButton = document.createElement('button');
        optionButton.className = 'optionButton';
        optionButton.innerHTML = option;
        optionButton.addEventListener('click', () => {
            const targetElement = subOptionsSelectContent.querySelector(`li[data-value="${option}"] span`);
            
            if(targetElement){
                targetElement.click();
            }
        });

        filterPaddedContainer.appendChild(optionButton);

    })

    advancedPanelRight.appendChild(filterPaddedContainer);

    advancedPanelRight.appendChild(advancedSubmitButton);


}


const customizingLeftPanelFilters = (panelElement) => {
    const overrides = {
        [languageBook[locale].itemLevel]: COLORS_MAP.GREEN,
        [languageBook[locale].intelligence]: COLORS_MAP.BLUE,
        [languageBook[locale].dexterity]: COLORS_MAP.GREEN,
        [languageBook[locale].strength]: COLORS_MAP.RED,
        [languageBook[locale].spirit]: COLORS_MAP.GOLD,
        [languageBook[locale].evasion]: COLORS_MAP.GREEN,
        [languageBook[locale].armour]: COLORS_MAP.RED,
        [languageBook[locale].es]: COLORS_MAP.BLUE,
        [languageBook[locale].corrupted]: COLORS_MAP.RED,
        [languageBook[locale].crafter]: COLORS_MAP.LIGHT_BLUE,
        [languageBook[locale].augmentableSockets]: COLORS_MAP.LIGHT_BLUE,
        [languageBook[locale].desecrated]: COLORS_MAP.GREEN,
        [languageBook[locale].fractured]: COLORS_MAP.YELLOW,
        [languageBook[locale].fracturedItem]: COLORS_MAP.YELLOW,
        [languageBook[locale].foulborn]: COLORS_MAP.PURPLE,
        [languageBook[locale].quality]: COLORS_MAP.BLUE,
        [languageBook[locale].sanctified]: COLORS_MAP.GOLD,
        [languageBook[locale].mirrored]: COLORS_MAP.SILVER,

    }
    const content = panelElement.querySelector('.search-advanced-pane.blue');
    const titleElements = content.querySelectorAll('.filter-title');

    titleElements.forEach(titleElement => {
        let titleText = titleElement.textContent.trim().toLowerCase();

        if(titleText.includes(languageBook[locale].includes)){
            titleText = titleText.split(languageBook[locale].includes)[0].trim()
        }
        if(overrides[titleText]){
            titleElement.style.color = overrides[titleText];
        }
    });

    const buyoutFilter = Array.from(titleElements).find(titleElement => titleElement.textContent.trim().toLowerCase().includes(languageBook[locale].buyout));
    if(buyoutFilter){
        const buyoutParent = buyoutFilter.parentElement.parentElement
        buyoutParent.classList.add('buyoutFilter')
        const buyoutShortCuts = document.createElement('div');
        buyoutShortCuts.className = 'buyoutShortCuts';

        const buyoutOptions = [
            {name: 'Default', value: languageBook[locale].chaosOrbEquivalent},
            {name: 'Divine', value: languageBook[locale].divineOrb},
            {name: 'Exalted', value: languageBook[locale].exaltedOrb},
            {name: 'Chaos', value: languageBook[locale].chaosOrb},
        ]

        const onBuyoutOptionClick = (button, value) => {
        
            const targetOptions = buyoutParent.querySelectorAll('ul.multiselect__content li');


            for (const option of targetOptions) {

                const optionName = option.textContent.trim().toLowerCase();
                    if(value === optionName){
                        const currentOption = option.querySelector('span[data-select]')

                        if(currentOption){
                            currentOption.click()
                        }
                
                        break;
                    }
                }
            }

        buyoutOptions.forEach ((button) => {
            const { name, value } = button;
            const buyoutShortCut = document.createElement('button');
            buyoutShortCut.className = 'buyoutOption';
            buyoutShortCut.textContent = name;
            buyoutShortCut.addEventListener('click', () => {
                onBuyoutOptionClick(buyoutShortCut, value);
            });

            buyoutShortCuts.appendChild(buyoutShortCut);
        });

        buyoutFilter.after(buyoutShortCuts);
    }
}

// ТУТ ФУНКЦИИ ДЛЯ РАБОТЫ С НАЙДЕНЫМИ ПРЕДМЕТАМИ В ФИДЕ
const parseModFromText = (text) => {
    const source = text?.trim();
    if (!source) return null;

    const numbers = source.match(/\d+/g) ?? [];
    return {
        name: source.replace(/\d+/g, '#'),
        value: numbers.join('-'),
    };
};

let isResultsModClickBound = false;

const getModNameType = (target) => {
    const name = target.textContent.trim().split(/ (.+)/)[1] || '';

    const typeElement = target.querySelector('.mutate-type');

    if(typeElement){
        const typeClass = typeElement.classList.value.split(' ')[1]
        if(typeClass){
            const classArray = typeClass.split('-')

            return {name, type: classArray[classArray.length - 1]}
        }
    }
    return { name, type: '' }
}

// Не получилось реализовать изза сжатого списка фильтров 
const extendSearchPanel = (panelElement) => {   

    const addModifierToFilter = (mod) => {

        const id =  generateId('filter')
        const filter = panelElement.querySelector('.multiselect.filter-select.filter-select-mutate');
        const existFilters = panelElement.querySelectorAll("div.search-advanced-pane.brown > div:nth-child(1) > div.filter-group-body > div.filter.full-span")
       

        
        const isExist = existFilters.length && [...existFilters].some((filter) => {
            const { type, name } = getModNameType(filter)

            return type === mod.type && name === mod.name
        })

        if(isExist){
            return;
        }
        
        let options = filter?.querySelectorAll('ul.multiselect__content li');

        if (!options?.length) return;

        for (const option of options) {

            const { name = '' } = getModNameType(option)

            if (name === mod.name) {
                option.querySelector('span[data-select]')?.click();
                break;
            }
        }



        setTimeout(() => {
            const targetFilters = panelElement.querySelectorAll("div.search-advanced-pane.brown > div:nth-child(1) > div.filter-group-body > div.filter.full-span")

            if(!targetFilters.length){
               return;
            }

            const targetFilter = [...targetFilters].find(filter => {
   
                const { name = '' } = getModNameType(filter)
 
                return  name === mod.name
            })

   
            if(!targetFilter) {
                return 
            }

            const trigger = targetFilter.querySelector('.filter-title.filter-title-clickable')

 
            if(!trigger) return;

            trigger.click()

            setTimeout(() => {
                const targetOptions = targetFilter.querySelectorAll('ul.multiselect__content li');

                for (const option of targetOptions) {
                    const { type, name } = getModNameType(option)
      
                    if(type === mod.type && name === mod.name){
                        const currentOption =  option.querySelector('span[data-select]')

                        if(currentOption){
                            currentOption.closest('.filter-body')?.setAttribute('data-filter-id', id)
                            currentOption.click()
                        }
                   
                        break;
                    }
                }
            })

        })
        
    }

    const resultset = document.querySelector('.results');

    const getModFromElement = (modEl) => {
        const spanValue = modEl?.querySelector('span.lc.s');
        if (!spanValue) return null;

        const type = spanValue.getAttribute('data-field')?.split('.')[1] || 'implicit';
        const mod = parseModFromText(spanValue.textContent);
        if (!mod?.name) return null;

        return { ...mod, type };
    };

    const addModButton = document.createElement('button');
    addModButton.type = 'button';
    addModButton.className = 'addModButton';
    addModButton.textContent = '+';

    const handleAddModButtonPress = (event) => {
        const btn = event.target.closest('.addModButton');
        if (!btn || !resultset?.contains(btn)) return;

        event.preventDefault();
        event.stopPropagation();
        event.stopImmediatePropagation();

        const mod = getModFromElement(btn.closest('.item-mod'));
        if (mod) addModifierToFilter(mod);
    };

    if (resultset && !isResultsModClickBound) {
        isResultsModClickBound = true;

        resultset.addEventListener('pointerdown', handleAddModButtonPress, true);

        let hoveredModEl = null;

        resultset.addEventListener('mouseover', (event) => {
            const modEl = event.target.closest('.item-mod');
            if (!modEl || modEl === hoveredModEl) return;

            hoveredModEl = modEl;
            modEl.appendChild(addModButton);
        });

        resultset.addEventListener('mouseout', (event) => {
            if (!hoveredModEl) return;

            const fromMod = event.target.closest('.item-mod');
            if (!fromMod || fromMod !== hoveredModEl) return;

            const related = event.relatedTarget;
            if (related && hoveredModEl.contains(related)) return;

            addModButton.remove();
            hoveredModEl = null;
        });

        resultset.addEventListener('mouseleave', (event) => {
            if (!resultset.contains(event.relatedTarget)) {
                addModButton.remove();
                hoveredModEl = null;
            }
        });
    }
}

    const initTrade = (panelElement) => {
        // extendSearchPanel(panelElement)
        addControls(panelElement)
        customizingRightPanelFilters(panelElement)
        customizingLeftPanelFilters(panelElement)
    }

    const waitForElement = (selector, { intervalMs = 300, timeoutMs = 10_000 } = {}) =>
        new Promise((resolve) => {
            const startedAt = Date.now();

            const tick = () => {
                const el = document.querySelector(selector);
                if (el) return resolve(el);
                if (Date.now() - startedAt >= timeoutMs) return resolve(null);
                setTimeout(tick, intervalMs);
            };

            tick();
        });

    (async () => {
        const panelElement = await waitForElement('.search-panel', { intervalMs: 300, timeoutMs: 10_000 });
        if (panelElement) initTrade(panelElement);
    })();   
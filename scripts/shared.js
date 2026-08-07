const FAVORITES_STORAGE_KEY_BASE = 'favorites';

const icons = Object.freeze({
    AfflictionInitiator: 'AfflictionInitiator.webp',
    BlightCore: 'BlightCore.webp',
    CleansingFireAltar: 'CleansingFireAltar.webp',
    Essence: 'Essence.webp',
    ExpeditionEliteMonster: 'ExpeditionEliteMonster.webp',
    LabyrinthGoldKey: 'LabyrinthGoldKey.webp',
    QuestItem: 'QuestItem.webp',
    RewardCurrency: 'RewardCurrency.webp',
    RewardDivinationCards: 'RewardDivinationCards.webp',
    RewardGems: 'RewardGems.webp',
    RewardJewellery: 'RewardJewellery.webp',
    RewardMaps: 'RewardMaps.webp',
    RewardWeaponEnchants: 'RewardWeaponEnchants.webp',
    RewardWeapons: 'RewardWeapons.webp',
    Sanctum: 'Sanctum.webp',
    Sentinel: 'Sentinel.webp',
    TangleAltar: 'TangleAltar.webp',
    UltimatumAltar: 'UltimatumAltar.webp',
    VillageGambling: 'VillageGambling.webp',
    VillageSmelting: 'VillageSmelting.webp',
});

const svgCalcIcon = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="800px" height="800px" viewBox="0 0 16 16" version="1.1">
<path fill="#fff" d="M9 3h6v2h-6v-2z"/>
<path fill="#fff" d="M9 11h6v2h-6v-2z"/>
<path fill="#fff" d="M5 1h-2v2h-2v2h2v2h2v-2h2v-2h-2z"/>
<path fill="#fff" d="M7 10.4l-1.4-1.4-1.6 1.6-1.6-1.6-1.4 1.4 1.6 1.6-1.6 1.6 1.4 1.4 1.6-1.6 1.6 1.6 1.4-1.4-1.6-1.6z"/>
<path fill="#fff" d="M13 14.5c0 0.552-0.448 1-1 1s-1-0.448-1-1c0-0.552 0.448-1 1-1s1 0.448 1 1z"/>
<path fill="#fff" d="M13 9.5c0 0.552-0.448 1-1 1s-1-0.448-1-1c0-0.552 0.448-1 1-1s1 0.448 1 1z"/>
</svg>`

const svgDeleteIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="24px" height="24px" viewBox="0 0 24 24" fill="none">
<path fill-rule="evenodd" clip-rule="evenodd" d="M10.3094 2.25002H13.6908C13.9072 2.24988 14.0957 2.24976 14.2737 2.27819C14.977 2.39049 15.5856 2.82915 15.9146 3.46084C15.9978 3.62073 16.0573 3.79961 16.1256 4.00494L16.2373 4.33984C16.2562 4.39653 16.2616 4.41258 16.2661 4.42522C16.4413 4.90933 16.8953 5.23659 17.4099 5.24964C17.4235 5.24998 17.44 5.25004 17.5001 5.25004H20.5001C20.9143 5.25004 21.2501 5.58582 21.2501 6.00004C21.2501 6.41425 20.9143 6.75004 20.5001 6.75004H3.5C3.08579 6.75004 2.75 6.41425 2.75 6.00004C2.75 5.58582 3.08579 5.25004 3.5 5.25004H6.50008C6.56013 5.25004 6.5767 5.24998 6.59023 5.24964C7.10488 5.23659 7.55891 4.90936 7.73402 4.42524C7.73863 4.41251 7.74392 4.39681 7.76291 4.33984L7.87452 4.00496C7.94281 3.79964 8.00233 3.62073 8.08559 3.46084C8.41453 2.82915 9.02313 2.39049 9.72643 2.27819C9.90445 2.24976 10.093 2.24988 10.3094 2.25002ZM9.00815 5.25004C9.05966 5.14902 9.10531 5.04404 9.14458 4.93548C9.1565 4.90251 9.1682 4.86742 9.18322 4.82234L9.28302 4.52292C9.37419 4.24941 9.39519 4.19363 9.41601 4.15364C9.52566 3.94307 9.72853 3.79686 9.96296 3.75942C10.0075 3.75231 10.067 3.75004 10.3553 3.75004H13.6448C13.9331 3.75004 13.9927 3.75231 14.0372 3.75942C14.2716 3.79686 14.4745 3.94307 14.5842 4.15364C14.605 4.19363 14.626 4.2494 14.7171 4.52292L14.8169 4.82216L14.8556 4.9355C14.8949 5.04405 14.9405 5.14902 14.992 5.25004H9.00815Z"fill="#fff"/>
<path d="M5.91509 8.45015C5.88754 8.03685 5.53016 7.72415 5.11686 7.7517C4.70357 7.77925 4.39086 8.13663 4.41841 8.54993L4.88186 15.5017C4.96736 16.7844 5.03642 17.8205 5.19839 18.6336C5.36679 19.4789 5.65321 20.185 6.2448 20.7385C6.8364 21.2919 7.55995 21.5308 8.4146 21.6425C9.23662 21.7501 10.275 21.7501 11.5606 21.75H12.4395C13.7251 21.7501 14.7635 21.7501 15.5856 21.6425C16.4402 21.5308 17.1638 21.2919 17.7554 20.7385C18.347 20.185 18.6334 19.4789 18.8018 18.6336C18.9638 17.8206 19.0328 16.7844 19.1183 15.5017L19.5818 8.54993C19.6093 8.13663 19.2966 7.77925 18.8833 7.7517C18.47 7.72415 18.1126 8.03685 18.0851 8.45015L17.6251 15.3493C17.5353 16.6971 17.4713 17.6349 17.3307 18.3406C17.1943 19.025 17.004 19.3873 16.7306 19.6431C16.4572 19.8989 16.083 20.0647 15.391 20.1552C14.6776 20.2485 13.7376 20.25 12.3868 20.25H11.6134C10.2626 20.25 9.32255 20.2485 8.60915 20.1552C7.91715 20.0647 7.54299 19.8989 7.26958 19.6431C6.99617 19.3873 6.80583 19.025 6.66948 18.3406C6.52892 17.6349 6.46489 16.6971 6.37503 15.3493L5.91509 8.45015Z"fill="#fff"/>
<path d="M9.42546 10.2538C9.83762 10.2125 10.2052 10.5133 10.2464 10.9254L10.7464 15.9254C10.7876 16.3376 10.4869 16.7051 10.0747 16.7463C9.66256 16.7875 9.29503 16.4868 9.25381 16.0747L8.75381 11.0747C8.7126 10.6625 9.01331 10.295 9.42546 10.2538Z"fill="#fff"/>
<path d="M14.5747 10.2538C14.9869 10.295 15.2876 10.6625 15.2464 11.0747L14.7464 16.0747C14.7052 16.4868 14.3376 16.7875 13.9255 16.7463C13.5133 16.7051 13.2126 16.3376 13.2538 15.9254L13.7538 10.9254C13.795 10.5133 14.1626 10.2125 14.5747 10.2538Z"fill="#fff"/>
</svg>`;

const svgsaveicon = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" version="1.1" id="Layer_1" viewBox="0 0 512 512" xml:space="preserve">
<path d="M503.467,0H8.533C3.84,0,0,3.84,0,8.533v392.533c0,2.389,1.024,4.693,2.731,6.229l110.933,102.4  c1.621,1.536,3.669,2.304,5.803,2.304h384c4.693,0,8.533-3.84,8.533-8.533V8.533C512,3.84,508.16,0,503.467,0z M93.867,17.067  h324.267V192l-16.299,12.288l-12.117,9.045H122.283L93.867,192V17.067z M494.933,494.933H122.795L17.067,397.312V17.067H76.8v179.2  c0,2.645,1.28,5.205,3.413,6.827l34.133,25.6c1.451,1.109,3.243,1.707,5.12,1.707h273.067c1.877,0,3.669-0.597,5.12-1.707  l3.925-2.901l30.208-22.699c2.133-1.621,3.413-4.181,3.413-6.827v-179.2h59.733V494.933z"/>
<path style="fill:#2B339B;" d="M435.2,17.067v179.2c0,2.645-1.28,5.205-3.413,6.827l-30.208,22.613v0.085l-3.925,2.901  c-1.451,1.109-3.243,1.707-5.12,1.707H119.467c-1.877,0-3.669-0.597-5.12-1.707l-34.133-25.6c-2.133-1.621-3.413-4.181-3.413-6.827  v-179.2H17.067v380.245l105.728,97.621h346.539V17.067H435.2z M384,443.733c0,1.707-0.512,3.328-1.451,4.693l-17.067,25.6  c-1.536,2.389-4.267,3.84-7.083,3.84H153.6c-2.816,0-5.547-1.451-7.083-3.84l-17.067-25.6c-0.939-1.365-1.451-2.987-1.451-4.693  v-93.867c0-1.707,0.512-3.328,1.451-4.693l17.067-25.6c1.536-2.389,4.267-3.84,7.083-3.84h204.8c2.816,0,5.547,1.451,7.083,3.84  l17.067,25.6c0.939,1.365,1.451,2.987,1.451,4.693V443.733z"/>
<rect x="469.333" y="17.067" style="fill:#24067F;" width="25.6" height="477.867"/>
<polygon style="fill:#7E939E;" points="418.133,17.067 418.133,192 401.835,204.288 403.883,34.133 93.867,34.133 93.867,17.067 "/>
<polygon style="fill:#AFAFAF;" points="403.883,34.133 401.835,204.288 389.717,213.333 122.283,213.333 93.867,192 93.867,34.133   "/>
<path d="M204.8,366.933v59.733c0,4.693-3.84,8.533-8.533,8.533s-8.533-3.84-8.533-8.533v-59.733c0-4.693,3.84-8.533,8.533-8.533  S204.8,362.24,204.8,366.933z"/>
<path d="M382.549,345.173l-17.067-25.6c-1.536-2.389-4.267-3.84-7.083-3.84H153.6c-2.816,0-5.547,1.451-7.083,3.84l-17.067,25.6  c-0.939,1.365-1.451,2.987-1.451,4.693v93.867c0,1.707,0.512,3.328,1.451,4.693l17.067,25.6c1.536,2.389,4.267,3.84,7.083,3.84  h204.8c2.816,0,5.547-1.451,7.083-3.84l17.067-25.6c0.939-1.365,1.451-2.987,1.451-4.693v-93.867  C384,348.16,383.488,346.539,382.549,345.173z M366.933,441.173L353.792,460.8H158.208l-13.141-19.627v-88.747l13.141-19.627  h195.584l13.141,19.627V441.173z"/>
<path style="fill:#F9F9F9;" d="M158.208,332.8l-13.141,19.627v88.747l13.141,19.627h183.125v-128H158.208z M204.8,426.667  c0,4.693-3.84,8.533-8.533,8.533s-8.533-3.84-8.533-8.533v-59.733c0-4.693,3.84-8.533,8.533-8.533s8.533,3.84,8.533,8.533V426.667z"/>
<polygon style="fill:#E5E5E5;" points="366.933,352.427 366.933,441.173 353.792,460.8 341.333,460.8 341.333,332.8 353.792,332.8   "/>
</svg>`


const svgpencilicon = `<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<svg fill="#fff" version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" 
	 width="20px" height="20px" viewBox="0 0 27.416 27.416"
	 xml:space="preserve">
<g>
	<path d="M7.92,14.371l4.887,4.944l-8.004,3.021L7.92,14.371z M27.332,5.538v20.336c0,0.829-0.672,1.5-1.5,1.5H1.5
		c-0.828,0-1.5-0.671-1.5-1.5V1.542c0-0.829,0.672-1.5,1.5-1.5h24.332c0.828,0,1.5,0.671,1.5,1.5v3.831l0.084,0.085L27.332,5.538z
		 M24.332,8.39L13.684,18.513l-2.102-2.131l12.75-12.121V3.042h-0.251L10.84,15.63l-2.104-2.127L19.74,3.042H3v21.332h21.332V8.39z"
		/>
</g>
</svg>`

let locale = document.documentElement.lang || 'en-US';


if(locale === 'en'){
    locale = 'en-US';
}

const COLORS_MAP = {
    RED: '#a33535',
    GREEN: '#28c946',
    BLUE: '#4a4ae6',
    YELLOW: '#a88436',
    LIGHT_BLUE: "#58a4ff",
    PURPLE: '#90329c',
    GOLD: 'gold',
    SILVER: 'silver',
}

const TIMELESS_JEWEL_CONQUEROR_NAMES = {
    'ru-RU': {
        'шибаквы': 'Xibaqua',
        'дориани': 'Doryani',
        'ахваны': 'Ahuana',
        'насимы': 'Nasima',
        'балбалы': 'Balbala',
        'азенат': 'Asenath',
        'аварием': 'Avarius',
        'макерием': 'Maxarius',
        'владыкой': 'Dominus',
        'кадиро': 'Cadiro',
        'каспиро': 'Caspiro',
        'виктарио': 'Victario',
        'акойи': 'Akoya',
        'ракиаты': 'Rakiata',
        'каома': 'Kaom',
    },
    'en-US': {
        'xibaqua': 'Xibaqua',
        'doriani': 'Doryani',
        'ahuana': 'Ahuana',
        'nasima': 'Nasima',
        'balbala': 'Balbala',
        'asenath': 'Asenath',
        'avarius': 'Avarius',
        'maxarius': 'Maxarius',
        'dominus': 'Dominus',
        'cadiro': 'Cadiro',
        'caspiro': 'Caspiro',
        'victario': 'Victario',
        'akoya': 'Akoya',
        'rakiata': 'Rakiata',
        'kaom': 'Kaom',
    },
}

const languageBook = {
    'ru-RU': {
        foulborn: 'нечестивое',
        augmentableSockets: 'гнёзда для усилителей',
        crafter: 'свойства мастера',
        evasion: 'уклонение',
        armour: 'броня',
        strength: 'сила',
        buyout: 'цена выкупа',
        dexterity: 'ловкость',
        quality: 'качество',
        intelligence: 'интеллект',
        itemLevel: 'уровень предмета',
        es: 'энергетический щит',
        spirit: 'дух',
        includes: 'включает',
        corrupted: 'осквернённый',
        fractured: 'расколотый',
        fracturedItem: 'расколотый предмет',
        sanctified: 'освящено',
        desecrated: 'очернено',
        mirrored: 'отзеркаленный',
        saved: 'сохранено',
        saveButton: 'сохранить',
        edit: 'редактировать',
        search: 'поиск',
        delete: 'удалить',
        areaLevel: 'уровень области',
        intangibility: 'неосязаемость',
        saveTooltip: 'сохранить фильтр',
        existAlert: 'такое имя уже существует, заменяю его?',
        filterNamePlaceholder: 'название фильтра',
        favoriteFilters:'избранные фильтры',
        openInNewTabTooltip: 'что бы открыть в новой вкладке, кликай на ссылку с зажатым ctrl(или cmd)',
        default: 'по умолчанию',
        chaosOrbEquivalent: 'Эквивалент сферы хаоса',
        chaosOrb: 'сфера хаоса',
        exaltedOrb: 'сфера возвышения',
        divineOrb: 'божественная сфера',
        timelessJewel: 'вневременной самоцвет',
        gloriousVanity: 'блистательное тщеславие',
        gloriousVanityKey: 'жертв во имя',
        lethalPride: 'смертельная гордость',
        lethalPrideKey: 'воинами',
        brutalRestraint: 'жестокая сдержанность',
        brutalRestraintKey: 'дехара в ахаре',
        militantFaint: 'воинственная вера',
        militantFaintKey: 'послушников, обращённых Верховным жрецом',
        elegantHubris: 'изящный эготизм',
        elegantHubrisKey: 'монет в память о',
        heroicTragedy: 'трагедия героев',
        heroicTragedyKey: 'достойных песен деяний рода',
    },
    'de-DE': {
        foulborn: 'fFäulsnisgeboren',
        augmentableSockets: 'augmentable sockets',
        crafter: 'angefertigt',
        evasion: 'evasion',
        armour: 'armour',
        strength: 'strength',
        buyout: 'preis',
        quality: 'quality',
        itemLevel: 'item level',
        includes: 'includes',       
        intelligence: 'intelligenz',
        spirit: 'spirit',
        es: 'energieschild',
        corrupted: 'corrupted',
        desecrated: 'desecrated',
        fractured: 'fractured',
        fracturedItem: 'fractured item',
        sanctified: 'sanctified',
        mirrored: 'mirrored',
        saved: 'saved',
        saveButton: 'save',
        edit: 'edit',
        areaLevel: 'area level',
        search: 'search',
        delete: 'delete',
        saveTooltip: 'save filter',
        existAlert: 'filter already exists, replacing it?',
        filterNamePlaceholder: 'filter name',
        favoriteFilters: 'favorite filters',
        openInNewTabTooltip: 'to open in a new tab, click on the link with ctrl(or cmd) pressed',
        default: 'default',
        chaosOrbEquivalent: 'chaos orb equivalent',
        chaosOrb: 'chaos orb',
        exaltedOrb: 'exalted orb',
        divineOrb: 'divine orb',
        timelessJewel: 'timeless jewel',
        gloriousVanity: 'glorious vanity',
        gloriousVanityKey: 'sacrificed in the name of',
        lethalPride: 'lethal pride',
        lethalPrideKey: 'warriors under',
        brutalRestraint: 'brutal restraint',
        brutalRestraintKey: 'dekhara in the akhara of',
        militantFaint: 'militant faith',
        militantFaintKey: 'new faithful converted by High Templar',
        elegantHubris: 'elegant hubris',
        elegantHubrisKey: 'coins to commemorate',
        heroicTragedy: 'heroic tragedy',
        heroicTragedyKey: 'songworthy deeds by the line of',
    },
    'en-US': {
        foulborn: 'foulborn',
        augmentableSockets: 'augmentable sockets',
        crafter: 'crafted',
        evasion: 'evasion',
        armour: 'armour',
        strength: 'strength',
        includes: 'includes',
        dexterity: 'dexterity',
        quality: 'quality',
        itemLevel: 'item level',
        intelligence: 'intelligence',
        es: 'energy shield',
        intangibility: 'intangibility',
        areaLevel: 'area level',
        corrupted: 'corrupted', 
        spirit: 'spirit',
        buyout: 'buyout price',
        desecrated: 'desecrated',
        fractured: 'fractured',
        fracturedItem: 'fractured item',
        sanctified: 'sanctified',
        mirrored: 'mirrored',
        saved: 'saved',
        saveButton: 'save',
        edit: 'edit',
        search: 'search',
        delete: 'delete',
        saveTooltip: 'save filter',
        existAlert: 'filter already exists, replacing it?',
        filterNamePlaceholder: 'filter name',
        favoriteFilters: 'favorite filters',
        openInNewTabTooltip: 'to open in a new tab, click on the link with ctrl(or cmd) pressed',
        default: 'default',
        chaosOrbEquivalent: 'chaos orb equivalent',
        chaosOrb: 'chaos orb',
        exaltedOrb: 'exalted orb',
        divineOrb: 'divine orb',
        timelessJewel: 'timeless jewel',
        gloriousVanity: 'glorious vanity',
        gloriousVanityKey: 'sacrificed in the name of',
        lethalPride: 'lethal pride',
        lethalPrideKey: 'warriors under',
        brutalRestraint: 'brutal restraint',
        brutalRestraintKey: 'dekhara in the akhara of',
        militantFaint: 'militant faith',
        militantFaintKey: 'new faithful converted by High Templar',
        elegantHubris: 'elegant hubris',
        elegantHubrisKey: 'coins to commemorate',
        heroicTragedy: 'heroic tragedy',
        heroicTragedyKey: 'songworthy deeds by the line of',

    }
}




if(!languageBook[locale]){
    locale = 'en-US';
}

function getIconUrl(iconKey) {
    const ICON_BASE_PATH = 'scripts/icons';
    const filename = icons[iconKey];
    if (!filename) return '';

    const relPath = `${ICON_BASE_PATH}/${filename}`;
    if (typeof chrome !== 'undefined' && chrome?.runtime?.getURL) return chrome.runtime.getURL(relPath);
    return relPath;
}

const generateId = (prefix = 'bpt') => {
    generateIdCounter += 1;
    const unique = typeof crypto?.randomUUID === 'function'
        ? crypto.randomUUID()
        : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;

    return prefix ? `${prefix}-${unique}-${generateIdCounter.toString(36)}` : `${unique}-${generateIdCounter.toString(36)}`;
};

const getTradeStorageModifier = () => {
    const path = window.location?.pathname || '';
    const match = path.match(/\/trade(\d*)\//i);
    return match?.[1] || '';
};

const buildFavoritesStorageKey = (modifier = '') =>
    modifier ? `${FAVORITES_STORAGE_KEY_BASE}_${modifier}` : FAVORITES_STORAGE_KEY_BASE;

const getFavoritesStorageKeyForTradePage = () =>
    buildFavoritesStorageKey(getTradeStorageModifier());

const loadFavorites = async (key) => {
    if (chrome?.storage?.local) {
        const storage = await chrome.storage.local.get(key);
        return storage[key] || [];
    }

    try {
        return JSON.parse(window.localStorage.getItem(key) || '[]');
    } catch {
        return [];
    }
};

const saveFavorites = async (key, favorites) => {
    window.localStorage?.setItem(key, JSON.stringify(favorites));
    if (chrome?.storage?.local) {
        await chrome.storage.local.set({ [key]: favorites });
    }
};

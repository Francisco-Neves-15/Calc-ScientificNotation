// Mult-Use Funcs
export function capitalizeWords(str) {
    return str.replace(/\b\w/g, function(char) {
        return char.toUpperCase();
    });
}

export function capitalizeAll(str) {
    return str.toUpperCase();
}

export function capitalizeFirstLetter(str) {
    if (str.length === 0) return str;
    return str.charAt(0).toUpperCase() + str.slice(1);
}

// ----- 🔍 Detect Funcs

export async function detec_lang() {
    let atual_idioma = localStorage.getItem("language");

    console.log("🔍 Current Language: ", atual_idioma);

    // Se nunca escolheu um idioma, pega o do navegador
    if (atual_idioma === null || atual_idioma === "default") {
        const userPreferredLang = navigator.language || navigator.languages[0];
        
        configure_lang(userPreferredLang, false, true)
    } else {
        configure_lang(atual_idioma, false, false)
    }
}

export async function detec_theme() {
    let atual_tema = localStorage.getItem("theme");

    console.log("🔍 Current Theme: ", atual_tema);

    if (atual_tema === null || atual_tema === "default") {
        // Detecta o tema do navegador
        const themeQuery = window.matchMedia('(prefers-color-scheme: dark)');
        const userPreferredTheme = themeQuery.media.replace('(prefers-color-scheme: ', '').replace(')', '');

        configure_theme(userPreferredTheme, false, true);
    } else {
        // Aplica o tema salvo
        configure_theme(atual_tema, false, false);
    }
}

// ----- 🔧 Funcs

export function calc_screenSize() {
    let windowWidth = window.innerWidth;
    let windowHeight = window.innerHeight;
};

// Função para Configurar a troca de idioma
export async function configure_lang(selec_lang, isUserSelected, isDefault) {
    if (!available_langs.includes(selec_lang)) {
        console.warn(`❗ Select language: ${selec_lang} is not avaiable on Site, applying default language`)
        document.getElementById(`text-current-lang`).setAttribute("aria-current-select", "default");
        applyLang("default");
        localStorage.setItem("language", "default");
    } else {

        let format_sl = null
        if (isDefault) { format_sl = "default" } else { format_sl = selec_lang }
        document.getElementById(`text-current-lang`).setAttribute("aria-current-select", format_sl);

        applyLang(selec_lang);
        
        // Se o usuário escolheu manualmente, salvamos no localStorage
        if (isUserSelected) {
            localStorage.setItem("language", selec_lang);
            location.reload();
        }
    }

    if (isUserSelected && selec_lang === "default") {
        location.reload();
    }
}

// Função para Configurar a troca de tema
export async function configure_theme(selec_theme, isUserSelected, isDefault) {

    if (!available_theme.includes(selec_theme)) {
        console.warn(`❗ Select theme: ${selec_theme} is not available on Site, applying default theme.`);
        document.getElementById(`text-current-theme`).setAttribute("aria-current-select", "default");
        applyTheme("default");
        localStorage.setItem("theme", "default");
    } else {

        let format_st = null 
        if (isDefault) { format_st = "default" } else { format_st = selec_theme }
        document.getElementById(`text-current-theme`).setAttribute("aria-current-select", format_st);

        applyTheme(selec_theme);
        
        // Se o usuário escolheu manualmente, salvamos no localStorage
        if (isUserSelected) {
            localStorage.setItem("theme", selec_theme);
        }
    }

}

//
export function updateSelectTextContent(which) {
    let currentLang = localStorage.getItem("language");

    if (currentLang === null || currentLang === "default") {
        console.warn(`❗ Current lang is "default" or "null", applying navigator language`)
        currentLang = navigator.language || navigator.languages[0];
    }

    const config = configOptions[which];
    if (!config) return;

    const selectEl = document.getElementById(`text-current-${which}`);
    if (!selectEl) return;

    const currentKey = selectEl.getAttribute("aria-current-select");
    const currentOption = config.options[currentKey];
    if (!currentOption) {
        console.warn(`❗ currentOption NÃO encontrado para key:`, currentKey);
        return;
    }

    let newText = "???";

    if (which === "lang") {
        if (currentKey === "default") {
            const id = currentOption.elementId;
            newText = langData[currentLang]?.[id] || "???";
        } else {
            // Usa o texto direto do configOptions
            newText = currentOption.textContent || "???";
        }
    } 
    
    else if (which === "theme") {
        // Determina o índice baseado na ordem dos keys
        const keys = Object.keys(config.options);
        const index = keys.indexOf(currentKey);
        if (index !== -1) {
            const id = `text-config-${which}-item-${index + 1}`;
            newText = langData[currentLang]?.[id] || "???";
        }
    }

    selectEl.textContent = newText;
}



function applyTheme(theme) {
    
    if (!available_theme.includes(theme)) {
        let themeQuery = window.matchMedia('(prefers-color-scheme: dark)');
        theme = themeQuery.media.replace('(prefers-color-scheme: ', '').replace(')', '');
    }
    
    let rootLink = document.getElementById("tm_rootLink")
    rootLink.setAttribute("href", `./Web/css/tm_${theme}.css`)
    
    updateSelectTextContent("theme")

    text_theme.textContent = theme
    htmlTag.setAttribute("theme", theme);
}

function applyLang(lang) {
    
    if (!available_langs.includes(lang)) {
        lang = navigator.language || navigator.languages[0];
    }

    if (!langData[lang]) {
        lang = "en-US";
        if (lang === "pt") {
            lang = "pt-BR"
        } else if (lang === "en") {
            lang = "en-US"
        }
    }
    
    // Seleciona todos os elementos que têm o atributo has-translate
    const translatableElements = document.querySelectorAll('[has-translate]');
    let errorElementNotFound = "er#?#"
    
    translatableElements.forEach(element => {
        const id = element.id;
        const translatedText = langData[lang][id];
        
        if (translatedText) {
            element.textContent = translatedText;
        }
    });
    
    updateSelectTextContent("lang");
            
    text_lang.textContent = lang
    htmlTag.setAttribute("lang", lang);

}

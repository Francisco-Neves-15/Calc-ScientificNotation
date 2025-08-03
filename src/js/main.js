let btn_config_lang = document.getElementById("btn-config-lang")  
let btn_config_theme = document.getElementById("btn-config-theme")  



document.addEventListener("DOMContentLoaded", () => {
    btn_config_lang = document.getElementById("btn-config-lang")
    btn_config_theme = document.getElementById("btn-config-theme")

    // Max Dimensions for All Images
    document.querySelectorAll("img").forEach((img, index) => {
        let maxDim = 128
        img.style.maxWidth = `${maxDim}px`;
        img.style.maxHeight = `${maxDim}px`;
    })


  // await load_element("header");
    // await load_element("footer");

    load_globalVar("first")
    
    calc_screenSize()

    // Preenchimentos
    fill_socialnetworks()
    fill_configOptions()

    detec_device()
    // detec_theme()
    // detec_lang()

    // Escutador para detectar mudanças na largura da tela
    window.addEventListener('resize', () => {
        calc_screenSize()
        detec_device()
    });

    // Botões de Alterar Temas
    let btns_confgTheme = document.querySelectorAll(".btnConfig_theme")
    btns_confgTheme.forEach(btn => {
        let themeCode = btn.getAttribute("themeCode")
        btn.addEventListener("click", () => configure_theme(themeCode, true, false))
    })
    
    // Botões de Alterar Languages
    let btns_confgLang = document.querySelectorAll(".btnConfig_lang")
    btns_confgLang.forEach(btn => {
        let langCode = btn.getAttribute("langCode")
        btn.addEventListener("click", () => configure_lang(langCode, true, false))
    })

})
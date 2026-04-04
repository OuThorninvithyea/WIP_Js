import renderSidebarAll from "./logo_sidebar_func.js";
import logoSidebarFunc from "./logo_sidebar_func.js";


async function renderLogo() {
    const logoRespone = await fetch("data/logo_data.json");
    const logoData = await logoRespone.json();
    console.log(logoData);
    renderSidebarAll(".sidebar", logoData, logoSidebarFunc);
}

renderLogo();
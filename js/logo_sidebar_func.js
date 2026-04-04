export function logoSidebarFunc(selecter , logoData) {
    const container = document.querySelector(selecter);
    if (!container) return;
    let html = ` 
        <div class="logo">
            <a href="index.html"> <img src="${logoData.logo}" alt="Logo"></a>
        </div>
    `
    return html;
}
export default logoSidebarFunc;
export function logoSidebarFunc(logoData) {
    let html = ` 
        <div class="logo">
            <a href="../index.html"> <img src="${logoData.logo}" alt="Logo"></a>
        </div>
    `
    return html;
}
export default logoSidebarFunc;
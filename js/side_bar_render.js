export function renderSidebarAll(selecter , data , builderFuncsSidebar) {
    const container = document.querySelector(selecter);
    if (!container) return;
    const builder = builderFuncsSidebar(selecter , data);
    container.insertAdjacentHTML("beforeend", builder);
}
export default renderSidebarAll;
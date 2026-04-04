export function renderSidebarAll(selecter, data, builderFuncsSidebar) {
    const container = document.querySelector(selecter);
    if (!container) return;
    const builder = builderFuncsSidebar(data);
    container.insertAdjacentHTML("afterbegin", builder);
}
export default renderSidebarAll;
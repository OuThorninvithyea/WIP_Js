export function renderRightSideBar(selectors, data, builderFuncs) {
    const builder = builderFuncs(data);
    for (let i = 0; i < selectors.length; i++) {
        const container = document.querySelector(selectors[i]);
        if (!container) continue;
        container.insertAdjacentHTML("afterbegin", builder);
    }
}
export default renderRightSideBar;
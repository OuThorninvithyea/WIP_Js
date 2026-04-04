export function  renderRightSideBar(selecter, data, builderFuncs) {
    const container = document.querySelector(selecter);
    if(!container) return;
    const builder = builderFuncs(data);
    container.insertAdjacentHTML("afterbegin", builder);
}
export default renderRightSideBar;
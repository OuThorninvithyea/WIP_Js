export function joinPageFunc(selecter, data , builderFunc) {
    const container = document.querySelector(selecter);
    if(!container) return;
    const builder = builderFunc(data);
    container.insertAdjacentHTML("beforeend",builder);
    }
export default joinPageFunc;



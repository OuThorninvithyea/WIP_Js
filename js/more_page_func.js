export function morePageFunc(selecter, data) {
    const container = document.querySelector(selecter);
    if (!container) return;
    console.log(data);
    let mainBoxesHtml = "";
    for (let i = 0; i < data.mainBoxes.length; i++) {
        mainBoxesHtml +=  `<div class="more-box"> ${data.mainBoxes[i]}</div>`;
    };
    console.log(mainBoxesHtml);

    let authBoxesHtml = "";
    for (let i = 0; i < data.authBoxes.length; i++) {
        authBoxesHtml += `<div class="more-box"> ${data.authBoxes[i]}</div>`;
    }

    const html = `
    <div class="more-boxs">${mainBoxesHtml}</div>
    <div class="two-boxs">${authBoxesHtml}</div>
    `;
    container.insertAdjacentHTML("beforeend", html);
}
export default morePageFunc;
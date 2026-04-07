export function morePageFunc(selecter, data) {
    const container = document.querySelector(selecter);
    if (!container) return;
    console.log(data);
    let mainBoxesHtml = "";
    for (let i = 0; i < data.moreBoxs.length; i++) {
        mainBoxesHtml +=  `<div class="more-box"> ${data.moreBoxs[i]}</div>`;
    };
    console.log(mainBoxesHtml);

    let authBoxesHtml = "";
    for (let i = 0; i < data.twoBoxs.length; i++) {
        authBoxesHtml += `<div class="more-box"> ${data.twoBoxs[i]}</div>`;
    }

    const html = `
    <div class="more-boxs">${mainBoxesHtml}</div>
    <div class="two-boxs">${authBoxesHtml}</div>
    `;
    container.insertAdjacentHTML("beforeend", html);
}
export default morePageFunc;
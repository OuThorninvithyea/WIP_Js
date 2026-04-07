export function upgradeToProPostFunc(selecter,data) {
const container = document.querySelector(selecter);
if (!container) return;

let featureHtml = "";

for (let i = 0; i < data.features.length; i++) {
    const feature = data.features[i];
    featureHtml += `
                    <div class="pro-box">
                <div class="pro-box-header">
                    <h4>${feature.title}</h4>
                </div>
                <div class="pro-box-body">
                    <p>${feature.description}</p>
                </div>
            </div>
                    `;
                }
const html = `
      <h3>${data.upgradeHeading}</h3>
        <div class="pro-container">
            ${featureHtml}
        </div>
    `;

    container.insertAdjacentHTML("afterbegin", html);
}

export default upgradeToProPostFunc;
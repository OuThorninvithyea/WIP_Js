export function mostHelpFulFunc(data) {
    let members = "";

    for (let i = 0; i < data.members.length; i++) {
        const helpfulData = data.members[i];
        members += `
            <div class="helpful-member">
                <div class="helpful-yellow-bg">
                    <div class="help-ful-details">
                        <div class="helpful-pf-name">
                            <img src="${helpfulData.image}" alt="profile">
                            <h4>${helpfulData.name}</h4>
                        </div>
                        <span class="help-count">${helpfulData.count}</span>
                    </div>
                </div>
            </div>
        `;
    }

    let html = `
        <div class="helpful">
            <div class="helpful-container">
                <h3>${data.title}</h3>
                ${members}
            </div>
        </div>
    `;

    return html;
}


export default mostHelpFulFunc;
export function streakRightSidebarFunc(data) {
    let html = `<h3>${data.title}</h3>`;
    for(let i = 0; i < data.streaks.length; i++) {
        const streakData = data.streaks[i];
        html += `
        <div class="${data.itemClass}">
                <div class="${data.profileClass}">
                    <img src="${streakData.image}" alt="${streakData.name}">
                    <div class="${data.nameClass}">
                        ${streakData.name}
                        ${streakData.isPro ? `<span class="${data.badgeClass}">PRO</span>` : ""}
                    </div>
                </div>
                <div class="${data.labelClass}">
                    ${streakData.streakValue}
                </div>
            </div>
        `;
    }
    return html;
}


export default streakRightSidebarFunc;
export function proSidebarFunc(data) {
    let membersHtml = "";

    for (let i = 0; i < data.memberProfile.length; i++) {
        const pfProMember = data.memberProfile[i];
        membersHtml += `
            <img src="${pfProMember}" alt="profile">
        `;
    }

    const html = `
        <div class="pro-members">
            <h3>${data.heading}</h3>
            <div class="pro-members-imgs">
                ${membersHtml}
            </div>
        </div>
    `;
    return html;
}

export default proSidebarFunc;

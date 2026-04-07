export function rightSideBarFunc(data) {
    for (let i = 0; i < data.length; i++) {
        let html = "";
        const rightSideData = data[i];
        html += `
            <h3>${rightSideData.title}</h3>
            <div class="${rightSideData.bodyClass}">
                <p>${rightSideData.bodyText}</p>
                <button class="${rightSideData.btnClass}">${rightSideData.btnText}</button>
            </div>
        `;
        return html;
    }
}

export default rightSideBarFunc;

export function searchOperatorRightSideFunc(data) {
    let html = `<h3>${data.title}</h3><div class="search-ops-contents">`;

    for (let i = 0; i < data.operators.length; i++) {
        const operator = data.operators[i];
        html += `
            <p class="search-ops-title">${operator.operator}</p>
            <p>${operator.description}</p>
        `;
    }

    html += `</div>`;
    return html;
}

export default searchOperatorRightSideFunc;

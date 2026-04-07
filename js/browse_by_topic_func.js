export function browseByTopicFunc(data) {
    let topicsHtml = "";

    for (let i = 0; i < data.topics.length; i++) {
        const topic = data.topics[i];
        topicsHtml += `<a href="#" class="browse-by-cat">${topic.emoji} ${topic.label}</a>`;
    }

    let html = `
        <div class="browse-by">
            <h3>${data.title}</h3>
            <div class="browse-by-boxs">
                ${topicsHtml}
            </div>
        </div>
    `;

    return html;
}

export default browseByTopicFunc;
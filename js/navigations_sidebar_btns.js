export function navigationSidebarBtnsFunc(data) {
    let buttonsHtml = '';

    for (let i = 0; i < data.length; i++) {
        const btn = data[i];
        let svgIcon = btn.svg;

        // if its contain and match wth json condtions
        if (btn.svgSolid && btn.svgOutline) {
            const solid = `<span class="icon-solid">${btn.svgSolid}</span>`;
            const outline = `<span class="icon-outline">${btn.svgOutline}</span>`;
            svgIcon = solid + outline;
        }

        buttonsHtml += `
            <a href="${btn.link}" class="${btn.class} hover-btn">
                ${svgIcon}
            </a>`;
    }

    return buttonsHtml;
}

export default navigationSidebarBtnsFunc;
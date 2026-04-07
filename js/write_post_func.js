export function writePostFunc(data) {
    let html = `
     <div class="write-post-btn hover-btn-opacity">
            ${data.writePost.btnText}
        </div>
    `
    return html;
}

export default writePostFunc;
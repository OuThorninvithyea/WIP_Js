export function newProjectSidebarFunc(data) {

     let html = `<h3>${data.title}</h3>`;

            for(let i = 0; i <data.projects.length; i++) {
                const newProjectData = data.projects[i];

                html += `
               <div class="${data.itemClass}">
            <img src="${newProjectData.image}" alt="${newProjectData.name}">
            <div class="${data.contentClass}">
                <p>${newProjectData.name}</p>
                <p>${newProjectData.description}</p>
            </div>
        </div> `;
     }

     html += `<div class="${data.footer.class}">${data.footer.text}</div>`;
     return html;
}
    

export default newProjectSidebarFunc;
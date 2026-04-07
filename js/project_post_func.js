export function projectPostFunc(selecter, data) {
    const container = document.querySelector(selecter);
    if (!container) return;

    let html = "";
    for (let i = 0; i < data.projects.length; i++) {
        const projectData = data.projects[i];
        html += `
              <div class="project ${projectData.colorClass}">
                  <div class="project-header">                  
                      <div class="title-details">
                          <div                                  
  class="project-header-title">${projectData.title}</div>
                          <div 
  class="project-header-dec">${projectData.description}</div>
                      </div>
                      <div class="project-img">                 
                          <img src="${projectData.projectImage}" 
  alt="Project">
                      </div>
                  </div>                                        
                  <div class="project-footer">
                      <div class="project-pf">                  
                          <img src="${projectData.user.avatar}" 
  alt="project">
                          <span>${projectData.user.username}</span>
                      </div>                                    
                  </div>
              </div>                                            
          `;
    }
    container.insertAdjacentHTML("beforeend", html);
}
export default projectPostFunc;

import renderSidebarAll from "/js/side_bar_render.js";
import logoSidebarFunc from "/js/logo_sidebar_func.js";
import navigationSidebarBtnsFunc from "/js/navigations_sidebar_btns.js";
import searchRightSideFunc from "./serach_right_side_func.js";
import renderRightSideBar from "./right_side_bar_render_func.js";
import adRightSideBarFunc from "./ad_right_sidebar_func.js";
import newProjectSidebarFunc from "./new_project_sidebar_func.js";
import streakRightSidebarFunc from "./streak_right_sidebar_func.js";
import postFunc from "./post_func.js";



async function renderLogo() {
    const logoRespone = await fetch("/data/logo_data.json");
    const logoData = await logoRespone.json();
    const btnsSidebarRespone = await fetch("/data/sidebar_data.json");
    const btnsSidebarData = await btnsSidebarRespone.json();
    console.log(logoData);
    renderSidebarAll(".sidebar", logoData, logoSidebarFunc);
    renderSidebarAll(".side-nav-btn", btnsSidebarData, navigationSidebarBtnsFunc);

}

renderLogo();


async function renderRightSideBarAll() {
    const searchRightSideBarRespone = await fetch("/data/search_bar_data.json");
    const searchRightSideBarData = await searchRightSideBarRespone.json();
    const adRightSideBarRespone = await fetch("/data/ad_sidebar_data.json");
    const adRightSideBarData = await adRightSideBarRespone.json();
    const newProjectSidebarRespone = await fetch("/data/new_project_sidebar_data.json");
    const newProjectSidebarData = await newProjectSidebarRespone.json();
    const streakRightSideBarRespone = await fetch("/data/streak_sidebar_data.json");
    const streakRightSideBarData = await streakRightSideBarRespone.json();
    console.log(streakRightSideBarData);
    console.log(newProjectSidebarData);
    console.log(adRightSideBarData);
    console.log(searchRightSideBarData);
    renderRightSideBar(".search-bar", searchRightSideBarData, searchRightSideFunc);
    renderRightSideBar(".ad", adRightSideBarData, adRightSideBarFunc);
    renderRightSideBar(".new-project", newProjectSidebarData, newProjectSidebarFunc);
    renderRightSideBar(".streak", streakRightSideBarData, streakRightSidebarFunc);

}
renderRightSideBarAll();


async function renderPosts() {
    const postRespone = await fetch("/data/index_data.json");
    const postData = await postRespone.json();
    console.log(postData);
    postFunc(".post-contents", postData);
}
renderPosts();
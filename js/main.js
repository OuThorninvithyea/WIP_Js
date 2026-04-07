import renderSidebarAll from "/js/side_bar_render.js";
import logoSidebarFunc from "/js/logo_sidebar_func.js";
import navigationSidebarBtnsFunc from "/js/navigations_sidebar_btns.js";
import searchRightSideFunc from "./serach_right_side_func.js";
import renderRightSideBar from "./right_side_bar_render_func.js";
import adRightSideBarFunc, { rightSideBarFunc } from "./ad_right_sidebar_func.js";
import newProjectSidebarFunc from "./new_project_sidebar_func.js";
import streakRightSidebarFunc from "./streak_right_sidebar_func.js";
import postFunc from "./post_func.js";
import writePostFunc from "./write_post_func.js";
import mostHelpFulFunc from "./most_helpful_sidebar_func.js";
import postPageFunc from "./post_page_func.js";
import browseByTopicFunc from "./browse_by_topic_func.js";
import unansweredSidebarFunc from "./unanswered_sidebar_func.js";
import popularPostFunc from "./popular_post_func.js";
import upgradeToProPostFunc from "./upgrade_to_pro_post_func.js";
import proSidebarFunc from "./pro_page_left_sidebar_func.js";
import loginPageFunc from "./login_func.js";
import searchOperatorRightSideFunc from "./serach_operator_rightside_func.js";
import projectPostFunc from "./project_post_func.js";
import morePageFunc from "./more_page_func.js";
import joinPageFunc from "./join_page_func.js";
import joinLeftPageFunc, { initBillingToggle } from "./join_left_page_func.js";
import joinRightPageFunc from "./join_right_page_func.js";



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
    const writePostRespone = await fetch("/data/ad_write_right_sidebar_data.json");
    const writePostData = await writePostRespone.json();
    const mostHelpFulRespone = await fetch("/data/helpful_member_right_sidebar_data.json");
    const mostHelpFulData = await mostHelpFulRespone.json();
    const browesByTopicRespone = await fetch("/data/browes_by_topic_right_sidebar_data.json");
    const browesByTopicData = await browesByTopicRespone.json();
    const proSidebarRespone = await fetch("/data/upgrade_to_pro_side_bar_data.json");
    const proSidebarData = await proSidebarRespone.json();
    const searchOperatorRightSidebaRespone = await fetch("/data/serach_operator_right_sidebar_data.json");
    const searchOperatorRightSidebarData = await searchOperatorRightSidebaRespone.json();
    console.log(searchOperatorRightSidebarData);
    console.log(browesByTopicData);
    console.log(mostHelpFulData);
    console.log(writePostData);
    console.log(streakRightSideBarData);
    console.log(newProjectSidebarData);
    console.log(adRightSideBarData);
    console.log(searchRightSideBarData);
    console.log(proSidebarData);
    renderRightSideBar(["#search-bar-home-page"], searchRightSideBarData, searchRightSideFunc);
    renderRightSideBar(["#ad-home-page", "#ad-post-page", "#ad-unanswered-page", "#ad-popular-page"], adRightSideBarData, adRightSideBarFunc);
    renderRightSideBar(["#new-project-home-page"], newProjectSidebarData, newProjectSidebarFunc);
    renderRightSideBar(["#streak-home-page"], streakRightSideBarData, streakRightSidebarFunc);
    renderRightSideBar(["#write-post-post-page", "#write-post-unanswered-page", "#write-post-popular-page"], writePostData, writePostFunc);
    renderRightSideBar(["#most-helpful-post-page", "#most-helpful-unanswered-page", "#most-helpful-popular-page"], mostHelpFulData, mostHelpFulFunc);
    renderRightSideBar(["#browes-by-topic-post-page", "#browes-by-topic-unanswered-page", "#browes-by-topic-popular-page"], browesByTopicData, browseByTopicFunc);
    renderRightSideBar(["#right-sidebar-pro-page"], proSidebarData, proSidebarFunc);
    renderRightSideBar(["#serach-operators"], searchOperatorRightSidebarData, searchOperatorRightSideFunc);
}

renderRightSideBarAll();


async function renderPosts() {
    const postRespone = await fetch("/data/index_data.json");
    const postData = await postRespone.json();
    console.log(postData);
    postFunc("#home-page", postData);
    postFunc("#search-page-posts", postData);

}
renderPosts();

async function renderPostPage() {
    const postPageRespone = await fetch("/data/post_page_data.json");
    const postPageData = await postPageRespone.json();
    console.log(postPageData);
    postPageFunc("#post-page", postPageData);
    postPageFunc("#posttwo-page-posts", postPageData);
}
renderPostPage();

async function renderUnanswered() {
    const unansweredRespone = await fetch("/data/unanswered_post_data.json");
    const unansweredData = await unansweredRespone.json();
    console.log(unansweredData);
    unansweredSidebarFunc("#unanswered-page", unansweredData);
}
renderUnanswered();


async function renderPopularPost() {
    const popularPostRespone = await fetch("/data/popular_post_data.json");
    const popularPostData = await popularPostRespone.json();
    console.log(popularPostData);
    popularPostFunc("#popular-page", popularPostData);
}

renderPopularPost();


async function renderUpgradeToProPost() {
    const upgradeToProRespone = await fetch("/data/upgrade_to_pro_post_data.json");
    const upgradeToProData = await upgradeToProRespone.json();
    console.log(upgradeToProData);
    upgradeToProPostFunc("#upgrade-to-pro-post-page", upgradeToProData);
}

renderUpgradeToProPost();


async function renderLoginPage() {
    const loginPageRespone = await fetch("/data/login_page_data.json");
    const loginPageData = await loginPageRespone.json();
    console.log(loginPageData);
    loginPageFunc("#login-page", loginPageData);
}
renderLoginPage();

async function renderProjectPost(){
    const prjectPostRespone = await fetch("/data/project_post_data.json");
    const projectPostData = await prjectPostRespone.json();
    console.log(projectPostData);
    projectPostFunc("#project-page-projects", projectPostData);
}
renderProjectPost();

async function renderMorePage(){
    const morePageRespone = await fetch("/data/more_data.json");
    const morePageData = await morePageRespone.json();
    console.log(morePageData);
    morePageFunc("#more-page", morePageData);
}
renderMorePage();

async function renderJoinPage() {
    const joinLeftPageRespone = await fetch("/data/join_page_left_data.json");
    const joinLeftPageData = await joinLeftPageRespone.json();
    const joinRightPageRepsone = await fetch("/data/join_page_right_data.json");
    const joinRightPageData = await joinRightPageRepsone.json();
    console.log(joinLeftPageData);
    console.log(joinRightPageData);
    joinPageFunc("#join-page-left", joinLeftPageData , joinLeftPageFunc);
    initBillingToggle();
    joinPageFunc("#join-page-right", joinRightPageData , joinRightPageFunc);
}

renderJoinPage();
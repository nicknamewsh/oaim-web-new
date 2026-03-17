import Vue from 'vue';
import Router from 'vue-router';
import Main from "../view/Main";
import Case from "../view/case/Case";
import Banner from "../view/banner/Banner";
import About from "../view/about/About";
import UtilPage from "../view/util/UtilPage";
import Contact from "../view/contact/Contact";
import Supply from "../view/supply/Supply";
import Footer from "../view/footer/Footer";
import Login from "../view/login/Login";
import User from "../view/user/User";
import TopImg from "../view/topimg/TopImg";
import Pics from "../view/pics/Pics";
import Video from "../view/video/Video";
import VideoText from "../view/videotext/VideoText";
import Business from "../view/business/Business";
import Index from "../view/index/Index";
import Message from "../view/message/Message";

Vue.use(Router)

export default new Router({
  routes: [
    {
      path: '/',
      name: 'login',
      component: Login
    },
    {
      path: '/index',
      name: 'Main',
      component: Main,
      redirect: 'banner',
      children: [{
        path: 'banner',
        name: 'Banner',
        component: Banner
      }, {
        path: 'case',
        name: 'Case',
        component: Case
      }, {
        path: 'about',
        name: 'about',
        component: About
      }, {
        path: 'business',
        name: 'business',
        component: Business
      }, {
        path: 'utilPage',
        name: 'utilPage',
        component: UtilPage
      }, {
        path: 'contact',
        name: 'contact',
        component: Contact
      }, {
        path: 'supply',
        name: 'supply',
        component: Supply
      }, {
        path: 'footer',
        name: 'footer',
        component: Footer
      }, {
        path: 'user',
        name: 'user',
        component: User
      }, {
        path: 'topImg',
        name: 'topImg',
        component: TopImg
      }, {
        path: 'pics',
        name: 'pics',
        component: Pics
      }, {
        path: "video",
        name: 'video',
        component: Video
      }, {
        path: "videoText",
        name: 'videoText',
        component: VideoText
      }, {
        path: "index",
        name: "index",
        component: Index
      },{
        path: "message",
        name: "message",
        component: Message
      }
      ]
    },

  ]
})

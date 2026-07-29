import {createRouter, createWebHistory} from "vue-router"
import Home from "../views/Home.vue"
import News from "../views/News.vue"
import About from "../views/About.vue"
import GameList from "../views/GameList.vue"
import Login from "../views/Login.vue"

const routes = [
    {path: "/", component: Home, name: "Home"},
    {path: "/news", component: News},
    {path: "/about", component: About},
    {path: "/list", component: GameList},
    {path: "/login", component: Login}
]

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes
})

export default router
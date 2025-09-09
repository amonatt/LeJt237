import { createRouter, createWebHistory } from 'vue-router'
import SignIn from '../src/components/SignIn.vue'
import SignUpUser from '../src/components/model/user/LoginUp/SignUpUser.vue'
import Home from '../src/components/model/user/Home/Home.vue'
import Search from '../src/components/model/user/Home/element/search/Search.vue'
import Notifications from '../src/components/model/user/Home/element/others/Notifications.vue'
import Shops from '../src/components/model/user/Home/element/others/Shops.vue'
import EditionHouseUser from '../src/components/model/user/Home/element/others/EditionHouseUser.vue'
import Jt1 from '../src/components/model/user/Home/element/search/journals/Jt1.vue'

// link de la maison d'edition
import HomeHouse from '../src/components/model/Maison/Home/HomeHouse.vue'
import SignHouse from '../src/components/model/Maison/SignHouse.vue'
import Graphique from '../src/components/model/Maison/Home/Graphique.vue'
import NotificationHouse from '../src/components/model/Maison/Home/NotificationHouse.vue'
import SearchHouse from '../src/components/model/Maison/Home/element/SearchHouse.vue'



const routes = [
    { path: '/', component: SignIn },
    { path: '/Jt1', component: Jt1 },
    { path: '/SignUPUser', component: SignUpUser },
    { path: '/Home', component: Home },
    { path: '/Search', component: Search },
    { path: '/Shops', component: Shops },
    { path: '/EditionHouseUser', component: EditionHouseUser },
    { path: '/Notifications', component: Notifications },
    // pour la maison d'edition
    { path: '/SignHouse', component: SignHouse },
    { path: '/HomeHouse', component: HomeHouse },
    { path: '/Graphique', component: Graphique },
    { path: '/NotificationHouse', component: NotificationHouse },
    { path: '/SearchHouse', component: SearchHouse }

]

const router = createRouter({
    history: createWebHistory(),
    routes,
})
export default router
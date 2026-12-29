import {createRouter, createWebHashHistory} from 'vue-router'

import MainPage from '../pages/MainPage.mjs'
import MapPage from '../pages/MapPage.mjs'
import StaticMaps from '../pages/StaticMaps.mjs'

const routes = [
    {
        path: '/',
        component: MainPage
    },
    {
        path: '/atlas/flood/:territory?',
        name: 'MapFlood',
        component: MapPage,
        props: true
    },
    {
        path: '/maps/:territory?',
        name: 'Maps',
        component: StaticMaps,
        props: true
    },
]

export default createRouter({
    history: createWebHashHistory(),
    routes
})

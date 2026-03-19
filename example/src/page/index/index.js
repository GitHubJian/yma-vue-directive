import '@/lib/util/reset.css';

import Vue from 'vue';
import YmaDirective from '../../../../src/index'
import App from './app.vue';

Vue.use(YmaDirective);

new Vue({
    render: h => h(App),
}).$mount('#app');

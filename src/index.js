import {clickoutside} from './click-outside';
import {copy} from './copy';
import {debounceclick} from './debounce-click';
import {inhibitinginput} from './inhibiting-input';
import {longpress} from './long-press';
import {permission} from './permission';

const directives = {
    clickoutside,
    copy,
    debounceclick,
    inhibitinginput,
    longpress,
    permission,
};

export default {
    install(Vue) {
        Object.keys(directives).forEach(key => {
            Vue.directive(key, directives[key]);
        });
    },
};

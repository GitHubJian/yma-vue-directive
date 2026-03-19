import {on, off} from './util/dom';

function find(el, tageName) {
    return el.tagName.toLowerCase() === tageName
        ? el
        : el.querySelector(tageName);
}

function trigger(el, eventName) {
    const e = document.createEvent('HTMLEvents');
    e.initEvent(eventName, true, true);
    el.dispatchEvent(e);
}

export const inhibitinginput = {
    bind: function (el, binging) {
        const RE = binging.value;

        if (!RE) {
            return;
        }

        let $input = find(el, 'input');
        $input.handler = function () {
            let val = $input.value;
            $input.value = val.replace(RE, '');

            trigger($input, 'input');
        };

        el.$input = $input;
        on(el.$input, 'keyup', el.$input.handler);
    },
    unbind: function (el) {
        off(el.$input, 'keyup', el.$input.handler);
    },
};

export default {
    install(Vue) {
        Vue.directive('inhibitinginput', inhibitinginput);
    },
};

import {on} from './util/dom';

export const debounceclick = {
    bind: function (el, binding) {
        let timer;
        let fn,
            ctx = null,
            args = [],
            delay = 1000;
        if (typeof binding.value == 'function') {
            fn = binding.value;
        } else {
            fn = binding.value.fn;
            ctx = binding.value.ctx;
            args = binding.value.args;
            delay = binding.value.delay;
        }

        on(el, 'click', () => {
            if (timer) {
                window.clearTimeout(timer);
            }

            timer = window.setTimeout(() => {
                fn && fn.apply(ctx, args);
            }, delay);
        });
    },
};

export default {
    install(Vue) {
        Vue.directive('debounceclick', debounceclick);
    },
};

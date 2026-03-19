export const longpress = {
    bind: function (el, binding, vNode) {
        let timer = null;

        let fn, delay;
        if (typeof binding.value === 'function') {
            fn = binding.value;
            delay = 1000;
        } else {
            fn = binding.value.fn;
            delay = binding.value.delay;
        }

        function start(event) {
            if (event.type == 'click' && event.button !== 0) {
                return;
            }

            if (timer === null) {
                timer = setTimeout(() => {
                    handler();
                }, delay);
            }
        }

        function cancel(event) {
            if (timer !== null) {
                clearTimeout(timer);

                timer = null;
            }
        }

        function handler(e) {
            fn(e);
        }

        on(el, 'mousedown', start);
        on(el, 'touchstart', start);
        on(el, 'click', cancel);
        on(el, 'mouseout', cancel);
        on(el, 'touchend', cancel);
        on(el, 'touchcancel', cancel);
    },
    componentUpdated(el, binding) {
        el.$value = binding.value;
    },
    unbind(el) {
        on(el, 'click', el.handler);
    },
};

export default {
    install(Vue) {
        Vue.directive('longpress', longpress);
    },
};

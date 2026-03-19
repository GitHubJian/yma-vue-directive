import {on, off} from './util/dom';

export const copy = {
    bind(el, {value}) {
        el.$value = value;

        el.handler = () => {
            if (!el.$value) {
                console.log('无复制内容');

                return;
            }

            const textarea = document.createElement('textarea');
            textarea.readOnly = 'readonly';
            textarea.style.position = 'absolute';
            textarea.style.left = '-9999px';
            textarea.value = el.$value;
            document.body.appendChild(textarea);
            textarea.select();

            const result = document.execCommand('Copy');
            if (result) {
                console.log('复制成功');
            }
            document.body.removeChild(textarea);
        };

        on(el, 'click', el.handler);
    },
    componentUpdated(el, {value}) {
        el.$value = value;
    },
    unbind(el) {
        off(el, 'click', el.handler);
    },
};

export default {
    install(Vue) {
        Vue.directive('copy', copy);
    },
};

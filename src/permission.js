export const permission = {
    inserted: function (el, binding) {
        let pid = binding.value.pid;
        let check = binding.value.check;

        if (pid) {
            let flag = check.call(null, pid);

            if (!flag) {
                el.parentNode && el.parentNode.removeChild(el);
            }
        }
    },
};

export default {
    install(Vue) {
        Vue.directive('permission', permission);
    },
};

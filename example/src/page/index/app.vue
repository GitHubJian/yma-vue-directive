<template>
    <div>
        <input v-inhibitinginput="/\s/" v-model="value" />
        <p v-debounceclick="handleClick">123123</p>
    </div>
</template>

<script>
export default {
    components: {},
    data() {
        return {
            value: '',
        };
    },
    watch: {
        value(newValue) {
            console.log(newValue);
        },
    },
    mounted() {},
    methods: {
        handleClick() {
            console.log(123123);
        },
    },
};
</script>

<style lang="scss"></style>

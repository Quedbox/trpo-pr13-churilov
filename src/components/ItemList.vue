<script setup>
import ItemCard from './ItemCard.vue'
defineProps({ items: Array })
const emit = defineEmits(['remove'])
</script>
<template><div><ItemCard v-for="item in items" :key="item.id" :item="item" @remove="emit('remove', $event)" /></div></template>

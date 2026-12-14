<script setup>
import { onMounted } from 'vue'
import { useItems } from './composables/useItems.js'
import FilterPanel from './components/FilterPanel.vue'
import ItemList from './components/ItemList.vue'

const { filters, selected, loading, error, title, formError, filteredItems, count, loadData, addItem, removeItem } = useItems()
onMounted(loadData)
</script>
<template>
  <main><h1>Список задач</h1>
    <form @submit.prevent="addItem"><label>Новая задача <input v-model="title"></label><button>Добавить</button><p v-if="formError" class="error">{{ formError }}</p></form>
    <p v-if="loading">Загрузка...</p>
    <div v-else-if="error"><p class="error">{{ error }}</p><button @click="loadData">Повторить</button></div>
    <template v-else><FilterPanel :filters="filters" :selected="selected" @change="selected = $event" /><p>Найдено: {{ count }}</p><p v-if="!count">Задачи не найдены.</p><ItemList v-else :items="filteredItems" @remove="removeItem" /></template>
  </main>
</template>

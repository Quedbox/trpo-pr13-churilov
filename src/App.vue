<script setup>
import { ref, computed, onMounted } from 'vue'
import FilterPanel from './components/FilterPanel.vue'
import ItemList from './components/ItemList.vue'

const items = ref([])
const filters = ref([])
const selected = ref('all')
const loading = ref(true)
const error = ref('')
const title = ref('')
const formError = ref('')
const filteredItems = computed(() => selected.value === 'all' ? items.value : items.value.filter(item => item.status === selected.value))
const count = computed(() => filteredItems.value.length)
async function loadData() {
  loading.value = true
  error.value = ''
  try {
    const [itemsResponse, filtersResponse] = await Promise.all([fetch('/data/items.json'), fetch('/data/filters.json')])
    if (!itemsResponse.ok || !filtersResponse.ok) throw new Error('Не удалось загрузить данные')
    items.value = await itemsResponse.json()
    filters.value = await filtersResponse.json()
  } catch (e) { error.value = e.message }
  finally { loading.value = false }
}
function addItem() {
  const text = title.value.trim()
  if (!text) { formError.value = 'Введите название'; return }
  const id = Math.max(0, ...items.value.map(item => item.id)) + 1
  items.value.push({ id, title: text, status: 'new', priority: 1 })
  title.value = ''; formError.value = ''
}
function removeItem(id) { items.value = items.value.filter(item => item.id !== id) }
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

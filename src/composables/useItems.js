import { ref, computed } from 'vue'

export function useItems() {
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
      const [itemsResponse, filtersResponse] = await Promise.all([fetch('/data/items13.json'), fetch('/data/filters.json')])
      if (!itemsResponse.ok || !filtersResponse.ok) throw new Error('Не удалось загрузить данные')
      items.value = (await itemsResponse.json()).map(item => ({ ...item, title: item.title || 'Без названия', status: item.status || (item.active ? 'done' : 'new'), priority: item.priority ?? 1 }))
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
  return { items, filters, selected, loading, error, title, formError, filteredItems, count, loadData, addItem, removeItem }
}

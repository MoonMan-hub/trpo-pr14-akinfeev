# Практическая работа №13. Vue 3: переход с Options API на Composition API

Дисциплина «Технологии разработки программного обеспечения». Приложение показывает список элементов из `dataset/items.json` с поиском и фильтром по статусу. Версия работы 12 (Options API) лежит в ветке `main`, результат миграции (Composition API, `script setup`, composable) в ветке `composition-api`. Поведение в обеих ветках одинаковое.

## Запуск с нуля
Нужны Node.js 18+ и npm.

```bash
git clone <ссылка-на-репозиторий>
cd trpo-pr13-student
git checkout composition-api
npm install
npm run dev        # режим разработки
npm run build      # production-сборка
npm run preview    # просмотр собранной версии
```

## Структура
```
public/dataset/      items.json, edge_cases.json, migration_map.csv
src/api.js           чтение файлов dataset (fetch)
src/utils.js         parseCsv, statusOf
src/composables/     useItems.js (загрузка, фильтрация, loading/error)
src/components/      ItemList.vue, ItemCard.vue, MigrationMap.vue
src/App.vue          владелец состояния, собирает страницу
```

## Как используется dataset
- `items.json` — основной список (`api.js` → `useItems` → `App` → `ItemList` → `ItemCard`).
- `edge_cases.json` — пункты выпадающего списка «Набор данных»: `empty_list` показывает сообщение о пустом списке, `missing_optional` показывает элемент без поля `active` (статус «не указан», пунктирная рамка).
- `migration_map.csv` — читается компонентом `MigrationMap` и выводится таблицей «Карта миграции» (в файле BOM и разделитель `;`, их обрабатывает `parseCsv`).
- Пункт «Ошибка загрузки» запрашивает несуществующий файл и показывает состояние error с кнопкой «Повторить».

## Сравнение Options API и Composition API (пять примеров из проекта)
| Что делаем | Options API (`main`) | Composition API (`composition-api`) |
| --- | --- | --- |
| Состояние | `data: () => ({ query: '' })`, в коде `this.query` | `const query = ref('')`, в коде `query.value`, в шаблоне `query` |
| Производное значение | `computed: { visibleItems() {...} }` | `const visibleItems = computed(() => ...)` |
| Действия | `methods: { async load() {...} }` | `async function load() {...}` в `useItems.js` |
| Загрузка при старте | `mounted() { this.load() }` | `onMounted(load)` |
| Props и события | `props: {...}`, `emits: [...]`, `this.$emit` | `defineProps({...})`, `defineEmits([...])`, `emit(...)` |

## Что изменилось после шага 5 (onMounted)
Загрузка списка стала `onMounted(load)`, а не `mounted()`. В `onMounted` не лежит весь код приложения, там только вызов `load`. `MigrationMap` загружает свою таблицу в отдельном `onMounted`.

## Что изменилось после шага 9 (сравнение веток)
Сценарии проверены на обеих ветках и ведут себя одинаково: поиск, фильтры, смена статуса, выбор строки, пустой список, элемент без `active`, ошибка загрузки. Отличается только организация кода: в `composition-api` логика одной задачи (загрузка и фильтрация) собрана в `useItems.js`.

## Зачем нужны composables
Composable — функция, которая возвращает реактивное состояние и операции над ним (`useItems` возвращает `items`, `query`, `filter`, `visibleItems`, `loading`, `error`, `load`). Так связанная логика лежит в одном файле, её можно переиспользовать и тестировать отдельно от разметки. Composable ничего не знает про HTML: компонент решает, как показать данные.

Переносить весь код механически в один `setup` не стоит: получится тот же большой компонент, только без разделения по `data`/`methods`. Смысл Composition API в том, чтобы группировать код по задачам (загрузка, фильтр, состояние интерфейса), а не по типам опций.

## Проверка перед сдачей
- [x] запуск по README (`npm install`, `npm run dev`, `npm run build`)
- [x] все три файла dataset реально читаются приложением
- [x] есть состояния loading, error, empty, пустой результат поиска
- [x] нет `.value` в шаблонах, нет мёртвых переменных и неиспользуемых импортов
- [x] в Git история из 8 коммитов в двух ветках

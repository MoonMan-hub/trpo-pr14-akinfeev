# Практическая работа №14. Vue: оптимизация, архитектура и автоматические проверки

Дисциплина «Технологии разработки программного обеспечения». Каталог элементов из работы 13 («Аудит каталога»). Поиск и фильтр по статусу, наборы данных из dataset, справа журнал дефектов, замеры и чек-лист качества. Стек: Vue 3, Vite, Vitest, ESLint.

## Запуск с нуля
Нужны Node.js 18+ и npm.

```bash
git clone <ссылка-на-репозиторий>
cd trpo-pr14-student
git checkout quality
npm install
npm run dev       # разработка
npm test          # автоматические проверки
npm run lint      # статический анализ
npm run build     # production-сборка
npm run measure   # замеры по performance_cases.json
```

## Структура
```
public/dataset/   items.json, edge_cases.json, broken_items.json, bug_cases.json,
                  performance_cases.json, quality_checklist.csv
src/api.js        чтение dataset
src/utils.js      filterItems, titleOf, statusOf, parseCsv
src/composables/  useItems (каталог), useDataset (загрузка для панелей)
src/components/   ItemList, ItemCard, BugLog, PerfRunner, QualityChecklist
tests/            unit-тесты и тест компонента
scripts/          measure.mjs
docs/             quality_checklist.csv, perf-results.md
```

## Использование dataset
- `broken_items.json`: пункт «Битые записи» в выборе набора данных (негативный сценарий B04).
- `bug_cases.json`: панель «Журнал дефектов».
- `performance_cases.json`: панель «Замеры» и скрипт `scripts/measure.mjs`.
- `quality_checklist.csv`: панель «Чек-лист качества», копия в `docs/`.
- `items.json`, `edge_cases.json`: основной каталог и сценарии из работы 13.

## Найденные дефекты и как их воспроизвести
Исходное состояние с дефектами сохранено отдельным коммитом `f06cbdb`. Чтобы воспроизвести:

```bash
git checkout f06cbdb
git checkout quality -- tests package.json vite.config.js eslint.config.js
npm install
npm test        # ожидаемо падают проверки B02 и B04
npm run lint    # ожидаемо vue/no-mutating-props в ItemCard.vue (B02)
npm run dev
```

| ID | Дефект | Как воспроизвести до исправления | Исправление | Подтверждение |
| --- | --- | --- | --- | --- |
| B01 | Фильтрация 3 раза в шаблоне | `git grep -n "items.filter(matches)" src/App.vue` даёт 3 строки | computed `visibleItems` в `useItems`, чистая `filterItems` | тест `useItems`, замеры ниже |
| B02 | Мутация prop в `ItemCard` | в `ItemCard.vue` обработчик `item.active = ...`; тест ItemCard падает | событие `toggle`, состоянием владеет `App` | тест ItemCard, lint |
| B03 | `key` равен индексу | `git grep ':key="index"' src` | `:key="item.id"` | чтение кода, список стабильно связан с `id` |
| B04 | Падение при отсутствующем или `null` title | выбрать набор «Битые записи»: TypeError в Console | `(item.title ?? '')` и `titleOf` | тесты `filterItems`, ItemCard |

## Внесённые изменения (архитектура)
- Фильтрация вынесена в чистую функцию `filterItems`, её можно проверять без Vue.
- `ItemCard` и `ItemList` получают данные через props и сообщают о действиях через emit, `App` остаётся владельцем состояния.
- Три панели аудита повторяли загрузку набора, поэтому логика вынесена в composable `useDataset` (правило: минимум два места).
- Удалены неиспользуемые `MigrationMap.vue` и `migration_map.csv` из работы 13.

## Автоматические проверки
- `npm test`: 7 проверок (Vitest, `@vue/test-utils`, jsdom): фильтр по запросу и статусу, устойчивость к `broken_items.json`, `titleOf`, чтение CSV, отсутствие мутации prop, запасное название, загрузка и ошибка в `useItems`.
- `npm run lint`: ESLint (recommended и vue essential). Исключение одно: имя корневого компонента `App` из одного слова.
- `npm run build`: production-сборка Vite.

## Замеры по performance_cases.json
Метод: `npm run measure` (Node, `performance.now()`, медиана из 21 запуска). Скрипт моделирует рендер: «до» вызывает фильтр 3 раза за рендер, как шаблон из B01, «после» один раз, как computed. Те же сценарии можно запустить в браузере кнопками «Замерить» в панели справа. Значения зависят от компьютера.

| Сценарий | Элементов | Рендеров | Вызовов фильтра до → после | Время до, мс | Время после, мс |
| --- | --- | --- | --- | --- | --- |
| filter_1000 | 1000 | 1 | 3 → 1 | 0.709 | 0.142 |
| rapid_filter_switch | 1000 | 50 | 150 → 50 | 7.322 | 1.837 |

Вывод: после исправления B01 лишняя работа фильтра сокращается втрое и в количестве вызовов, и во времени. При желании повторите замер в DevTools Performance (запись при переключении фильтра 50 раз) и добавьте результат сюда.

## Network и размер ресурсов
Приложение загружает только собственные файлы из `public/dataset`. Внешних шрифтов, изображений и библиотек по CDN нет. Неиспользуемый файл `migration_map.csv` удалён.

## Чек-лист качества
Заполненная копия: `docs/quality_checklist.csv`. Три пункта (Console, Build, Tests) отмечены «требуется доработка», пока не выполнены `npm run dev`, `npm run build` и `npm test` на конкретном компьютере. После успешного запуска замените значение на «выполнено» в `public/dataset/quality_checklist.csv` и в `docs/`.

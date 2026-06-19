# Product Comparison Widget

[Русский](#русский) | [English](#english) | [O'zbekcha](#ozbekcha)

---

## Русский

### Описание проекта
Это решение тестового задания на позицию Junior+ Frontend. Проект представляет собой виджет, который позволяет просматривать каталог товаров и добавлять до трех элементов в интерактивную таблицу для сравнения их характеристик.

### Что было сделано:
1. **Каталог товаров:** Захардкожен список из 8 товаров. Добавлен поиск, фильтрация по брендам и сортировка по цене.
2. **Сравнение товаров:** Реализован функционал выбора до 3-х товаров для детального сравнения.
3. **Таблица сравнения:** Построена динамическая таблица, где товары представлены по столбцам, а их характеристики — по строкам.
4. **Визуальное выделение отличий:** Строки с несовпадающими характеристиками автоматически подсвечиваются.
5. **Тумблер "Показывать только отличия":** Добавлена возможность скрыть совпадающие характеристики.
6. **Сохранение состояния:** Синхронизация выбранных товаров с `localStorage` и URL-параметрами.
7. **UI/UX улучшения:** Skeleton-лоадеры, карточки выровнены по высоте (`h-full`, `flex-grow`), добавлены плавные анимации (Framer Motion).

### Почему были приняты те или иные решения:
- **React + TypeScript:** Выбраны для обеспечения надежной типизации, предсказуемости кода и удобства масштабирования.
- **Vite:** Использован в качестве сборщика благодаря своей скорости и мгновенному HMR.
- **Tailwind CSS:** Позволил быстро реализовать современный дизайн без необходимости поддерживать отдельные CSS-файлы.
- **Framer Motion:** Добавлен для создания плавных микро-интеракций, улучшающих пользовательский опыт.
- **Архитектура:** Логика разделена на независимые компоненты, что упрощает поддержку кода.
- **Оптимизация:** Тяжелые вычисления (поиск отличий, фильтрация) мемоизированы (`useMemo`/`useCallback`), чтобы избежать лишних ререндеров.

---

## English

### Project Description
This is a solution for a Junior+ Frontend developer test task. The project is a widget that allows users to view a product catalog and add up to three items to an interactive table to compare their specifications.

### What was done:
1. **Product Catalog:** A hardcoded list of 8 products. Added search, brand filtering, and price sorting.
2. **Product Comparison:** Implemented the ability to select up to 3 products for detailed comparison.
3. **Comparison Table:** Built a dynamic table where products are columns and their specifications are rows.
4. **Visual Highlight of Differences:** Rows with mismatched specifications are automatically highlighted.
5. **"Show only differences" Toggle:** Added a feature to hide matching specifications.
6. **State Persistence:** Synchronized selected products with `localStorage` and URL query parameters.
7. **UI/UX Improvements:** Skeleton loaders, equal height cards (`h-full`, `flex-grow`), and smooth animations (Framer Motion).

### Why these decisions were made:
- **React + TypeScript:** Chosen to ensure robust typing, code predictability, and scalability.
- **Vite:** Used as a bundler for its blazing fast speed and instant HMR.
- **Tailwind CSS:** Enabled rapid implementation of modern design without the need to maintain separate CSS files.
- **Framer Motion:** Added to create smooth micro-interactions that enhance the user experience.
- **Architecture:** Logic is divided into independent components, making the codebase easier to maintain.
- **Optimization:** Heavy computations (finding differences, filtering) are memoized (`useMemo`/`useCallback`) to avoid unnecessary re-renders.

---

## O'zbekcha

### Loyiha ta'rifi
Bu Junior+ Frontend dasturchi pozitsiyasi uchun test topshirig'ining yechimi. Loyiha o'zida mahsulotlar katalogini ko'rish va ularning xususiyatlarini interaktiv jadvalda solishtirish uchun uchtagacha elementni qo'shish imkonini beruvchi vidjetni namoyish etadi.

### Nimalar qilindi:
1. **Mahsulotlar katalogi:** 8 ta mahsulot ro'yxati kiritildi. Qidiruv, brend bo'yicha filtr va narx bo'yicha saralash qo'shildi.
2. **Mahsulotlarni solishtirish:** Batafsil solishtirish uchun 3 tagacha mahsulot tanlash funksiyasi yaratildi.
3. **Solishtirish jadvali:** Mahsulotlar ustunlarda, ularning xususiyatlari esa qatorlarda joylashgan dinamik jadval qurildi.
4. **Farqlarni vizual ajratish:** Xususiyatlari mos kelmaydigan qatorlar avtomatik tarzda ajratib ko'rsatiladi.
5. **"Faqat farqlarni ko'rsatish" tugmasi:** Bir xil xususiyatlarni yashirish imkoniyati qo'shildi.
6. **Holatni saqlash:** Tanlangan mahsulotlar `localStorage` va URL parametrlari orqali sinxronizatsiya qilindi.
7. **UI/UX yaxshilanishlari:** Skeleton-loader'lar yuklandi, kartochkalar balandligi tenglashtirildi (`h-full`, `flex-grow`) va silliq animatsiyalar qo'shildi (Framer Motion).

### Nima uchun aynan shu qarorlar qabul qilindi:
- **React + TypeScript:** Qat'iy tiplash, kodning ishonchliligi va kengayishini ta'minlash uchun tanlandi.
- **Vite:** Juda tez ishlashi va darhol HMR xususiyati uchun yig'uvchi (bundler) sifatida foydalanildi.
- **Tailwind CSS:** Alohida CSS fayllarisiz zamonaviy dizaynni tezkorlik bilan qo'llash imkonini berdi.
- **Framer Motion:** Foydalanuvchi tajribasini (UX) boyituvchi silliq va chiroyli animatsiyalar yaratish uchun qo'shildi.
- **Arxitektura:** Mantiq mustaqil komponentlarga ajratildi, bu esa kodni o'qish va qo'llab-quvvatlashni osonlashtiradi.
- **Optimizatsiya:** Ortiqcha re-render'larning oldini olish uchun og'ir hisob-kitoblar (farqlarni topish, filtrlash) `useMemo`/`useCallback` orqali optimallashtirildi.

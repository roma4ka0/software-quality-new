# Лабораторна робота №5
 
## Інтеграційне тестування компонентів та зовнішніх систем
 
**Виконав:** Демидьонок Роман
**Група:** ПІ:6.1214-пі-с2
**Дата:** 16.12.2026
 
## Мета роботи
 
Навчитися відрізняти Component Testing від Component Integration Testing і System Integration Testing, створювати інтеграційні тести, перевіряти позитивні та негативні сценарії взаємодії компонентів і зовнішньої HTTP-системи.
 
## 1. Component Integration Testing
 
### Test Object
 
`CartService <-> shop-utils`
 
### Scenario 1 — Discount
 
Test Data: item 1: price = 100; item 2: price = 200; discount = 10%.
 
Expected Result: `270`
 
Actual Result: `270`
 
Result: `Pass`
 
### Scenario 2 — Invalid Discount
 
Test Data: item: price = 100; discount = 110%.
 
Expected Result: `Discount must be between 0 and 100`
 
Actual Result: `Error: Discount must be between 0 and 100`
 
Result: `Pass`
 
## 2. System Integration Testing
 
### Test Object
 
`ExternalEchoGateway <-> Postman Echo`
 
### Test Data
 
- orderId = `ORD-001`;
- total = `270`.
 
### Expected Result
 
```json
{ "orderId": "ORD-001", "total": 270 }
```
 
### Actual Result
 
```json
{ "orderId": "ORD-001", "total": 270 }
```
 
Result: `Pass`
 
## 3. Експеримент без інтернету
 
Результат запуску `npx vitest run`: 17 passed, 1 failed.
 
System Integration Test завершився помилкою `TypeError: fetch failed` (`getaddrinfo ENOTFOUND postman-echo.com`). Unit та Component Integration Tests пройшли, оскільки не використовують мережу. Отже, причина Fail у тестовому середовищі (відсутність мережі), а не дефект коду.
 
## 4. Порівняння рівнів тестування
 
| Ознака | Component Test | Component Integration | System Integration |
|---|---|---|---|
| Приклад | `calculateDiscount()` | `CartService <-> calculateDiscount()` | Gateway <-> Postman Echo |
| Межа | один компонент | компоненти нашої системи | наша та зовнішня система |
| Network | ні | ні | так |
| External service | ні | ні | так |
| Швидкість | висока | висока | залежить від мережі |
| Причини Fail | менше | більше | ще більше |
 
## Висновки
 
У роботі створено `CartService` та `ExternalEchoGateway`. Component Integration Tests без mock-функцій перевірили спільну роботу `CartService` і `calculateDiscount()`: розрахунок суми зі знижкою та передавання помилки до того, хто викликав метод. Обидва тести мають статус Pass. System Integration Test з мережею отримав статус Pass, а без мережі — Fail. Він перевіряє обмін даними з Postman Echo через HTTP і залежить від мережі, DNS та доступності сервісу, тому його Fail потребує аналізу і не обов’язково означає дефект у коді.
 
## Відповіді на контрольні питання
 
1. **Що таке Integration Testing?** Тестування взаємодії між компонентами або системами: чи правильно вони передають дані, викликають одне одного та обробляють помилки.
2. **Що є Test Object у Component Integration Testing?** Взаємодія кількох компонентів та інтерфейс між ними, тут `CartService <-> shop-utils`.
3. **Чим Component Test відрізняється від Component Integration Test?** Перший перевіряє один компонент окремо, другий — спільну роботу кількох компонентів.
4. **Чому успішні Unit Tests не гарантують правильної взаємодії?** Кожна частина може працювати окремо, але отримувати від іншої неправильні аргументи, тип чи формат даних, викликатися в неправильному порядку або губити помилку.
5. **Чому `calculateDiscount()` не підміняється mock-функцією?** Мета тесту — перевірити саме реальну взаємодію. З mock ми перевірили б лише `CartService` із припущенням про поведінку функції.
6. **Чому negative integration test може завершитися Pass?** Бо помилка є очікуваним результатом: якщо Actual збігається з Expected, тест пройдено.
7. **Що таке System Integration Testing?** Тестування взаємодії нашої системи із зовнішніми системами чи сервісами.
8. **Чим воно відрізняється від Component Integration Testing?** Перевіряє межу із зовнішньою, незалежно розгорнутою системою, а не між власними компонентами, і залежить від мережі та середовища.
9. **Для чого тест може мати timeout?** Щоб обмежити очікування відповіді: тест не зависає, а при перевищенні часу отримує Fail.
10. **Які зовнішні фактори можуть впливати на System Integration Test?** Інтернет, DNS, VPN, proxy і firewall, доступність та швидкість сервісу, обмеження кількості запитів, TLS-сертифікати, зміна формату відповіді API.
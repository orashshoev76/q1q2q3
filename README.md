# 1. forEach()
 ### Барои иҷро кардани як амалиёт ба ҳар як элемент дар массив.
```javascript
lfunction get(arr) {
    return arr.forEach((elements, index, array) => {
        console.log(elements, index, array)
    })
}
console.log(get([1, 2, 3, 4, 5]));
```
# 2. map()

 ### Барои тағйир додани ҳар як элемент ва баргардондани массиви нав.
```javascript
 function get(arr) {
    return arr.map((elem) => {
        return elem % 2 == 0 ? elem + 2 + 2 + 2 : elem * 2
    })
}
console.log(get([1, 2, 3, 4, 5]));
```
# 3. filter()

 ### Барои баргардондани унсурҳое, ки шартро иҷро мекунанд.
```javascript
function get(arr) {
    return arr.filter((elem) => {
        return elem - 3
    })
}
console.log(get([1, 2, 3, 4, 5]));
```
# 4. find()

 ### Барои ёфтани аввалин унсуре, ки шартро иҷро мекунад.

```javascript
 function get(arr) {
    return arr.find((elem) => {
        // return elem % 2 == 0
        return elem > 3
    })
}
console.log(get([1, 2, 3, 4, 5]));
```

# 5. toSorted()

 ### Барои сорт кардан ва баргардондани массиви нав (array original намешавад).
```javascript
function get(arr) {
    return arr.toSorted((a, b) => {
        return a - b
    })
}
console.log(get([1, 5, 2, 3, 6, 8, 9, 4, 7, 10]));
```
# 6. reduce()

 ### Барои ҷамъ кардан ё ҳисоб кардани як арзиш аз тамоми унсурҳо.
```javascript
lfunction get(arr) {
    return arr.reduce((a, b) => {
        return a + b
    }, 0)
}
console.log(get([1, 2, 3, 4, 5]));
```
# 7. some()

 ### Мебинад, ки ҳадди аққал як элемент шартро иҷро мекунад.
```javascript
function get(arr) {
    return arr.some((a) => {
        return a % 2 == 0
    })
}
console.log(get([1, 2, 3, 4, 5]));
```
# 8. every()

 ### Мебинад, ки ҳамаи элементҳо шартро иҷро мекунанд.
```javascript
function get(arr) {
    return arr.every((a) => {
        return a % 2 == 0
    })
}
console.log(get([2, 4, 6]));
console.log(get([1, 2, 3, 4, 5]));
```
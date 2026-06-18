function getFirstItem(items) {
    return items[0];
}
const firstNumber = getFirstItem([10, 20, 30]);
const firstFruit = getFirstItem(['apple', 'banana', 'orange']);
console.log(firstNumber);
console.log(firstFruit.toUpperCase());
const userResponse = {
    data: {
        id: 1,
        name: 'Tin',
    },
    status: 200,
    message: 'User loaded successfully',
};
console.log(userResponse.data.name);
class Box {
    value;
    constructor(value) {
        this.value = value;
    }
    getValue() {
        return this.value;
    }
}
const numberBox = new Box(100);
const stringBox = new Box('TypeScript');
console.log(numberBox.getValue() + 50);
console.log(stringBox.getValue().toLowerCase());
function printId(item) {
    console.log(`ID: ${item.id}`);
}
printId({ id: 1, name: 'Apple' });
printId({ id: 2, title: 'Generic Type Lesson' });
export {};
//# sourceMappingURL=generic-types.js.map
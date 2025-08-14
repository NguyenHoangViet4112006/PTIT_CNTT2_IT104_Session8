function test<T, U>(one: T, two: U): T&U{
    return(...one,...two);
}
const person = test({name: "giga"}, {age: 10});
console.log(person);
function flatten<T>(arr: T[][]): T[]{
    return arr.reduce((acc, curr)=> acc. concat(curr), []);
}
const array: string[][]=[[`apple`, `banana`], [`cherry`],[`date`, `elderberry`]];
const result =flatten(array);
console.log(result);
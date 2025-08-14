function partialUpdate<T>(obj: T, update: Partial<T>): T{
    return {...obj,...update};
}
const original={name:'Alice', age:30 , job:'Developer'};
console.log(partialUpdate(original, {age:31}));
console.log(partialUpdate(original,{name: 'Bob', job:'Designer'}));

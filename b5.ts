function test<T extends number>(ar: T[]): T | undefined{
    return Array.find(item=>item%2===0);
}
console.log(test([1,2,3,4]));

const a = 5;
const b:number[5] = [1,2,3]
console.log(b);
 


/**
 * string , number , boolean , array, object , tuple ,void, never
 * type
 */


/**
 * any , Unknown
 */

let aa: unknown

aa = 'hello'

if ((typeof aa) === "string")
    console.log(aa.toUpperCase())
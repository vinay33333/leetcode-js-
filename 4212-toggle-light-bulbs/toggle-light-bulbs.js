/**
 * @param {number[]} bulbs
 * @return {number[]}
 */
var toggleLightBulbs = function(bulbs) {
    let new_set=new Set();
    for(let i of bulbs){
        if(!new_set.has(i)){
            new_set.add(i);
        }else new_set.delete(i);
    }
    let x=Array.from(new_set);
    return x.sort((c,d)=>c-d)
};
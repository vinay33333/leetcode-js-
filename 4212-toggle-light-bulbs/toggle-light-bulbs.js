/**
 * @param {number[]} bulbs
 * @return {number[]}
 */
var toggleLightBulbs = function(bulbs) {
    let new_set=new Set();
    for(let x of bulbs){
        if(new_set.has(x)){
            new_set.delete(x);
        }
        else {
            new_set.add(x);
        }
    }
    let res=Array.from(new_set);
    return res.sort((a,b)=>a-b);
};
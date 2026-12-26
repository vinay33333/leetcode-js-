/**
 * @param {number[]} nums
 * @return {boolean}
 */
var containsDuplicate = function(nums) {
    let new_set=new Set();
    for(let i of nums){
        if(!new_set.has(i)){
            new_set.add(i);
        }else {
            return true;
        }
    }
    return false;
};
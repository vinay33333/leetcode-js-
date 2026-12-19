/**
 * @param {string} s
 * @param {string[]} words
 * @return {boolean}
 */
var isPrefixString = function(s, words) {
    let prefix_str="";
    for(let i=0;i<words.length;i++){
        prefix_str=prefix_str+words[i];
        if(prefix_str===s) return true;
        if(s.length < prefix_str.length) return false;
    }
    return false;
};
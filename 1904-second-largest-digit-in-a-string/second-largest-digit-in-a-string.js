/**
 * @param {string} s
 * @return {number}
 */
var secondHighest = function(s) {
    let f=-Infinity;
    let sec=-Infinity;
    for(let i=0;i<s.length;i++){
        let res=Number(s[i]);
        if(Number.isInteger(res) && s[i] >="0" &&s[i]<="9"){
            if(f < res) {
                sec=f;
                f=res;
            }
            if(sec < res && res!==f){
                sec=res;
            }
        }
    }
    if(sec===-Infinity){
        return -1;
    }else return sec;
};
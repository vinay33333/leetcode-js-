/**
 * @param {string} s
 * @return {number}
 */
var secondHighest = function(s) {
    let first=-Infinity;
    let sec=-Infinity;
    let n=s.length;
    for(let i=0;i<n;i++){
        let res_no=Number(s[i])
        if(Number.isInteger(res_no) && s[i]>='0' &&s[i]<='9'){
            if(first < res_no){
                sec=first;
                first=res_no;
                continue

            }
            
            if(sec < res_no && first!==res_no){
                sec=res_no;
            }
        }
    }
    if(sec===-Infinity) return -1;
    else return sec;
};
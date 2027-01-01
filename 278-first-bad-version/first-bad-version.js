/**
 * Definition for isBadVersion()
 * 
 * @param {integer} version number
 * @return {boolean} whether the version is bad
 * isBadVersion = function(version) {
 *     ...
 * };
 */

/**
 * @param {function} isBadVersion()
 * @return {function}
 */
var solution = function(isBadVersion) {
    /**
     * @param {integer} n Total versions
     * @return {integer} The first bad version
     */
    return function(n) {
        // let ans=-1;
        let left_pos=1;
        let right_pos=n;
        while(left_pos <= right_pos){
            let mid=Math.floor((left_pos) + (right_pos-left_pos)/2);
            if(isBadVersion(mid)){
                res=mid;
                right_pos=mid-1;
            }else {
                left_pos=mid+1;
            }
        }
        return res;
    };
};
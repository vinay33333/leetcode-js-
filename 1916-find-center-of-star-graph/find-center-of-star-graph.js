/**
 * @param {number[][]} edges
 * @return {number}
 */
var findCenter = function(edges) {
    let new_map=new Map();
    if(edges[0][1] === edges[1][0] || edges[0][1] === edges[1][1]){
        return edges[0][1];
    }
    else return edges[0][0]
};
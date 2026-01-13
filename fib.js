function fibs(n) {
    let arr = []

    for (let i = 0; i < n; i++) {
        if (arr.length === 0) {
            arr.push(0);
        }
        else if (arr.length === 1) {
            arr.push(1);
        }
        else {
            arr.push(arr[i-1] + arr[i-2]);
        }
    }
    
    return arr;
}

function fibsRec(n) {
 console.log("This was calculated recursively")
    if (n === 1) {
        return [0];
    }

    if (n === 2) {
        
        return [0,1];
        
    }

    var arr = fibsRec(n-1);
    arr.push(arr[n-2] + arr[n-3]);
        

    
    return arr
}

console.log(fibsRec(28));
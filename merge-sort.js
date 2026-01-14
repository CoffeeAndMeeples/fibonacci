function mergeSort(array) {
    //base case: if the array has 1 item or 0 items, return it
    if (array.length <= 1) {
        return array;
    }
     //divide the array in 2
    //find the center of the array
    const center = Math.ceil(array.length / 2);

    var left =array.slice(0, center);
    var right = array.slice(center);

    //sort the left side
        // if the side is bigger than 1- rerun mergeSort
        if (left.length > 1) {
            left = mergeSort(left);
        }

    //sort the right side
        // if the side is bigger than 1- rerun mergeSort
        if (right.length > 1) {
            right = mergeSort(right);
        }
    return merge(left,right);
}

function merge(arr1, arr2) {
    var sortedArr = [];
    while (arr1.length > 0 || arr2.length > 0) {
    if (arr1.length === 0) {
        sortedArr.push(...arr2);
        return sortedArr;
    }
    else if (arr2.length === 0) {
        sortedArr.push(...arr1);
        return sortedArr;
    }
    else {
        if (arr1[0] < arr2[0]) {
            sortedArr.push(arr1.splice(0,1)[0]);
            if (arr1 === undefined) {
                arr1.length = 0;
            }
        }
        else {
            sortedArr.push(arr2.splice(0,1)[0]);
            if (arr2 === undefined) {
                arr2.length = 0;
            }

        }
    }
    }   
}

console.log(mergeSort([4,7,3,6,2,1,5,9]));
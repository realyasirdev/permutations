let arr = [1,2,3];
let result = [];

for (let i = 0; i < arr.length; i++) {
  for (let j = 0; j < arr.length; j++) {
    for (let k = 0; k < arr.length; k++) {

      if (i !== j && j !== k && i !== k) {
        result.push([arr[i], arr[j], arr[k]]);
      }

    }
  }
}

console.log(result);
function findDuplicateElmArray(arr) {
  if (!arr.length) return [];
  const duplicateElm: any = {};
  const duplicateList = [];
  for (let i = 0; i < arr.length; i++) {
    if (!duplicateElm[arr[i]]) {
      duplicateElm[arr[i]] = 0;
    } else {
      duplicateElm[arr[i]]++;
    }

    if (duplicateElm[arr[i]] > 1) {
      duplicateList.push(arr[i]);
    }
  }

  return duplicateList;
}

findDuplicateElmArray([1, 2, 2, 3, 4, 5, 1, 3, 2, 6, 7]);

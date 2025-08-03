const mergeAndSort = (arr1, arr2) => {
    const merged = [...arr1, ...arr2];

    const sorted = merged.sort((a, b) => a - b);

    console.log(sorted);
    return sorted;
};

mergeAndSort([1, 2, 3, 5, 9], [4, 6, 7, 8]);

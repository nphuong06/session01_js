const sumArrays = (...arrays) => {
    const result = arrays.map(arr => arr.reduce((total, num) => total + num, 0));
    console.log(result);
    return result;
};

sumArrays([1, 2], [6, 7, 8], [12, 8]);

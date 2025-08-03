const insertArrayAt = (baseArr, insertArr, index) => {
    if (typeof index !== "number" || index < 0 || index > baseArr.length) {
        console.log("Vị trí không hợp lệ!");
        return;
    }

    const result = [
        ...baseArr.slice(0, index),
        ...insertArr,
        ...baseArr.slice(index)
    ];

    console.log(result);
    return result;
};

insertArrayAt([1, 2, 3, 7, 8], [4, 5, 6], 3);

insertArrayAt(['a', 'b', 'e', 'f'], ['c', 'd'], 2);

insertArrayAt([1, 2, 3], [9, 10], -1);

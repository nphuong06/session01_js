const groupStrings = (words) => {
    const map = new Map();

    words.forEach(word => {
        const key = word.split('').sort().join('');

        if (!map.has(key)) {
            map.set(key, []);
        }

        map.get(key).push(word);
    });

    const result = Array.from(map.values());
    console.log(result);
    return result;
};

groupStrings(["eat", "tea", "tan", "ate", "nat", "bat"]);

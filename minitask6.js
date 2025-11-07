const data = {
    id: 1,
    meta: {
        author: 'Jane', tags: ['js', 'es6']
    }
}

// tampilkan dgn destructure id, author dan tag pertama

const { id, meta: { author, tags: [firstTag] } } = data;

console.log(id);
console.log(author);
console.log(firstTag);


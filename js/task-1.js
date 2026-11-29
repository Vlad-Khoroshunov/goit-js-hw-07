const categories = document.querySelector('#categories');
const items = categories.querySelectorAll('.item');
console.log(`Number of categories: ${items.length}`);
for (let item of items) {
    const nameItem = item.querySelector('h2');
    console.log(`Category: ${nameItem.textContent}`);
    const list = item.querySelectorAll('li')
    console.log(`Elements: ${list.length}`)
}

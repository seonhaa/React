const products = [
    { title: 'Apple', id: 1, isFruit: true },
    { title: 'Banana', id: 2, isFruit: true },
    { title: 'Cabbage', id: 3, isFruit: false },
];

export default function ShoppingList() {
    const listItems2 = products.map((p) => (
        <li key={p.id} style={{ color: p.isFruit ? 'magenta' : 'darkgreen' }}>
            {p.title}
        </li>
    ));
    return (
        <>
            <ul>{listItems2}</ul>
        </>
    );
}

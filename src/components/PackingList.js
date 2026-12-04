function PackingList({itemProp, onDeleteItem, onUpdateItem}) {

  function Item({itemProp, onDeleteItem, onUpdateItem}) {
    return(
      <li>
        <input
          type="checkbox"
          checked={itemProp.packed}
          onChange={() => onUpdateItem(itemProp.id)}
        />
        <span
         style= {{textDecoration: itemProp.packed ? 'line-through': 'none'}}
        >
          {itemProp.description} ({itemProp.quantity})
        </span>
        <button onClick={() => onDeleteItem(itemProp.id)}>❌</button>
      </li>
    )
  }
  return (
    <div className="list">
      <ul>
        {itemProp.map((item) => (
          <Item 
            itemProp={item} 
            key={item.id} 
            onDeleteItem={onDeleteItem} 
            onUpdateItem={onUpdateItem}
          />
        ))}
      </ul>
    </div>
  );
}

export default PackingList;
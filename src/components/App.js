import {useState} from 'react';

import Logo from './Logo';
import Form from './Form';
import PackingList from './PackingList';
import Stats from './Stats';

// Initial packing items
//const initialItems = [
//  { id: 1, description: "Shirt", quantity: 5, packed: false },
//  { id: 2, description: "Pants", quantity: 2, packed: true },
//];


function App() {
  const [items, setItems]= useState([])

    function handleAddItem(item) {
    setItems((prevItems) => [...prevItems, item])

    };

    function handleDeleteItem(id) {
      setItems(prevItems => prevItems.filter((item) => item.id !== id))
    }

    function handleUpdateItem(id) {
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item
      )
    );
  };

  return (
    <div className="app">
      <Logo />
      <Form onAddItem={handleAddItem}/>
      <PackingList 
        itemProp={items} 
        onDeleteItem={handleDeleteItem} 
        onUpdateItem={handleUpdateItem}
      />
      <Stats items={items} />
    </div>
  );
}

export default App;

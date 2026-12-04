import {useState} from 'react';

function Form({onAddItem}) {
  const [description, setDesc]= useState("")
  const [quantity, setQua]= useState(1)

  function handleSubmit(e) {
    e.preventDefault();

    const newItem = {
      id: Date.now(),
      description,
      quantity,
      packed: false,
    };
  

    onAddItem(newItem);
    setDesc("");
    setQua(1);
   }


   return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>What do you need to pack?</h3>

      <select value={quantity} onChange= {(e) => setQua(Number(e.target.value))}>
        <option value={1}>1</option>
        <option value={2}>2</option>
        <option value={3}>3</option>
      </select>

      <input value={description} type="text" placeholder="Item..." onChange= {(e) => setDesc(e.target.value)}/>

      <button>Add</button>
      
    </form>
  );
}

export default Form;
import {useState} from "react";

interface Item {
    id: string;
    text: string;
    done: boolean;
}

const StateWithArray = () => {
    const [items, setItems] = useState<Item[]>([]);
    const [text, setText] = useState("")

    const addItem = () => {
        if (text.trim() === ""){
            return;
        }
        const newItem: Item = {
            id: crypto.randomUUID(),
            text: text.trim(),
            done: false
        }
        setItems(prev => [ ...prev, newItem]); //ετσι διατηρώ τη διατήρηση των προηγούμενων objects
        setText("");
    }

    const deleteItem = (item_id:string) => {
        setItems((prev) => prev.filter((e) => e.id !== item_id));
    }

    const toggleItem = (id:string) => {
        setItems((prev) =>
            prev.map((item) =>
                item.id === id ? {...item, done: !item.done} :item
            )
        );
    }


    return(
        <>
            <div className="flex gap-2">
                <input
                    type="text"
                    value={text}
                    onChange={(e => setText(e.target.value))}
                    className="border px-4 py-2 flex-1"
                    placeholder="New Item"
                />
                <button
                    className="bg-cf-dark-gray text-white py-2 px-4"
                    onClick={addItem}
                >
                    Add
                </button>
            </div>

            <ul className="pt-4 space-y-2">
                {items.map((item: Item) => (
                    <li key={item.id} className="flex items-center justify-between gap-2">
                        <button
                            className={ item.done ? "line-through text-green-800" : ""}
                            onClick={() => toggleItem(item.id)}
                        >
                            {item.text}
                        </button>
                        <button className="bg-cf-dark-red text-white py-1 px-3"
                        onClick={() =>deleteItem(item.id)}>
                            Delete
                        </button>
                    </li>
                ))}
            </ul>

            <p className="text-center text-cf-dark-gray pt-4">
                {items.length ===0 //αν
                ? "No items found"
                : `${items.length} items found` //αλλιώς
                }
            </p>
        </>
    )
}
export default StateWithArray;


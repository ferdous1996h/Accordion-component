import { useState } from 'react';
export default function Accordion({ items }) {
  const [openBox, setOpenBox] = useState(new Set());
  function punchBox(index) {
    setOpenBox(prev => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }
  return (
    <>
      {items.map((ele, ind) => {
        const state = openBox.has(ind);
        return (
          <section key={ind} className="card_box" onClick={() => punchBox(ind)}>
            <h3>{ele.title}</h3>
            {state && <p>{ele.content}</p>}
          </section>
        );
      })}
    </>
  );
}

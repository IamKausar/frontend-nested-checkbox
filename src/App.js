import "./styles.css";
import { data } from "./data";
import { useState } from "react";

const Checkboxes = ({ nodeData, checked, setChecked }) => {
  const handleCheckToggle = (isChecked, node) => {
    setChecked((prev) => {
      const newState = { ...prev, [node.id]: isChecked };

      const updateChildren = (node) => {
        node.children?.forEach((child) => {
          newState[child.id] = isChecked;
          child.children && updateChildren(child);
        });
      };
      updateChildren(node);

      //if all the children checked, mark the parent as checked

      const verifyChecked = (node) => {
        if (!node.children) return newState[node.id] || false;

        const allChildrenChecked = node.children.every((child) =>
          verifyChecked(child)
        );
        newState[node.id] = allChildrenChecked;
        return allChildrenChecked;
      };
      data.forEach((node) => {
        verifyChecked(node);
      });

      return newState;
    });
  };

  return (
    <div>
      {nodeData.map((node) => (
        <div key={node.id} className="node-container">
          <input
            type={"checkbox"}
            checked={checked[node.id] || false}
            onChange={(e) => handleCheckToggle(e.target.checked, node)}
          />
          <span>{node.name}</span>
          {node.children && (
            <Checkboxes
              nodeData={node.children}
              checked={checked}
              setChecked={setChecked}
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default function App() {
  const [checked, setChecked] = useState({});

  return (
    <div className="App">
      <h1>Nested Checkboxes</h1>
      <Checkboxes nodeData={data} checked={checked} setChecked={setChecked} />
    </div>
  );
}

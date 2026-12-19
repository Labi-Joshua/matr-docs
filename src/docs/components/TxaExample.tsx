import { TxaTextArea } from "./TxaTextArea";

// Text Area: the default state, and the focused state drawn without focus (showFocus).
// `onChange` receives the current text.
export function TxaExample() {
  return (
    <>
      <TxaTextArea
        labelText="Description"
        placeholderText="Placeholder text..."
        onChange={(text) => console.log("Description:", text)}
      />
      <TxaTextArea
        labelText="Description"
        placeholderText="Placeholder text..."
        showFocus
        onChange={(text) => console.log("Description:", text)}
      />
    </>
  );
}

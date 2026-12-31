import ListGroup from "./components/ListGroup";
function App() {
  return (
    <>
      <div>
        <p className="p-3 text-success bg-warning text-center">
          Writing JSX inside TypeScript is called TSX
        </p>
        <ListGroup />
      </div>
    </>
  );
}
export default App;

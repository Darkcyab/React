import './App.css';
function Greeting({name, age}) {
  return (
    <h1>
      hello my name is {name}, i'm {age} years old
    </h1>
  );
}

function App() {
  
  return (
    <div>
      <Greeting name={"Atifa"} age={19}/>
    </div>
  );
}

export default App;

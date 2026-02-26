import Contact from './assets/Contact.jsx';
import Counter from './assets/Counter.jsx';
import Hello from './assets/Hello.jsx';

function App() {
  const helloData = [
    { name: 'Pornyanee', message: 'Hi there'},
    { name: 'John', message: 'Hello...'},
  ];

  return (
   
      <div className="App">
         <Counter />
        {helloData.map((data, index) => (
          <Hello key={index} name={data.name} message={data.message} />
        ))}
        <Contact email="pornyanee@gmail.com" phone="08199999999"/>
      </div>
      
  );
}

export default App;

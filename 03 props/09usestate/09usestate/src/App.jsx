import axios from 'axios'

const App = () => {
  const getData = async ()=> {
  const response = awaitaxios.get('https://picsum.photos/v2/list')
  console.log(response);

   
  }
  return(
    
      <button onClick={getData}>Get Data</button>
  )
}
export default App
import './App.css'
import FirstComponent from './components/selectCalendar'
import BasicTable  from './components/tableViewAdmin'


function App() {


  return (
    <>
      <div>
        <h1 style={{ position: 'absolute', top: 0, left: 50, right: 50 }}>Agenda Dentista 🦷</h1>
      </div>

      <div>
        <BasicTable />
      </div>
    </>
  )
}

export default App

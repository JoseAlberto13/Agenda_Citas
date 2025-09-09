import './App.css'
import BasicTooltipCreate from './components/componente_Create'
import BasicTable  from './components/tableViewAdmin'


function App() {


  return (
    <>
      <div>
        <h1 style={{ position: 'inherit', top: 0, left: 50, right: 50 }}>Agenda Dentista 🦷</h1>
      </div>
      <div className='create'> Añadir Cita
        <BasicTooltipCreate />
      </div>
      <div>
        <BasicTable />
      </div>
    </>
  )
}

export default App

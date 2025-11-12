const Hola = (props) => {
  return(
      <div>
        <p>Saludos a {props.nombre}, tiene {props.edad} años!!!</p>
      </div>
  )
}

const App = () => {
  const now = new Date()
  const x = 10
  const y = 20
  console.log(now, x, y, x+y)
  const personas = [
    {nombre: 'Pedro', edad: '30'},
    {nombre: 'Maria', edad: '20'},
    {nombre: 'Ana', edad: '10'},
  ]
  
return (
  <div>
    <p>Hola mundo, HOY ES {now.toString()}!!!</p>
    <p>
      {x} + {y} = {x+y}
    </p>
    <Hola nombre = {personas[0].nombre} edad = {personas[0].edad}/>
    <Hola nombre = {personas[1].nombre} edad = {personas[1].edad}/>
    <Hola nombre = {personas[2].nombre} edad = {personas[2].edad}/>
  </div>
)
}
export default App

import MovieCard from "./components/MovieCard"

function App() {

  return (
    <>
      <MovieCard movie={{title: "Film 1", release_date : "20xx"}}/>
    </>
  )
}
function Text({display}){
  return (
    <>
      <div><p>{display}</p></div>
    </>
  )
}
export default App

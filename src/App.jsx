import Hero from "./Hero";


function App(){
  return(
    <>
    <div className="flex justify-around mt-8" >
      <h1 className=" ">Logo</h1>
      <header>
        <ul className="flex gap-12 ">
          <li>Home</li>
          <li>About</li>
          <li>Contact</li>
          <li>Portfolio</li>
          <li>Help</li>
        </ul>
      </header>
    </div>
     <Hero/>


    </>
  )
}

export default App
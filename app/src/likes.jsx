const Likes=()=>{
    const count=0;
    function increment(){
        count++
        console.log(count)
    }
    return(
        <div>
            <h1>{count}</h1>
            <button onClick={increment}>
                change
            </button>
        </div>
    )
}

export default App
import { useState } from 'react'
import './App.css'
import Square from './components/Square'




const initialBoard = [

  null, null, null,
  null, null, null,
  null, null, null
  
]




 const winningPatterns = [
    
            [0,1,2],
            [3,4,5],
            [6,7,8],

            [0,3,6],
            [1,4,7],
            [2,5,8],

            [0,4,8],
            [2,4,6]

  ]


function App() {


const [board, setBoard] = useState(initialBoard)
const [currentPlayer , setCurrentPlayer] = useState("X")



  const calculateWinner = () => {


    for(let pattern of winningPatterns){

      const [a,b,c] = pattern;


      if(board[a] !== null){

        if(board[a] === board[b] && board[b] === board[c] ){

          return board[a]
        }

        
      }

    }

    return null

  }



  const resetGame = () => {

  setBoard(initialBoard)
  setCurrentPlayer("X")

  }


  


  const handleSquareClick = (index) =>{


    if (isDraw  || winner  || board[index] !== null ) {
      return
    }


    //create a copy of the board here

      const newBoard = [...board]


      newBoard[index] = currentPlayer

      setBoard(newBoard)


      setCurrentPlayer(
         currentPlayer === "X" ? "O" : "X"
        )

  }


  const winner = calculateWinner()


  const isDraw = winner === null && !board.includes(null)


  return (

    <main className='App'>

    <section className="game-card">
    <div className="game-topline">
      <p className="eyebrow">Grid duel system</p>
      <span className="round-chip">3 x 3</span>
    </div>
    <h1>Tic Tac Toe</h1>
    
    <div className="status-panel">

    {!winner && !isDraw && (
  <h2>Current Turn: <span className={`player player-${currentPlayer.toLowerCase()}`}>{currentPlayer}</span></h2>
   )}


    <h2>{winner && <>Winner: <span className={`player player-${winner.toLowerCase()}`}>{winner}</span></>}</h2>
    <h2>{isDraw && "It's Draw!"}</h2>
    </div>


    <div className='board-wrap'>
    <div className='board'>

        {

     board.map((value , index)  => (

      <Square 
       
          key={index}
          index={index}
          value={value}
          onClick={handleSquareClick}

          />
    ))


  }



    </div>
    </div>

  <button className='reset-btn' onClick={resetGame}>Reset Game</button>
  


    </section>
    </main>
 

  
  )
}

export default App

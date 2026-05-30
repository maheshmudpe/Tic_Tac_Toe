const Square = ( { value  , onClick , index}) => {
  return (
    <div className="square-shell">

        <button
          className={`square ${value ? `square-${value.toLowerCase()}` : ''}`}
          onClick={() => onClick(index)}
          aria-label={`Square ${index + 1}${value ? ` marked ${value}` : ''}`}
          data-cell={index + 1}
        >

          {value}
          
        </button>
      
    </div>
  )
}

export default Square


export default function StartPage( { onStart } ){
    return (
        <section className='start-page'> 
      <h1> Quizzical </h1> 
      <p> Some Description if needed </p>
      <button onClick={onStart} className='start-quiz-btn'> Start Quiz </button>
      </section> 
    )

}
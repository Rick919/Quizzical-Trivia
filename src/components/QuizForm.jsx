import QuestionCard from './QuestionCard';

export default function QuizForm(
{
    Questions,
    isChecked,
    score,
    onSelectAnswer,
    onSubmit,
    onReset
})
{
    return (
         <form onSubmit={onSubmit}> {Questions.map(q => (
      
          <QuestionCard key={q.id}
                        Question={q}
                        isChecked={isChecked}
                        onSelectAnswer={onSelectAnswer}/>
        
      ))} {(Questions.length > 0 && !isChecked) && <button type='submit' className='check-answers'>Check Answers</button>}
          {isChecked &&<div className='playAgainBtn'> <p>You Scord {score}/{Questions.length} correct answers </p> <button onClick={onReset}>Play Again</button> </div>} </form>
    )
}
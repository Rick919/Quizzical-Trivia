import { clsx } from 'clsx';

export default function QuestionCard({
    Question,
    isChecked,
    onSelectAnswer
}){
    return (
        <article key={Question.id}>
            <h2 className='question'>{Question.Question}</h2>
            {Question.answers.map(a=> (
              <button key={a.id}
                      onClick={()=> onSelectAnswer(Question.id,a.id)}
                      type='button'
                      className={clsx('answer', {
                        selected: !a.isChecked && a.isSelected,
                        correct: isChecked && a.isCorrect,
                        wrong: isChecked && a.isSelected && !a.isCorrect
                      })} disabled = {isChecked}
                      >{a.text}</button>
            ))}
          </article>
    )
}
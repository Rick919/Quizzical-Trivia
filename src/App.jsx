import { useState, useEffect } from 'react'
import { nanoid } from 'nanoid'
import {decode} from 'html-entities';
import QuizForm from './components/QuizForm';
import StartPage from './components/StartPage';


function App() {
 
 const [quizState,setQuizState] = useState("start");
 const [Questions, setQuestions] = useState([])
 const [score,setScore] = useState(0);
 const [isChecked,setIsChecked] = useState(false);


 useEffect(() => {
  if(quizState === "quiz")
    getQuestions()

 },[quizState])
  
  function quizPage(){
    setQuizState("quiz");
  }

  function shuffeldArr(arr){
    const shuffeld = [...arr];

    for(let i = shuffeld.length -1; i> 0; i--){
        const j = Math.floor(Math.random() * (i+1));
        [shuffeld[i],shuffeld[j]] = [shuffeld[j],shuffeld[i]];
    }
    return shuffeld;
  }

  async function getQuestions(){
    const url = "https://opentdb.com/api.php?amount=5";
    try{
      const response = await fetch(url)
      if(!response.ok)
        throw new Error(`An Error Occured: ${response.status}` )
      
      const data = await response.json();

      const dataObj = data.results.map((d) => {

            const correctAnswer = {
              id: nanoid(),
              text: decode(d.correct_answer),
              isSelected: false,
              isCorrect: true
            }
            const incorrectAnswers = d.incorrect_answers.map(d=> (
              {
                id: nanoid(),
                text: decode(d),
                isSelected: false,
                isCorrect: false
              })
          )
            const answers = shuffeldArr([...incorrectAnswers,correctAnswer])
            return ({
              id: nanoid(),
              Question: decode(d.question),
              answers: answers
            })       
    })
      const shuffeldQuestions = shuffeldArr(dataObj);
      setQuestions(shuffeldQuestions);

    }catch(err){
      console.log(err);
    }
    
  }

  function selectAnswer(questionId,answerId){
    setQuestions(prev =>
        prev.map(question => {
          if(question.id != questionId) 
            return question;

          return {
            ...question,
            answers: question.answers.map(answer=> ({
              ...answer,
              isSelected: answer.id === answerId
            }))
          }

        })
      )
  }

  function checkAnswers(e){
    e.preventDefault();
    let count =0;
    Questions.forEach(q => {
      q.answers.forEach(a => {
        if(a.isSelected && a.isCorrect)
          count++;
      })
    })
    setScore(count);
    setIsChecked(true);
  }
 
  function reset(){
    setIsChecked(false);
    setScore(0);
    getQuestions();
  }
  
  return (
    <div className='app'>
      { quizState === "start" && <StartPage onStart={quizPage} /> }

      {quizState === "quiz" && <QuizForm Questions={Questions}
                                         isChecked={isChecked}
                                         score={score}
                                         onSelectAnswer={selectAnswer}
                                         onSubmit={checkAnswers}
                                         onReset={reset} />}

      
    </div>
  )
  
}

export default App

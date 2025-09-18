import './App.css'
import {useState} from 'react'

function App() { //함수인데 return은 html? <- main.tsx에서 함수로 호출함.
  const [count, setCount] = useState(0) //배열반환   json(java script object notion) 여기서도 []는 배열  [1,2번째] destructure

  /*const add = () => {  //first class funtion 함수도 그냥 r-value에서 1번째 우선순위로 간주한다.
    count++
    console.log("count",count)
  } */
  return (
    <>
      <h1>카운터{count}</h1>
      <button 
        onClick={ () => {  //alt + shift 누르고 커서 쭉 내리면 한번에 가능
          setCount(prev => prev +1 ) //setCount가 현재 값을 넘겨주므로 prev:number필요 없음
        }} 
      >
        증가
      </button>
    </>
  )
}
//html에서 javascript 형태 함수를 사용하기 위해 중괄호 사용
export default App
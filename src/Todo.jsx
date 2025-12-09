import {useState} from 'react'
const Todo = () => {
    // const [allData,setAllData]=useState(["html","css","js"])
    const [allData,setAllData]=useState([])
    const [inputData,setInputData]=useState("")
    const [editInput,setEditInput]=useState("")
    const [editIndex,setEditIndex]=useState(null)
    

let handleOnChange=(e)=>{
    setInputData(e.target.value)
}
let onSum=()=>{
  let res=[...allData,{text:inputData,iScompleted:false,}]
// let res=[...allData]
// res.push(inputData)
console.log(res,"===res");
setAllData(res)
setInputData("")   
}
  const onHandEdit = (index) => {
    let res=[...allData]
    let val=allData[index]
    setEditInput(val.text);
    setEditIndex(index);
    
    

console.log(allData,"===allData");
console.log(inputData,"===inputData");
  }

const onEditOk = () => {
  let res = [...allData]
  res[editIndex].text= editInput
  setAllData(res)
  setEditInput("")
}
const ondelete=(ind)=>{
  let res=[...allData].filter((item,index)=>index!=ind)
  setAllData(res)

}
const onclickComplete=(index)=>{
  let res=[...allData]
  // res[index].iScompleted=
res[index].iScompleted=!res[index].iScompleted
  setAllData(res)
}



console.log(allData,"===allData")

  return (
    <div className="boxdiv">
    <div>
    
      <div className="add">
        <input type="text" value={inputData} onChange={handleOnChange}/>
        <button onClick={onSum}>add</button>
      </div>
      {editIndex!=null&&
       <div className="edit">
        <input type="text" value={editInput} onChange={(e)=>setEditInput(e.target.value)}/>
        <button onClick={onEditOk}>edit ok </button>
        </div>
        }
      {allData.map((item,index) => (

        <div key={index} className="box">
            {item.iScompleted==true? <del>{item.text}</del>:item.text}
            <button onClick={() => onHandEdit(index)}>Edit</button>
            <button onClick={()=>ondelete(index)}>delete</button>         
            {item.iScompleted==true?<button onClick={()=>onclickComplete(index)}>completed</button>:<button onClick={()=>onclickComplete(index)}>complete</button>}
        </div>
      ))}
    </div>
    </div>
  )
}
export default Todo
import { useEffect, useState } from 'react';
import {children} from "react";
import { createContext } from 'react';
import { useNavigate } from 'react-router-dom';
import "../pages/diaryContextComponent.css";
export const diaryContext=createContext();
function DiaryContextPage({children}) {
  const[data,setData]=useState(()=>{return JSON.parse(localStorage.getItem("userDairyData")) || []});
  // localStorage.setItem("userDairyData",JSON.stringify(data))
  const[login,setLogin]=useState(true)
  const[loginDetails,setLoginDetails]=useState({name:"user",password:"12345678"});
  const[content,setContent]=useState("");
  const[date,setDate]=useState("");
  const[error,setError]=useState(null)
  const[showData,setShowData]=useState(null)
  const[popup,setPopup]=useState(false)
  const[editId,setEditId]=useState(null);
  const[userName,setUserName]=useState("");
  const[password,setPassword]=useState("");
  const[theme,setTheme]=useState(()=>{return JSON.parse(localStorage.getItem("storedTheme")) || "light"});

  useEffect(() => {
    localStorage.setItem("userDairyData", JSON.stringify(data));
  }, [data]);

useEffect(() => {
  localStorage.setItem("storedLoginDetails",JSON.stringify(loginDetails))
}, [loginDetails]);

useEffect(() => {
  localStorage.setItem("storedTheme",JSON.stringify(theme))
  if(theme==="light"){
    document.body.style.backgroundColor="white";
    document.body.style.color="black";
  }
  else{
    document.body.style.backgroundColor="black";
    document.body.style.color="white";
  }
}, [theme]);

  
const handleTheme = () => {
  setTheme(theme === "light" ? "dark" : "light");
};

  function handleSubmit(e){
    const today = Number(new Date().toISOString().split("T")[0].replaceAll("-",""));
     e.preventDefault();
     if(content==="" || date===""){
      setError(!null)
      alert("All Fields Required");
      return;
     }
     else{
      if(Number(date.replaceAll("-","")) > today){
        alert("can't add Feauture Dates")
        return;
      }

      setData([...data,{
      id:Date.now(),
      content:content,
      date:date.split("-").reverse().join("-")
      }])
      setContent("")
      setDate("")
     }
  }

  function handleSingleData(id){
    let findSingleData=data.find((data)=>{
      return data.id===id
    })
    setShowData(findSingleData)
  }

  function handlePopup(){
    setPopup(!false)
  }

  function handleDelete(id){
    const filterUpdatedData=data.filter((data)=>{
      return data.id!==id
    })
    setData(filterUpdatedData)
    setShowData(null)
  };

  function handleEdit(callbackdata){
    console.log("callback data",callbackdata)
    setEditId(callbackdata.id)
    setContent(callbackdata.content)
    setDate(callbackdata.date)
  }
  
  function handleUpdate(){
    const updatedData=data.map((currentData)=>{
      if(currentData.id===editId){
         return{
          ...currentData,
          content:content,
          date:date.split("-").reverse().join("-")
         }
      }
      return currentData;
    })
     const updatedRecord = updatedData.find(
      (item) => item.id === editId
    );

  setShowData(updatedRecord);
    alert("Record Updated Successfully")
    setData(updatedData)
    setContent("");
    setDate("")
    setEditId(null);
  }
  return(
    <diaryContext.Provider value={{
      data,setData,
      login,setLogin,
      loginDetails,setLoginDetails,
      content,setContent,
      date,setDate,
      error,setError,
      showData,setShowData,
      popup,setPopup,
      editId,setEditId,
      userName,setUserName,
      password,setPassword,
      theme,setTheme,
      handleSubmit,
      handleSingleData,
      handlePopup,
      handleDelete,
      handleEdit,
      handleUpdate,
      handleTheme
      }}>
        {children}

    </diaryContext.Provider>
  )
}
export default DiaryContextPage;
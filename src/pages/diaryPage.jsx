import { useContext } from "react";
import DiaryContextPage from "../diaryContextFolder/diaryContextComponent.jsx";
import {diaryContext} from "../diaryContextFolder/diaryContextComponent.jsx";
import { useNavigate } from "react-router-dom";
import "./diaryPage.css";

function DiaryPage(){
    const navigate=useNavigate();
    const{
        data,setDate,content,setContent,
        date,handleSubmit,handlePopup,login,setLogin,
        showData,setShowData,handleSingleData,
        handleDelete,handleEdit,handleUpdate,editId
    }=useContext(diaryContext)

    return(
        <div className="diary-layout">
            <div className="diary-sidebar">
                <div className="diary-history-list">
                    {data.map((item)=>(
                        <div className="diary-history-item" key={item.id}>
                            <button className="diary-history-btn" onClick={()=>{handleSingleData(item.id)}}>{item.date}</button>
                        </div>

                    ))}
                </div>
                <div className="diary-sidebar-footer">
                   <button className="diary-logout-btn"
                    onClick={()=>{
                        setLogin(false)
                        navigate("/loginPage")
                        }}>Logout</button>
                </div>
            </div>
            <div className="diary-main">
                <div className="diary-messages-area">
                    {showData !=null && 
                        <div className="diary-entry-card">
                            <h2 className="diary-entry-date">{showData.date}</h2>
                            <p className="diary-entry-content">{showData.content}</p>
                            <div className="diary-entry-actions">
                                <button className="diary-action-btn diary-edit-btn" onClick={()=>{handleEdit(showData)}}>Edit</button>
                                <button className="diary-action-btn diary-delete-btn" onClick={()=>{handleDelete(showData.id)}}>Delete</button>
                            </div>
                        </div>
                    }
                </div>
                <form className="diary-composer-form" onSubmit={handleSubmit}>
                    <input className="diary-content-input" type="text" value={content} onChange={(e)=>{setContent(e.target.value)}} placeholder="Enter Your Info Here"/>
                    <input className="diary-date-input" type="date" value={date} onChange={(e)=>{setDate(e.target.value)}}/>
                    {editId!==null && <button className="diary-update-btn" type="button" onClick={handleUpdate}>Update</button>}
                    <button className="diary-submit-btn" type="submit">Submit</button>
                </form>
            </div>
        </div>
    )
}
export default DiaryPage;
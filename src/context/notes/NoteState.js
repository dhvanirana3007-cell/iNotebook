import React, { useState } from "react";
import NoteContext from "./NoteContext";

const NoteState =(props)=>{
    const host ="http://localhost:5000";
    const noteintial = []
    const [notes,setNotes] =useState(noteintial)

    //get all note
    const getnote = async()=>{
    //api call
        const response= await fetch(`${host}/api/note/fetchallnotes`,{
            method: "GET",
            headers:{
                "Content-Type":"application/json",
                "auth-token":localStorage.getItem('token')
            }
        });
        const json =await response.json();
        console.log(json);
        setNotes(json);
        
    }


  //Add a note
    const addnote = async (title,description,tag)=>{
    //api call
        const response= await fetch(`${host}/api/note/addnotes`,{
            method: "POST",
            headers:{
                'Content-Type':'application/json',
                'auth-token':localStorage.getItem('token')
            },
            body: JSON.stringify({title,description,tag})
        });
         const note =await response.json();
         setNotes(notes.concat(note))   
    }

  //delete a note
    const deletenote = async(id)=>{
        //api call
        const response= await fetch(`${host}/api/note/deletenote/${id}`,{
            method: "DELETE",
            headers:{
                'Content-Type':'application/json',
                'auth-token':localStorage.getItem('token')
            }
            
        });
        const json =response.json();
        console.log(json);

        console.log("Deleting the note with id "+id)
        const newnotes=notes.filter((newnote)=>{return newnote._id!==id})
        setNotes(newnotes);
    }
 //edit a note
    const editnote = async(id,title,description,tag)=>{
        //api call
        const response= await fetch(`${host}/api/note/updatenote/${id}`,{
            method: "PUT",
            headers:{
                'Content-Type':'application/json',
                'auth-token':localStorage.getItem('token')
            },
            body: JSON.stringify({title,description,tag})
        });
        const json = await response.json();
        console.log(json);
            let newNotes=JSON.parse(JSON.stringify(notes));
            for (let index = 0; index < newNotes.length; index++) {
            if(newNotes[index]._id === id){
               newNotes[index].title =title;
               newNotes[index].description =description;
               newNotes[index].tag =tag;
                break;
            }}
            setNotes(newNotes);
    }
         return (
            <NoteContext.Provider value={{notes,addnote,deletenote,editnote,getnote}}>
                {props.children}
            </NoteContext.Provider>
        )
}

export default NoteState;
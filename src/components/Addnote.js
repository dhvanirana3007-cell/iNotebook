import React, { useContext, useState } from "react";
import NoteContext from "../context/notes/NoteContext";

const Addnote = ({ showAlert }) => {
  const { addnote } = useContext(NoteContext);
  const [note, setNote] = useState({ title: "", description: "", tag: "" });

  const handleClick = (e) => {
    e.preventDefault();
    addnote(note.title, note.description, note.tag);
    setNote({ title: "", description: "", tag: "" });
    showAlert("Note added successfully", "success");
  };

  const onchange = (e) => setNote({ ...note, [e.target.name]: e.target.value });

  return (
    <div className="addnote-card">
      <h3>Add a Note</h3>
      <form onSubmit={handleClick}>
        <div className="addnote-row">
          <div className="in-form-group">
            <label htmlFor="title">Title</label>
            <input className="in-form-control" type="text" id="title" name="title"
              value={note.title} onChange={onchange} placeholder="Note title..." minLength={5} required />
          </div>
          <div className="in-form-group">
            <label htmlFor="tag">Tag</label>
            <input className="in-form-control" type="text" id="tag" name="tag"
              value={note.tag} onChange={onchange} placeholder="e.g. personal, work..." />
          </div>
        </div>
        <div className="in-form-group">
          <label htmlFor="description">Description</label>
          <input className="in-form-control" type="text" id="description" name="description"
            value={note.description} onChange={onchange} placeholder="Write your note here..." minLength={5} required />
        </div>
        <button
          type="submit"
          className="btn-primary-in"
          disabled={note.title.length < 5 || note.description.length < 5}
          style={{ opacity: note.title.length < 5 || note.description.length < 5 ? 0.5 : 1 }}
        >
          + Add Note
        </button>
      </form>
    </div>
  );
};

export default Addnote;

import React, { useContext } from 'react';
import NoteContext from "../context/notes/NoteContext";

const NoteItem = ({ note, updatenote, showAlert }) => {
  const { deletenote } = useContext(NoteContext);

  return (
    <div className="note-card">
      <div className="note-card-header">
        <h5 className="note-card-title">{note.title}</h5>
        <div className="note-card-actions">
          <button className="note-action-btn edit" title="Edit" onClick={() => updatenote(note)}>✏️</button>
          <button className="note-action-btn delete" title="Delete" onClick={() => { deletenote(note._id); showAlert("Note deleted", "success"); }}>🗑️</button>
        </div>
      </div>
      <p className="note-card-desc">{note.description}</p>
      {note.tag && <span className="note-tag">#{note.tag}</span>}
    </div>
  );
};

export default NoteItem;

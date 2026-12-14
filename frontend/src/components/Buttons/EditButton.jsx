import React from 'react';
import './EditButton.css';

function EditButton({ onClick }) {
    return (
        <button
            className="edit-button"
            onClick={onClick}>
         Edit
        </button>
    );
}

export default EditButton;
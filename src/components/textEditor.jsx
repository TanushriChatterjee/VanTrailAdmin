// RichTextEditor.js
import React from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css'; // Import styles

const RichTextEditor = (props) => {
    return (
        <ReactQuill
            value={props.value}
            onChange={props.onChange}
            placeholder={props.placeholder}
            className="w-full h-[70vh] border border-gray-300 rounded-lg shadow-sm"
        />
    );
};

export default RichTextEditor;

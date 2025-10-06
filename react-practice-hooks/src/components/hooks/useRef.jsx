import React, {  useRef } from 'react';

function TextAppear() {
    const focusPoint = useRef(null);
    const onClickHandler = () => {
        focusPoint.current.value =
            "I'm Nishith Raval";
        focusPoint.current.focus();
    };
    return (
        <>
            <div>
                <button onClick={onClickHandler}>
                    ACTION
                </button>
            </div>
            <label>
                Click on the action button to
                focus and populate the text.
            </label><br />
            <textarea ref={focusPoint} />
        </>
    );
};
export default TextAppear;

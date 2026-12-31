import React from "react";

import { Paper, IconButton, Input } from "@mui/material";
import { styled } from "@mui/material/styles";
import { Search, Menu, Clear } from "@mui/icons-material";

const StyledPaper = styled(Paper)(({ theme }) => ({
    display: "flex",
    alignItems: "center",
}));

const StyledInput = styled(Input)(({ theme }) => ({
    flexGrow: 1,
}));

/**
 * @callback OnInputCallback
 * @param {KeyboardEvent|MouseEvent|InputEvent}
 * @returns {void}
 */

/**
 * @callback OnClickCallback
 * @param {MouseEvent}
 * @returns {void}
 */

/**
 * @param {Object} props
 * @param {OnInputCallback} props.onInput
 * @param {OnClickCallback} props.onMenuClick
 */
const SearchBar = ({ onInput, onMenuClick }) => {
    const inputRef = React.useRef(null);
    const [inputValue, setInputValue] = React.useState("");

    /**
     * Special key press handling
     * @param {KeyboardEvent} event
     */
    function handleKeyDown(event) {
        if (event.key === "Escape") {
            clear(event);
        }
    }

    /**
     *
     * @param {MouseEvent|KeyboardEvent} event
     */
    function clear(event) {
        event.preventDefault();
        setInputValue("");
        onInput("");
    }

    /**
     * Is slower than onKeyDown :-/
     * @param {InputEvent} event
     */
    function handleInput(event) {
        event.preventDefault();
        setInputValue(event.target.value);
        onInput(event.target.value);
    }

    function rightHandButton() {
        if (inputValue === "")
            return (
                <IconButton onClick={() => inputRef.current.focus()}>
                    <Search fontSize="inherit" />
                </IconButton>
            );
        return (
            <IconButton onClick={clear}>
                <Clear fontSize="inherit" />
            </IconButton>
        );
    }

    return (
        <StyledPaper elevation={4}>
            <IconButton onClick={onMenuClick}>
                <Menu fontSize="inherit" />
            </IconButton>
            <StyledInput
                inputRef={inputRef}
                disableUnderline
                value={inputValue}
                placeholder="Search for Albums or Artists..."
                onInput={handleInput}
                onKeyDown={handleKeyDown}
            />
            {rightHandButton()}
        </StyledPaper>
    );
};

export default SearchBar;

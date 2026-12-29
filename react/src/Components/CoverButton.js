import React from "react";

import { Paper } from "@mui/material";
import { styled } from "@mui/material/styles";
import SquareImage from "./SquareImage";

const StyledCover = styled(SquareImage)({
    position: "relative",
});

const StyledIconBox = styled(Paper)({
    position: "absolute",
    left: "50%",
    top: "50%",
    transform: "translate(-50%, -50%)",
    width: "100%",
    height: "100%",
    backgroundColor: "black",
    opacity: "0.3",
});

/**
 * @param {Object} props
 * @param {string} props.src
 * @param {boolean} props.showButton
 * @param {JSX.Element} props.children
 */
const CoverButton = ({ src, showButton, children }) => {
    return (
        <StyledCover src={src} elevation={1}>
            {!showButton ? undefined : (
                <React.Fragment>
                    <StyledIconBox elevation={0} />
                    {React.cloneElement(children, {
                        style: {
                            position: "absolute",
                            left: "50%",
                            top: "50%",
                            transform: "translate(-50%, -50%)",
                            color: "white",
                        },
                        fontSize: "large",
                    })}
                </React.Fragment>
            )}
        </StyledCover>
    );
};

export default CoverButton;


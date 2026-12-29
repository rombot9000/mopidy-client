import React from "react";

import { Paper } from "@mui/material";
import { styled } from "@mui/material/styles";

import StopPropagation from "./StopPropagation";

const StyledPaper = styled(Paper)(({ theme }) => ({
    width: "100%",
    paddingTop: "100%",
}));

/**
 * @typedef {Object} SquareImagePropType
 * @property {string} src
 *
 * @typedef {SquareImagePropType & import("@mui/material").PaperProps} SquareImageProps
 */

/**
 * @param {SquareImageProps} props
 */
const SquareImage = ({ src, children, ...paperProps }) => (
    <StyledPaper
        {...paperProps}
        style={{
            backgroundImage: src ? `url(${src})` : undefined,
            backgroundRepeat: "no-repeat",
            backgroundSize: "100% 100%",
            backgroundColor: "#cccccc",
        }}
    >
        <StopPropagation>{children}</StopPropagation>
    </StyledPaper>
);

export default SquareImage;


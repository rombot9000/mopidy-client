import React from "react";

import { styled } from "@mui/material/styles";

import { Modal, Container, Fab } from "@mui/material";
import { Close } from "@mui/icons-material";

// NOTE: we calc the width and height instead of using padding
// since the translate function does not work well with paddings or margins
const PADDING = 2;
const StyledContainer = styled(Container)(({ theme }) => ({
    outline: 0,
    position: "absolute",
    overflowX: "visible",
    overflowY: "visible",
    [theme.breakpoints.down("md")]: {
        top: `calc(50% + ${0.5 * theme.spacingNumber(PADDING)}px)`,
        height: `calc(100% - ${theme.spacingNumber(PADDING)}px)`,
        width: `calc(100% - ${2 * theme.spacingNumber(PADDING)}px)`,
        maxWidth:
            0.5 * theme.breakpoints.values["md"] - theme.spacingNumber(PADDING),
    },
    [theme.breakpoints.up("md")]: {
        top: "50%",
        height:
            0.5 * theme.breakpoints.values["md"] - theme.spacingNumber(PADDING),
        width:
            theme.breakpoints.values["md"] - 2 * theme.spacingNumber(PADDING),
    },
    left: "50%",
    transform: "translate(-50%,-50%)",
}));

const StyledFab = styled(Fab)(({ theme }) => ({
    position: "absolute",
    right: 0,
    top: 0,
    transform: "translate(25%,-25%)",
    zIndex: 10,
}));

function ScrollableModal(props) {
    return (
        <Modal open={props.open} onClose={props.onClose}>
            <StyledContainer disableGutters>
                <Container disableGutters>{props.children}</Container>
                <StyledFab color="primary" size="small" onClick={props.onClose}>
                    <Close />
                </StyledFab>
            </StyledContainer>
        </Modal>
    );
}

export default ScrollableModal;


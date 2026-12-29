import React from "react";

import {
    Paper,
    List,
    ListItem,
    ListItemText,
    Divider,
    Box,
    Typography,
} from "@mui/material";
import { styled } from "@mui/material/styles";

const StyledBox = styled(Box)(({ theme }) => ({
    paddingTop: theme.spacing(1),
    paddingBottom: theme.spacing(1),
    paddingLeft: theme.spacing(2),
    paddingRight: theme.spacing(2),
    width: "100%",
}));

const StyledTextBox = styled(Box)(({ theme }) => ({
    paddingRight: theme.spacing(1),
}));

/**
 * @param {Object} props
 * @param {{text: string, input: JSX.Element}[]} props.options
 * @param {{text: string, value: string|number}[]} props.states
 */
const SettingsMenu = ({ options, states }) => (
        <Paper>
            <List>
                {options.map((option, key) => (
                    <StyledBox
                        display="flex"
                        key={key}
                        direction="row"
                        justify="space-between"
                        alignItems="baseline"
                    >
                        <StyledTextBox
                            align="left"
                            flexShrink={0}
                        >
                            <Typography>{option.text}</Typography>
                        </StyledTextBox>
                        <Box align="right" flexGrow={1} overflow="hidden">
                            {option.input}
                        </Box>
                    </StyledBox>
                ))}
                <Divider />
                {states.map((state, key) => (
                    <ListItem key={key}>
                        <ListItemText>
                            {state.text}: {state.value}
                        </ListItemText>
                    </ListItem>
                ))}
            </List>
        </Paper>
    );

export default SettingsMenu;


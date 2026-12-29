import React from "react";
import { NavLink, useMatch } from "react-router-dom";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";

const LinkListItem = (props) => {
    const { to, text, icon, ...listItemProps } = props;

    const renderLink = React.useMemo(
        () =>
            React.forwardRef((itemProps, ref) => (
                <NavLink to={to} ref={ref} {...itemProps} />
            )),
        [to],
    );

    return (
        <ListItemButton
            selected={!!useMatch(to)}
            {...listItemProps}
            component={renderLink}
        >
            <ListItemIcon>{icon}</ListItemIcon>
            <ListItemText>{text}</ListItemText>
        </ListItemButton>
    );
};

export default LinkListItem;


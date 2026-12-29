import React from "react";

import { Grid, Divider } from "@mui/material";
import { styled } from "@mui/material/styles";

const StyledTopDivider = styled(Grid)({
    //backgroundColor: "white",
    backgroundImage:
        "linear-gradient(to bottom, rgba(255,255,255,1), rgba(255,255,255,1), rgba(255,255,255,0.75))",
    position: "sticky",
    top: 0,
    zIndex: 1,
});

/**
 * @param {Object} props
 * @param {JSX.Element[]} props.children
 * @param {import("@mui/material").GridProps} props.gridProps
 */
const GridList = ({ children, divider, ...gridProps }) => {
    return (
        <Grid container {...gridProps}>
            {divider ? (
                <StyledTopDivider size={12}>
                    <Divider />
                </StyledTopDivider>
            ) : null}
            {React.Children.map(children, (child) => (
                <React.Fragment>
                    <Grid size={12}>
                        {child}
                    </Grid>
                    {divider ? (
                        <Grid size={12}>
                            <Divider light />
                        </Grid>
                    ) : null}
                </React.Fragment>
            ))}
        </Grid>
    );
};

export default GridList;


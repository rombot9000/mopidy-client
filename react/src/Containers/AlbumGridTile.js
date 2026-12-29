import React from "react";
import { connect } from "react-redux";

import { BrowserView } from "react-device-detect";

// Matrial ui
import { Typography, Fab, Fade, IconButton, Grid } from "@mui/material";
import { styled } from "@mui/material/styles";
import {
    PlayArrow as PlayIcon,
    MoreVert as MenuIcon,
} from "@mui/icons-material";

// Own
import { SquareImage, StopPropagation } from "Components";
import AlbumContextMenu from "./AlbumContextMenu";
import { PlaybackActions, ViewActions } from "Actions";
import { useLongPress } from "Hooks";
import { styledNoTextSelection } from "Styles";

const NoTextSelection = styledNoTextSelection("div");

/**
 * @typedef {Object} AlbumProp
 * @property {import("Reducers/LibraryReducer").StoredAlbum} album
 * @property {Function} onClick
 * @property {Function} onPlayIconClick
 *
 * @typedef {AlbumProp & import("@mui/material").GridProps} AlbumGridTileProps
 */

const StyledCover = styled(SquareImage)(({ theme }) => ({
    position: "relative",
}));

const StyledFab = styled(Fab)(({ theme }) => ({
    position: "absolute",
    bottom: theme.spacing(0.5),
    left: theme.spacing(0.5),
}));

const StyledArtistName = styled(Typography)(({ theme }) => ({
    fontWeight: "normal",
}));

const StyledAlbumName = styled(Typography)(({ theme }) => ({
    fontWeight: 500,
}));

/**
 * @param {AlbumGridTileProps} props
 */
const AlbumGridTile = ({ album, onClick, onPlayIconClick }) => {
    const [highlight, setHighlight] = React.useState(false);

    const [menuAnchorEl, setMenuAnchorEl] = React.useState(null);
    const handleRef = React.useCallback((node) => {
        if (node !== null) setMenuAnchorEl(node);
    }, []);

    const [menuDialogOpen, setMenuDialogOpen] = React.useState(false);
    const onLongPress = () => {
        setMenuDialogOpen(true);
    };

    return (
        <NoTextSelection
            onMouseOver={() => {
                setHighlight(true);
            }}
            onMouseOut={() => {
                setHighlight(false);
            }}
        >
            <StyledCover
                src={album.cover_uri}
                {...useLongPress(onLongPress, onClick)}
            >
                <BrowserView>
                    <StopPropagation>
                        <Fade in={highlight}>
                            <StyledFab size="small" onClick={onPlayIconClick}>
                                <PlayIcon />
                            </StyledFab>
                        </Fade>
                    </StopPropagation>
                </BrowserView>
            </StyledCover>
            <Grid container direction="row">
                <Grid item xs zeroMinWidth>
                    <StyledAlbumName variant="subtitle2" noWrap>
                        {album.name}
                    </StyledAlbumName>
                    <StyledArtistName variant="subtitle2" noWrap>
                        {album.artistName}
                    </StyledArtistName>
                </Grid>
                <BrowserView>
                    <Grid item xs="auto">
                        <Fade in={highlight}>
                            <IconButton ref={handleRef}>
                                <MenuIcon />
                            </IconButton>
                        </Fade>
                    </Grid>
                </BrowserView>
            </Grid>
            <AlbumContextMenu
                album={album}
                open={menuDialogOpen}
                onClose={() => {
                    setMenuDialogOpen(false);
                }}
                anchorEl={menuAnchorEl}
            />
        </NoTextSelection>
    );
};

const mapDispatchToProps = (dispatch, ownProps) => ({
    onClick: () =>
        dispatch(ViewActions.toggleAlbumDetailsModal(ownProps.album)),
    onPlayIconClick: () => dispatch(PlaybackActions.playAlbum(ownProps.album)),
});

export default connect(null, mapDispatchToProps)(AlbumGridTile);


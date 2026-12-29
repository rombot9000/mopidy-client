import React from "react";

import { connect } from "react-redux";

import { styled } from "@mui/material/styles";
import {
    Drawer,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Divider,
    Typography,
    IconButton,
    Grid,
    Paper,
} from "@mui/material";
import {
    QueueMusic as PlaylistIcon,
    MusicNote as TracksIcon,
    LibraryMusic as ArtistsIcon,
    AlbumRounded as AlbumsIcon,
    Tune as SettingsIcon,
    Clear as ClearTracklistIcon,
} from "@mui/icons-material";

import { ListLinkItem } from "Components";
import Tracklist from "./Tracklist";

import { ViewActions, TracklistActions } from "Actions";

const StyledPaper = styled(Paper)(({ theme }) => ({
    [theme.breakpoints.up("sm")]: {
        width: theme.breakpoints.values.sm - 56,
    },
    [theme.breakpoints.down("sm")]: {
        width: `calc(100% - 56px)`,
    },
    maxHeight: "100%",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
}));

const StyledList = styled(List)(({ theme }) => ({
    width: "100%",
    maxHeight: "100%",
    flexShrink: 0,
}));

const StyledTypography = styled(Typography)(({ theme }) => ({
    paddingLeft: theme.spacing(2),
    paddingRight: theme.spacing(1),
    paddingBottom: theme.spacing(1),
    fontWeight: "normal",
}));

const StyledTracklist = styled(Tracklist)(({ theme }) => ({
    width: "100%",
    flexShrink: 1,
    paddingLeft: theme.spacing(2),
    paddingRight: theme.spacing(1),
    paddingBottom: theme.spacing(2),
    overflowY: "scroll",
    overflowX: "hidden",
    "&::-webkit-scrollbar": {
        display: "none",
    },
}));

/**
 *
 * @param {Object} props
 * @param {boolean} props.open
 * @param {Function} props.onClose
 * @param {Function} props.onSettingsItemClick
 */
function MenuDrawer({
    open,
    onClose,
    onSettingsItemClick,
    onClearTracklistClick,
}) {
    return (
        <Drawer open={open} onClose={onClose} slots={{ paper: StyledPaper }}>
            <StyledList>
                <ListItem>
                    <ListItemText disableTypography>
                        <Typography variant="h5">Mopidy</Typography>
                    </ListItemText>
                </ListItem>
                <Divider />
                <ListLinkItem
                    onClick={onClose}
                    to="/albums"
                    icon={<AlbumsIcon />}
                    text="Albums"
                />
                <ListLinkItem
                    onClick={onClose}
                    to="/artists"
                    icon={<ArtistsIcon />}
                    text="Artists"
                />
                <ListLinkItem
                    onClick={onClose}
                    to="/tracks"
                    icon={<TracksIcon />}
                    text="Tracks"
                />
                <ListLinkItem
                    onClick={onClose}
                    to="/playlists"
                    icon={<PlaylistIcon />}
                    text="Playlists"
                />
                <Divider />
                <ListItemButton onClick={onSettingsItemClick}>
                    <ListItemIcon>
                        <SettingsIcon />
                    </ListItemIcon>
                    <ListItemText>Settings</ListItemText>
                </ListItemButton>
                <Divider />
            </StyledList>
            {/* TODO: fix vertival placement of clear icon */}
            <Grid
                container
                direction="row"
                alignItems="center"
                justify="space-between"
            >
                <Grid size="grow">
                    <StyledTypography variant="h6">
                        Now Playing
                    </StyledTypography>
                </Grid>
                <Grid size={1}>
                    <IconButton onClick={onClearTracklistClick} size="small">
                        <ClearTracklistIcon />
                    </IconButton>
                </Grid>
            </Grid>
            <StyledTracklist scrollToActive />
        </Drawer>
    );
}

/**
 * @param {import("Reducers").State} state
 */
const mapStateToProps = (state) => ({
    open: state.view.menuDrawerOpen,
});

const mapDispatchToProps = (dispatch) => ({
    onClose: () => dispatch(ViewActions.toggleMenuDrawer()),
    onSettingsItemClick: () => dispatch(ViewActions.toggleSettingModal()),
    onClearTracklistClick: () => dispatch(TracklistActions.clear()),
});

export default connect(mapStateToProps, mapDispatchToProps)(MenuDrawer);

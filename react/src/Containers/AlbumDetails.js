import React from "react";

import { styled } from "@mui/material/styles";
import { Typography, Paper, Grid } from "@mui/material";

import AlbumTracks from "./AlbumTracks";
import SquareImage from "Components/SquareImage";
import { useTimeString } from "Hooks";

const GridContainer = (props) => <Grid {...props} container />;

const GridItem = (props) => <Grid {...props} size={{ sm: 12, md: 6 }} />;

const StyledRootPaper = styled(Paper)(({ theme }) => ({
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    [theme.breakpoints.down("md")]: {
        position: "relative",
        top: "auto",
        left: "auto",
        height: "auto",
        overflowY: "scroll",
        "&::-webkit-scrollbar": {
            display: "none",
        },
    },
}));

const StyledContainer = styled(GridContainer)(({ theme }) => ({
    spacing: 0,
    width: "100%",
    height: "100%",
    [theme.breakpoints.down("md")]: {
        height: "auto",
    },
}));

const StyledCoverItem = styled(GridItem)(({ theme }) => ({
    width: "100%",
    maxHeight: "100%",
}));

const StyledContentItem = styled(GridItem)(({ theme }) => ({
    width: "100%",
    maxHeight: "100%",
    display: "flex",
    flexDirection: "column",
    paddingTop: theme.spacing(1),
    paddingLeft: theme.spacing(2),
    paddingRight: theme.spacing(1),
    paddingBottom: theme.spacing(2),
}));

const StyledAlbumInfo = styled(Typography)(({ theme }) => ({
    paddingBottom: theme.spacing(1),
    fontWeight: "lighter",
    // fix tracklist scrolling artifact issue
    backgroundColor: "white",
    zIndex: 1,
}));

const StyledAlbumTracks = styled(AlbumTracks)(({ theme }) => ({
    width: "100%",
    [theme.breakpoints.up("md")]: {
        flexShrink: 1,
        overflowY: "scroll",
        overflowX: "hidden",
        "&::-webkit-scrollbar": {
            display: "none",
        },
    },
}));

/**
 *
 * @param {Object} props
 * @param {import("Reducers/LibraryReducer").StoredAlbum} props.album
 */
const AlbumDetails = ({ album, ...paperProps }) => {
    const timeString = useTimeString(album.length);

    return (
        <StyledRootPaper {...paperProps}>
            <StyledContainer>
                <StyledCoverItem>
                    <SquareImage
                        src={album.cover_uri}
                        elevation={0}
                        square={true}
                    />
                </StyledCoverItem>
                <StyledContentItem>
                    <Typography variant="subtitle1">
                        {album.artistName}
                    </Typography>
                    <Typography variant="h5">{album.name}</Typography>
                    <StyledAlbumInfo variant="subtitle1">
                        Released {album.year} | {album.track_uris.length} Tracks
                        | {timeString}
                    </StyledAlbumInfo>
                    <StyledAlbumTracks album={album} />
                </StyledContentItem>
            </StyledContainer>
        </StyledRootPaper>
    );
};

export default AlbumDetails;

import React from "react";

import { Grid, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";

import useFormatedTime from "Hooks/useFormatedTime";
//import useTrackIcon from "Hooks/useTrackIcon";

//const StyledContainer = styled(Grid, {
//    shouldForwardProp: (prop) => prop !== "playbackState",
//})(({ theme, playbackState }) => ({
//    //backgroundColor: "white"
//}));
//
//const StyledTrackNo = styled(Typography, {
//    shouldForwardProp: (prop) => prop !== "playbackState",
//})(({ theme, playbackState }) => ({
//    minWidth: theme.spacing(3),
//    fontWeight: playbackState === "stopped" ? "lighter" : "normal",
//}));
//
//const StyledName = styled(Typography, {
//    shouldForwardProp: (prop) => prop !== "playbackState",
//})(({ theme, playbackState }) => ({
//    fontWeight: playbackState === "stopped" ? "normal" : "bolder",
//}));
//
//const StyledDuration = styled(Typography, {
//    shouldForwardProp: (prop) => prop !== "playbackState",
//})(({ theme, playbackState }) => ({
//    minWidth: theme.spacing(5),
//    fontWeight: playbackState === "stopped" ? "lighter" : "normal",
//}));
//
//const StyledCover = styled(Grid, {
//    shouldForwardProp: (prop) => prop !== "playbackState" && prop !== "coverWidth",
//})(({ theme, playbackState, coverWidth }) => ({
//    maxWidth: coverWidth,
//}));

const StyledTrackName = styled(Typography, {
    shouldForwardProp: (prop) => prop !== "playbackState",
})(({ theme, playbackState }) => ({
    fontWeight: playbackState === "stopped" ? "normal" : "bolder",
}));

const StyledText = styled(Typography, {
    shouldForwardProp: (prop) => prop !== "playbackState",
})(({ theme, playbackState }) => ({
    fontWeight: playbackState === "stopped" ? "lighter" : "normal",
}));

/**
 *
 * @param {Object} props
 * @param {import("Reducers/LibraryReducer").StoredTrack} props.track
 * @param {import("Reducers/PlaybackReducer").MopdiyPlaybackState} props.playbackState
 * @param {number} props.playbackTimePosition
 */
const TrackViewItem = ({
    track,
    playbackState,
    playbackTimePosition,
    dispatch,
    ...gridProps
}) => {
    //const [trackIcon, setHover] = useTrackIcon(track.track_no, playbackState);
    const timeString = useFormatedTime(
        track.length,
        playbackState,
        playbackTimePosition,
    );

    return (
        // <Grid
        //     container
        //     className={classes.container}
        //     {...gridProps}
        //     direction="row"
        //     onMouseEnter={() => setHover(true)}
        //     onMouseLeave={() => setHover(false)}
        //     spacing={1}
        // >
        //     <Grid>
        //         <Typography className={classes.trackNo} noWrap variant="body1" align="center">{trackIcon}</Typography>
        //     </Grid>
        //     <Grid size="grow">
        //         <Typography className={classes.name} noWrap variant="body1" align="left">{track.name}</Typography>
        //     </Grid>
        //     <Grid size={3}>
        //         <Typography className={classes.name} noWrap variant="body1" align="left">{track.artistName}</Typography>
        //     </Grid>
        //     <Grid size={3}>
        //         <Typography className={classes.name} noWrap variant="body1" align="left">{track.album.name}</Typography>
        //     </Grid>
        //     <Grid>
        //         <Typography className={classes.duration} noWrap variant="body1" align="right">{timeString}</Typography>
        //     </Grid>
        // </Grid>
        <Grid
            container
            {...gridProps}
            direction="row"
            // onMouseEnter={() => setHover(true)}
            // onMouseLeave={() => setHover(false)}
            spacing={2}
            alignItems="center"
        >
            <Grid size="grow">
                <StyledTrackName
                    playbackState={playbackState}
                    variant="body1"
                    align="left"
                    noWrap
                >
                    {track.name}
                </StyledTrackName>
                <StyledText
                    playbackState={playbackState}
                    variant="body1"
                    align="left"
                    noWrap
                >
                    {track.artistName}
                </StyledText>
            </Grid>
            <Grid size={2}>
                <StyledText
                    playbackState={playbackState}
                    variant="body1"
                    align="right"
                    noWrap
                >
                    {timeString}
                </StyledText>
            </Grid>
        </Grid>
    );
};

export default TrackViewItem;

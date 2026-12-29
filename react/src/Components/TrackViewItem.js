import React from "react";

import { Grid, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";

import useFormatedTime from "Hooks/useFormatedTime";
//import useTrackIcon from "Hooks/useTrackIcon";

//const StyledContainer = styled(Grid)(({ theme, playbackState }) => ({
//    //backgroundColor: "white"
//}));
//
//const StyledTrackNo = styled(Typography)(({ theme, playbackState }) => ({
//    minWidth: theme.spacing(3),
//    fontWeight: playbackState === "stopped" ? "lighter" : "normal",
//}));
//
//const StyledName = styled(Typography)(({ theme, playbackState }) => ({
//    fontWeight: playbackState === "stopped" ? "normal" : "bolder",
//}));
//
//const StyledDuration = styled(Typography)(({ theme, playbackState }) => ({
//    minWidth: theme.spacing(5),
//    fontWeight: playbackState === "stopped" ? "lighter" : "normal",
//}));
//
//const StyledCover = styled(Grid)(({ theme, playbackState, coverWidth }) => ({
//    maxWidth: coverWidth,
//}));

const StyledTrackName = styled(Typography)(({ theme, playbackState }) => ({
    fontWeight: playbackState === "stopped" ? "normal" : "bolder",
}));

const StyledText = styled(Typography)(({ theme, playbackState }) => ({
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
        //     <Grid item zeroMinWidth>
        //         <Typography className={classes.trackNo} noWrap variant="body1" align="center">{trackIcon}</Typography>
        //     </Grid>
        //     <Grid item xs zeroMinWidth>
        //         <Typography className={classes.name} noWrap variant="body1" align="left">{track.name}</Typography>
        //     </Grid>
        //     <Grid item xs={3} zeroMinWidth>
        //         <Typography className={classes.name} noWrap variant="body1" align="left">{track.artistName}</Typography>
        //     </Grid>
        //     <Grid item xs={3} zeroMinWidth>
        //         <Typography className={classes.name} noWrap variant="body1" align="left">{track.album.name}</Typography>
        //     </Grid>
        //     <Grid item zeroMinWidth>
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
            <Grid xs item zeroMinWidth>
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
            <Grid item xs={2} zeroMinWidth>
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


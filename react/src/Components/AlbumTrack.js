import React from "react";

import { Grid, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";

import useFormatedTime from "Hooks/useFormatedTime";
import useTrackIcon from "Hooks/useTrackIcon";

const StyledTypographyBreakWords = styled(Typography)({
    overflowWrap: "break-word",
    wordWrap: "break-word",
    hyphens: "auto",
});

const StyledName = styled(StyledTypographyBreakWords, {
    shouldForwardProp: (prop) => prop !== "playbackState",
})(({ playbackState }) => ({
    fontWeight: playbackState === "stopped" ? "normal" : "bolder",
}));

const StyledText = styled(StyledTypographyBreakWords, {
    shouldForwardProp: (prop) => prop !== "playbackState",
})(({ playbackState }) => ({
    fontWeight: playbackState === "stopped" ? "lighter" : "normal",
}));

/**
 *
 * @param {Object} props
 * @param {import("Reducers/LibraryReducer").StoredTrack} props.track
 * @param {boolean} props.showArtist
 * @param {import("Reducers/PlaybackReducer").MopdiyPlaybackState} props.playbackState
 * @param {number} props.playbackTimePosition
 */
const AlbumTrack = ({
    track,
    showArtist,
    playbackState,
    playbackTimePosition,
    dispatch,
    ...gridProps
}) => {
    const [trackIcon, setHover] = useTrackIcon(track.track_no, playbackState);
    const timeString = useFormatedTime(
        track.length,
        playbackState,
        playbackTimePosition,
    );

    return (
        <Grid
            container
            {...gridProps}
            direction="row"
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            spacing={1}
        >
            <Grid size={1}>
                <StyledText
                    playbackState={playbackState}
                    variant="body1"
                    align="center"
                >
                    {trackIcon}
                </StyledText>
            </Grid>
            <Grid size="grow">
                <StyledName
                    playbackState={playbackState}
                    variant="body1"
                    align="left"
                >
                    {track.name}
                </StyledName>
                {showArtist ? (
                    <StyledText
                        playbackState={playbackState}
                        variant="body1"
                        align="left"
                    >
                        {track.artistName}
                    </StyledText>
                ) : null}
            </Grid>
            <Grid size={2}>
                <StyledText
                    playbackState={playbackState}
                    variant="body1"
                    align="right"
                >
                    {timeString}
                </StyledText>
            </Grid>
        </Grid>
    );
};

export default AlbumTrack;


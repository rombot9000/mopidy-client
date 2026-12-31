import React from "react";

import { Grid, IconButton, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";
import { PlayArrowRounded, Pause, Clear } from "@mui/icons-material";

import CoverButton from "./CoverButton";

import useFormatedTime from "Hooks/useFormatedTime";
import useHeight from "Hooks/useHeight";
import useScrollToIfActive from "Hooks/useScrollToIfActive";
import StopPropagation from "./StopPropagation";

const StyledCover = styled(Grid, {
    shouldForwardProp: (prop) => prop !== "coverWidth",
})(({ coverWidth }) => ({
    maxWidth: coverWidth,
}));

const StyledTrackName = styled(Typography, {
    shouldForwardProp: (prop) => prop !== "playbackState",
})(({ playbackState }) => ({
    fontWeight: playbackState === "stopped" ? "normal" : "bolder",
}));

const StyledText = styled(Typography, {
    shouldForwardProp: (prop) => prop !== "playbackState",
})(({ playbackState }) => ({
    fontWeight: playbackState === "stopped" ? "lighter" : "normal",
}));

/**
 *
 * @typedef TracklistItemProps
 * @property {import("Reducers/TracklistReducer").StoredTracklistItem} props.item
 * @property {string} props.albumCover
 * @property {import("Reducers/PlaybackReducer").MopdiyPlaybackState} props.playbackState
 * @property {number} props.playbackTimePosition
 * @property {Function} props.onTrackClick
 * @property {Function} props.onRemoveClick
 * @property {Function} props.dispatch Filter out reducx dispatch property from grid props
 */

/**
 *
 * @param {TracklistItemProps} props
 * @returns
 */
const TracklistItem = ({
    item,
    albumCover,
    playbackState,
    playbackTimePosition,
    onTrackClick,
    onRemoveClick,
    scrollToIfActive,
    dispatch,
    ...gridProps
}) => {
    const [hover, setHover] = React.useState(false);

    const timeString = useFormatedTime(
        item.track.length,
        playbackState,
        playbackTimePosition,
    );

    const ref = React.useRef(null);
    const coverWidth = useHeight(ref);
    useScrollToIfActive(ref, playbackState);

    return (
        <Grid
            container
            {...gridProps}
            direction="row"
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            spacing={2}
            alignItems="center"
            justify="space-between"
            onClick={onTrackClick}
        >
            <StyledCover size="grow" coverWidth={coverWidth}>
                <CoverButton src={albumCover} showButton={hover}>
                    {playbackState === "playing" ? (
                        <Pause />
                    ) : (
                        <PlayArrowRounded />
                    )}
                </CoverButton>
            </StyledCover>
            <Grid size="grow" ref={ref}>
                <StyledTrackName
                    playbackState={playbackState}
                    variant="body1"
                    align="left"
                    noWrap
                >
                    {item.track.name}
                </StyledTrackName>
                <StyledText
                    playbackState={playbackState}
                    variant="body1"
                    align="left"
                    noWrap
                >
                    {item.track.artistName}
                </StyledText>
            </Grid>
            <Grid></Grid>
            <Grid size="auto">
                {hover ? (
                    <StopPropagation>
                        <IconButton onClick={onRemoveClick} size="small">
                            <Clear />
                        </IconButton>
                    </StopPropagation>
                ) : (
                    <StyledText
                        playbackState={playbackState}
                        variant="body1"
                        align="right"
                        noWrap
                    >
                        {timeString}
                    </StyledText>
                )}
            </Grid>
        </Grid>
    );
};

export default TracklistItem;

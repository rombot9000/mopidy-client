import React from "react";
import { connect } from "react-redux";

import { styled } from "@mui/material/styles";
import { AppBar, Toolbar, Box, ButtonGroup, Typography } from "@mui/material";
import { PlayArrow, Pause, SkipNext, SkipPrevious } from "@mui/icons-material";

import { PlaybackButton } from "Components";
import { PlaybackActions } from "Actions";
import { styledNoTextSelection } from "Styles";

import selectPlaybackTrack from "Selectors/selectPlaybackTrack";
import PlaybackPositionBar from "./PlaybackPositionBar";

const NoTextSelection = styledNoTextSelection(Typography);

const StyledAppBar = styled(AppBar)(({ theme }) => ({
    top: "auto",
    bottom: 0,
}));

const StyledTrack = styled(NoTextSelection)(({ theme }) => ({
    fontWeight: "normal",
}));

const StyledArtist = styled(NoTextSelection)(({ theme }) => ({
    fontWeight: "normal",
}));

const StyledSlider = styled('div')(({ theme }) => ({
    position: "absolute",
    top: 0,
    transform: "translate(0,-100%)",
    padding: theme.spacing(0, 0.5),
    width: "100%",
    height: theme.spacing(0.5),
    zIndex: theme.zIndex["appBar"],
}));

const StyledBox = styled(Box)(({ theme }) => ({
    overflowX: "hidden",
}));

const PlaybackCtrlBar = React.forwardRef(
    (
        {
            onNext,
            onPrev,
            onPlay,
            playbackState,
            playbackTrack,
            ...appBarProps
        },
        ref,
    ) => {
        return (
            <StyledAppBar
                {...appBarProps}
                ref={ref}
                position="fixed"
                color="primary"
            >
                <StyledSlider>
                    <PlaybackPositionBar />
                </StyledSlider>
                <Toolbar>
                    <ButtonGroup>
                        <PlaybackButton onClick={onPrev}>
                            <SkipPrevious />
                        </PlaybackButton>
                        <PlaybackButton onClick={onPlay}>
                            {playbackState === "playing" ? (
                                <Pause />
                            ) : (
                                <PlayArrow />
                            )}
                        </PlaybackButton>
                        <PlaybackButton onClick={onNext}>
                            <SkipNext />
                        </PlaybackButton>
                    </ButtonGroup>
                    <StyledBox flexGrow={2}>
                        <StyledTrack
                            variant="subtitle1"
                            color="inherit"
                            noWrap
                        >
                            {playbackTrack.name}
                        </StyledTrack>
                        <StyledArtist
                            variant="subtitle2"
                            color="inherit"
                            noWrap
                        >
                            {playbackTrack.artistName}
                        </StyledArtist>
                    </StyledBox>
                </Toolbar>
            </StyledAppBar>
        );
    },
);

/**
 * @param {import("Reducers").State} state
 */
const mapStateToProps = (state) => ({
    playbackState: state.playback.state,
    playbackTrack: selectPlaybackTrack(state),
});

const mapDispatchToProps = (dispatch) => ({
    onPrev: () => dispatch(PlaybackActions.previous()),
    onPlay: () => dispatch(PlaybackActions.toggle()),
    onNext: () => dispatch(PlaybackActions.next()),
});

const options = {
    forwardRef: true,
};

export default connect(
    mapStateToProps,
    mapDispatchToProps,
    null,
    options,
)(PlaybackCtrlBar);


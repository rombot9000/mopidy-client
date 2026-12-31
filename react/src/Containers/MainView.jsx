import React from "react";

import {
    HashRouter as Router,
    Routes,
    Route,
    Navigate,
} from "react-router-dom";

import { styled } from "@mui/material/styles";

import TrackView from "./TrackView";
import AlbumGrid from "./AlbumGrid";
import AlbumSearchBar from "./AlbumSearchBar";
import NotifyBar from "./NotifyBar";
import MenuDrawer from "./MenuDrawer";
import AlbumDetailsModal from "./AlbumDetailsModal";
import PlaybackCtrlBar from "./PlaybackCtrlBar";
import SettingsModal from "./SettingsModal";

const StyledTrackView = styled(TrackView, {
    shouldForwardProp: (prop) => prop !== "view",
})(({ theme, view }) => ({
    position: "absolute",
    top: view.top,
    bottom: view.bottom,
    width: "100%",
    overflowY: "scroll",
    overflowX: "hidden",
}));

const StyledAlbumGrid = styled(AlbumGrid, {
    shouldForwardProp: (prop) => prop !== "view",
})(({ theme, view }) => ({
    position: "absolute",
    top: 0,
    paddingTop: view.top + theme.spacingNumber(1),
    bottom: view.bottom,
    paddingLeft: theme.spacing(1),
    paddingBottom: theme.spacing(1),
    width: "100%",
    overflowY: "scroll",
    overflowX: "hidden",
}));

const StyledAlbumSearchBar = styled(AlbumSearchBar)(({ theme }) => ({
    zIndex: 1100,
    position: "fixed",
    width: "100%",
    maxWidth: theme.spacing(64),
    padding: theme.spacing(1, 1, 0, 1), //top-right-bottom-left
    left: "50%",
    transform: "translate(-50%,0)",
}));

const StyledNotifyBar = styled(NotifyBar, {
    shouldForwardProp: (prop) => prop !== "view",
})(({ theme, view }) => ({
    position: "absolute",
    bottom: view.bottom + theme.spacingNumber(1),
}));

const MainView = () => {
    /*
     * Listen for view changes
     */
    const [view, setView] = React.useState({
        bottom: 0,
        top: 0,
        height: window.offsetHeight,
    });
    // adjust offset of view depending on ctrl bar height
    const ctrlBarRef = React.useRef(null);
    const srchBarRef = React.useRef(null);
    React.useEffect(() => {
        const ctrlBarHeight = ctrlBarRef.current
            ? ctrlBarRef.current.offsetHeight
            : 0;
        const srchBarHeight = srchBarRef.current
            ? srchBarRef.current.offsetHeight
            : 0;
        console.debug({
            bottom: ctrlBarHeight,
            top: srchBarHeight,
            height: window.innerHeight - ctrlBarHeight - srchBarHeight,
        });
        setView({
            bottom: ctrlBarHeight,
            top: srchBarHeight,
            height: window.innerHeight - ctrlBarHeight - srchBarHeight,
        });
    }, [ctrlBarRef, srchBarRef]); // listen for ctrl bar changes

    return (
        <Router hashType="noslash">
            <StyledAlbumSearchBar ref={srchBarRef} />
            <Routes>
                <Route
                    path="/albums"
                    element={<StyledAlbumGrid view={view} />}
                />
                <Route
                    path="/tracks"
                    element={
                        <StyledTrackView height={view.height} view={view} />
                    }
                />
                <Route path="*" element={<Navigate to="/albums" />} />
            </Routes>
            <StyledNotifyBar view={view} />
            <MenuDrawer />
            <SettingsModal />
            <AlbumDetailsModal />
            <PlaybackCtrlBar ref={ctrlBarRef} />
        </Router>
    );
};

export default MainView;

import styled from "@emotion/styled";

/**
 *
 * @param {import("react").ReactElement} element
 * @returns
 */
const styledNoTextSelection = (element) => styled(element)({
    userSelect: 'none',
});

export default styledNoTextSelection;


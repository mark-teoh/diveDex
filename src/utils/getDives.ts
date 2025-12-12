import {positions} from "../data/positions";
import {
    forwardApproach,
    backApproach,
    reverseApproach,
    inwardApproach,
    twistingApproach,
    armstandApproach,
} from "../data/dives";

export function getAllDives() {
    return [
        ...forwardApproach,
        ...backApproach,
        ...reverseApproach,
        ...inwardApproach,
        ...twistingApproach,
        ...armstandApproach,
    ];
}

export function getAllPositions() {
    return positions;
}

export function getDivesByApproach(approach: string) {
    switch (approach) {
        case "forward":
            return forwardApproach;
        case "back":
            return backApproach;
        case "reverse":
            return reverseApproach;
        case "inward":
            return inwardApproach;
        case "twisting":
            return twistingApproach;
        case "armstand":
            return armstandApproach;
        default:
            return [];
    }
}

export function getPositionName(positionCode: string) {
    const position = positions.find(pos => pos.positionCode === positionCode.toUpperCase());
    return position ? position.positionName : null;
}

export function getDiveName(diveNumber: string) {
    const allDives = getAllDives();
    const dive = allDives.find(d => d.diveNumber === diveNumber);
    return dive ? dive.diveName : null;
}

export function getDiveNameWithPosition(diveNumber: string, positionCode: string) {
    const dive = getDiveName(diveNumber);
    const position = positions.find(pos => pos.positionCode === positionCode.toUpperCase());
    if (!position || !dive) {
        return null;
    }
    return { diveName: dive, positionName: position.positionName };
}
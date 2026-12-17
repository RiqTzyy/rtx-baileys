// Diport dari WhiskeySockets/Baileys 7.2.3 (lib/Utils/group-status.js), lisensi MIT.
import { getBinaryNodeChild, isJidGroup } from '../WABinary/index.js';

export const hasGroupStatusWrapper = (message) =>
    !!message?.groupStatusMessageV2?.message || !!message?.groupStatusMessage?.message;

export const isGroupStatusStanza = (node) => {
    if (!isJidGroup(node.attrs.from)) {
        return false;
    }
    return node.tag === 'status' || getBinaryNodeChild(node, 'meta')?.attrs.is_group_status === 'true';
};

export const isGroupStatusMessage = (msg) =>
    msg?.isGroupStatus === true ||
    hasGroupStatusWrapper(msg?.message) ||
    hasGroupStatusWrapper(msg?.message?.ephemeralMessage?.message);

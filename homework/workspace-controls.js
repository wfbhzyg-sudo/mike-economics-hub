// Compatibility entry for existing consumers. New pages can import individual controls.
export {afterWorkspaceExit, removeClosedDialog, openWorkspaceDialog, confirmAction, requestText, compareDrafts} from './workspace-dialogs.js';
export {watchWorkspaceView, enterQuestion} from './workspace-motion.js';
export {phoneMenuQuery, fitPhoneSheet} from './phone-layout.js';
export {closePhoneMenu, openPhoneMenu} from './phone-menu.js';
export {mountWorkspaceFilters} from './workspace-filters.js';
export {anchorWorkspacePopover} from './workspace-popover.js?v=menus-20261217';
export {bindWideTable} from './workspace-table.js';
export {undoToast} from './workspace-undo.js';

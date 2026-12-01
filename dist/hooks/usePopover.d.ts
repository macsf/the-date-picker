export interface PopoverPosition {
    top: number;
    left: number;
    placement: 'bottom' | 'top';
}
export declare function usePopover(): {
    isOpen: boolean;
    open: () => void;
    close: () => void;
    toggle: () => void;
    position: PopoverPosition;
    placed: boolean;
    triggerRef: import("react").RefObject<HTMLElement | null>;
    popoverRef: import("react").RefObject<HTMLElement | null>;
};

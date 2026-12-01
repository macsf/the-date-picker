import React from 'react';
import type { PopoverPosition } from '../hooks/usePopover';
interface PopoverProps {
    isOpen: boolean;
    placed: boolean;
    position: PopoverPosition;
    popoverRef: React.RefObject<HTMLElement | null>;
    children: React.ReactNode;
}
export declare function Popover({ isOpen, placed, position, popoverRef, children }: PopoverProps): React.ReactPortal | null;
export {};

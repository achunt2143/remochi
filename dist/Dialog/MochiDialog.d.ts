/** The card for hosts that supply their own modal layer and focus management. */
export const DialogSurface: any;
export default MochiDialog;
declare function MochiDialog({ isOpen, onClose, title, children, type, onConfirm, onCancel, confirmText, cancelText, confirmType, showCloseButton, size, className, promptValue, onPromptChange, actions, tone, ...rest }: {
    [x: string]: any;
    isOpen?: boolean | undefined;
    onClose: any;
    title: any;
    children: any;
    type?: string | undefined;
    onConfirm: any;
    onCancel: any;
    confirmText?: string | undefined;
    cancelText?: string | undefined;
    confirmType?: string | undefined;
    showCloseButton?: boolean | undefined;
    size?: string | undefined;
    className?: string | undefined;
    promptValue?: string | undefined;
    onPromptChange: any;
    actions: any;
    tone?: string | undefined;
}): any;

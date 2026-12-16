/** Data passed to the confirmation dialog through `IDS_DIALOG_DATA`. */
export interface DialogData {
    /** Heading of the dialog. */
    title: string;
    /** Body text of the dialog. */
    message: string;
    /** Label of the cancel button; defaults to the translated "no". */
    noCustomLabel?: string;
    /** Label of the confirm button; defaults to the translated "yes". */
    yesCustomLabel?: string;
}

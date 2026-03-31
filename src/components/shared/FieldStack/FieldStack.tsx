import { Field } from "@fluentui/react-components";
import { useStyles } from "./FieldStack.styles";
import { type FieldStackProps } from "./FieldStack.types";

export function FieldStack({ label, hint, children, required }: FieldStackProps) {
    const classes = useStyles();
    return (
        <div className={classes.root}>
            <Field label={label} hint={hint} required={required}>
                {children}
            </Field>
        </div>
    );
}

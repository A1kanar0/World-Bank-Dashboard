import Spinner from "../atoms/Spinner";
export default function Status({ variant = "empty", children }) {
    return (
        <div
            className="ds-status"
            data-variant={variant}
            role={variant === "danger" ? "alert" : "status"}
        >
            {variant === "loading" && <Spinner decorative />}
            <div>{children}</div>
        </div>
    );
}
